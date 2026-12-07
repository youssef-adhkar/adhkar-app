/* فحص تقسيم سطور المصحف — شغّله بـ: node tools/check-lines.mjs
   بيتأكد إن كل صفحة ١٥ سطر، إن كل كلمة واخدة سطرها من بيانات المصحف، وإن كل
   سطر فاضي له سبب (شريط سورة أو بسملة أو سورة بادئة في الصفحة اللي بعدها).
   الفحص ده بيمسك النوع اللي مبيبانش غير لما قارئ يوصل للصفحة. */
import fs from 'fs';
const dir = new URL('../web/data/', import.meta.url);
const q = JSON.parse(fs.readFileSync(new URL('quran.json', dir), 'utf8'));
const ql = JSON.parse(fs.readFileSync(new URL('qlines.json', dir), 'utf8'));

const BSM = 'بسم الله الرحمن الرحيم';
const MARK = /[\u064B-\u0652\u0653-\u0656\u0670\u06D6-\u06ED\u0640\u0610-\u061A]/g;
const norm = s => String(s || '')
  .replace(/[\u064B-\u0652\u0670\u06D6-\u06ED\u0640]/g, '')
  .replace(/[\u0622\u0623\u0625\u0671]/g, '\u0627')
  .replace(/\u0649/g, '\u064A').replace(/\u0629/g, '\u0647')
  .replace(/\s+/g, ' ').trim();
const isMark = t => !!t && !/[\u0621-\u064A]/.test(String(t).replace(MARK, ''));

const FLOW = new Set([1]);                 /* الفاتحة مطبوعة في إطار، بتفضل بالعرض القديم */
const TRAILING = new Set([1, 2]);          /* صفحات آخرها سطور فاضية لأن المطبوع فيها إطار */
const trailing = new Set();
const KNOWN = new Set(['2:181', '8:6', '13:37', '37:130']);  /* فروق تقطيع معروفة */

const fail = [], knownSeen = new Set();
let pages = 0, bands = 0, bsm = 0, blanksTotal = 0, filledHist = {};

for (let p = 1; p <= 604; p++) {
  const pg = q[String(p)], map = ql[String(p)];
  if (!pg) { fail.push(`صفحة ${p}: مفيش نص`); continue; }
  if (!map) { fail.push(`صفحة ${p}: مفيش بيانات سطور`); continue; }
  pages++;

  /* الكلمات زي ما التطبيق بيقطّعها */
  const toks = [];
  for (const it of pg) {
    const [s, ay] = it;
    let ws = String(it[2]).replace(/^\uFEFF/, '').split(/\s+/).filter(Boolean);
    if (ay === 1 && s !== 1 && s !== 9 && ws.length > 4 && norm(ws.slice(0, 4).join(' ')) === BSM) ws = ws.slice(4);
    for (let j = 0; j < ws.length; j++) toks.push({ s, ay, j, w: ws[j], nw: ws.length });
  }

  const rows = Array.from({ length: 15 }, () => []);
  const used = {}, counts = {};
  let cur = 0;
  for (let i = 0; i < toks.length; i++) {
    const t = toks[i], key = t.s + ':' + t.ay, dg = map[key];
    if (!dg) { fail.push(`صفحة ${p}: مفيش بيانات للآية ${key}`); break; }
    counts[key] = (counts[key] || 0) + (isMark(t.w) ? 0 : 1);
    let ln = cur;
    if (!isMark(t.w)) {
      const n = used[key] || 0;
      ln = n < dg.length ? parseInt(dg.charAt(n), 16) : (cur || 1);
      used[key] = n + 1;
    } else if (!ln) {
      const n = used[key] || 0;
      ln = n < dg.length ? parseInt(dg.charAt(n), 16) : 1;
    }
    if (!ln || ln < 1 || ln > 15) { fail.push(`صفحة ${p}: سطر خارج ١-١٥ (${ln})`); break; }
    if (ln < cur) { fail.push(`صفحة ${p}: السطور راجعة لورا عند ${key}`); break; }
    cur = ln;
    rows[ln - 1].push(i);
  }

  /* كل كلمة مرة واحدة وفي ترتيبها */
  let flat = 0;
  for (let L = 0; L < 15; L++) for (const i of rows[L]) { if (i !== flat) { fail.push(`صفحة ${p}: كلمة مكررة أو ناقصة عند السطر ${L + 1}`); L = 15; break; } flat++; }
  if (flat !== toks.length) fail.push(`صفحة ${p}: ${toks.length - flat} كلمة مش داخلة أي سطر`);

  /* السطور الفاضية */
  let pageBad = [];
  for (let L = 0; L < 15; L++) {
    if (rows[L].length) continue;
    blanksTotal++;
    let nxt = -1;
    for (let i = L + 1; i < 15; i++) if (rows[i].length) { nxt = i; break; }
    if (nxt < 0) {
      const na = q[String(p + 1)];
      if (L === 14 && na && na[0][1] === 1) { bands++; continue; }   /* شريط سورة في آخر سطر */
      trailing.add(p); continue;                                      /* المطبوع بيحط إطار */
    }
    const f = toks[rows[nxt][0]];
    if (f.ay === 1 && f.j === 0) { (nxt - L === 1 ? bands++ : bsm++); continue; }
    pageBad.push(L + 1);
  }
  if (pageBad.length) fail.push(`صفحة ${p}: سطر فاضي بلا سبب في ${pageBad.join(',')}`);

  /* عدد كلمات الآية عند التطبيق لازم يساوي عدد أرقام السطور */
  for (const key of Object.keys(counts)) {
    const dg = map[key] || '';
    if (counts[key] !== dg.length) {
      if (KNOWN.has(key)) knownSeen.add(key);
      else fail.push(`صفحة ${p}: ${key} فيه ${counts[key]} كلمة و${dg.length} سطر`);
    }
  }
  const filled = rows.filter(r => r.length).length;
  filledHist[filled] = (filledHist[filled] || 0) + 1;
}

for (const k of KNOWN) if (!knownSeen.has(k)) fail.push(`الاستثناء المعروف ${k} مبقاش موجود — راجع البيانات`);
for (const p of TRAILING) if (!trailing.has(p)) fail.push(`الصفحة ${p} مبقاش فيها سطور فاضية في الآخر — راجع الإطار`);
for (const p of trailing) if (!TRAILING.has(p)) fail.push(`الصفحة ${p} فيها سطور فاضية في الآخر ومش معروفة`);

const out = [];
out.push(`صفحات: ${pages}/604`);
out.push(`سطور مليانة في الصفحة: ${JSON.stringify(filledHist)}`);
out.push(`أشرطة سور: ${bands} · بسملات: ${bsm} · سطور فاضية: ${blanksTotal}`);
out.push(`صفحات آخرها سطور فاضية (إطار في المطبوع): ${[...trailing].join(', ')}`);
out.push(`صفحات بتفضل بالعرض القديم: ${[...FLOW].join(', ')}`);
out.push(`استثناءات التقطيع المعروفة: ${[...knownSeen].join(', ') || 'لا شيء'}`);
if (fail.length) { console.log(out.join('\n')); console.error('\nفشل:\n' + fail.slice(0, 40).join('\n')); process.exit(1); }
console.log(out.join('\n') + '\nالفحص نجح');
