import io, re, json, collections
src = io.open('/tmp/repo/web/app.js', encoding='utf-8').read()
lines = src.split('\n')

# map each line to the innermost enclosing function name
fn_re = re.compile(r'^\s*(?:function\s+([A-Za-z_$][\w$]*)\s*\(|(?:var|let|const)\s+([A-Za-z_$][\w$]*)\s*=\s*function|([A-Za-z_$][\w$]*)\s*[:=]\s*function)')
owner = [None] * len(lines)
depth = 0
stack = []  # (name, depth_at_open)
in_comment = False
for i, l in enumerate(lines):
    m = fn_re.match(l)
    pending = None
    if m:
        pending = m.group(1) or m.group(2) or m.group(3)
    # count braces crudely, ignoring strings/comments roughly
    code = l
    if '/*' in code and '*/' not in code:
        in_comment = True
        code = code.split('/*')[0]
    elif in_comment:
        if '*/' in l:
            in_comment = False
            code = l.split('*/', 1)[1]
        else:
            code = ''
    code = re.sub(r'"(?:[^"\\]|\\.)*"', '""', code)
    code = re.sub(r"'(?:[^'\\]|\\.)*'", "''", code)
    code = re.sub(r'//.*$', '', code)
    owner[i] = stack[-1][0] if stack else '(top)'
    opens = code.count('{')
    closes = code.count('}')
    for _ in range(opens):
        stack.append((pending or (stack[-1][0] if stack else '(top)'), depth))
        pending = None
        depth += 1
    for _ in range(closes):
        if stack:
            stack.pop()
        depth -= 1

empty_catch = []
for i, l in enumerate(lines):
    for m in re.finditer(r'catch\s*\(([^)]*)\)\s*\{\s*\}', l):
        empty_catch.append((i + 1, owner[i]))
    # multi-line empty catch: catch (e) { then next line }
    m = re.match(r'^\s*catch\s*\(([^)]*)\)\s*\{\s*$', l)
    if m and i + 1 < len(lines) and re.match(r'^\s*\}\s*;?\s*$', lines[i + 1]):
        empty_catch.append((i + 1, owner[i]))

cnt = collections.Counter(fn for _, fn in empty_catch)
print('total empty catch:', len(empty_catch), 'distinct owners:', len(cnt))
print('--- top owners')
for fn, c in cnt.most_common(25):
    print('%3d  %s' % (c, fn))

# promise chains: .then( with no .catch( in the same statement
then_sites = []
for i, l in enumerate(lines):
    if '.then(' not in l:
        continue
    # gather statement text from this line forward until a line ending in ';' at depth 0
    buf = []
    j = i
    while j < len(lines) and j < i + 40:
        buf.append(lines[j])
        if lines[j].rstrip().endswith(';'):
            break
        j += 1
    stmt = '\n'.join(buf)
    if '.catch(' not in stmt:
        then_sites.append((i + 1, owner[i]))
print('--- .then( statements with no .catch(:', len(then_sites))
cnt2 = collections.Counter(fn for _, fn in then_sites)
for fn, c in cnt2.most_common(15):
    print('%3d  %s' % (c, fn))

json.dump({'empty_catch': empty_catch, 'then_no_catch': then_sites},
          io.open('/tmp/scan39.json', 'w', encoding='utf-8'), ensure_ascii=False)
print('saved /tmp/scan39.json')
