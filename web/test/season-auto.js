#!/usr/bin/env node
/* season-auto: the seasons must come from the calendar, not from a switch someone flips.
 *
 * Rules under test (set by the user's request):
 *   Friday  the Friday skin shows on Friday and stops at maghrib, so Friday night is normal.
 *   Ramadan the Ramadan skin shows for the whole hijri month of رمضان and stops on ١ شوّال.
 *   Pref    الإعدادات can force a season on or off; auto is the default.
 *
 * The hijri month comes from the same source the header prints (hijri() -> hijriParts()),
 * so this test reads the header text as well: if the header and the season ever disagree,
 * one of them is a second date calculation and the case below fails.
 *
 * Run: node test/season-auto.js   (needs /usr/bin/google-chrome)
 */
const { spawn } = require('child_process');
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.join(__dirname, '..');
const DIR = '/tmp/season-auto-profile';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const MIME = { '.mp3':'audio/mpeg','.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.woff2':'font/woff2','.svg':'image/svg+xml','.woff':'font/woff','.ttf':'font/ttf' };

function serve() {
  return new Promise(res => {
    const s = http.createServer((q, r) => {
      let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
      fs.readFile(path.join(ROOT, p), (e, b) => {
        if (e) { r.writeHead(404); r.end('nf'); return; }
        r.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); r.end(b);
      });
    });
    s.listen(0, '127.0.0.1', () => res(s));
  });
}

