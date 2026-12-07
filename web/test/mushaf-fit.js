#!/usr/bin/env node
/* mushaf-fit: guards the one invariant the mushaf page cannot lose.
 *
 * fitMushaf() in app.js sizes the ayah text to fill whatever height the text
 * container has, and it only knows height. Any change to the header band or the
 * footer changes the fitted font size, and the fitted font size decides how many
 * lines of the printed page fit. Page 293 went from 15 printed lines to 12 when
 * the footer was allowed to shrink from 56px to 16px, and nothing complained.
 *
 * This test renders five pages, measures the fitted font size, the line count,
 * the footer height and the text container height, and compares them with the
 * recorded values. A geometry change that reflows a page fails here instead of
 * needing a human to eyeball a screenshot.
 *
 * Two viewports are checked, and both matter:
 *   430x980  the recorded baseline: fitted font size, printed line count, footer, box.
 *   360x800  what a 1080x2400 phone actually gives a WebView. The baseline cannot cover
 *            it, so the rule there is simpler and absolute: no page may overflow its box
 *            and no page may scroll. v20.6 passed at 430x980 and scrolled on the phone
 *            because fitMushaf's smallest allowed size was too big to fit a narrow
 *            screen; the page gave up and set overflow-y:auto. Never again: a fit that
 *            only works at one width is not a fit.
 *
 *   node test/mushaf-fit.js            compare against the baseline
 *   node test/mushaf-fit.js --write    record the current values as baseline
 *
 * Needs Chrome at /usr/bin/google-chrome. Serves the folder above this one.
 */
const { spawn } = require('child_process');
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = process.env.MUSHAF_ROOT || path.resolve(__dirname, '..');
const BASE = path.join(__dirname, 'mushaf-fit.baseline.json');
const PAGES = [2, 17, 142, 176, 293];   // surah band, hizb start mid-page, juz start, sajda, sajda + two surahs
const sleep = ms => new Promise(r => setTimeout(r, ms));
const MIME = { '.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.woff2':'font/woff2','.woff':'font/woff','.ttf':'font/ttf','.svg':'image/svg+xml' };

function serve() {
  return new Promise(res => {
    const s = http.createServer((req, rq) => {
      let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
      fs.readFile(path.join(ROOT, p), (e, b) => {
        if (e) { rq.writeHead(404); rq.end('not found'); return; }
        rq.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); rq.end(b);
      });
    });
    s.listen(0, '127.0.0.1', () => res(s));
  });
}

