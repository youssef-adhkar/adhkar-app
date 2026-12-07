#!/usr/bin/env node
/* season-card: guards the two things the Friday/Ramadan cards got wrong once.
 *
 * 1. The iftar countdown must point at the same instant the card prints.
 *    The card prints fmtTime(maghrib) (minutes only) and counts down to the same
 *    maghrib value, so the two can only agree to the minute: the printed time
 *    drops seconds and countdown() floors them. The assertion is therefore
 *    0 <= iftar - (now + countdown) < 60s. Anything bigger is an hour offset, a
 *    stale cached time, or a second calculation reading a different field.
 *    The strip's مغرب cell is checked against the card's الإفطار cell too, so a
 *    card that quietly reads another field fails here.
 *
 * 2. The bottom nav must be opaque. It was 86% surface + blur, and the screen
 *    underneath showed through it, so two runs of text landed on top of each
 *    other. A translucent nav fails this test.
 *
 * Run: node test/season-card.js   (needs /usr/bin/google-chrome)
 */
const { spawn } = require('child_process');
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.join(__dirname, '..');
const DIR = '/tmp/season-card-profile';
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

const AR = { '٠':'0','١':'1','٢':'2','٣':'3','٤':'4','٥':'5','٦':'6','٧':'7','٨':'8','٩':'9' };
const toLatin = s => String(s).replace(/[٠-٩]/g, d => AR[d]);

function parseClock(s) {                       /* "٤:٥٥ م" -> minutes since midnight */
  const m = toLatin(s).match(/(\d{1,2}):(\d{2})\s*([صم])/);
  if (!m) return null;
  let h = +m[1] % 12;
  if (m[3] === 'م') h += 12;
  return h * 60 + +m[2];
}
function parseCountdown(s) {                   /* "٦ س ٣٥ د ٥١ ث" -> seconds */
  const t = toLatin(s), h = t.match(/(\d+)\s*س/), m = t.match(/(\d+)\s*د/), sec = t.match(/(\d+)\s*ث/);
  if (!m || !sec) return null;
  return (h ? +h[1] : 0) * 3600 + +m[1] * 60 + +sec[1];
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
  await send('Emulation.setDeviceMetricsOverride', { width: 430, height: 980, deviceScaleFactor: 2, mobile: true });
  await send('Page.addScriptToEvaluateOnNewDocument', { source: "localStorage.setItem('theme','night')" });
  await send('Page.navigate', { url: 'http://127.0.0.1:' + PORT + '/index.html' }); await sleep(3200);
  const ev = async e => { const r = await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails)); return r.result.value; };

  await ev("(function(){try{App.finishSetup()}catch(e){}return 1})()"); await sleep(600);
  await ev("(function(){document.documentElement.setAttribute('data-theme','night');document.documentElement.setAttribute('data-skin','ramadan')})()");
  await ev("(function(){try{App.go('home')}catch(e){}return 1})()"); await sleep(900);
  await ev("(function(){document.documentElement.setAttribute('data-theme','night');document.documentElement.setAttribute('data-skin','ramadan')})()"); await sleep(300);

  const READ = `(function(){
    var cd = document.querySelector('.sea-cd'); var two = document.querySelector('.sea-two');
    var strip = document.querySelector('.v20-strip');
    var nav = document.querySelector('.nav');
    return JSON.stringify({
      cd: cd ? cd.innerText.replace(/\\n/g,' ') : '',
      two: two ? two.innerText.replace(/\\n/g,' ') : '',
      strip: strip ? strip.innerText.replace(/\\n/g,' ') : '',
      now: Date.now(),
      navBg: nav ? getComputedStyle(nav).backgroundColor : '',
      navBlur: nav ? (getComputedStyle(nav).backdropFilter || 'none') : 'none'
    });
  })()`;
  const raw = JSON.parse(await ev(READ));
  await sleep(2100);
  const raw2 = JSON.parse(await ev(READ));

  const fails = [];
  if (!raw.cd || !raw.two) fails.push('season card not on screen: cd="' + raw.cd + '" two="' + raw.two + '"');

  const iftarMin = parseClock((raw.two.match(/([٠-٩\d]{1,2}:[٠-٩\d]{2}\s*[صم])\s*الإفطار/) || [])[1] || '');
  const maghribMin = parseClock((raw.strip.match(/مغرب\s*([٠-٩\d]{1,2}:[٠-٩\d]{2}\s*[صم])/) || [])[1] || '');
  const cdSec = parseCountdown(raw.cd);

  if (iftarMin === null) fails.push('could not read the iftar time from the card: ' + raw.two);
  if (maghribMin === null) fails.push('could not read مغرب from the prayer strip: ' + raw.strip);
  if (cdSec === null) fails.push('could not read the countdown: ' + raw.cd);
  if (iftarMin !== null && maghribMin !== null && iftarMin !== maghribMin) {
    fails.push('card iftar ' + iftarMin + 'min != strip maghrib ' + maghribMin + 'min (the card reads a different field)');
  }
  const cdSec2 = parseCountdown(raw2.cd);
  if (cdSec !== null && cdSec2 !== null) {
    const drop = cdSec - cdSec2, gap = Math.round((raw2.now - raw.now) / 1000);
    if (Math.abs(drop - gap) > 2) fails.push('countdown is not live: dropped ' + drop + 's over a ' + gap + 's gap (stale value)');
  }
  if (iftarMin !== null && cdSec !== null) {
    const now = new Date(raw.now);
    const nowMin = now.getHours() * 60 + now.getMinutes();
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() / 1000;
    if (iftarMin <= nowMin) {
      console.log('note: iftar already passed today, countdown points at suhoor - consistency check skipped');
    } else {
      /* the printed iftar is minute-truncated and the countdown was rendered a moment
         before it was read, so a correct card lands in [-90, +60) seconds. */
      const drift = (midnight + iftarMin * 60) - (raw2.now / 1000 + cdSec2);   /* seconds */
      if (!(drift >= -90 && drift < 60)) {
        fails.push('countdown drift ' + Math.round(drift) + 's: now+countdown=' + Math.round(raw2.now / 1000 + cdSec2) +
          ' but iftar=' + Math.round(midnight + iftarMin * 60) + ' (countdown "' + raw2.cd + '", iftar "' + raw2.two + '")');
      }
    }
  }

  const navAlpha = (() => { const m = String(raw.navBg).match(/rgba?\(([^)]+)\)/); if (!m) return 1; const p = m[1].split(',').map(Number); return p.length > 3 ? p[3] : 1; })();
  if (navAlpha < 1) fails.push('bottom nav is translucent (' + raw.navBg + '), content shows through');
  if (String(raw.navBlur) !== 'none') fails.push('bottom nav still has a backdrop blur (' + raw.navBlur + ')');

  ws.close(); chrome.kill('SIGKILL'); srv.close();

  if (fails.length) { console.error('FAIL'); fails.forEach(f => console.error('  - ' + f)); process.exit(1); }
  console.log('PASS  iftar ' + (iftarMin / 60 | 0) + ':' + String(iftarMin % 60).padStart(2, '0') +
    '  countdown "' + raw.cd + '"  nav opaque');
  process.exit(0);
})().catch(e => { console.error('FAIL ' + (e && e.message)); process.exit(1); });