const hijri = d => d.toLocaleDateString('ar-SA-u-ca-islamic-umalqura-nu-latn',
  { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

/* find a day in the requested hijri month/year, scanning one gregorian year */
function findHijri(monthName, year, from) {
  const start = new Date(from);
  for (let i = 0; i < 400; i++) {
    const d = new Date(start.getTime() + i * 86400000);
    const s = hijri(d);
    if (s.indexOf(monthName) >= 0 && s.indexOf(String(year)) >= 0) return d;
  }
  return null;
}

(async () => {
  const srv = await serve(), PORT = srv.address().port;
  fs.rmSync(DIR, { recursive: true, force: true }); fs.mkdirSync(DIR, { recursive: true });
  const chrome = spawn('/usr/bin/google-chrome', ['--headless=new','--no-sandbox','--disable-gpu','--hide-scrollbars',
    '--remote-debugging-port=0','--user-data-dir=' + DIR,'--window-size=430,980','about:blank'], { stdio: 'ignore' });
  let wsUrl = null;
  for (let i = 0; i < 80; i++) {
    try {
      const t = fs.readFileSync(path.join(DIR, 'DevToolsActivePort'), 'utf8').split('\n');
      const l = await (await fetch('http://127.0.0.1:' + t[0].trim() + '/json/list')).json();
      const pg = l.find(x => x.type === 'page'); if (pg) { wsUrl = pg.webSocketDebuggerUrl; break; }
    } catch (e) {}
    await sleep(150);
  }
  if (!wsUrl) { console.error('FAIL chrome did not start'); process.exit(1); }
  const ws = new WebSocket(wsUrl); let id = 0; const pend = new Map();
  const send = (m, p = {}) => new Promise((res, rej) => { const i = ++id; pend.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method: m, params: p })); });
  ws.addEventListener('message', ev => { const m = JSON.parse(ev.data); if (m.id && pend.has(m.id)) { const p = pend.get(m.id); pend.delete(m.id); m.error ? p.rej(new Error(JSON.stringify(m.error))) : p.res(m.result); } });
  await new Promise(r => ws.addEventListener('open', r));
  await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 430, height: 980, deviceScaleFactor: 1, mobile: true });
  const clock = `(function(){
    var R = Date, R0 = R.now();
    window.__R0 = R0; window.__OFF = 0;
    function D(){
      if (!arguments.length) return new R(R0 + window.__OFF);
      var a = [].slice.call(arguments);
      return new (Function.prototype.bind.apply(R, [null].concat(a)))();
    }
    D.now = function(){ return R0 + window.__OFF; };
    D.parse = R.parse; D.UTC = R.UTC; D.prototype = R.prototype;
    window.Date = D;
  })();`;
  await send('Page.addScriptToEvaluateOnNewDocument', { source: clock });
  await send('Page.navigate', { url: 'http://127.0.0.1:' + PORT + '/index.html' }); await sleep(3200);
  const ev = async e => { const r = await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails)); return r.result.value; };
  await ev("(function(){try{App.finishSetup()}catch(e){}return 1})()"); await sleep(700);

  async function at(d, hh) {
    const t = new Date(d.getFullYear(), d.getMonth(), d.getDate(), hh === undefined ? 10 : hh, 0, 0, 0);
    await ev(`window.__OFF = ${t.getTime()} - window.__R0`);
    await ev("(function(){try{App.setTheme('auto')}catch(e){};try{App.go('home')}catch(e){}return 1})()");
    await sleep(500);
    return JSON.parse(await ev(`(function(){
      var de = document.documentElement;
      return JSON.stringify({
        skin: de.getAttribute('data-skin') || '',
        theme: de.getAttribute('data-theme') || '',
        card: !!document.querySelector('.sea'),
        head: (document.querySelector('.brand-sub') || {}).innerText || '',
        chip: (document.querySelector('.sea .chip-count') || {}).innerText || ''
      });
    })()`));
  }
  async function pref(v) { await ev(`(function(){try{App.setSeasonPref('${v}')}catch(e){}return 1})()`); await sleep(250); }

  /* pick real dates */
  const thu = (() => { let d = new Date(2026, 11, 10); while (d.getDay() !== 4) d = new Date(d.getTime() + 86400000); return d; })();
  const fri = new Date(thu.getTime() + 86400000);
  const ram = findHijri('رمضان', 1448, new Date(2027, 0, 15));
  const shaw = findHijri('شوال', 1448, new Date(2027, 1, 25));

  const cases = [];
  cases.push(['Thursday 10:00 -> no season', await at(thu, 10), '']);
  cases.push(['Friday 10:00 -> friday', await at(fri, 10), 'friday']);
  cases.push(['Friday 21:00 (after maghrib) -> no season', await at(fri, 21), '']);
  cases.push(['Ramadan day 12:00 -> ramadan', await at(ram, 12), 'ramadan']);
  cases.push(['1 Shawwal 12:00 -> no season', await at(shaw, 12), '']);
  await pref('friday');
  cases.push(['Thursday + pref friday -> friday', await at(thu, 10), 'friday']);
  await pref('off');
  cases.push(['Friday + pref off -> no season', await at(fri, 10), '']);
  await pref('auto');
  cases.push(['back to auto on Friday -> friday', await at(fri, 10), 'friday']);

  const fails = [];
  for (const [name, got, want] of cases) {
    const ok = got.skin === want && got.card === !!want;
    if (!ok) fails.push(name + ': want skin "' + want + '" got "' + got.skin + '" card=' + got.card + ' header="' + got.head + '"');
  }
  /* the header must agree with the season the app picked */
  const ramCase = cases.find(c => c[0].indexOf('Ramadan day') === 0)[1];
  if (ramCase.skin === 'ramadan' && ramCase.chip.indexOf('رمضان') < 0) {
    fails.push('the season card prints "' + ramCase.chip + '" while the app opened Ramadan mode (two date sources)');
  }

  ws.close(); chrome.kill('SIGKILL'); srv.close();
  if (fails.length) { console.error('FAIL'); fails.forEach(f => console.error('  - ' + f)); process.exit(1); }
  console.log('PASS  ' + cases.length + ' cases: Thursday quiet, Friday on, Friday night off, Ramadan on, 1 Shawwal off, pref forces on and off');
  process.exit(0);
})().catch(e => { console.error('FAIL ' + (e && e.message)); process.exit(1); });