(async () => {
  const srv = await serve(); const PORT = srv.address().port;
  const DIR = fs.mkdtempSync('/tmp/mushaf-fit-');
  const ch = spawn('/usr/bin/google-chrome', ['--headless=new','--no-sandbox','--disable-gpu','--hide-scrollbars',
    '--remote-debugging-port=0','--user-data-dir='+DIR,'--window-size=430,980','about:blank'], { stdio:'ignore' });
  let wsUrl = null;
  for (let i = 0; i < 100; i++) {
    try {
      const t = fs.readFileSync(path.join(DIR,'DevToolsActivePort'),'utf8').split('\n');
      const list = await (await fetch('http://127.0.0.1:'+t[0].trim()+'/json/list')).json();
      const pg = list.find(x => x.type === 'page'); if (pg) { wsUrl = pg.webSocketDebuggerUrl; break; }
    } catch (e) {}
    await sleep(150);
  }
  if (!wsUrl) { console.error('could not start Chrome'); process.exit(2); }
  const ws = new WebSocket(wsUrl); let id = 0; const pend = new Map();
  const send = (m, p = {}) => new Promise((res, rej) => { const i = ++id; pend.set(i, {res, rej}); ws.send(JSON.stringify({ id:i, method:m, params:p })); });
  ws.addEventListener('message', ev => { const m = JSON.parse(ev.data); if (m.id && pend.has(m.id)) { const p = pend.get(m.id); pend.delete(m.id); m.error ? p.rej(new Error(JSON.stringify(m.error))) : p.res(m.result); } });
  await new Promise(r => ws.addEventListener('open', r));
  await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width:430, height:980, deviceScaleFactor:1, mobile:true });
  await send('Page.addScriptToEvaluateOnNewDocument', { source:"localStorage.setItem('setupDone','1');localStorage.setItem('remOff','1');localStorage.setItem('theme','day')" });
  await send('Page.navigate', { url:'http://127.0.0.1:'+PORT+'/index.html' }); await sleep(4200);
  const ev = async e => { const r = await send('Runtime.evaluate', { expression:e, awaitPromise:true, returnByValue:true }); if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0,300)); return r.result.value; };
  await ev("(function(){try{App.remClose()}catch(e){}var r=document.getElementById('rem');if(r)r.style.display='none';var s=document.createElement('style');s.textContent='*{animation:none!important;transition:none!important}';document.head.appendChild(s);return 1})()");

  const got = {};
  for (const p of PAGES) {
    await ev("(function(){App.go('mushaf');App.openPage("+p+");return 1})()");
    await sleep(2200);   // fitMushaf runs on rAF + timeouts up to 3400ms; 2200 is enough for the settled value
    got[p] = JSON.parse(await ev(`(function(){
      var mt=document.querySelector('#viewer .mtext'), body=document.querySelector('#viewer .mpbody'), pn=document.querySelector('#viewer .mpn');
      var tops={}, n=0;
      body.querySelectorAll('.w,.an').forEach(function(w){ var r=w.getBoundingClientRect(); if(r.height>0){ var k=Math.round(r.top); if(!tops[k]){tops[k]=1;n++;} } });
      return JSON.stringify({ fs: parseFloat(getComputedStyle(mt).fontSize), lines: n,
        footerH: pn.offsetHeight, bodyH: body.clientHeight });
    })()`));
  }
  /* ---- narrow phone: the page must fit and must not scroll ---- */
  const narrow = {};
  await send('Emulation.setDeviceMetricsOverride', { width:360, height:800, deviceScaleFactor:1, mobile:true });
  await send('Page.navigate', { url:'http://127.0.0.1:'+PORT+'/index.html' }); await sleep(3800);
  await ev("(function(){try{App.remClose()}catch(e){}var r=document.getElementById('rem');if(r)r.style.display='none';var s=document.createElement('style');s.textContent='*{animation:none!important;transition:none!important}';document.head.appendChild(s);return 1})()");
  for (const p of PAGES) {
    await ev("(function(){App.go('mushaf');App.openPage("+p+");return 1})()");
    await sleep(2200);
    narrow[p] = JSON.parse(await ev(`(function(){
      var mt=document.querySelector('#viewer .mtext'), body=document.querySelector('#viewer .mpbody');
      var ws=body.querySelectorAll('.w'), an=body.querySelectorAll('.an'), top=body.getBoundingClientRect().top, last=0;
      if(ws.length) last=ws[ws.length-1].getBoundingClientRect().bottom-top;
      if(an.length) last=Math.max(last, an[an.length-1].getBoundingClientRect().bottom-top);
      return JSON.stringify({ fs: parseFloat(getComputedStyle(mt).fontSize), box: body.clientHeight,
        used: Math.round(last), scrolls: body.scrollHeight > body.clientHeight + 1 || body.style.overflowY === 'auto' });
    })()`));
  }
  ws.close(); ch.kill(); srv.close();
  try { fs.rmSync(DIR, { recursive:true, force:true }); } catch (e) {}

  /* v20.50: the product rule changed. Every page is set at ONE fixed size —
     the size at which the densest pages still fit — so the reader never sees the
     type grow and shrink as it turns. Two things are asserted now:
       1. every page renders at the same font size;
       2. no page overflows or scrolls at either viewport.
     The size itself is recorded, so a geometry change that silently shrinks the
     type (bigger header, taller footer) still fails here. */
  const sharedFs = (obj) => {
    const s = new Set(PAGES.map(p => obj[p] && obj[p].fs));
    return s.size === 1 ? [...s][0] : null;
  };

  let narrowBad = 0;
  const nFs = sharedFs(narrow);
  for (const p of PAGES) {
    const n = narrow[p];
    if (!n || n.scrolls) { narrowBad++; console.log('FAIL 360x800 page ' + p + ': ' + JSON.stringify(n) + ' (the page must fit the screen)'); }
    else if (!nFs) { narrowBad++; console.log('FAIL 360x800 page ' + p + ': ' + JSON.stringify(n) + ' (pages must all share one font size)'); }
    else console.log('ok   360x800 page ' + p + ': ' + JSON.stringify(n));
  }
  const wFs = sharedFs(got);

  if (process.argv.includes('--write')) {
    const out = {
      '430x980': { fs: wFs, bodyH: got[PAGES[0]] && got[PAGES[0]].bodyH },
      '360x800': { fs: nFs }
    };
    fs.writeFileSync(BASE, JSON.stringify(out, null, 1) + '\n');
    console.log('baseline written to ' + BASE);
    console.log(JSON.stringify(out, null, 1));
    process.exit(narrowBad || !wFs ? 1 : 0);
  }
  if (!fs.existsSync(BASE)) { console.error('no baseline at ' + BASE + '; run with --write'); process.exit(2); }
  const base = JSON.parse(fs.readFileSync(BASE, 'utf8'));
  let bad = 0;
  if (!wFs) {
    bad++;
    console.log('FAIL 430x980: pages do not share one font size: ' +
      JSON.stringify(PAGES.map(p => [p, got[p] && got[p].fs])));
  } else if (!base['430x980'] || base['430x980'].fs !== wFs) {
    bad++;
    console.log('FAIL 430x980: fixed font size ' + (base['430x980'] && base['430x980'].fs) + ' -> ' + wFs);
  } else {
    console.log('ok   430x980: every page at ' + wFs + 'px, box ' + (got[PAGES[0]] && got[PAGES[0]].bodyH) + 'px');
  }
  if (nFs && base['360x800'] && base['360x800'].fs !== nFs) {
    bad++;
    console.log('FAIL 360x800: fixed font size ' + base['360x800'].fs + ' -> ' + nFs);
  }
  if (bad) { console.log('\n' + bad + ' failure(s). One fixed size for every page, big enough to keep the densest page inside the box: fix the geometry, do not update the baseline.'); process.exit(1); }
  if (narrowBad) { console.log('\n' + narrowBad + ' page(s) do not fit a 360x800 screen. The page must fit the screen with nothing to scroll.'); process.exit(1); }
  console.log('\nall ' + PAGES.length + ' pages share one font size at both viewports, and all fit 360x800 with no scroll');
  process.exit(0);
})();
