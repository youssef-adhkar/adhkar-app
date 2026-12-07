#!/usr/bin/env python3
# Sakinah encyclopedia bulk ingest — resumable.
# phase discover: BFS the IslamQA Arabic topic tree, collect answer ids.
# phase verify:   fetch each answer page, extract, check the stored text is a
#                 verbatim substring of the page, append to entries.jsonl.
import os, re, io, json, html, time, sys, urllib.request, concurrent.futures as cf

BASE = 'https://islamqa.info'
UA = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36'}
DIR = '/tmp/mwbulk'
IDS = DIR + '/ids.jsonl'
DONE = DIR + '/done.txt'
ENT = DIR + '/entries.jsonl'
VIS = DIR + '/visited.json'


def get(url, tries=2):
    for _ in range(tries):
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=25).read().decode('utf-8', 'ignore')
        except Exception:
            time.sleep(0.4)
    return ''


def norm(s):
    s = html.unescape(s or '')
    s = re.sub(r'<[^>]+>', ' ', s)
    s = s.replace('\u00a0', ' ')
    return re.sub(r'\s+', ' ', s).strip()


def lastpage(h):
    ps = [int(x) for x in re.findall(r'page=(\d+)', h)]
    return max(ps) if ps else 1


def topic_links(h):
    return set(re.findall(r'/ar/categories/topics/(\d+)', h))


def answer_ids(h):
    return set(re.findall(r'/ar/answers/(\d{3,})', h))


def load_json(p, default):
    try:
        return json.load(io.open(p, encoding='utf-8'))
    except Exception:
        return default


def discover(minutes):
    t0 = time.time()
    vis = set(load_json(VIS, []))
    have = set()
    if os.path.exists(IDS):
        for line in io.open(IDS, encoding='utf-8'):
            try:
                have.add(json.loads(line)['id'])
            except Exception:
                pass
    seed = topic_links(get(BASE + '/ar/categories'))
    queue = [(t, 0) for t in sorted(seed)]
    added = 0
    with io.open(IDS, 'a', encoding='utf-8') as f:
        while queue and time.time() - t0 < minutes * 60:
            batch, queue = queue[:6], queue[6:]
            pages = []
            for tid, depth in batch:
                if tid in vis:
                    continue
                vis.add(tid)
                pages.append((tid, depth, get(BASE + '/ar/categories/topics/' + tid)))
            for tid, depth, h in pages:
                if not h:
                    continue
                new_ids = answer_ids(h) - have
                for i in sorted(new_ids):
                    f.write(json.dumps({'id': i, 'topic': tid}, ensure_ascii=False) + '\n')
                    have.add(i)
                    added += 1
                f.flush()
                lp = lastpage(h)
                for p in range(2, min(lp, 60) + 1):
                    if time.time() - t0 > minutes * 60:
                        break
                    hh = get(BASE + '/ar/categories/topics/' + tid + '?page=' + str(p))
                    for i in sorted(answer_ids(hh) - have):
                        f.write(json.dumps({'id': i, 'topic': tid}, ensure_ascii=False) + '\n')
                        have.add(i)
                        added += 1
                    f.flush()
                if depth < 6:
                    for st in sorted(topic_links(h) - vis):
                        queue.append((st, depth + 1))
            json.dump(sorted(vis), io.open(VIS, 'w', encoding='utf-8'))
    json.dump(sorted(vis), io.open(VIS, 'w', encoding='utf-8'))
    return added, len(have)


def extract(h):
    """pull title, question, answer, date from an IslamQA answer page."""
    m = re.search(r'<h1[^>]*>(.*?)</h1>', h, re.S)
    title = norm(m.group(1)) if m else ''
    qm = re.search(r'data-sut="question-number"[^>]*>(.*?)</h2>(.*?)<section>', h, re.S)
    question = norm(qm.group(2)) if qm else ''
    am = re.search(r'data-sut="answer-text"[^>]*>(.*?)</section>', h, re.S)
    answer = norm(am.group(1)) if am else ''
    dm = re.search(r'"datePublished"\s*:\s*"([^"T]+)', h) or re.search(r'property="article:published_time" content="([^"T]+)', h)
    date = dm.group(1) if dm else ''
    if not date:
        dm2 = re.search(r'(\d{4}-\d{2}-\d{2})', h)
        date = dm2.group(1) if dm2 else ''
    return title, question, answer, date


def verify_one(item):
    aid = item['id']
    h = get(BASE + '/ar/answers/' + aid)
    if not h:
        return None, 'fetch'
    title, question, answer, date = extract(h)
    if not title or not answer or not date:
        return None, 'extract'
    body = norm(h)
    if answer not in body or question not in body:
        return None, 'nomatch'
    if len(answer) < 200:
        return None, 'short'
    return {'id': aid, 't': title, 'q': question, 'a': answer, 'd': date,
            'u': BASE + '/ar/answers/' + aid, 'src': 'islamqa.info',
            'sh': 'الإسلام سؤال وجواب', 'topic': item.get('topic', '')}, None


def verify(minutes):
    t0 = time.time()
    done = set()
    if os.path.exists(DONE):
        done = set(x.strip() for x in io.open(DONE) if x.strip())
    todo = []
    for line in io.open(IDS, encoding='utf-8'):
        try:
            it = json.loads(line)
        except Exception:
            continue
        if it['id'] not in done:
            todo.append(it)
    ok = bad = 0
    reasons = {}
    with io.open(ENT, 'a', encoding='utf-8') as fe, io.open(DONE, 'a', encoding='utf-8') as fd:
        with cf.ThreadPoolExecutor(max_workers=5) as ex:
            futs = {}
            it = iter(todo)
            def fill():
                for x in it:
                    futs[ex.submit(verify_one, x)] = x['id']
                    if len(futs) > 40:
                        return
            fill()
            while futs and time.time() - t0 < minutes * 60:
                f = next(cf.as_completed(list(futs)))
                aid = futs.pop(f)
                e, why = f.result()
                if e:
                    fe.write(json.dumps(e, ensure_ascii=False) + '\n')
                    ok += 1
                else:
                    bad += 1
                    reasons[why] = reasons.get(why, 0) + 1
                fd.write(aid + '\n')
                fe.flush()
                fd.flush()
                fill()
    return ok, bad, reasons


if __name__ == '__main__':
    phase = sys.argv[1]
    mins = float(sys.argv[2]) if len(sys.argv) > 2 else 10
    os.makedirs(DIR, exist_ok=True)
    if phase == 'discover':
        a, tot = discover(mins)
        print('discover added', a, 'total ids', tot)
    elif phase == 'verify':
        ok, bad, why = verify(mins)
        print('verify ok', ok, 'bad', bad, why)
