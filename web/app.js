(function () {
  'use strict';

  var DATA = window.ADHKAR || [];

  /* v13: lazy data (no 14MB parse at startup) */
  var _LZ = {};
  function lzGet(name, def) {
    if (_LZ[name]) return _LZ[name];
    var txt = null, t0 = Date.now();
    try { if (typeof Android !== 'undefined' && Android && Android.asset) txt = Android.asset(name.toLowerCase() + '.json'); } catch (e) {}
    if (!txt) { try { var x = new XMLHttpRequest(); x.open('GET', 'data/' + name.toLowerCase() + '.json', false); x.send(); txt = x.responseText; } catch (e) {} }
    var v = def; try { if (txt) v = JSON.parse(txt); } catch (e) {}
    if (name === 'HADITH') { for (var i = 0; i < v.length; i++) { if (!v[i].no) v[i].no = i + 1; } }
    _LZ[name] = v; return v;
  }
  function lzReady(name) { return !!_LZ[name]; }
  var _HADM = null, _HADM_N = -1;
  function HAD() {
    var b = lzGet('HADITH', []);
    var x = window.HADITH2;
    if (!x || !x.length) return b;
    if (_HADM && _HADM_N === x.length) return _HADM;
    _HADM = b.concat(x); _HADM_N = x.length;
    return _HADM;
  }
  /* v20.13: مجموعتان كاملتان (البخاري ومسلم) في ملف منفصل بيتحمّل في الخلفية */
  function had2Load() {
    if (window.HADITH2) return;
    var el = document.createElement('script');
    el.src = 'data/hadith2.js'; el.async = true;
    el.onload = function () {
      _HADM = null; _HADM_N = -1;
      try { if (typeof SX !== 'undefined' && SX.rebuild) SX.rebuild('had'); } catch (e) {}
      try { if (S.screen === 'sunnah' || S.screen === 'search') render(); } catch (e) {}
    };
    document.body.appendChild(el);
  }
  setTimeout(had2Load, 2200);
  function QUR() { return lzGet('QURAN', {}); }
  function QLIN() { return lzGet('QLINES', {}); }
  function SUN() { return lzGet('SUNAN', []); }
  function RIY() { return lzGet('RIYAD', { books: [], h: [] }); }
  function lzIdle(fn) { var go = function () { if (document.querySelector('.lock-screen')) return setTimeout(go, 700); try { fn(); } catch (e) {} }; setTimeout(go, 900); }
  /* v19: الملفات التقيلة (غزوات/أربعون/مكتبة) تتحمّل بعد أول رسم بدل ما توقف الفتح */
  var LZFAIL = {};
  /* v20.29: الشاشات اللي بتقرأ ملف بيانات لازم تقول «بتحمّل» أو «تعذّر التحميل» + زرار إعادة،
     مش تفضل على سبينر للأبد ولا تورّي صفر كتب كأن المكتبة فاضية. */
  var LZREADY = {
    books: function () { return !!(window.BOOKS && window.BOOKS.length); },
    ghaz: function () { return !!(window.GHAZ && window.GHAZ.length); },
    naw: function () { return !!(window.NAWAWI && window.NAWAWI.length); }
  };
  var LZSRC = { books: 'books.js', ghaz: 'data/ghazawat.js', naw: 'data/nawawi40.js' };
  var LZNAME = { books: 'المكتبة', ghaz: 'المغازي', naw: 'الأربعين النووية' };
  function lzStatus(which) {
    if (LZREADY[which] && LZREADY[which]()) return 'ok';
    if (LZFAIL[which] || S['_lzSlow_' + which]) return 'fail';
    return 'wait';
  }
  function lzArm(which) {
    if (S['_lzT_' + which]) return;
    S['_lzT_' + which] = 1;
    setTimeout(function () {
      S['_lzT_' + which] = 0;
      if (lzStatus(which) === 'wait') { S['_lzSlow_' + which] = 1; render(); }
    }, 8000);
  }
  function lzCardBody(which) {
    var st = lzStatus(which), nm = LZNAME[which] || '';
    if (st === 'wait') lzArm(which);
    return '<div class="card"><div class="card-head"><h2>' + nm + '</h2></div>' +
      (st === 'fail'
        ? '<div class="muted">تعذّر تحميل ' + nm + '. المحتوى موجود جوه التطبيق، والمشكلة في قراءته هذه المرة.</div>' +
          '<button class="btn btn-primary" style="margin-top:12px" onclick="App.lzRetry(\'' + which + '\')">أعد المحاولة</button>'
        : '<div class="muted">جارٍ التحميل…</div>') +
      '</div>';
  }
  function lzCard(which) { return '<div class="screen">' + lzCardBody(which) + '</div>'; }
  function lzRetry(which) {
    var src = LZSRC[which]; if (!src) return;
    LZFAIL[which] = 0; S['_lzSlow_' + which] = 0; S['_lzT_' + which] = 0;
    try { var old = document.querySelectorAll('script[src*="' + src + '"]'); for (var i = 0; i < old.length; i++) old[i].parentNode.removeChild(old[i]); } catch (e) {}
    lazyData(src, which);
    render();
  }
  function lazyData(src, which) {
    var el = document.createElement('script');
    el.src = src; el.async = true;
    el.onerror = function () {
      LZFAIL[which] = 1;
      /* v20.29: أول ما الملف يفشل، الشاشة تعرض «تعذّر التحميل» فورًا بدل ما تستنى المهلة */
      try { render(); } catch (e) {}
    };
    el.onload = function () {
      if (which === 'ghaz') GHAZ = window.GHAZ || GHAZ;
      if (which === 'naw') NAWAWI = window.NAWAWI || NAWAWI;
      try {
        if (which === 'ghaz' && (S.screen === 'home' || S.screen === 'sunnah')) render();
        else if (which === 'naw' && (S.screen === 'nawawi' || S.screen === 'home')) render();
        else if (which === 'books' && (S.screen === 'books' || S.screen === 'lib')) render();
        else if (which === 'mw' && S.screen === 'mawsuah') render();
      } catch (e) {}
    };
    document.body.appendChild(el);
  }
  var SURAHS = window.SURAHS || [];
  var SEERAH = window.SEERAH || [];
  var GHAZ = window.GHAZ || [];
  var SEERAH2 = window.SEERAH2 || [];
  var DUAS = window.DUAS || {};
  var NAWAWI = window.NAWAWI || [];
  var NAMES99 = window.NAMES99 || [];
  var NAMES = ['الفجر', 'الشروق', 'الظهر', 'العصر', 'المغرب', 'العشاء'];
  var KEYS = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];
  var LAT = 30.0444, LON = 31.2357, FAJR_A = 19.5, ISHA_A = 17.5, RS_A = 0.833;
  var WIRD_EPOCH = Date.UTC(2026, 11, 4) / 86400000;
  var WIRD_TOTAL = 603;
  var MEM_TOP = 604, MEM_COUNT = 23;
  function wirdPerDay() { var n = parseInt(load('wirdSize', '15'), 10); return (n >= 5 && n <= 100) ? n : 15; }
  function memPerDay() { var n = parseInt(load('memPerDay', '1'), 10); return (n >= 1 && n <= 5) ? n : 1; }
  function wirdBlocks() { var n = parseInt(load('wirdX_' + dayKey(), '0'), 10); return (n >= 0 && n <= 8) ? n : 0; }
  var CAT_ICON = { morning: 'sun', evening: 'dusk', sleep: 'moon', afterprayer: 'mosque' };
  var LOCS = [
    ['القاهرة', 30.0444, 31.2357, 'Africa/Cairo'], ['الجيزة', 30.0131, 31.2089, 'Africa/Cairo'],
    ['الإسكندرية', 31.2001, 29.9187, 'Africa/Cairo'], ['المنصورة', 31.0409, 31.3785, 'Africa/Cairo'],
    ['طنطا', 30.7865, 31.0004, 'Africa/Cairo'], ['الزقازيق', 30.5877, 31.5020, 'Africa/Cairo'],
    ['بنها', 30.4660, 31.1837, 'Africa/Cairo'], ['دمياط', 31.4165, 31.8133, 'Africa/Cairo'],
    ['بورسعيد', 31.2653, 32.3019, 'Africa/Cairo'], ['الإسماعيلية', 30.5965, 32.2715, 'Africa/Cairo'],
    ['السويس', 29.9668, 32.5498, 'Africa/Cairo'], ['الفيوم', 29.3084, 30.8428, 'Africa/Cairo'],
    ['بني سويف', 29.0661, 31.0994, 'Africa/Cairo'], ['المنيا', 28.1099, 30.7503, 'Africa/Cairo'],
    ['أسيوط', 27.1809, 31.1837, 'Africa/Cairo'], ['سوهاج', 26.5591, 31.6957, 'Africa/Cairo'],
    ['قنا', 26.1551, 32.7160, 'Africa/Cairo'], ['الأقصر', 25.6872, 32.6396, 'Africa/Cairo'],
    ['أسوان', 24.0889, 32.8998, 'Africa/Cairo'], ['الغردقة', 27.2579, 33.8116, 'Africa/Cairo'],
    ['شرم الشيخ', 27.9158, 34.3300, 'Africa/Cairo'], ['مرسى مطروح', 31.3543, 27.2373, 'Africa/Cairo'],
    ['العلمين', 30.8400, 28.9550, 'Africa/Cairo'], ['مكة المكرمة', 21.4225, 39.8262, 'Asia/Riyadh'],
    ['المدينة المنورة', 24.4672, 39.6111, 'Asia/Riyadh'], ['الرياض', 24.7136, 46.6753, 'Asia/Riyadh'],
    ['جدة', 21.4858, 39.1925, 'Asia/Riyadh'], ['دبي', 25.2048, 55.2708, 'Asia/Dubai'],
    ['الدوحة', 25.2854, 51.5310, 'Asia/Qatar'], ['الكويت', 29.3759, 47.9774, 'Asia/Kuwait'],
    ['المنامة', 26.2285, 50.5860, 'Asia/Bahrain'], ['مسقط', 23.5880, 58.3829, 'Asia/Muscat'],
    ['عمّان', 31.9454, 35.9284, 'Asia/Amman'], ['القدس', 31.7683, 35.2137, 'Asia/Jerusalem'],
    ['بيروت', 33.8938, 35.5018, 'Asia/Beirut'], ['دمشق', 33.5138, 36.2765, 'Asia/Damascus'],
    ['بغداد', 33.3152, 44.3661, 'Asia/Baghdad'], ['الخرطوم', 15.5007, 32.5599, 'Africa/Khartoum'],
    ['تونس', 36.8065, 10.1815, 'Africa/Tunis'], ['الجزائر', 36.7538, 3.0588, 'Africa/Algiers'],
    ['الدار البيضاء', 33.5731, -7.5898, 'Africa/Casablanca'], ['طرابلس', 32.8872, 13.1913, 'Africa/Tripoli'],
    ['إستانبول', 41.0082, 28.9784, 'Europe/Istanbul'], ['لندن', 51.5074, -0.1278, 'Europe/London'],
    ['باريس', 48.8566, 2.3522, 'Europe/Paris'], ['برلين', 52.5200, 13.4050, 'Europe/Berlin'],
    ['نيويورك', 40.7128, -74.0060, 'America/New_York'], ['تورونتو', 43.6532, -79.3832, 'America/Toronto']
  ];
  var LOC = { name: 'القاهرة', lat: 30.0444, lon: 31.2357, tz: 'Africa/Cairo' };

  function $(s, r) { return (r || document).querySelector(s); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ar(n) {
    var L = '0123456789', d = '٠١٢٣٤٥٦٧٨٩', o = '', t = String(n);
    for (var i = 0; i < t.length; i++) { var c = L.indexOf(t.charAt(i)); o += c >= 0 ? d.charAt(c) : t.charAt(i); }
    return o;
  }

  /* ---- central digit normalisation: every Latin digit in UI text becomes Arabic-Indic ---- */
  function arabize(root) {
    try {
      if (!root || !root.nodeType) return;
      var skip = /^(https?:|mailto:|tel:)|@|\.(com|net|org|json|apk|mp3)$/i;
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: function (n) {
          if (!/[0-9]/.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
          var p = n.parentNode;
          if (!p) return NodeFilter.FILTER_REJECT;
          var tag = p.nodeName;
          if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'INPUT' || tag === 'TEXTAREA') return NodeFilter.FILTER_REJECT;
          if (p.closest && p.closest('[data-lat]')) return NodeFilter.FILTER_REJECT;
          var t = n.nodeValue.trim();
          if (skip.test(t)) return NodeFilter.FILTER_REJECT;
          /* a pure-ASCII token that carries letters is an identifier, url or code: leave it */
          if (/^[A-Za-z0-9._:\/%,+\- ]+$/.test(t) && /[A-Za-z]/.test(t)) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      }, false);
      var n, list = [];
      while ((n = w.nextNode())) list.push(n);
      for (var i = 0; i < list.length; i++) list[i].nodeValue = ar(list[i].nodeValue);
    } catch (e) {}
  }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  /* ---------------- storage ---------------- */
  function native() { return (typeof Android !== 'undefined' && Android) ? Android : null; }
  function load(k, d) {
    var n = native();
    if (n) { try { var v = n.state(k, d); if (v !== null && v !== undefined && v !== '') return v; } catch (e) {} }
    try { var w = localStorage.getItem(k); return w === null ? d : w; } catch (e) { return d; }
  }
  function store(k, v) {
    var n = native();
    if (n) { try { n.save(k, v); } catch (e) {} }
    try { localStorage.setItem(k, v); } catch (e) {}
  }
  function loadJSON(k, d) { try { var o = JSON.parse(load(k, '')); return (o === null || o === undefined) ? d : o; } catch (e) { return d; } }

  /* ---------------- prayer math ---------------- */
  function dsin(d) { return Math.sin(d * Math.PI / 180); }
  function dcos(d) { return Math.cos(d * Math.PI / 180); }
  function dtan(d) { return Math.tan(d * Math.PI / 180); }
  function fix(a, b) { a = a - b * Math.floor(a / b); return a < 0 ? a + b : a; }
  function julian(y, m, d) {
    if (m <= 2) { y -= 1; m += 12; }
    var a = Math.floor(y / 100), b = 2 - a + Math.floor(a / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + b - 1524.5;
  }
  function sunPos(jd) {
    var D = jd - 2451545.0;
    var g = fix(357.529 + 0.98560028 * D, 360);
    var q = fix(280.459 + 0.98564736 * D, 360);
    var L = fix(q + 1.915 * dsin(g) + 0.020 * dsin(2 * g), 360);
    var e = 23.439 - 0.00000036 * D;
    var RA = fix(Math.atan2(dcos(e) * dsin(L), dcos(L)) * 180 / Math.PI / 15, 24);
    return { decl: Math.asin(dsin(e) * dsin(L)) * 180 / Math.PI, eqt: q / 15 - RA };
  }
  function midDay(jd, t) { return fix(12 - sunPos(jd + t).eqt, 24); }
  function sunAngleTime(jd, angle, t, before) {
    var decl = sunPos(jd + t).decl;
    var noon = midDay(jd, t);
    var arg = (-dsin(angle) - dsin(decl) * dsin(LAT)) / (dcos(decl) * dcos(LAT));
    if (arg > 1) arg = 1; if (arg < -1) arg = -1;
    var t2 = Math.acos(arg) * 180 / Math.PI / 15;
    return noon + (before ? -t2 : t2);
  }
  function asrTime(jd, t) {
    var decl = sunPos(jd + t).decl;
    var angle = -(Math.atan(1 / (1 + dtan(Math.abs(LAT - decl)))) * 180 / Math.PI);
    return sunAngleTime(jd, angle, t, false);
  }
  function computeTimes(off) {
    var now = new Date();
    var base = new Date(now.getFullYear(), now.getMonth(), now.getDate() + (off || 0));
    var y = base.getFullYear(), m = base.getMonth() + 1, dd = base.getDate();
    var start = new Date(y, m - 1, dd, 0, 0, 0, 0).getTime();
    var tzH = -new Date(start).getTimezoneOffset() / 60;
    var jd = julian(y, m, dd) - LON / 360;
    var t = [5, 6, 12, 13, 18, 18];
    for (var it = 0; it < 2; it++) {
      var p = [t[0] / 24, t[1] / 24, t[2] / 24, t[3] / 24, t[4] / 24, t[5] / 24];
      t = [sunAngleTime(jd, FAJR_A, p[0], true), sunAngleTime(jd, RS_A, p[1], true),
           midDay(jd, p[2]), asrTime(jd, p[3]),
           sunAngleTime(jd, RS_A, p[4], false), sunAngleTime(jd, ISHA_A, p[5], false)];
    }
    var out = {};
    // round to the nearest minute so the fallback matches the native engine and the published table
    for (var i = 0; i < 6; i++) out[KEYS[i]] = start + Math.round((t[i] + tzH - LON / 15) * 3600000 / 60000) * 60000;
    out.names = NAMES;
    return out;
  }
  /* مصدر واحد لمواقيت اليوم: بتتحسب مرة واحدة لكل يوم، والجسر الأصلي هو المدخل لو موجود،
     والحساب المحلي هو البديل. الشريط والكارت والعدّاد والنسبة كلهم بيقروا من نفس الكائن،
     فمستحيل يختلفوا مهما كانت طريقة الحساب. */
  var _DAYT = {};
  function dayTimes(off) {
    off = off || 0;
    var key = dayKey() + '|' + off;
    if (_DAYT[key]) return _DAYT[key];
    var v = null, n = native(), i;
    if (n) { try { v = JSON.parse(n.prayerTimes(off)); } catch (e) { v = null; } }
    if (!v || typeof v[KEYS[0]] !== 'number' || typeof v[KEYS[2]] !== 'number') v = computeTimes(off);
    for (i = 0; i < 6; i++) { if (typeof v[KEYS[i]] !== 'number') { v = computeTimes(off); break; } }
    _DAYT[key] = v;
    return v;
  }
  function times(off) { return dayTimes(off); }
  function nextPrayer() {
    var now = Date.now(), t = dayTimes(0), i;
    for (i = 0; i < 6; i++) if (t[KEYS[i]] > now) return { idx: i, ts: t[KEYS[i]], name: NAMES[i] };
    var t2 = dayTimes(1);
    return { idx: 0, ts: t2.fajr, name: NAMES[0] };
  }

  /* ---------------- dates ---------------- */
  function dayKey() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function dayNo() { var d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000); }
  function fmtTime(ms) {
    try {
      var d = new Date(ms), hh = d.getHours(), mm = d.getMinutes();
      var h12 = hh % 12; if (h12 === 0) h12 = 12;
      return ar(h12) + ':' + ar(mm < 10 ? '0' + mm : mm) + ' ' + (hh < 12 ? 'ص' : 'م');
    } catch (e) { return ''; }
  }
  function dgWrap(t){ return String(t).replace(/([\u0660-\u0669])/g,'<span class="dg">$1</span>'); }
  /* the big prayer time is ONE text run on purpose: wrapping each digit in its own
     inline-block span made the order depend on markup instead of on the bidi
     algorithm, and this is the number he looks at every time he opens the app. */
  function heroT(t){ var m=String(t).split(' '); return '<span class="hap">'+(m[1]||'')+'</span> '+m[0]; }
  function hijri() {
    try {
      var t = new Date().toLocaleDateString('ar-SA-u-ca-islamic-umalqura-nu-latn', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
      return ar(t.replace('،', ''));
    }
    catch (e) { return ''; }
  }
  function countdown(ts) {
    var s = Math.max(0, Math.floor((ts - Date.now()) / 1000));
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    return (h > 0 ? h + ' س ' : '') + m + ' د ' + pad(sec) + ' ث';
  }

  /* ---------------- wird / hifz ---------------- */
  /* v20.44: الورد بقى بموضع محفوظ لكل واحد، مش محسوب من تاريخ ثابت. الموضع بيتقدّم
     بس لما الورد يخلص؛ لو ما خلصش بيفضل مكانه بكره. */
  function wirdCursor() {
    var v = parseInt(load('wirdCursor', ''), 10);
    return (isFinite(v) && v >= 0 && v < WIRD_TOTAL) ? v : -1;
  }
  function wirdDayCount(day) {
    var a = loadJSON('wird_' + day, []);
    return Array.isArray(a) ? a.length : 0;
  }
  function wirdWhyLine() {
    var mv = load('wirdMoved', '');
    if (mv === '1') return 'الورد اتقدّم لأن ورد اليوم اللي فات خلص.';
    if (mv === '0') return 'الورد واقف مكانه لأن ورد اليوم اللي فات ما خلصش.';
    if (mv === 'reset') return 'الورد بدأ من أول صفحة مرة واحدة، وكل ما اخترته بقي كما هو.';
    return 'لسه مفيش تقديم — الموضع بيتقدّم أول ما تخلص ورد اليوم.';
  }
  /* v20.45: مرة واحدة على كل جهاز — موضع الورد يرجع كأنه تركيب جديد.
     بيتغيّر موضع الورد وتتبّع أيامه فقط؛ الإعدادات والقارئ والأذكار والصلاة
     وعدّاد القراءة كلها ما بتتمسش. */
  function wirdMigrateOnce() {
    if (load('wirdMig45', '') === '1') return;
    var hadBefore = wirdCursor() >= 0;
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i) || '';
        if (/^wird_\d{4}-\d{2}-\d{2}$/.test(k)) { hadBefore = 1; break; }
      }
    } catch (e) {}
    var kill = [];
    try {
      for (var i2 = 0; i2 < localStorage.length; i2++) {
        var k2 = localStorage.key(i2) || '';
        if (/^wird_\d{4}-\d{2}-\d{2}$/.test(k2)) kill.push(k2);
      }
    } catch (e3) {}
    store('wirdCursor', '0');
    store('wirdSeed', 'fresh');
    store('wirdEvalDay', dayKey());
    store('wirdEvalDone', '0');
    store('wirdEvalN', '0');
    /* صفحات الأيام المتعلّمة مقروءة تتمسح كمان، عشان الكارت ما يفضلش يقول
       «٢/١٥» على صفحات مش في الورد الجديد. */
    for (var j = 0; j < kill.length; j++) { try { localStorage.removeItem(kill[j]); } catch (e4) {} }
    store('wirdMoved', hadBefore ? 'reset' : 'new');
    store('wirdMig45', '1');
  }
  /* بيتنادى مرة واحدة في كل تشغيل، قبل أي حساب للورد */
  function wirdAdvance() {
    wirdMigrateOnce();
    var today = dayKey(), cur = wirdCursor();
    if (cur < 0) {
      store('wirdCursor', '0');
      store('wirdSeed', 'fresh');
      store('wirdEvalDay', today);
      store('wirdEvalDone', '0');
      store('wirdMoved', 'new');
      return;
    }
    var last = load('wirdEvalDay', '');
    if (!last) { store('wirdEvalDay', today); store('wirdEvalDone', '0'); return; }
    if (last === today) return;
    var cnt = wirdDayCount(last), per = wirdPerDay();
    var n = parseInt(load('wirdEvalN', '0'), 10);
    if (!(n > 0)) n = cnt;
    if (!(n > 0)) n = per;
    var done = (load('wirdEvalDone', '0') === '1') || cnt >= per;
    if (done) {
      cur = (cur + n) % WIRD_TOTAL;
      store('wirdCursor', String(cur));
    }
    store('wirdEvalDay', today);
    store('wirdEvalDone', '0');
    store('wirdMoved', done ? '1' : '0');
  }
  var _wirdAdv = 0;
  function wirdBase() {
    if (!_wirdAdv) { _wirdAdv = 1; try { wirdAdvance(); } catch (e) {} }
    var cur = wirdCursor();
    if (cur < 0) cur = 0;
    return ((cur % WIRD_TOTAL) + WIRD_TOTAL) % WIRD_TOTAL;
  }
  function wirdTarget() { return Math.min(WIRD_TOTAL, wirdPerDay() * (1 + wirdBlocks())); }
  function wirdPages() {
    var b = wirdBase(), out = [], n = wirdTarget();
    for (var i = 0; i < n; i++) out.push(2 + ((b + i) % WIRD_TOTAL));
    return out;
  }
  function memPages() {
    var k = ((dayNo() - WIRD_EPOCH) % MEM_COUNT + MEM_COUNT) % MEM_COUNT, out = [];
    for (var i = 0; i < memPerDay(); i++) out.push(MEM_TOP - ((k + i) % MEM_COUNT));
    return out;
  }
  function memPage() { return memPages()[0]; }
  function memAllDone() { var ps = memPages(), d = loadJSON('memList_' + dayKey(), []); for (var i = 0; i < ps.length; i++) if (d.indexOf(ps[i]) < 0) return false; return true; }
  /* a page image that will not load falls back to the text view instead of a broken page */
  var IMGF = {};
  function imgFail(p) {
    try {
      if (!IMGF[p]) {
        IMGF[p] = 1;
        if (pageAyahs(p).length > 0) { showViewer(); return; }
      }
      var vb = $('#vBody');
      if (vb) vb.innerHTML = '<div class="mpage"><div class="muted" style="padding:32px 18px;text-align:center;line-height:1.9">صفحة ' + ar(p) + ' غير متاحة على هذا الجهاز.<br>حدّث التطبيق ثم حاول مرة أخرى.</div></div>';
    } catch (e) {}
  }

  /* v20.2: decode the neighbouring pages ahead of time so a flip is instant */
  var PF = {}, PFK = [];
  function pagePrefetch(p) {
    return;   /* v20.5: nothing to prefetch, the Quran is text */
    try {
      if (!(p >= 1 && p <= 604)) return;
      if (PF[p]) return;
      var im = new Image();
      try { im.decoding = 'async'; } catch (e) {}
      im.src = imgPath(p);
      PF[p] = im; PFK.push(p);
      if (im.decode) { try { im.decode().then(function () {}).catch(function () {}); } catch (e) {} }
      while (PFK.length > 2) { var k = PFK.shift(); try { delete PF[k]; } catch (e) {} }
    } catch (e) {}
  }
  /* keys the Java side reads as boolean must be written as boolean, never as a string */
  function loadBool(k, def) {
    try { if (window.Android && Android.getBool) return !!Android.getBool(k, !!def); } catch (e) {}
    return load(k, def ? '1' : '0') === '1';
  }
  function storeBool(k, v) {
    try { if (window.Android && Android.setBool) { Android.setBool(k, !!v); return; } } catch (e) {}
    store(k, v ? '1' : '0');
  }
  function imgPath(p) { return ''; }   /* v20.5: page images are gone */
  /* a page shown as its opening words, since there is no page image any more */
  /* v20.7: this used to print the first six words of the page in a white box, which
     is what a reader sees as an empty white card with a sliver of text. It now lays
     out the whole page the way a printed page is set, and fitTiles() sizes it so the
     text fills the tile. */
  function pgTile(p) {
    var arr = pageAyahs(p), t = '', i;
    for (i = 0; i < arr.length; i++) {
      var a = arr[i], tx = String(a[2] || '');
      if (a[1] === 1 && a[0] !== 1 && a[0] !== 9) tx = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ' + tx;
      t += (t ? ' ' : '') + esc(tx) + '<i class="pt-an">' + ar(a[1]) + '</i>';
    }
    return '<div class="ptile" data-pt="' + p + '"><div class="ptile-tx">' + t + '</div><b>' + ar(p) + '</b></div>';
  }
  function fitTiles() {
    var ts = document.querySelectorAll('#main .ptile .ptile-tx');
    for (var i = 0; i < ts.length; i++) {
      var tx = ts[i], h = tx.clientHeight;
      if (h < 20) continue;
      var lo = 9, hi = 18, best = lo, k, mid;
      for (k = 0; k < 10; k++) {
        mid = (lo + hi) / 2;
        tx.style.fontSize = mid.toFixed(2) + 'px';
        if (tx.scrollHeight <= h) { best = mid; lo = mid; } else { hi = mid; }
      }
      tx.style.fontSize = Math.max(9, Math.floor(best * 2) / 2) + 'px';
    }
  }
  function fitTilesSoon() {
    requestAnimationFrame(fitTiles);
    setTimeout(fitTiles, 160);
    try { if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitTiles); } catch (e) {}
  }
  function wirdDone() { var a = loadJSON('wird_' + dayKey(), []); return Array.isArray(a) ? a : []; }
  function toggleWird(p) {
    var a = wirdDone(), i = a.indexOf(p);
    if (i >= 0) a.splice(i, 1); else a.push(p);
    store('wird_' + dayKey(), JSON.stringify(a));
    /* v20.44: بنسجّل إن ورد النهاردة خلص في نفس اللحظة، عشان بكره يعرف يتقدّم */
    if (a.length >= wirdTarget()) { store('wirdEvalDone', '1'); store('wirdEvalN', String(wirdPages().length)); }
    return a.indexOf(p) >= 0;
  }
  function memDone() { return memAllDone(); }
  function setMemDone(v) {
    var ps = memPages();
    store('memList_' + dayKey(), JSON.stringify(v ? ps : []));
    store('mem_' + dayKey(), v ? '1' : '0');
  }
  function toggleMemPage(p) {
    var d = loadJSON('memList_' + dayKey(), []);
    if (!Array.isArray(d)) d = [];
    var i = d.indexOf(p);
    if (i >= 0) d.splice(i, 1); else d.push(p);
    store('memList_' + dayKey(), JSON.stringify(d));
    return d.indexOf(p) >= 0;
  }

  /* ---------------- adhkar progress ---------------- */
  function catProgress(ci) {
    var cat = DATA[ci];
    if (!cat) return { d: dayKey(), i: 0, c: 1, skip: [] };
    var o = loadJSON('adh_' + cat.id, null);
    if (o && o.d === dayKey() && typeof o.i === 'number' && o.i >= 0 && o.i <= cat.items.length) {
      if (typeof o.c !== 'number' || o.c < 0) o.c = (cat.items[o.i] || { count: 1 }).count;
      if (!Array.isArray(o.skip)) o.skip = [];
      return o;
    }
    return { d: dayKey(), i: 0, c: cat.items[0].count, skip: [] };
  }
  function saveProgress(ci, o) { var cat = DATA[ci]; if (cat) store('adh_' + cat.id, JSON.stringify(o)); }
  function catDoneCount(ci) { var p = catProgress(ci); return Math.min(p.i, DATA[ci].items.length); }

  /* ---------------- streak ---------------- */
  function streak() {
    var s = loadJSON('streak', { last: '', n: 0 });
    if (typeof s.n !== 'number') s = { last: '', n: 0 };
    return s;
  }
  function bumpStreak() {
    var s = streak(), today = dayKey();
    if (s.last === today) return s;
    var y = new Date(); y.setDate(y.getDate() - 1);
    var yk = y.getFullYear() + '-' + pad(y.getMonth() + 1) + '-' + pad(y.getDate());
    s.n = (s.last === yk) ? s.n + 1 : 1;
    s.last = today;
    store('streak', JSON.stringify(s));
    return s;
  }

  /* ---------------- theme ---------------- */
  function themePref() { return load('theme', 'auto'); }
  function resolveTheme() {
    var p = themePref();
    if (p === 'day' || p === 'night' || p === 'amoled') return p;
    var now = Date.now(), t = null;
    try { t = times(0); } catch (e) {}
    if (t && t.fajr && t.isha) return (now >= t.fajr - 1800000 && now < t.isha) ? 'day' : 'night';
    var h = new Date().getHours();
    return (h >= 6 && h < 18) ? 'day' : 'night';
  }
  function applyTheme() {
    var t = resolveTheme();
    document.documentElement.setAttribute('data-theme', t);
    var sk = seasonNow();
    if (sk) document.documentElement.setAttribute('data-skin', sk);
    else document.documentElement.removeAttribute('data-skin');
    var ic = $('#themeIcon');
    if (ic) {
      ic.innerHTML = t === 'day'
        ? '<path d="M20.7 14.3A8.5 8.5 0 019.7 3.3a9 9 0 1011 11z"/>'
        : '<path d="M12 18a6 6 0 100-12 6 6 0 000 12zm0-16a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm0 18a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM2 12a1 1 0 011-1h1a1 1 0 110 2H3a1 1 0 01-1-1zm18 0a1 1 0 011-1h1a1 1 0 110 2h-1a1 1 0 01-1-1zM4.9 4.9a1 1 0 011.4 0l.7.7a1 1 0 11-1.4 1.4l-.7-.7a1 1 0 010-1.4zm12.1 12.1a1 1 0 011.4 0l.7.7a1 1 0 11-1.4 1.4l-.7-.7a1 1 0 010-1.4zM19.1 4.9a1 1 0 010 1.4l-.7.7a1 1 0 11-1.4-1.4l.7-.7a1 1 0 011.4 0zM7 17a1 1 0 010 1.4l-.7.7a1 1 0 11-1.4-1.4l.7-.7A1 1 0 017 17z"/>';
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'day' ? '#F6F0E3' : (t === 'amoled' ? '#000000' : '#080F1B'));
  }

  /* ---------------- svg helpers ---------------- */
  function ringSVG(pct, size, stroke, color, track) {
    var r = (size - stroke) / 2, c = 2 * Math.PI * r;
    var off = c * (1 - Math.max(0, Math.min(1, pct)));
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">' +
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="' + (track || 'var(--ring-track)') + '" stroke-width="' + stroke + '"/>' +
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="' + color + '" stroke-width="' + stroke +
      '" stroke-linecap="round" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) +
      '" style="transition:stroke-dashoffset .7s cubic-bezier(.22,.61,.36,1)"/></svg>';
  }
  var ICONS = {
    tap: '<path d="M12 2.2c-.9 0-1.6.7-1.6 1.6v6.4l-1.1-1.3c-.6-.7-1.6-.8-2.3-.2-.7.5-.8 1.5-.3 2.2l3.4 4.5c.5.7 1.3 1.1 2.2 1.1h3.9c1.5 0 2.7-1.2 2.7-2.7v-3.2c0-.9-.7-1.6-1.6-1.6-.4 0-.8.2-1.1.4V9c0-.9-.7-1.6-1.6-1.6-.4 0-.8.2-1.1.4V3.8c0-.9-.7-1.6-1.5-1.6z"/>',
    compass: '<path fill-rule="evenodd" d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 2.2a7.8 7.8 0 110 15.6 7.8 7.8 0 010-15.6zM16.6 7.4l-2.2 6.2-6.2 2.2 2.2-6.2zM12 10.8a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4z"/>',
    calendar: '<path fill-rule="evenodd" d="M7 2h2v2h6V2h2v2h3v18H4V4h3zM6 10v10h12V10zm0-4v2h12V6z"/>',
    search: '<path fill-rule="evenodd" d="M10.5 3a7.5 7.5 0 015.9 12.1l4.9 4.9-1.4 1.4-4.9-4.9A7.5 7.5 0 1110.5 3zm0 2a5.5 5.5 0 100 11 5.5 5.5 0 000-11z"/>',
    phones: '<path d="M12 3a9 9 0 00-9 9v7a2 2 0 002 2h2v-8H5v-1a7 7 0 0114 0v1h-2v8h2a2 2 0 002-2v-7a9 9 0 00-9-9z"/>',
    bookmark: '<path d="M6 2h12v20l-6-4.5L6 22z"/>',
    cap: '<path d="M12 3L1 9l11 6 9-4.9V17h2V9zM5 13.2v4L12 21l7-3.8v-4L12 17z"/>',
    crescent: '<path d="M13.5 2.6a9.6 9.6 0 100 18.8 10.6 10.6 0 01-2.2-18.2 9.5 9.5 0 012.2-.6z"/><path d="M19 3.5l1 2.1 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3z"/>',
    list: '<path d="M4 5h16v2H4zm0 6h16v2H4zm0 6h10v2H4z"/>',
    flag: '<path d="M5 2h2v20H5zm3 1h11l-2.5 4.5L19 12H8z"/>',
    lock: '<path fill-rule="evenodd" d="M12 2a5 5 0 00-5 5v3H5v12h14V10h-2V7a5 5 0 00-5-5zm0 2a3 3 0 013 3v3H9V7a3 3 0 013-3z"/>',
    chart: '<path d="M4 20V10h4v10zm6 0V4h4v16zm6 0v-7h4v7z"/>',
    quote: '<path d="M4 6h7v7H8c0 2 1 3 3 3v2c-4 0-7-2-7-6zm9 0h7v7h-3c0 2 1 3 3 3v2c-4 0-7-2-7-6z"/>',
    arrow: '<path d="M4 12h12.5l-4.2-4.2 1.4-1.4L20 12l-6.3 5.6-1.4-1.4L16.5 12H4z"/>',
    home: '<path d="M12 3.2l8.2 6.6V21h-6v-6h-4.4v6h-6V9.8z"/>',
    beads: '<path d="M12 3a9 9 0 100 18 9 9 0 000-18zm0 2.4a6.6 6.6 0 110 13.2 6.6 6.6 0 010-13.2zm0 3.1a3.5 3.5 0 100 7 3.5 3.5 0 000-7z"/>',
    book: '<path d="M4 4.6c2.6-1.1 5.2-1.1 8 .4 2.8-1.5 5.4-1.5 8-.4v14c-2.6-1.1-5.2-1.1-8 .4-2.8-1.5-5.4-1.5-8-.4z"/>',
    gear: '<path d="M12 8.4a3.6 3.6 0 100 7.2 3.6 3.6 0 000-7.2zm9 3.6c0 .6-.06 1.2-.16 1.76l2 1.5-1.9 3.3-2.3-.9c-.9.74-1.94 1.3-3.08 1.62L15.2 22h-3.8l-.36-2.4c-1.14-.32-2.18-.88-3.08-1.62l-2.3.9-1.9-3.3 2-1.5A8.9 8.9 0 013 12c0-.6.06-1.2.16-1.76l-2-1.5 1.9-3.3 2.3.9c.9-.74 1.94-1.3 3.08-1.62L9.2 2h3.8l.36 2.4c1.14.32 2.18.88 3.08 1.62l2.3-.9 1.9 3.3-2 1.5c.1.56.16 1.16.16 1.76z"/>',
    sun: '<path d="M12 17.4a5.4 5.4 0 100-10.8 5.4 5.4 0 000 10.8zM12 1l1.4 3.1h-2.8zM12 23l-1.4-3.1h2.8zM1 12l3.1-1.4v2.8zM23 12l-3.1 1.4v-2.8zM4.2 4.2l3.3 1.1-1.4 1.4zM19.8 19.8l-3.3-1.1 1.4-1.4zM19.8 4.2l-1.1 3.3-1.4-1.4zM4.2 19.8l1.1-3.3 1.4 1.4z"/>',
    dusk: '<path d="M3 18h18v2H3zm9-14a6 6 0 016 6H6a6 6 0 016-6zm-1-3h2v2.2h-2zm8.5 5.1l-1.5 1.5-1.4-1.4 1.5-1.5zM6.4 6.2L5 7.7 3.5 6.2 5 4.8z"/>',
    moon: '<path d="M15.5 2.6a9.6 9.6 0 100 18.8 10.6 10.6 0 01-2.2-18.2 9.5 9.5 0 012.2-.6z"/>',
    mosque: '<path d="M12 2l1.8 2.6c1.6 1 2.6 2.5 2.6 4.2H7.6c0-1.7 1-3.2 2.6-4.2zM5 10h14v3H5zm-2 5h18v7h-6v-4h-6v4H3z"/>',
    check: '<path d="M9.6 16.8l-4.4-4.4 1.7-1.7 2.7 2.7 6.9-6.9 1.7 1.7z"/>',
    flame: '<path d="M12 2c3 4 6 6.4 6 10a6 6 0 01-12 0c0-1.7.7-3 1.8-4.3.4 1.2 1.1 2 2 2.4C9.4 7.7 10.4 4.8 12 2z"/>',
    chevR: '<path d="M9 4.6l7 7.4-7 7.4-1.7-1.6 5.4-5.8-5.4-5.8z"/>',
    chevL: '<path d="M15 4.6l-7 7.4 7 7.4 1.7-1.6-5.4-5.8 5.4-5.8z"/>',
    drop: '<path d="M12 2.4c3.4 4.1 6 7.5 6 10.4a6 6 0 01-12 0c0-2.9 2.6-6.3 6-10.4z"/>',
    cup: '<path d="M5 3h11a4 4 0 010 8h-1v2h3v2H4v-2h3V3zm2 2v6h4V5H7z"/>',
    leaf: '<path d="M20 3c-8 0-14 4.6-14 11 0 2 .6 3.7 1.7 5.1L4 23l2 1.4 3-4.4c1.3.6 2.6.9 4 .9 6.4 0 7-8.9 7-17.9z"/>',
    coins: '<path d="M12 3c-4.4 0-8 1.6-8 3.5S7.6 10 12 10s8-1.6 8-3.5S16.4 3 12 3zm-8 6.5v3C4 14.4 7.6 16 12 16s8-1.6 8-3.5v-3C18.2 11 15.3 12 12 12s-6.2-1-8-2.5zm0 5v3C4 19.4 7.6 21 12 21s8-1.6 8-3.5v-3C18.2 16 15.3 17 12 17s-6.2-1-8-2.5z"/>',
    heart: '<path d="M12 21s-8-4.9-8-10.2A4.8 4.8 0 0112 7a4.8 4.8 0 018 3.8C20 16.1 12 21 12 21z"/>',
    star: '<path d="M12 2l3.1 6.3L22 9.3l-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
    shield: '<path d="M12 2l8 3v7c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10V5z"/>'
  };
  function icon(name, size) {
    return '<svg viewBox="0 0 24 24" width="' + (size || 22) + '" height="' + (size || 22) + '" fill="currentColor" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }

  /* ---------------- state ---------------- */
  var S = { screen: 'home', cat: 0, viewer: null, viewerList: [], viewerIdx: 0 };

  function toast(msg) {
    var t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(t._h);
    t._h = setTimeout(function () { t.classList.remove('on'); }, 1900);
  }
  function buzz(ms) { try { if (navigator.vibrate) navigator.vibrate(ms || 12); } catch (e) {} }

  /* ---------------- nav ---------------- */
  function renderNav() {
    var items = [['home', 'الرئيسية', 'home'], ['adhkar', 'الأذكار', 'beads'], ['mushaf', 'المصحف', 'book'], ['sunnah', 'السنة', 'mosque'], ['settings', 'الإعدادات', 'gear']];
    var h = '';
    for (var i = 0; i < items.length; i++) {
      h += '<button class="' + (S.screen === items[i][0] ? 'on' : '') + '" onclick="App.go(\'' + items[i][0] + '\')">' +
           icon(items[i][2], 21) + '<span>' + items[i][1] + '</span></button>';
    }
    $('#nav').innerHTML = h;
  }

  var _io = null;
  function revealSweep() {
    var main = $('#main');
    if (!main) return;
    var mb = main.getBoundingClientRect();
    var els = main.querySelectorAll('.rev:not(.in)');
    if (!els.length) return;
    var hit = [];
    // read every rect first, then write once: avoids a forced layout per element
    for (var i = 0; i < els.length; i++) {
      var r = els[i].getBoundingClientRect();
      if (r.top < mb.bottom + 120 && r.bottom > mb.top - 200) hit.push(els[i]);
    }
    for (var j = 0; j < hit.length; j++) hit[j].classList.add('in');
  }
  function afterRender() {
    /* v20.5: card entry animations are gone. They forced a rect sweep (two timers), an
       IntersectionObserver and 14 staggered animations on every tab switch; the user asked
       for speed over motion. All that is left is making sure nothing stays hidden. */
    var main = $('#main');
    if (!main) return;
    var rev = main.querySelectorAll('.rev:not(.in)');
    for (var q0 = 0; q0 < rev.length; q0++) rev[q0].classList.add('in');
    return;
    var main2 = main;
    if (/[?&]norev/.test(location.search || '')) {
      var all = main.querySelectorAll('.rev');
      for (var z = 0; z < all.length; z++) all[z].classList.add('in');
      return;
    }
    var kids = main.querySelectorAll('.screen > .card, .screen > .hcard');
    for (var i = 0; i < kids.length; i++) {
      if (kids[i].classList.contains('rev')) continue;
      kids[i].classList.add('rev');
      if (i < 14) kids[i].style.animationDelay = (i * 0.04).toFixed(2) + 's';
    }
    var els = main.querySelectorAll('.rev:not(.in)');
    if (!('IntersectionObserver' in window)) { for (var j = 0; j < els.length; j++) els[j].classList.add('in'); return; }
    if (!_io) _io = new IntersectionObserver(function (es) {
      for (var k = 0; k < es.length; k++) if (es[k].isIntersecting) { es[k].target.classList.add('in'); _io.unobserve(es[k].target); }
    }, { root: main, rootMargin: '0px 0px -30px 0px', threshold: 0.04 });
    for (var q = 0; q < els.length; q++) _io.observe(els[q]);
    setTimeout(revealSweep, 80);
    setTimeout(revealSweep, 600);
  }

  function render() {
    /* v20.27: the ayah sheet (#asheet) is created once inside #viewer and only ever
       hidden by class, so it survived navigation, kept occupying layout and left a
       void under the adhkar card. Tear it down on every render that is not the mushaf. */
    try { if (S.screen !== 'mushaf') { var _sh = document.getElementById('asheet'); if (_sh && _sh.parentNode) _sh.parentNode.removeChild(_sh); if (S.sel) S.sel = null; } } catch (e0) {}
    renderNav();
    applyTheme();
    if (S.screen === 'home') renderHome();
    else if (S.screen === 'adhkar') renderAdhkar();
    else if (S.screen === 'mushaf') renderMushaf();
    else if (S.screen === 'sunnah') renderSunnah();
    else if (S.screen === 'tasbih') renderTasbih();
    else if (S.screen === 'qibla') renderQibla();
    else if (S.screen === 'friday') renderFriday();
    else if (S.screen === 'ramadan') renderRamadan();
    else if (S.screen === 'search') renderSearch();
    else if (S.screen === 'setup') renderSetup();
    else if (S.screen === 'stats') renderStats();
    else if (S.screen === 'duas') renderDuas();
    else if (S.screen === 'cal') renderCal();
    else if (S.screen === 'mtimes') renderMonthTimes();
    else if (S.screen === 'khatma') renderKhatma();
    else if (S.screen === 'coach') renderCoach();
    else if (S.screen === 'prophets') renderProphets();
    else if (S.screen === 'sec') renderSec();
    else if (S.screen === 'riyad') renderRiyad();
    else if (S.screen === 'audio') renderAudio();
    else if (S.screen === 'hifz') { if (HZ.test) renderHzTest(); else renderHifz(); }
    else if (S.screen === 'qsearch') renderQSearch();
    else if (S.screen === 'nawawi') renderNawawi();
    else if (S.screen === 'names') renderNames();
    else if (S.screen === 'mawaqif') renderMawaqif();
    else if (S.screen === 'mawsuah') renderMawsuah();
    else renderSettings();
    var m = $('#main');
    if (m) {
      m.scrollTop = 0;
      m.className = (S.screen === 'adhkar') ? 'has-dock' : '';
      m.setAttribute('data-sc', S.screen || 'home');
      /* v20.8: the recitation bar does not belong on the adhkar screen. It sat over the
         dhikr card and read as something left behind. The recitation keeps playing and
         the media notification keeps the controls. */
      document.body.classList.toggle('on-adh', S.screen === 'adhkar');
    }
    /* v20.5: no arabize pass here — the MutationObserver above already arabizes whatever is
       added to the DOM, so walking the fresh screen again was the same work twice. */
    afterRender();
  }

  /* ---------------- home ---------------- */
  function adhkarOfDay() {
    var all = [];
    for (var c = 0; c < DATA.length; c++) for (var i = 0; i < DATA[c].items.length; i++) {
      var it = DATA[c].items[i];
      if (it.count <= 1 && it.text.length > 60 && it.text.length < 260) all.push({ t: it.text, cat: DATA[c].title });
    }
    if (!all.length) return null;
    return all[Math.abs(dayNo()) % all.length];
  }

  /* ---- daily adhkar ring ---- */
  function dhikrRingHTML() {
    var daily = ['morning', 'evening', 'sleep'];
    var done = 0, total = 0, rows = '', k, cat, d, n, pc;
    for (k = 0; k < DATA.length; k++) {
      cat = DATA[k];
      if (daily.indexOf(cat.id) < 0) continue;
      done += catDoneCount(k); total += cat.items.length;
    }
    if (!total) return '';
    var extraRows = '';
    for (k = 0; k < DATA.length; k++) {
      cat = DATA[k];
      d = catDoneCount(k); n = cat.items.length;
      pc = n ? Math.round(d / n * 100) : 0;
      var _row = '<div class="dr-row" onclick="App.goCat(' + k + ')">' +
        '<div class="dr-n">' + esc(cat.title.replace('أذكار ', '')) + '</div>' +
        '<div class="dr-bar"><i style="width:' + pc + '%"></i></div>' +
        '<div class="dr-c">' + ar(d) + ' من ' + ar(n) + '</div></div>';
      if (daily.indexOf(cat.id) < 0) extraRows += _row; else rows += _row;
    }
    var pct = done / total, pcs = Math.round(pct * 100);
    var night = (function () { var t = resolveTheme(); return t === 'night' || t === 'amoled'; })();
    var cMain = night ? '#D6B25E' : '#0B4A3A';
    var cTrack = night ? 'rgba(214,178,94,.18)' : 'rgba(11,74,58,.12)';
    return '<div class="card"><div class="card-head"><h2>حلقة أذكار اليوم</h2>' +
      (pcs >= 100 ? '<span class="chip-count">خلصت</span>' : '') + '</div>' +
      '<div class="dr-head">' +
      '<div class="dr-ring">' + ringSVG(pct, 116, 9, cMain, cTrack) +
      '<div class="lbl">' + (pcs === 0 ? '<span class="lp lp0"><b>ابدأ</b></span>' : '<span class="lp"><b>' + ar(pcs) + '</b><i>٪</i></span>') + '</div></div>' +
      '<div class="dr-cap">' + (pct >= 1 ? 'خلصت أذكار اليوم كلها. تقبّل الله.' : 'خلّصت ' + ar(done) + ' من ' + ar(total) + ' ذكر') + '</div>' +
      '</div>' +
      '<div class="dr-rows">' + rows + '</div>' +
      (extraRows ? '<div class="dr-sep"><span>خارج الحلقة</span></div><div class="dr-rows dr-rows-x">' + extraRows + '</div>' : '') +
      '<div class="muted" style="margin:10px 4px 0">تكتمل الحلقة بإنهاء أذكار الصباح والمساء والنوم. أذكار «بعد الصلاة» خارج الحساب لأنها تتكرر خمس مرات في اليوم.</div></div>';
  }

  function faidaTodayHTML() {
    var list = [];
    for (var i = 0; i < NAWAWI.length; i++) { if (NAWAWI[i] && NAWAWI[i].text && NAWAWI[i].sharh) list.push(NAWAWI[i]); }
    if (!list.length) return '';
    var x = list[dayNo() % list.length];
    var t = String(x.text || '').replace(/\s+/g, ' ').trim();
    if (t.length > 300) t = t.slice(0, 300).replace(/\s+\S*$/, '') + '…';
    return '<div class="card faida-today"><div class="card-head"><h2>فائدة اليوم</h2>' +
      '<span class="chip-count">الأربعون النووية</span></div>' +
      '<div class="ft-text">' + esc(t) + '</div>' +
      '<div class="ft-src">الشرح: ' + esc(x.sharhBy || 'الدرر السنية — الموسوعة الحديثية') + '</div>' +
      '<button class="btn btn-ghost" style="margin-top:10px" onclick="App.go(\'nawawi\')">افتح الحديث وشرحه</button></div>';
  }

  function renderHome() {
    diagAuto();
    var t = times(0), np = nextPrayer();
    var pills = '';
    for (var i = 0; i < 6; i++) {
      var _ft = String(fmtTime(t[KEYS[i]])).split(' ');
      pills += '<div class="tp' + (i === np.idx ? ' now' : '') + '"><div class="n">' + NAMES[i] + '</div><div class="t"><span class="d">' + _ft[0] + '</span><span class="ap">' + (_ft[1] || '') + '</span></div></div>';
    }
    var prevTs = 0;
    for (var j = np.idx - 1; j >= 0; j--) { if (t[KEYS[j]] && t[KEYS[j]] <= Date.now()) { prevTs = t[KEYS[j]]; break; } }
    if (!prevTs) { var ty = times(-1); prevTs = ty.isha; }
    var span = Math.max(1, np.ts - prevTs), pct = Math.max(0, Math.min(1, (Date.now() - prevTs) / span));

    var h = '';
    var bead = '';
    for (var bi = 0; bi < 6; bi++) {
      var _bt = String(fmtTime(t[KEYS[bi]])).split(' ');
      bead += '<div class="v20-bead' + (bi === np.idx ? ' now' : '') + '"><i></i><b>' + NAMES[bi].replace('ال', '') + '</b><span class="tm"><span class="d">' + dgWrap(_bt[0]) + '</span><span class="ap">' + (_bt[1] || '') + '</span></span></div>';
    }
    h += '<div class="v20-hero">' +
      '<div class="v20-arch"></div>' +
      '<div class="v20-hero-in">' +
      '<div class="v20-hlbl">الصلاة القادمة</div>' +
      '<div class="v20-hname">' + np.name + '</div>' +
      '<div class="v20-htime">' + heroT(fmtTime(np.ts)) + '</div>' +
      '<div class="v20-hcd">' + icon('moon', 13) + ' باقي <b id="cd">' + countdown(np.ts) + '</b></div>' +
      '</div>' +
      '<div class="v20-med">' + ringSVG(pct, 92, 5, 'var(--gold2)', 'rgba(255,255,255,.16)') +
      '<span class="v20-mp">' + ar(Math.round(pct * 100)) + '<i>%</i></span></div>' +
      '<div class="v20-strip">' + bead + '</div>' +
      ((t && t.imsak && t.lastThird) ? '<div class="v20-night">' + icon('moon', 12) +
        '<span>الإمساك ' + fmtTime(t.imsak) + '</span><i>·</i><span>الثلث الأخير ' + fmtTime(t.lastThird) + '</span></div>' : '') +
      '</div>';
    /* v20.43: لما التنبيهات الدقيقة تكون مقفولة، النظام بيأجّل الأذان لوقت تاني
       والتطبيق كان بيسكت عن ده. السطر ده بيقول له النتيجة قبل ما تحصل، والزرار
       بيفتح إذن التنبيهات الدقيقة نفسه. */
    var _ps = permState();
    if (_ps && _ps.exact === false) {
      h += '<div class="card v20-warn"><div class="muted">التنبيهات الدقيقة مش مفعّلة، فالأذان ممكن يتأخر عن وقته لأن النظام بيأجّله.</div>' +
        '<div class="btn-row" style="margin-top:8px"><button class="btn btn-ghost" onclick="App.askPerm(\'exact\')">فعّل التنبيهات الدقيقة</button></div></div>';
    }
    h += seasonCard();
    h += '<div class="v20-quick">' +
      '<button class="v20-q" onclick="App.go(\'mushaf\')">' + icon('book', 22) + '<span>المصحف</span></button>' +
      '<button class="v20-q" onclick="App.go(\'tasbih\')">' + icon('beads', 22) + '<span>السبحة</span></button>' +
      '<button class="v20-q" onclick="App.go(\'qibla\')">' + icon('compass', 22) + '<span>القبلة</span></button>' +
      '<button class="v20-q" onclick="App.go(\'khatma\')">' + icon('star', 22) + '<span>الختمة</span></button>' +
      '</div>';

    h += dhikrRingHTML();

    h += faidaTodayHTML();

    h += '<div class="card"><div class="card-head"><h2>مواقيت اليوم</h2><button class="btn btn-ghost sm" style="width:auto;flex:0 0 auto;padding:6px 14px" onclick="App.go(\'mtimes\')">جدول الشهر</button></div>' +
      '<div class="times-row">' + pills + '</div>' +
      '<div class="muted" style="margin-top:10px">محسوبة على الجهاز بدون إنترنت (الهيئة المصرية العامة للمساحة).</div></div>';

    var rings = '';
    for (var c = 0; c < DATA.length; c++) {
      var total = DATA[c].items.length, done = catDoneCount(c);
      var p = total ? done / total : 0;
      rings += '<div class="ring-item" onclick="App.goCat(' + c + ')">' +
        '<div class="ring">' + ringSVG(p, 72, 5, 'var(--gold)') +
        '<div class="val">' + ar(done) + '/' + ar(total) + '</div></div>' +
        '<div class="cap">' + DATA[c].title.replace('أذكار ', '') + '</div></div>';
    }
    var wd = wirdDone().length;
    rings += '<div class="ring-item" role="button" aria-label="ورد القرآن" onclick="App.go(\'mushaf\')"><div class="ring">' + ringSVG(wd / wirdTarget(), 72, 5, 'var(--brand2)') +
      '<div class="val">' + ar(wd) + '/' + ar(wirdTarget()) + '</div></div><div class="cap">ورد القرآن</div></div>';
    rings += '<div class="ring-item" role="button" aria-label="ورد القرآن" onclick="App.go(\'mushaf\')"><div class="ring">' + ringSVG(memDone() ? 1 : 0, 72, 5, 'var(--brand2)') +
      '<div class="val">' + (memDone() ? '✓' : ar('0/1')) + '</div></div><div class="cap">صفحة الحفظ</div></div>';

    var st = streak();
    h += '<div class="card"><div class="card-head"><h2>تقدّم اليوم</h2>' +
      '<div class="streak">' + icon('flame', 15) + '<b>' + (st.n || 0) + '</b> يوم متتابع</div></div>' +
      '<div class="rings">' + rings + '</div></div>';

    h += smartCardHTML();
    function tl(g, n, ic) { return '<button class="tool" onclick="App.go(\'' + g + '\')">' + icon(ic, 22) + '<span>' + n + '</span></button>'; }
    var T1 = [['tasbih','المسبحة','beads'],['khatma','الختمة','check'],['audio','القرّاء','phones'],['hifz','وضع الحفظ','bookmark'],
      ['qsearch','بحث القرآن','quote'],['coach','مدرّب الحفظ','cap'],['qibla','القبلة','compass'],['friday','الجمعة','mosque'],
      ['ramadan','رمضان','crescent'],['cal','التقويم','calendar'],['prophets','الأنبياء','leaf'],['nawawi','الأربعون','list'],
      ['riyad','رياض الصالحين','book'],['names','الأسماء','star'],['duas','أدعية','heart'],['mawaqif','المواقف','flag'],
      ['stats','إنجازاتي','chart'],['sec','سجل الدخول','lock'],['search','بحث','search'],['mawsuah','الموسوعة','quote']];
    h += '<div class="card"><div class="card-head"><h2>الأدوات</h2><span class="chip-count">' + ar(T1.length) + ' أداة</span></div><div class="tools tools-lg">';
    for (var ti = 0; ti < T1.length; ti++) h += tl(T1[ti][0], T1[ti][1], T1[ti][2]);
    h += '</div></div>';
    h += prayerLogHTML();
    h += rawatibHTML();
    var lib = '';
    if (GHAZ.length) {
      var gz = GHAZ[Math.abs(dayNo()) % GHAZ.length];
      lib += '<button class="librow" onclick="App.sunTab(3)"><span class="libt">غزوة اليوم<em>' + esc(gz.y) + '</em></span>' +
        '<b>' + esc(gz.n) + '</b><span class="libx">' + esc(gz.x.length > 120 ? gz.x.slice(0, 120) + '…' : gz.x) + '</span></button>';
    }
    var dz = adhkarOfDay();
    if (dz) {
      lib += '<button class="librow" onclick="App.go(\'adhkar\')"><span class="libt">ذكر اليوم<em>' + esc(dz.cat) + '</em></span>' +
        '<b class="libq">' + esc(dz.t) + '</b></button>';
    }
    if (SEERAH.length) {
      var se = SEERAH[Math.abs(dayNo()) % SEERAH.length];
      lib += '<button class="librow" onclick="App.go(\'sec\')"><span class="libt">من السيرة<em>' + esc(se.y) + '</em></span>' +
        '<b>' + esc(se.t) + '</b><span class="libx">' + esc(se.x.length > 110 ? se.x.slice(0, 110) + '…' : se.x) + '</span></button>';
    }
    if (lib) h += '<div class="card"><div class="card-head"><h2>من المكتبة</h2><span class="chip-count">كل يوم جديد</span></div>' + lib + '</div>';
    if (!lzReady('HADITH')) { h += '<div class="card"><div class="card-head"><h2>حديث اليوم</h2></div><div class="muted">جارٍ التحميل…</div></div>'; if (!S._hl) { S._hl = 1; lzIdle(function () { HAD(); if (S.screen === 'home') render(); }); } }
    else if (HAD().length) {
      var hd = HAD()[Math.abs(dayNo()) % HAD().length];
      h += '<div class="card"><div class="card-head"><h2>حديث اليوم</h2><span class="chip-count">' + esc(hd.grade || '') + '</span></div>' +
        '<div class="adh-text" style="font-size:1.02rem;line-height:1.95;margin:0">' + esc(hd.text) + '</div>' +
        '<div class="muted" style="margin-top:10px">' + esc(hd.ref || '') + '</div></div>';
    }
    $('#main').innerHTML = '<div class="screen">' + diagHomeCard() + h + '</div>';
    var row = $('.times-row'), nowPill = $('.tp.now');
    if (row && nowPill) {
      var rr = row.getBoundingClientRect(), pp = nowPill.getBoundingClientRect();
      var delta = (pp.left + pp.width / 2) - (rr.left + rr.width / 2);
      row.scrollLeft += delta;
    }
    startClock(np.ts);
  }

  var clockTimer = null;
  function isFriday() { return new Date().getDay() === 5; }

  function prayerLogHTML() {
    var out = '<div class="card"><div class="card-head"><h2>سجل الصلوات</h2><span class="chip-count">٧ أيام</span></div><div class="plog">';
    var names = ['الفجر', 'الظهر', 'العصر', 'المغرب', 'العشاء'];
    var idxs = [0, 2, 3, 4, 5];
    var d0 = new Date();
    for (var d = 6; d >= 0; d--) {
      var dd = new Date(d0.getTime() - d * 86400000);
      var k = dd.getFullYear() + '-' + pad(dd.getMonth() + 1) + '-' + pad(dd.getDate());
      var dots = '', n = 0;
      for (var i = 0; i < 5; i++) {
        var on = load('prayed_' + k + '_' + idxs[i], '') === '1';
        if (on) n++;
        dots += '<span class="pl-dot' + (on ? ' on' : '') + '" title="' + names[i] + '"></span>';
      }
      out += '<div class="pl-row"><span class="pl-day">' + (d === 0 ? 'اليوم' : d === 1 ? 'أمس' : ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'][dd.getDay()]) + '</span>' +
        '<span class="pl-dots">' + dots + '</span><span class="pl-n">' + ar(n) + '/٥</span></div>';
    }
    return out + '</div><div class="muted" style="margin:10px 4px 0">تُسجَّل الصلاة عند الضغط على «صليت» في تنبيه ما بعد الصلاة.</div></div>';
  }

  function startClock(ts) {
    if (clockTimer) clearInterval(clockTimer);
    clockTimer = setInterval(function () {
      var c = $('#cd'), sea = document.querySelector('.sea-cdn[data-ts]');
      if (!c && !sea) { clearInterval(clockTimer); clockTimer = null; return; }
      /* v20.32: العدّاد في بطاقة الموسم كان بيتحسب مرة واحدة وقت الرسم ويقف.
         بقى بيتحدّث مع ساعة الصلاة كل ثانية، وبنفس الأرقام العربية. */
      if (c) c.textContent = ar(countdown(ts));
      if (sea) sea.textContent = ar(countdown(Number(sea.getAttribute('data-ts'))));
    }, 1000);
  }

  /* ---------------- adhkar ---------------- */
  function renderAdhkar() {
    var ci = S.cat, cat = DATA[ci];
    if (!cat) { $('#main').innerHTML = '<div class="card">لا توجد بيانات.</div>'; return; }
    var seg = '';
    for (var i = 0; i < DATA.length; i++) {
      seg += '<button class="' + (i === ci ? 'on' : '') + '" onclick="App.goCat(' + i + ')">' + DATA[i].title.replace('أذكار ', '') + '</button>';
    }
    var pr = catProgress(ci), items = cat.items, n = items.length;

    var h = '<div class="seg">' + seg + '<span class="ind"></span></div>';
    if (S.ppName && cat.id === 'afterprayer') {
      h = '<div class="pp-banner"><div class="pp-ic">' + icon('mosque', 20) + '</div>' +
        '<div><b>صلّيت ' + esc(S.ppName) + ' — تقبّل الله</b><div class="pp-sub">سجّلنا الصلاة في سجل الصلوات، وهذه أذكار ما بعد الصلاة كما وردت.</div></div></div>' + h;
    }

    if (pr.i >= n) {
      var dua = DUAS[cat.id] || '';
      h += '<div class="card finish">' + sparks() +
        '<div class="halo">' + icon('check', 44) + '</div>' +
        '<h3>تمّت ' + cat.title + ' بحمد الله</h3>' +
        '<div class="muted">تقبّل الله منك. أكملت ' + n + ' ذكرًا اليوم.</div>' +
        (dua ? '<div class="dua"><div class="dua-lbl">دعاء بعد الأذكار</div>' +
          '<div class="dua-text">' + esc(dua) + '</div>' +
          '<button class="btn btn-ghost" style="margin-top:12px" onclick="App.amin()">آمين</button></div>' : '') +
        '<div class="btn-row"><button class="btn btn-ghost" onclick="App.restartCat(' + ci + ')">إعادة</button>' +
        '<button class="btn btn-primary" onclick="App.go(\'home\')">الرئيسية</button></div></div>';
      $('#main').innerHTML = '<div class="screen">' + h + '</div>';
      askDua('adhkar_' + cat.id);
      return;
    }

    var it = items[pr.i];
    var total = Math.max(1, it.count || 1);
    var dock = '';
    if (total > 1) {
      dock = '<div class="dock">' +
        '<button class="side" onclick="App.prev()" aria-label="السابق">' + icon('chevR', 20) + '</button>' +
        '<div class="grow"><button class="counter' + (pr.c <= 0 ? ' done' : '') + '" onclick="App.tap()" aria-label="' + (pr.c > 0 ? 'اضغط للعد' : 'تم') + '">' +
        '<div class="disc">' +
        '<div class="num">' + (pr.c > 0 ? pr.c : '✓') + '</div>' +
        '<div class="cap">' + (pr.c > 0 ? 'اضغط' : 'تم') + '</div></div></button></div>' +
        '<button class="side" onclick="App.next()" aria-label="التالي">' + icon('chevL', 20) + '</button></div>';
    } else {
      dock = '<div class="dock">' +
        '<button class="side" onclick="App.prev()" aria-label="السابق">' + icon('chevR', 20) + '</button>' +
        '<div class="grow"><button class="btn btn-primary" onclick="App.tap()">' + (pr.c <= 0 ? 'تمّ ✓ — التالي' : 'قرأته ✓') + '</button></div>' +
        '<button class="side" onclick="App.next()" aria-label="التالي">' + icon('chevL', 20) + '</button></div>';
    }

    h += '<div class="adh-meta"><span>' + ar(pr.i + 1) + ' من ' + ar(n) + '</span><span>' + (it.count_note ? 'التكرار: ' + esc(it.count_note) : '') + '</span></div>' +
      '<div class="adh-scroll"><div class="adh-card">' +
      '<div class="basmala">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم</div>' +
      '<div class="adh-text">' + esc(it.text) + '</div>' +
      (it.refBook ? '<div class="adh-src">المصدر: ' + esc(it.refBook) + (it.refNo ? ' — ' + esc(it.refNo) : '') + (it.refGrade ? ' (' + esc(it.refGrade) + ')' : '') + '</div>' : '') +
      (it.note ? '<div class="adh-note"><b>فضل الذكر:</b> ' + esc(it.note) + '</div>' : '') +
      '<div class="dots">' + dots(n, pr.i) + '</div>' +
      '</div></div>' + dock;

    $('#main').innerHTML = '<div class="screen adh-screen">' + h + '</div>';
    fitAdhkarSoon();
  }

  /* v20.7: the adhkar screen is one screen. The dhikr takes every pixel between the
     header and the button, and the type grows to fill it. It is never made smaller
     than the 1.24rem it has always had: if a long dhikr still does not fit, that one
     card scrolls, but that is now the exception instead of the rule. */
  function fitAdhkar() {
    var card = document.querySelector('.adh-screen .adh-card');
    if (!card) return;
    var tx = card.querySelector('.adh-text');
    var sc = document.querySelector('.adh-screen .adh-scroll');
    if (!tx || !sc) return;
    /* always measure from the filling state, so a second pass is not thrown off by
       the overflow fallback the first pass may have set */
    card.style.flex = '';
    sc.style.overflowY = 'hidden';
    var cs = getComputedStyle(card);
    var inner = card.clientHeight - (parseFloat(cs.paddingTop) || 0) - (parseFloat(cs.paddingBottom) || 0);
    var others = 0, i;
    for (i = 0; i < card.children.length; i++) {
      var ch = card.children[i];
      if (ch === tx) continue;
      var r = ch.getBoundingClientRect(), s2 = getComputedStyle(ch);
      others += r.height + (parseFloat(s2.marginTop) || 0) + (parseFloat(s2.marginBottom) || 0);
    }
    var avail = Math.max(40, inner - others - 14);
    var prevFlex = tx.style.flex;
    tx.style.flex = '0 0 auto';
    var lo = 1.24, hi = 1.9, best = lo, k, mid;
    for (k = 0; k < 10; k++) {
      mid = (lo + hi) / 2;
      tx.style.fontSize = mid.toFixed(3) + 'rem';
      if (tx.scrollHeight <= avail) { best = mid; lo = mid; } else { hi = mid; }
    }
    tx.style.fontSize = best.toFixed(2) + 'rem';
    tx.style.flex = prevFlex || '';
    if (tx.scrollHeight > avail + 2) {
      /* v20.27: the first pass stopped at the 1.24rem floor, and the old fallback then
         let the card grow past the visible area, so its own edge, the source line and
         the note were cut at the fold and the dhikr looked broken. A second pass now
         goes below the floor until the whole dhikr fits: nothing severed, nothing to
         scroll, and the dock does not move. */
      var lo2 = 0.82, hi2 = best, b2 = null;
      for (k = 0; k < 8; k++) {
        mid = (lo2 + hi2) / 2;
        tx.style.fontSize = mid.toFixed(3) + 'rem';
        if (tx.scrollHeight <= avail) { b2 = mid; lo2 = mid; } else { hi2 = mid; }
      }
      if (b2) {
        tx.style.fontSize = b2.toFixed(2) + 'rem';
        sc.style.overflowY = 'hidden';
      } else {
        /* still too long at the smallest size we will print: keep the card frame whole
           and scroll the dhikr inside it rather than growing the card past the fold */
        tx.style.fontSize = '0.82rem';
        card.style.flex = '1 1 auto';
        tx.style.flex = '0 1 auto';
        tx.style.minHeight = '0';
        tx.style.overflowY = 'auto';
        tx.style.overscrollBehavior = 'contain';
        sc.style.overflowY = 'hidden';
      }
    }
  }
  function fitAdhkarSoon() {
    requestAnimationFrame(fitAdhkar);
    setTimeout(fitAdhkar, 140);
    try { if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAdhkar); } catch (e) {}
  }

  function positionSeg() {
    var segs = document.querySelectorAll('.seg');
    for (var s = 0; s < segs.length; s++) {
      var on = segs[s].querySelector('button.on'), ind = segs[s].querySelector('.ind');
      if (!on || !ind) continue;
      var a = on.getBoundingClientRect(), b = segs[s].getBoundingClientRect();
      if (!a.width) continue;
      ind.style.width = a.width + 'px';
      ind.style.left = (a.left - b.left) + 'px';
    }
  }
  var segRO = null;
  function watchSegs() {
    positionSeg();
    requestAnimationFrame(positionSeg);
    setTimeout(positionSeg, 120);
    if (typeof ResizeObserver === 'undefined') return;
    if (segRO) { try { segRO.disconnect(); } catch (e) {} }
    segRO = new ResizeObserver(function () { positionSeg(); });
    var segs = document.querySelectorAll('.seg');
    for (var i = 0; i < segs.length; i++) segRO.observe(segs[i]);
  }

  function dots(n, cur) {
    var h = '';
    for (var i = 0; i < n; i++) {
      h += '<i class="' + (i === cur ? 'cur' : (i < cur ? 'on' : '')) + '"></i>';
    }
    return h;
  }
  function sparks() {
    var h = '';
    for (var i = 0; i < 12; i++) {
      var a = (i / 12) * Math.PI * 2, d = 60 + (i % 3) * 22;
      h += '<span class="spark" style="left:50%;top:38%;--dx:' + Math.round(Math.cos(a) * d) + 'px;--dy:' + Math.round(Math.sin(a) * d) +
           'px;animation-delay:' + (i * 40) + 'ms"></span>';
    }
    return h;
  }

  function paintCounter(pr, total) {
    var c = $('.counter');
    if (!c) return;
    var num = c.querySelector('.num'), cap = c.querySelector('.cap');
    if (num) num.textContent = (pr.c > 0 ? pr.c : '✓');
    if (cap) cap.textContent = (pr.c > 0 ? 'اضغط' : 'تم');
    var svg = c.querySelector('svg'), circ = svg ? svg.querySelectorAll('circle') : null;
    if (circ && circ.length > 1) {
      var size = 96, stroke = 5, r = (size - stroke) / 2, len = 2 * Math.PI * r;
      var pct = Math.max(0, Math.min(1, pr.c / Math.max(1, total)));
      circ[1].setAttribute('stroke-dashoffset', (len * (1 - pct)).toFixed(1));
    }
    c.classList.remove('pulse');
    void c.offsetWidth;
    c.classList.add('pulse');
    setTimeout(function () { c.classList.remove('pulse'); }, 340);
  }

  function tap() {
    var ci = S.cat, cat = DATA[ci], pr = catProgress(ci);
    if (pr.i >= cat.items.length) return;
    var it = cat.items[pr.i], total = Math.max(1, it.count || 1);
    var startI = pr.i;
    buzz(10);
    if (pr.c > 0) pr.c -= 1;
    if (pr.c > 0 && pr.i === startI) { saveProgress(ci, pr); paintCounter(pr, total); return; }
    if (pr.c <= 0) {
      pr.skip = (pr.skip || []).filter(function (x) { return x !== pr.i; });
      pr.i += 1;
      pr.c = pr.i < cat.items.length ? Math.max(1, cat.items[pr.i].count || 1) : 0;
      if (pr.i >= cat.items.length) {
        if (pr.skip && pr.skip.length) {
          var back = pr.skip[0];
          pr.i = back;
          pr.c = Math.max(1, cat.items[back].count || 1);
          pr.skip = pr.skip.slice(1);
          saveProgress(ci, pr);
          render();
          toast('عدنا بك إلى الذكر الذي توقفت عنده: ' + (back + 1));
          return;
        }
        if (cat.id === 'morning') bumpStreak();
        buzz([14, 40, 14]);
        logAct('adhkar_' + cat.id);
        celebrate('تمّت أذكار ' + cat.title + ' — تقبّل الله');
        if (cat.id === 'morning' || cat.id === 'evening' || cat.id === 'afterprayer') setTimeout(tasbihPrompt, 1800);
      }
    }
    saveProgress(ci, pr);
    render();
    scrollAdhTop();
    var c = $('.counter');
    if (c && pr.c > 0) { c.classList.add('pulse'); setTimeout(function () { c.classList.remove('pulse'); }, 340); }
  }

  function askDua(key) {
    var k = 'dua_' + key + '_' + dayKey();
    if (load(k, '') === '1') return;
    var m = $('#duaModal');
    if (!m) return;
    m._key = k;
    m.classList.add('on');
  }
  function closeDua() {
    var m = $('#duaModal');
    if (!m) return;
    if (m._key) store(m._key, '1');
    m.classList.remove('on');
    m._key = null;
    buzz(12);
  }

  function scrollAdhTop() {
    var a = document.querySelector('.adh-scroll');
    if (a) a.scrollTop = 0;
    var m = $('#main');
    if (m) m.scrollTop = 0;
  }

  function next() {
    var ci = S.cat, cat = DATA[ci], pr = catProgress(ci);
    if (pr.i < cat.items.length) {
      if (pr.c > 0 && (pr.skip || []).indexOf(pr.i) < 0) { pr.skip = pr.skip || []; pr.skip.push(pr.i); }
      pr.i += 1;
      pr.c = pr.i < cat.items.length ? Math.max(1, cat.items[pr.i].count || 1) : 0;
      if (pr.i >= cat.items.length && pr.skip && pr.skip.length) {
        var back = pr.skip[0];
        pr.i = back; pr.c = Math.max(1, cat.items[back].count || 1); pr.skip = pr.skip.slice(1);
        saveProgress(ci, pr); render(); toast('ذكر لم تقله بعد: ' + (back + 1)); return;
      }
      saveProgress(ci, pr);
    }
    render();
  }
  function prev() {
    var ci = S.cat, cat = DATA[ci], pr = catProgress(ci);
    if (pr.i > 0) { pr.i -= 1; pr.c = cat.items[pr.i].count; saveProgress(ci, pr); }
    render();
    scrollAdhTop();
  }
  function restartCat(ci) {
    saveProgress(ci, { d: dayKey(), i: 0, c: Math.max(1, DATA[ci].items[0].count || 1), skip: [] });
    S.cat = ci;
    render();
  }

  /* ---------------- wird ---------------- */
  function renderMushaf() {
    var pages = wirdPages(), done = wirdDone(), mp = memPage();
    var thumbs = '';
    for (var i = 0; i < pages.length; i++) {
      var p = pages[i];
      thumbs += '<div class="thumb' + (done.indexOf(p) >= 0 ? ' done' : '') + '" onclick="App.openViewer(' + i + ')">' +
        pgTile(p) + '</div>';
    }
    var pct = pages.length ? (done.length / pages.length) : 0;
    var ni = 0, k;
    for (k = 0; k < pages.length; k++) { if (done.indexOf(pages[k]) < 0) { ni = k; break; } }
    var dots = '';
    for (k = 0; k < pages.length; k++) {
      var isDone = done.indexOf(pages[k]) >= 0;
      dots += '<i class="wd' + (isDone ? ' on' : '') + (k === ni && !isDone ? ' nxt' : '') +
        '" onclick="App.openViewer(' + k + ')">' + ar(pages[k]) + '</i>';
    }
    var h = '<div class="card ward"><div class="card-head"><h2>ورد اليوم — ' + ar(pages.length) + ' صفحة</h2>' +
      '<span class="chip-count">' + ar(done.length) + '/' + ar(pages.length) + '</span></div>' +
      '<div class="ward-stage">' +
      '<div class="ward-stack">' +
      '<div class="ward-pg b2"></div><div class="ward-pg b1"></div>' +
      '<div class="ward-pg main" onclick="App.openViewer(' + ni + ')">' +
      pgTile(pages[ni]) + '</div>' +
      '</div></div>' +
      '<div class="ward-why">' + esc(wirdWhyLine()) + '</div>' +
      '<div class="ward-meta">' +
      '<div class="ring ward-ring">' + ringSVG(pct, 56, 5, 'var(--brand2)') + '<div class="val">' + ar(Math.round(pct * 100)) + '%</div></div>' +
      '<div class="ward-txt"><b>صفحات ' + ar(pages[0]) + ' إلى ' + ar(pages[wirdTarget() - 1]) + '</b><span>اضغط الصفحة لفتحها بالحجم الكامل، و«تم» لتسجيل الورد.</span></div>' +
      '</div>' +
      '<div class="ward-dots">' + dots + '</div>' +
      '<div class="btn-row" style="margin-top:12px">' +
      '<button class="btn btn-primary" onclick="App.openViewer(' + ni + ')">افتح الورد</button>' +
      (done.length >= pages.length ? '<button class="btn btn-ghost" onclick="App.moreWird()">زوّد ' + ar(wirdPerDay()) + ' صفحة</button>' : '') +
      '</div></div>';

    h += '<div class="card"><div class="card-head"><h2>صفحة الحفظ</h2>' +
      '<span class="chip-count">' + (memDone() ? 'تم ✓' : 'صفحة ' + mp) + '</span></div>' +
      '<div class="muted">جزء عمّ من آخر المصحف راجعًا — صفحة ' + mp + '.</div>' +
      '<div class="thumb" style="margin-top:12px;max-width:180px" onclick="App.openMem()">' +
      pgTile(mp) + '</div>' +
      '<button class="btn ' + (memDone() ? 'btn-ghost' : 'btn-primary') + '" style="margin-top:12px" onclick="App.markMem()">' +
      (memDone() ? 'تم الحفظ ✓ (إلغاء)' : 'تم الحفظ ✓') + '</button></div>';

    h = lastPageCard() + h + quranSearchCard() + memReviewCard() + marksCard() + surahIndexCard();
    $('#main').innerHTML = '<div class="screen">' + h + '</div>';
    paintQuranSearch();
    fitTilesSoon();
  }

  function marksList() { return loadJSON('marks', []); }
  function marksCardOld() {
    var mk = marksList(), rows = '';
    for (var i = 0; i < mk.length; i++) {
      rows += '<button class="chip" onclick="App.openPage(' + mk[i] + ')">صفحة ' + ar(mk[i]) + '</button>';
    }
    return '<div class="card"><div class="card-head"><h2>العلامات</h2><span class="chip-count">' + ar(mk.length) + '</span></div>' +
      (rows ? '<div class="chips">' + rows + '</div>' : '<div class="muted">افتح أي صفحة واضغط «علامة» في الأسفل لتضع فاصلة.</div>') +
      (mk.length ? '<button class="btn btn-ghost" style="margin-top:8px" onclick="App.clearMarks()">مسح العلامات</button>' : '') + '</div>';
  }
  function bookmark() {
    var p = S.viewerList && S.viewerList[S.viewerIdx];
    if (!p) return;
    var mk = marksList(), i = mk.indexOf(p);
    if (i >= 0) { mk.splice(i, 1); toast('أُزيلت العلامة'); }
    else { mk.push(p); toast('حُفظت علامة على صفحة ' + p); }
    store('marks', JSON.stringify(mk));
    buzz(12);
  }
  function clearMarks() { store('marks', '[]'); render(); toast('تم مسح العلامات'); }

  function memReviewList() {
    var out = [], now = dayNo();
    for (var p = MEM_TOP; p > MEM_TOP - MEM_COUNT; p--) {
      var at = load('memAt_' + p, '');
      if (!at) continue;
      var st = parseInt(load('memStage_' + p, '0'), 10) || 0;
      var gaps = [1, 3, 7, 30, 90];
      var gap = gaps[Math.min(st, gaps.length - 1)];
      var t0 = Date.parse(at + 'T00:00:00');
      if (!t0) continue;
      var days = Math.floor((Date.now() - t0) / 86400000);
      if (days >= gap) out.push({ p: p, days: days, st: st });
    }
    return out;
  }
  function memReviewCard() {
    var due = memReviewList(), rows = '';
    for (var i = 0; i < due.length; i++) {
      rows += '<div class="rv-row"><span>صفحة ' + ar(due[i].p) + ' — بعد ' + ar(due[i].days) + ' يوم</span>' +
        '<button class="btn btn-ghost" onclick="App.memReviewed(' + due[i].p + ')">راجعتها</button></div>';
    }
    return '<div class="card"><div class="card-head"><h2>مراجعة الحفظ</h2><span class="chip-count">' + ar(due.length) + ' مستحقة</span></div>' +
      '<div class="muted" style="margin:0 4px 8px">مراجعة متباعدة: يوم، ثم ٣، ثم ٧، ثم ٣٠. الصفحة التي تحفظها تدخل الجدول تلقائيًا.</div>' +
      (rows || '<div class="muted">لا توجد مراجعة مستحقة اليوم.</div>') + '</div>';
  }
  function memReviewed(p) {
    var st = (parseInt(load('memStage_' + p, '0'), 10) || 0) + 1;
    store('memStage_' + p, String(st));
    store('memAt_' + p, dayKey());
    buzz(12);
    render();
    toast('تم تسجيل المراجعة');
  }

  function quranSearchCard() {
    return '<div class="card"><div class="card-head"><h2>بحث في القرآن والتفسير</h2>' +
      '<span class="chip-count">تفسير الميسر</span></div>' +
      '<div class="hsearch"><input id="qq" type="search" inputmode="search" placeholder="اكتب كلمة أو جزء آية" oninput="App.qsearch(this.value)" value="' + esc(S.qQ || '') + '"></div>' +
      '<div class="muted" id="qcount" style="margin:0 4px 10px"></div>' +
      '<div id="qlist" class="stagger"></div></div>';
  }
  function paintQuranSearch() {
    var q = (S.qQ || '').trim(), el = $('#qlist'), c = $('#qcount');
    if (!el) return;
    if (q.length < 2) {
      el.innerHTML = '<div class="muted" style="padding:8px 4px">اكتب حرفين على الأقل للبحث في ٦٢٣٦ آية وتفسيرها.</div>';
      if (c) c.textContent = '';
      return;
    }
    var res = searchQuran(q), cards = '', nA = 0, nT = 0;
    for (var k = 0; k < res.length; k++) { if (res[k].tm) nT++; else nA++; }
    var lim = Math.min(res.length, S.qLim || 40);
    for (var i = 0; i < lim; i++) {
      var r = res[i];
      cards += '<div class="qcard" onclick="App.openAt(' + r.page + ',' + r.a + ')">' +
        '<div class="qref">' + esc(surahName(r.s)) + ' · آية ' + ar(r.a) + (r.tm ? ' <span class="qtag">في التفسير</span>' : '') + '</div>' +
        '<div class="qtext">' + esc(r.t) + '</div>' +
        (r.f ? '<div class="qtafsir"><b>التفسير:</b> ' + esc(r.f.length > 220 ? r.f.slice(0, 220) + '…' : r.f) + '</div>' : '') +
        '<div class="qpage">صفحة ' + ar(r.page) + ' — اضغط للانتقال</div></div>';
    }
    if (!cards) cards = '<div class="muted" style="padding:8px 4px">لا توجد نتائج.</div>';
    if (res.length > lim) cards += '<button class="btn btn-ghost" onclick="App.moreQ()">المزيد (' + ar(res.length - lim) + ')</button>';
    el.innerHTML = cards;
    if (c) c.textContent = ar(nA) + ' آية فيها «' + q + '»' + (nT ? ' + ' + ar(nT) + ' في التفسير' : '') + (res.length > lim ? '، المعروض ' + ar(lim) : '');
  }
  var _qT = 0;
  function qsearch(v) {
    if (v === S.qQ) return;
    S.qQ = v; S.qLim = 40;
    clearTimeout(_qT);
    _qT = setTimeout(function () { try { paintQuranSearch(); } catch (e) {} }, 180);
  }
  function moreQ() { S.qLim = (S.qLim || 40) + 40; paintQuranSearch(); }

  function surahIndexCard() {
    var rows = '';
    for (var i = 0; i < SURAHS.length; i++) {
      var s = SURAHS[i];
      rows += '<button class="surah" onclick="App.openSurah(' + s.n + ')">' +
        '<span class="snum">' + s.n + '</span>' +
        '<span class="snm">' + esc(s.name) + '</span>' +
        '<span class="stp">' + s.type + ' · ' + s.ayahs + ' آية</span>' +
        '<span class="spg">ص ' + s.page + '</span></button>';
    }
    return '<div class="card"><div class="card-head"><h2>فهرس السور</h2><span class="chip-count">' + SURAHS.length + ' سورة</span></div>' +
      '<div class="pagejump"><input id="pj" type="number" min="1" max="604" inputmode="numeric" placeholder="رقم الصفحة 1 - 604">' +
      '<button class="btn btn-primary" onclick="App.jumpPage()">اذهب</button></div>' +
      '<div class="surah-list">' + rows + '</div></div>';
  }

  function moreWird() {
    var n = wirdBlocks();
    if (n >= 8) { toast('يكفي لهذا اليوم'); return; }
    store('wirdX_' + dayKey(), String(n + 1));
    buzz(14);
    toast('زدنا ورد اليوم ' + wirdPerDay() + ' صفحة');
    render();
  }

  function markMem() {
    try { var p0 = memPage(); store('memAt_' + p0, dayKey()); store('memStage_' + p0, '0'); } catch (e) {}
    var v = !memDone();
    setMemDone(v); buzz(12); renderMushaf();
    if (v) setTimeout(function () { askDua('mem'); }, 380);
  }

  /* ---------------- viewer ---------------- */
  function pageMode(p) {
    if (S.viewer === 'mem') return 'mem';
    if (S.viewer === 'wird') return 'wird';
    if (wirdPages().indexOf(p) >= 0) return 'wird';
    if (p === memPage()) return 'mem';
    return null;
  }
  function openViewer(i) {
    S.viewerList = wirdPages(); S.viewerIdx = i; S.viewer = 'wird';
    showViewer();
  }
  function openMem() { S.viewerList = [memPage()]; S.viewerIdx = 0; S.viewer = 'mem'; showViewer(); }
  function openPage(p) {
    p = Math.max(1, Math.min(604, parseInt(p, 10) || 1));
    store('lastPage', String(p));
    var list = [];
    for (var i = 1; i <= 604; i++) list.push(i);
    S.viewerList = list; S.viewerIdx = p - 1; S.viewer = 'mushaf';
    showViewer();
  }
  function openAt(p, a) {
    openPage(p);
    setTimeout(function () { SH.pane = ''; selectAt(p, a, -1, true); }, 160);
  }
  function surahAt(p) {
    var names = [];
    for (var i = 0; i < SURAHS.length; i++) if (SURAHS[i].page === p) names.push(SURAHS[i].name);
    return names.join(' و ');
  }
  function pageAyahs(p) { return QUR()[String(p)] || []; }
  var P_JUZ={"1":1,"22":2,"42":3,"82":5,"102":6,"142":8,"162":9,"182":10,"222":12,"242":13,"262":14,"282":15,"302":16,"322":17,"342":18,"362":19,"382":20,"402":21,"422":22,"442":23,"462":24,"482":25,"522":27,"542":28,"562":29,"582":30};
  var P_HIZB={"1":1,"17":2,"22":3,"27":3,"32":4,"42":5,"49":5,"67":7,"77":8,"79":8,"82":9,"97":10,"100":10,"102":11,"104":11,"117":12,"126":13,"132":14,"137":14,"140":14,"142":15,"151":16,"154":16,"162":17,"170":17,"173":18,"177":18,"182":19,"187":19,"212":22,"217":22,"222":23,"242":25,"252":26,"254":26,"262":27,"280":28,"282":29,"287":29,"302":31,"322":33,"332":34,"342":35,"347":35,"350":35,"352":36,"362":37,"367":37,"377":38,"382":39,"389":39,"392":40,"402":41,"418":42,"422":43,"425":43,"442":45,"462":47,"472":48,"482":49,"505":51,"522":53,"542":55,"553":56,"558":56,"560":56,"562":57,"572":58,"575":58,"582":59,"585":59,"587":59};
  var P_MARK={"5":[[26,"بداية الحزب 1"]],"7":[[44,"بداية الحزب 1"]],"9":[[60,"بداية الحزب 1"]],"11":[[75,"بداية الحزب 2"]],"14":[[92,"بداية الحزب 2"]],"19":[[124,"بداية الحزب 2"]],"24":[[158,"بداية الحزب 3"]],"29":[[189,"بداية الحزب 3"]],"34":[[219,"بداية الحزب 4"]],"37":[[233,"بداية الحزب 4"]],"39":[[243,"بداية الحزب 4"]],"44":[[263,"بداية الحزب 5"]],"46":[[272,"بداية الحزب 5"]],"51":[[15,"بداية الحزب 6"]],"54":[[33,"بداية الحزب 6"]],"56":[[52,"بداية الحزب 6"]],"59":[[75,"بداية الحزب 6"]],"62":[[93,"بداية الجزء 4"],[93,"بداية الحزب 7"]],"64":[[113,"بداية الحزب 7"]],"69":[[153,"بداية الحزب 7"]],"72":[[171,"بداية الحزب 8"]],"74":[[186,"بداية الحزب 8"]],"84":[[36,"بداية الحزب 9"]],"87":[[58,"بداية الحزب 9"]],"89":[[74,"بداية الحزب 9"]],"92":[[88,"بداية الحزب 10"]],"94":[[100,"بداية الحزب 10"]],"106":[[1,"بداية الحزب 11"]],"109":[[12,"بداية الحزب 11"]],"112":[[27,"بداية الحزب 12"]],"114":[[41,"بداية الحزب 12"]],"119":[[67,"بداية الحزب 12"]],"121":[[82,"بداية الجزء 7"],[82,"بداية الحزب 13"]],"124":[[97,"بداية الحزب 13"]],"129":[[13,"بداية الحزب 13"]],"134":[[59,"بداية الحزب 14"]],"144":[[127,"بداية الحزب 15"]],"146":[[141,"بداية الحزب 15"]],"148":[[151,"بداية الحزب 15"]],"156":[[47,"بداية الحزب 16"]],"158":[[65,"بداية الحزب 16"]],"164":[[117,"بداية الحزب 17"]],"167":[[142,"بداية الحزب 17"]],"175":[[189,"بداية الحزب 18"]],"179":[[22,"بداية الحزب 18"]],"184":[[61,"بداية الحزب 19"]],"189":[[19,"بداية الحزب 19"]],"192":[[34,"بداية الحزب 20"]],"194":[[46,"بداية الحزب 20"]],"196":[[60,"بداية الحزب 20"]],"199":[[75,"بداية الحزب 20"]],"201":[[93,"بداية الجزء 11"],[93,"بداية الحزب 21"]],"204":[[111,"بداية الحزب 21"]],"206":[[122,"بداية الحزب 21"]],"209":[[11,"بداية الحزب 21"]],"214":[[53,"بداية الحزب 22"]],"219":[[90,"بداية الحزب 22"]],"224":[[24,"بداية الحزب 23"]],"226":[[41,"بداية الحزب 23"]],"228":[[61,"بداية الحزب 23"]],"231":[[84,"بداية الحزب 24"]],"233":[[108,"بداية الحزب 24"]],"236":[[7,"بداية الحزب 24"]],"238":[[30,"بداية الحزب 24"]],"244":[[77,"بداية الحزب 25"]],"247":[[101,"بداية الحزب 25"]],"249":[[5,"بداية الحزب 25"]],"256":[[10,"بداية الحزب 26"]],"259":[[28,"بداية الحزب 26"]],"264":[[50,"بداية الحزب 27"]],"267":[[1,"بداية الحزب 27"]],"270":[[30,"بداية الحزب 27"]],"272":[[51,"بداية الحزب 28"]],"275":[[75,"بداية الحزب 28"]],"277":[[90,"بداية الحزب 28"]],"284":[[23,"بداية الحزب 29"]],"289":[[70,"بداية الحزب 29"]],"292":[[99,"بداية الحزب 30"]],"295":[[17,"بداية الحزب 30"]],"297":[[32,"بداية الحزب 30"]],"299":[[51,"بداية الحزب 30"]],"304":[[99,"بداية الحزب 31"]],"306":[[22,"بداية الحزب 31"]],"309":[[59,"بداية الحزب 31"]],"312":[[1,"بداية الحزب 32"]],"315":[[55,"بداية الحزب 32"]],"317":[[83,"بداية الحزب 32"]],"319":[[111,"بداية الحزب 32"]],"324":[[29,"بداية الحزب 33"]],"326":[[51,"بداية الحزب 33"]],"329":[[83,"بداية الحزب 33"]],"334":[[19,"بداية الحزب 34"]],"336":[[38,"بداية الحزب 34"]],"339":[[60,"بداية الحزب 34"]],"344":[[36,"بداية الحزب 35"]],"354":[[35,"بداية الحزب 36"]],"356":[[53,"بداية الحزب 36"]],"359":[[1,"بداية الحزب 36"]],"364":[[53,"بداية الحزب 37"]],"369":[[52,"بداية الحزب 37"]],"371":[[111,"بداية الحزب 38"]],"374":[[181,"بداية الحزب 38"]],"379":[[27,"بداية الحزب 38"]],"384":[[82,"بداية الحزب 39"]],"386":[[12,"بداية الحزب 39"]],"394":[[76,"بداية الحزب 40"]],"396":[[1,"بداية الحزب 40"]],"399":[[26,"بداية الحزب 40"]],"404":[[1,"بداية الحزب 41"]],"407":[[31,"بداية الحزب 41"]],"410":[[54,"بداية الحزب 41"]],"413":[[22,"بداية الحزب 42"]],"415":[[11,"بداية الحزب 42"]],"420":[[18,"بداية الحزب 42"]],"426":[[60,"بداية الحزب 43"]],"429":[[10,"بداية الحزب 43"]],"431":[[24,"بداية الحزب 44"]],"433":[[46,"بداية الحزب 44"]],"436":[[15,"بداية الحزب 44"]],"439":[[41,"بداية الحزب 44"]],"444":[[60,"بداية الحزب 45"]],"446":[[22,"بداية الحزب 45"]],"449":[[83,"بداية الحزب 45"]],"451":[[145,"بداية الحزب 46"]],"454":[[21,"بداية الحزب 46"]],"456":[[52,"بداية الحزب 46"]],"459":[[8,"بداية الحزب 46"]],"464":[[53,"بداية الحزب 47"]],"467":[[1,"بداية الحزب 47"]],"469":[[21,"بداية الحزب 47"]],"474":[[66,"بداية الحزب 48"]],"477":[[9,"بداية الحزب 48"]],"479":[[25,"بداية الحزب 48"]],"484":[[13,"بداية الحزب 49"]],"486":[[27,"بداية الحزب 49"]],"488":[[51,"بداية الحزب 49"]],"491":[[24,"بداية الحزب 50"]],"493":[[57,"بداية الحزب 50"]],"496":[[17,"بداية الحزب 50"]],"499":[[12,"بداية الحزب 50"]],"502":[[1,"بداية الجزء 26"],[1,"بداية الحزب 51"]],"507":[[10,"بداية الحزب 51"]],"510":[[33,"بداية الحزب 51"]],"513":[[18,"بداية الحزب 52"]],"515":[[1,"بداية الحزب 52"]],"517":[[14,"بداية الحزب 52"]],"519":[[27,"بداية الحزب 52"]],"524":[[24,"بداية الحزب 53"]],"526":[[26,"بداية الحزب 53"]],"529":[[9,"بداية الحزب 53"]],"531":[[1,"بداية الحزب 54"]],"534":[[1,"بداية الحزب 54"]],"536":[[75,"بداية الحزب 54"]],"539":[[16,"بداية الحزب 54"]],"544":[[14,"بداية الحزب 55"]],"547":[[11,"بداية الحزب 55"]],"550":[[7,"بداية الحزب 55"]],"554":[[4,"بداية الحزب 56"]],"564":[[1,"بداية الحزب 57"]],"566":[[1,"بداية الحزب 57"]],"569":[[19,"بداية الحزب 57"]],"577":[[1,"بداية الحزب 58"]],"579":[[19,"بداية الحزب 58"]],"589":[[1,"بداية الحزب 59"]],"591":[[1,"بداية الحزب 60"]],"594":[[1,"بداية الحزب 60"]],"596":[[1,"بداية الحزب 60"]],"599":[[9,"بداية الحزب 60"]]};
  function pageMark(p, a) { var l = P_MARK[String(p)]; if (!l) return ''; for (var i = 0; i < l.length; i++) if (l[i][0] === a) return l[i][1]; return ''; }
  function surahName(n) { for (var i = 0; i < SURAHS.length; i++) if (SURAHS[i].n === n) return SURAHS[i].name; return ''; }
  function normAr(s) {
    return String(s || '').replace(/[\u064B-\u0652\u0670\u06D6-\u06ED\u0640]/g, '')
      .replace(/[\u0622\u0623\u0625\u0671]/g, '\u0627').replace(/\u0649/g, '\u064A')
      .replace(/\u0629/g, '\u0647').replace(/\s+/g, ' ').trim();
  }
  /* v20.26: «ابن باز» لازم تلاقي «عبد العزيز بن باز». الناس بتكتب ابن، والبيانات
     مكتوبة بن. وكمان «عبدالعزيز» و«عبد العزيز» يبقوا حاجة واحدة. */
  function bkNorm(x) {
    return normAr(x)
      .replace(/(^|\s)\u0627\u0628\u0646(?=\s|$)/g, '$1\u0628\u0646')
      .replace(/\u0639\u0628\u062f\s+/g, '\u0639\u0628\u062f');
  }
  function searchQuran(q) {
    var nq = normAr(q);
    if (nq.length < 2) return [];
    var hits = SX.find('qur', q, 600), out = [], extra = [], i, r;
    for (i = 0; i < hits.length; i++) {
      r = hits[i].d;
      if (normAr(r.t).indexOf(nq) >= 0) out.push({ s: r.s, a: r.a, t: r.t, f: r.f, page: r.page });
      else extra.push({ s: r.s, a: r.a, t: r.t, f: r.f, page: r.page, tm: 1 });
      if (out.length >= 400) break;
    }
    if (out.length < 40) out = out.concat(extra.slice(0, 60 - out.length));
    return out;
  }
  function openSurah(n) {
    for (var i = 0; i < SURAHS.length; i++) if (SURAHS[i].n === n) { openPage(SURAHS[i].page); return; }
  }
  function jumpPage() {
    var el = $('#pj');
    var v = el ? parseInt(el.value, 10) : 0;
    if (!v || v < 1 || v > 604) { toast('اكتب رقم صفحة من 1 إلى 604'); return; }
    openPage(v);
  }
  function testMode() {
    var v = $('#viewer');
    if (!v) return;
    var on = v.classList.toggle('testing');
    toast(on ? 'وضع الاختبار: غطِّ الصفحة ثم اكشفها' : 'رجعت للقراءة');
  }

  function showViewer() {
    var p = S.viewerList[S.viewerIdx];
    var mode = pageMode(p);
    var sn = surahAt(p);
    $('#vTitle').textContent = 'صفحة ' + ar(p) + ' من ' + ar(604) + (sn ? ' · ' + sn : '');
    var dir = S.vdir || 0;
    $('#vBody').innerHTML = '<div class="mpage' + (dir > 0 ? ' turnR' : dir < 0 ? ' turnL' : '') + '">' +
      '<img src="' + imgPath(p) + '" alt="صفحة ' + p + '"><div class="pnum">' + p + '</div></div>';
    S.vdir = 0;
    var tp = $('#vTaf');
    if (tp) tp.textContent = 'التفسير (' + pageAyahs(p).length + ')';
    var b = $('#vDone');
    if (!mode) { b.style.display = 'none'; }
    else {
      b.style.display = '';
      var on = mode === 'wird' ? (wirdDone().indexOf(p) >= 0) : (loadJSON('memList_' + dayKey(), []).indexOf(p) >= 0);
      b.textContent = on ? 'تمت ✓ (إلغاء)' : 'تمت القراءة';
    }
    $('#viewer').classList.add('on');
  }
  function wordsHTML(txt, p, a) {
    var ws = String(txt || '').split(/\s+/), out = '';
    for (var i = 0; i < ws.length; i++) {
      if (!ws[i]) continue;
      out += '<span class="w" onclick="App.pickWord(' + p + ',' + a + ',' + i + ')">' + esc(ws[i]) + '</span> ';
    }
    return out;
  }

  function tafsirHTML(p) {
    var arr = pageAyahs(p), rows = '', sel = S.selW;
    var big = S.bigAyah ? ' big' : '';
    for (var i = 0; i < arr.length; i++) {
      var a = arr[i];
      var isSel = sel && sel.p === p && sel.a === a[1];
      var txt = a[2];
      var body;
      if (isSel) {
        var ws = String(txt).split(/\s+/), buf = '';
        for (var j = 0; j < ws.length; j++) {
          if (!ws[j]) continue;
          buf += '<span class="w' + (j === sel.i ? ' sel' : '') + '" onclick="App.pickWord(' + p + ',' + a[1] + ',' + j + ')">' + esc(ws[j]) + '</span> ';
        }
        body = buf;
      } else {
        body = wordsHTML(txt, p, a[1]);
      }
      var note = load('note_' + p + '_' + a[1], '');
      rows += '<div class="titem" id="ti-' + a[1] + '"><div class="tref">' + esc(surahName(a[0])) + ' · آية ' + a[1] +
        '<button class="cbtn" onclick="App.copyAyah(' + p + ',' + a[1] + ')">' + icon('book', 13) + ' نسخ</button>' +
        '<button class="cbtn" onclick="App.shareAyah(' + p + ',' + a[1] + ')">' + icon('arrow', 13) + ' مشاركة</button>' +
        '<button class="cbtn" onclick="App.shareAyahImage(' + p + ',' + a[1] + ')">صورة</button></div>' +
        '<div class="tayah' + big + '">' + body + '</div>' +
        (isSel ? '<div class="selbar">' +
          '<div class="selword">الكلمة المحددة: <b>' + esc(wordAt(p, a[1], sel.i)) + '</b></div>' +
          '<div class="selbtns">' +
          '<button class="sbtn primary" onclick="App.copyWord()">' + icon('book', 14) + ' انسخ الكلمة</button>' +
          '<button class="sbtn" onclick="App.copyAyah(' + p + ',' + a[1] + ')">انسخ الآية</button>' +
          '<button class="sbtn" onclick="App.shareAyah(' + p + ',' + a[1] + ')">شارك</button>' +
          '<button class="sbtn" onclick="App.shareAyahImage(' + p + ',' + a[1] + ')">شارك صورة</button>' +
          '<button class="sbtn" onclick="App.toggleBig()">' + (S.bigAyah ? 'تصغير' : 'تكبير') + '</button>' +
          '</div></div>' : '') +
        (a[3] ? '<div class="tfsr"><b>التفسير:</b> ' + esc(a[3]) + '</div>' : '') +
        '<div class="noterow"><input class="notein" id="nt-' + p + '-' + a[1] + '" value="' + esc(note) + '" placeholder="ملاحظة على الآية" onchange="App.saveNote(' + p + ',' + a[1] + ',this.value)"></div>' +
        '</div>';
    }
    if (!rows) rows = '<div class="muted" style="padding:14px">لا توجد بيانات لهذه الصفحة.</div>';
    return rows;
  }

  function paintTafsir() {
    var hint = document.getElementById('thint');
    if (hint) hint.textContent = S.selW ? 'الكلمة محددة — اضغط زر النسخ تحت الآية' : 'اضغط على أي كلمة في الآية لتحديدها ثم انسخها';
    var p = S.viewerList[S.viewerIdx];
    $('#tbody').innerHTML = tafsirHTML(p);
    if (S.selW && S.selW.p === p) {
      var el = document.getElementById('ti-' + S.selW.a);
      if (el && el.scrollIntoView) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
  }

  function pickWord(p, a, i) {
    if (S.selW && S.selW.p === p && S.selW.a === a && S.selW.i === i) S.selW = null;
    else S.selW = { p: p, a: a, i: i };
    buzz(8);
    paintTafsir();
  }

  function copyText(t) {
    var n = native();
    if (n) { try { n.copyText(t); toast('تم النسخ'); return; } catch (e) {} }
    try { navigator.clipboard.writeText(t); toast('تم النسخ'); } catch (e) { toast('تعذّر النسخ'); }
  }

  function wordAt(p, a, i) {
    var arr = pageAyahs(p);
    for (var k = 0; k < arr.length; k++) {
      if (arr[k][1] === a) {
        var ws = String(arr[k][2]).split(/\s+/).filter(function (x) { return x; });
        return ws[i] || '';
      }
    }
    return '';
  }
  function saveNote(p, a, v) {
    store('note_' + p + '_' + a, v || '');
    toast(v ? 'حُفظت الملاحظة' : 'حُذفت الملاحظة');
  }
  function ayahText(p, a) {
    var arr = pageAyahs(p), out = '', sn = '';
    for (var i = 0; i < arr.length; i++) if (arr[i][1] === a) { out = arr[i][2]; sn = surahName(arr[i][0]); }
    return { t: out, s: sn, a: a };
  }

  function ayahImageData(p, a) {
    var info = ayahText(p, a);
    if (!info.t) return '';
    var W = 1080, pad = 90, maxW = W - pad * 2;
    var cv = document.createElement('canvas'), ctx = cv.getContext('2d');
    function wrap(text, font, width) {
      ctx.font = font;
      var words = String(text).split(/\s+/).filter(function (x) { return x; }), lines = [], cur = '';
      for (var i = 0; i < words.length; i++) {
        var t = cur ? cur + ' ' + words[i] : words[i];
        if (ctx.measureText(t).width > width && cur) { lines.push(cur); cur = words[i]; }
        else cur = t;
      }
      if (cur) lines.push(cur);
      return lines;
    }
    var fAyah = '700 66px Amiri, serif';
    var lines = wrap(info.t, fAyah, maxW);
    var lh = 118, H = 330 + lines.length * lh + 200;
    cv.width = W; cv.height = H;
    ctx = cv.getContext('2d');
    ctx.fillStyle = '#fdfaf3'; ctx.fillRect(0, 0, W, H);
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, 'rgba(31,92,66,.06)'); g.addColorStop(1, 'rgba(184,146,74,.10)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#d9c39a'; ctx.lineWidth = 3;
    ctx.strokeRect(36, 36, W - 72, H - 72);
    ctx.strokeStyle = 'rgba(217,195,154,.5)'; ctx.lineWidth = 1;
    ctx.strokeRect(52, 52, W - 104, H - 104);
    ctx.textAlign = 'center'; ctx.direction = 'rtl';
    ctx.fillStyle = '#b8924a'; ctx.font = '600 30px Cairo, sans-serif';
    ctx.fillText('Sakinah', W / 2, 132);
    ctx.fillStyle = '#2c3a33'; ctx.font = fAyah;
    var y = 258;
    for (var i = 0; i < lines.length; i++) { ctx.fillText(lines[i], W / 2, y); y += lh; }
    ctx.strokeStyle = '#d9c39a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(W / 2 - 70, y + 14); ctx.lineTo(W / 2 + 70, y + 14); ctx.stroke();
    ctx.fillStyle = '#7a6a4f'; ctx.font = '600 34px Cairo, sans-serif';
    ctx.fillText('سورة ' + info.s + ' · آية ' + ar(info.a), W / 2, y + 76);
    ctx.fillStyle = '#9a8f7a'; ctx.font = '400 26px Cairo, sans-serif';
    ctx.fillText('من تطبيق Sakinah · بدون إنترنت', W / 2, H - 82);
    try { return cv.toDataURL('image/png'); } catch (e) { return ''; }
  }

  function shareAyahImage(p, a) {
    var url = ayahImageData(p, a);
    var n = native();
    if (url && n && n.shareImage) {
      try { n.shareImage(url, 'ayah-' + p + '-' + a); toast('جاري تجهيز الصورة للمشاركة'); return; } catch (e) {}
    }
    shareAyah(p, a);
  }

  function previewAyahImage(p, a) {
    var url = ayahImageData(p, a);
    if (!url) return;
    var d = document.createElement('div');
    d.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#111;display:flex;align-items:center;justify-content:center';
    d.innerHTML = '<img src="' + url + '" style="max-width:100%;max-height:100%">';
    document.body.appendChild(d);
  }

  function shareAyah(p, a) {
    var arr = pageAyahs(p), out = '';
    for (var i = 0; i < arr.length; i++) if (arr[i][1] === a) out = '﴿' + arr[i][2] + '﴾ — ' + surahName(arr[i][0]) + ' ' + a;
    var n = native();
    if (n && n.shareText) { try { n.shareText(out + '\n\nمن تطبيق Sakinah'); return; } catch (e) {} }
    copyText(out);
  }

  function copyWord() {
    var sel = S.selW;
    if (!sel) return;
    var arr = pageAyahs(sel.p), txt = '';
    for (var i = 0; i < arr.length; i++) if (arr[i][1] === sel.a) txt = arr[i][2];
    var w = String(txt).split(/\s+/).filter(function (x) { return x; })[sel.i] || '';
    copyText(w);
  }

  function copyAyah(p, a) {
    var arr = pageAyahs(p), out = '';
    for (var i = 0; i < arr.length; i++) {
      if (arr[i][1] === a) out = '﴿' + arr[i][2] + '﴾ — ' + surahName(arr[i][0]) + ' ' + a;
    }
    copyText(out);
  }

  function toggleBig() { S.bigAyah = !S.bigAyah; paintTafsir(); }

  function toggleTafsir() {
    var panel = $('#tpanel');
    if (!panel) return;
    if (panel.classList.contains('on')) { panel.classList.remove('on'); return; }
    var p = S.viewerList[S.viewerIdx];
    S.selW = null;
    $('#tbody').innerHTML = tafsirHTML(p);
    $('#ttitle').textContent = 'آيات صفحة ' + p + ' — اضغط على أي كلمة';
    panel.classList.add('on');
  }
  function vClose() { $('#viewer').classList.remove('on'); S.viewer = null; render(); }
  function vStep(d) {
    S.vdir = d;
    var n = S.viewerList.length;
    S.viewerIdx = (S.viewerIdx + d + n) % n;
    showViewer();
  }
  function vDone() {
    var p = S.viewerList[S.viewerIdx], mode = pageMode(p);
    if (mode === 'wird') {
      buzz(14);
      var won = toggleWird(p);
      if (won && wirdDone().length >= wirdPages().length) { v20celebrate('تمّ ورد اليوم'); try { V20.milestones(); } catch (e) {} logAct('wird'); setTimeout(function () { askDua('wird'); }, 420); }
    }
    else if (mode === 'mem') { buzz(14); toggleMemPage(p); }
    showViewer();
  }

  /* ---------------- sunnah library ---------------- */
  var SUN_CATS = null;
  function sunCats() {
    if (SUN_CATS) return SUN_CATS;
    var seen = {}, out = [];
    for (var i = 0; i < HAD().length; i++) {
      var c = HAD()[i].cat || '';
      if (c && !seen[c]) { seen[c] = 1; out.push(c); }
    }
    SUN_CATS = out; return out;
  }
  function sunList() {
    var cats = sunCats(), cat = (S.sunCat >= 0 && S.sunCat < cats.length) ? cats[S.sunCat] : '';
    var out = [];
    for (var i = 0; i < HAD().length; i++) if (!cat || HAD()[i].cat === cat) out.push(HAD()[i]);
    return out;
  }
  var SUN_TABS = ['حديث شريف', 'السنن', 'من السيرة', 'الغزوات', 'الصحابة', 'العبادات', 'قصص'];
  function sunTabsHTML(tab) {
    var seg = '<div class="chips suntabs">';
    for (var ti = 0; ti < SUN_TABS.length; ti++) {
      seg += '<button class="chip' + (tab === ti ? ' on' : '') + '" onclick="App.sunTab(' + ti + ')">' + SUN_TABS[ti] + '</button>';
    }
    return seg + '</div>';
  }
  function renderSunnah() {
    var tab = S.sunTab || 0;
    var h = sunTabsHTML(tab);
    if (monthsWithItems()) h += '<div class="mchip-w"><button class="chip mchip" onclick="App.monthsList()">أذكار وأسنّة الشهور · ' + ar(monthsWithItems()) + ' شهر</button></div>';

    if (tab === 0) {
      var cats = sunCats(), chips = '';
      chips += '<button class="chip' + (!(S.sunCat >= 0) ? ' on' : '') + '" onclick="App.sunCat(-1)">الكل</button>';
      for (var c = 0; c < cats.length; c++) {
        chips += '<button class="chip' + (S.sunCat === c ? ' on' : '') + '" onclick="App.sunCat(' + c + ')">' + esc(cats[c]) + '</button>';
      }
      h += '<div class="hsearch"><input id="hq" type="search" inputmode="search" placeholder="ابحث في ' + ar(HAD().length) + ' حديثًا: نص، شرح، أو مصدر" oninput="App.search(this.value)" value="' + esc(S.sunQ || '') + '"></div>' +
        '<div class="hnumrow">' +
        '<input id="hno" class="hnoin" type="number" inputmode="numeric" placeholder="رقم الحديث" min="1" max="' + HAD().length + '" onkeydown="if(event.key===\'Enter\')App.jumpHadith()">' +
        '<button class="btn btn-sm" onclick="App.jumpHadith()">افتح</button>' +
        '<button class="btn btn-sm btn-ghost" onclick="App.browseHadith(1)">تصفح بالأرقام</button>' +
        '</div>' +
        '<div class="chips">' + chips + '</div>' +
        '<div class="muted" id="hcount" style="margin:0 4px 10px"></div>' +
        '<div id="hlist" class="stagger"></div>';
      h += '<div id="hmore"></div>';
    } else if (tab === 1) {
      var th = (S.sunTheme >= 0 && S.sunTheme < SUN().length) ? S.sunTheme : 0;
      var tc = '<div class="chips suntabs">';
      for (var t = 0; t < SUN().length; t++) {
        tc += '<button class="chip' + (t === th ? ' on' : '') + '" onclick="App.sunTheme(' + t + ')">' + icon(SUN()[t].ic, 15) + ' ' + esc(SUN()[t].t) + '</button>';
      }
      tc += '</div>';
      var th0 = SUN()[th];
      var lim = Math.min(S.sunLim || 20, th0 ? th0.items.length : 0);
      var cards = '';
      for (var i = 0; i < lim; i++) {
        var it = th0.items[i], g = it.g || '', cls = g.indexOf('صحيح') === 0 ? 'ok' : 'good';
        cards += '<div class="hcard sun-item"><div class="hhead"><span class="hbadge ' + cls + '">' + esc(g) + '</span>' +
          (it.m ? '<span class="hcat">' + esc(it.m) + '</span>' : '') + '</div>' +
          '<div class="htext">' + esc(it.t) + '</div>' +
          (it.r ? '<div class="href">' + esc(it.r) + '</div>' : '') + '</div>';
      }
      h += '<div class="card"><div class="card-head"><h2>سنن النبي ﷺ</h2><span class="chip-count">' +
        ar(SUN().reduce(function (a, b) { return a + b.items.length; }, 0)) + ' سنة</span></div>' +
        '<div class="muted" style="margin:0 4px 12px">سنن مجموعة من الصحيح والحسن، وكل واحدة بدرجة تصحيحها وكتابها.</div>' +
        tc + '<div class="muted" style="margin:0 4px 10px">' + esc(th0 ? th0.t : '') + ' — ' + ar(th0 ? th0.items.length : 0) + ' حديثًا، المعروض ' + ar(lim) + '</div>' +
        '<div class="stagger">' + cards + '</div>' +
        (th0 && lim < th0.items.length ? '<button class="btn btn-ghost" style="margin-top:12px" onclick="App.moreSunan()">المزيد</button>' : '') +
        '</div>';
    } else if (tab === 2) {
      var list = SEERAH2.length ? SEERAH2 : SEERAH;
      var tl2 = '';
      for (var s3 = 0; s3 < list.length; s3++) {
        var e2 = list[s3];
        var hd2 = '';
        for (var hx = 0; hx < (e2.h || []).length; hx++) {
          var hh2 = e2.h[hx];
          hd2 += '<div class="hcard gh-h"><div class="hhead"><span class="hbadge ' + ((hh2.g || '').indexOf('صحيح') === 0 ? 'ok' : 'good') + '">' + esc(hh2.g) + '</span>' +
            (hh2.m ? '<span class="hcat">' + esc(hh2.m) + '</span>' : '') + '</div>' +
            '<div class="htext" style="font-size:.92rem">' + esc(hh2.t) + '</div>' +
            (hh2.r ? '<div class="href">' + esc(hh2.r) + '</div>' : '') + '</div>';
        }
        tl2 += '<div class="se-card"><div class="se-year">' + esc(e2.y) + '</div>' +
          '<div class="se-body"><div class="se-t">' + esc(e2.t) + '</div>' +
          (e2.pl ? '<span class="se-pl">' + icon('arrow', 11) + ' ' + esc(e2.pl) + '</span>' : '') +
          '<div class="se-x">' + esc(e2.x) + '</div>' +
          (e2.q ? '<div class="inc-q" style="font-size:.92rem">«' + esc(e2.q) + '»</div>' : '') +
          ((e2.who || e2.raw) ? '<div class="inc-meta">' + (e2.who ? 'القائل/الفاعل: ' + esc(e2.who) : '') + (e2.raw ? ' · الراوي: ' + esc(e2.raw) : '') + '</div>' : '') +
          '<div class="inc-foot"><span class="inc-src">المصدر: ' + esc(e2.src) + '</span>' +
          (e2.gr ? '<span class="hbadge ' + (e2.gr.indexOf('صحيح') === 0 ? 'ok' : 'good') + '">' + esc(e2.gr) + '</span>' : '') + '</div>' +
          (hd2 ? '<details class="gdet"><summary>أحاديث واردة (' + ar((e2.h || []).length) + ')</summary>' + hd2 + '</details>' : '') +
          '</div></div>';
      }
      var places = [], seenP = {};
      for (var s4 = 0; s4 < list.length; s4++) {
        var pl4 = list[s4].pl;
        if (pl4 && !seenP[pl4]) { seenP[pl4] = 1; places.push(pl4); }
      }
      var pchips = '<div class="chips">';
      for (var s5 = 0; s5 < places.length; s5++) {
        pchips += '<button class="chip" onclick="App.seerahTo(' + s5 + ')">' + esc(places[s5]) + '</button>';
      }
      pchips += '</div>';
      h += '<div class="card"><div class="card-head"><h2>سيرة النبي ﷺ سنة بسنة</h2><span class="chip-count">' + ar(list.length) + ' محطة</span></div>' +
        '<div class="muted" style="margin:0 4px 10px">من المولد إلى الوفاة، كل محطة بما حدث فيها، ومن قال أو فعل، ومن روى، والمصدر ودرجته.</div>' +
        pchips + '<div class="sebar"><span id="sebar-fill"></span></div>' +
        '<div class="muted" style="margin:6px 4px 0" id="selab">المحطة: —</div></div>' +
        '<div class="card"><div id="selist">' + tl2 + '</div></div>';
    } else if (tab === 3) {
      h += (lzStatus('ghaz') === 'ok' ? ghazHTML() : lzCardBody('ghaz'));
    } else if (tab === 5) {
      var W = window.WUDU || [], SA = window.SALAT || [];
      function steps(arr, title) {
        var o = '<div class="card"><div class="card-head"><h2>' + title + '</h2><span class="chip-count">' + arr.length + ' خطوة</span></div><div class="steps">';
        for (var i3 = 0; i3 < arr.length; i3++) {
          o += '<div class="step"><div class="step-n">' + (i3 + 1) + '</div><div class="step-b"><b>' + esc(arr[i3].t) + '</b>' +
            '<p>' + esc(arr[i3].x) + '</p>' + (arr[i3].s ? '<div class="tl-src">المصدر: ' + esc(arr[i3].s) + '</div>' : '') + '</div></div>';
        }
        return o + '</div></div>';
      }
      h += steps(W, 'الوضوء خطوة بخطوة') + steps(SA, 'الصلاة خطوة بخطوة');
    } else if (tab === 6) {
      var ST = window.STORIES || [], stc = '';
      for (var k = 0; k < ST.length; k++) {
        stc += '<div class="hcard"><div class="hname">' + esc(ST[k].t) + '</div>' +
          '<div class="hbody">' + esc(ST[k].x) + '</div>' +
          '<div class="tl-src">المصدر: ' + esc(ST[k].s) + '</div></div>';
      }
      h += '<div class="card"><div class="card-head"><h2>قصص من القرآن والسنّة</h2><span class="chip-count">' + ST.length + ' قصة</span></div>' +
        '<div class="muted" style="margin:0 4px 12px">قصص ثابتة بمصادرها من القرآن والحديث الصحيح.</div>' + stc + '</div>';
    } else {
      var SAH = window.SAHABA || [], sc = '';
      for (var q = 0; q < SAH.length; q++) {
        var b = SAH[q];
        sc += '<div class="hcard sahabi" onclick="App.sahabi(' + q + ')"><div class="hname">' + esc(b.n) + '</div>' +
          '<div class="hsub">' + esc(b.t) + '</div>' +
          '<div class="hbody">' + esc(b.x) + '</div>' +
          (b.s ? '<div class="tl-src">المصدر: ' + esc(b.s) + '</div>' : '') +
          '<div class="more">اضغط للتفاصيل والأحاديث ›</div></div>';
      }
      h += '<div class="card"><div class="card-head"><h2>من أصحاب النبي ﷺ</h2><span class="chip-count">' + SAH.length + ' صحابي</span></div>' +
        '<div class="muted" style="margin:0 4px 12px">أسماؤهم وأشهر ما قيل فيهم من الأحاديث الصحيحة.</div>' + sc + '</div>';
    }
    $('#main').innerHTML = '<div class="screen">' + h + '</div>';
    var chipBox = document.querySelector('.suntabs'), chipOn = document.querySelector('.suntabs .chip.on');
    if (chipBox && chipOn) chipBox.scrollLeft = Math.max(0, chipOn.offsetLeft - chipBox.clientWidth / 2 + chipOn.offsetWidth / 2);
    if (tab === 0) paintHadith();
    if (tab === 3) gmapUpdate();
    afterRender();
  }

  /* ---------------- ghazawat ---------------- */
  function grouteD() {
    var d = '';
    for (var i = 0; i < GHAZ.length; i++) {
      d += (i ? ' L ' : 'M ') + GHAZ[i].mx + ' ' + GHAZ[i].my;
    }
    return d;
  }
  function ghazHTML() {
    var svg = '<svg viewBox="0 0 340 240" id="gmap-svg" class="gmap-svg">' +
      '<defs><radialGradient id="gg" cx="50%" cy="40%" r="70%">' +
      '<stop offset="0" stop-color="#14503f"/><stop offset="1" stop-color="#0a2f25"/></radialGradient>' +
      '<linearGradient id="gr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E3C575"/><stop offset="1" stop-color="#B08A2E"/></linearGradient></defs>' +
      '<rect width="340" height="240" fill="url(#gg)"/>' +
      '<path class="gcoast" d="M150 6 C 176 40, 196 78, 208 118 C 218 152, 214 196, 196 234"/>' +
      '<path class="gcoast" d="M120 12 C 140 52, 150 92, 150 132 C 150 170, 140 206, 128 234"/>' +
      '<text x="300" y="30" class="glbl">نجد</text><text x="60" y="150" class="glbl">الحجاز</text><text x="300" y="210" class="glbl">تهامة</text>' +
      '<path id="groute" d="' + grouteD() + '" fill="none" stroke="url(#gr)" stroke-width="1.8" stroke-dasharray="4 6" stroke-linecap="round" opacity=".85"/>';
    for (var i = 0; i < GHAZ.length; i++) {
      var g = GHAZ[i];
      var dy = g.dy || ((i % 2) ? 13 : -9);
      svg += '<g class="gmk' + (g.lb ? ' lbl' : '') + '" id="gmk' + i + '" onclick="App.ghazGo(' + i + ')">' +
        '<circle cx="' + g.mx + '" cy="' + g.my + '" r="' + (g.lb ? 4.8 : 3.2) + '"/>' +
        '<text class="gmk-lbl" x="' + g.mx + '" y="' + (g.my + dy) + '" text-anchor="middle">' + esc(g.pl) + '</text></g>';
    }
    svg += '<g id="gmark"><circle r="10" fill="rgba(227,197,117,.22)"/><circle r="4.6" fill="#F0D998"/></g></svg>';

    var cards = '';
    for (var j = 0; j < GHAZ.length; j++) {
      var b = GHAZ[j];
      var inc = '';
      for (var k = 0; k < b.inc.length; k++) {
        var c = b.inc[k];
        inc += '<div class="inc">' +
          '<div class="inc-h">' + esc(c.h) + '</div>' +
          '<div class="inc-x">' + esc(c.x) + '</div>' +
          (c.q ? '<div class="inc-q">«' + esc(c.q) + '»</div>' : '') +
          ((c.who || c.raw) ? '<div class="inc-meta">' + (c.who ? 'القائل/الفاعل: ' + esc(c.who) : '') + (c.raw ? ' · الراوي: ' + esc(c.raw) : '') + '</div>' : '') +
          (c.sh ? '<div class="inc-sh">' + esc(c.sh) + '</div>' : '') +
          '<div class="inc-foot">' + (c.gr ? '<span class="hbadge ' + (c.gr.indexOf('صحيح') === 0 ? 'ok' : 'good') + '">' + esc(c.gr) + '</span>' : '') +
          '<span class="inc-src">' + esc(c.src) + '</span></div></div>';
      }
      var hd = '';
      for (var q2 = 0; q2 < (b.h || []).length; q2++) {
        var hh = b.h[q2];
        hd += '<div class="hcard gh-h"><div class="hhead"><span class="hbadge ' + ((hh.g || '').indexOf('صحيح') === 0 ? 'ok' : 'good') + '">' + esc(hh.g) + '</span>' +
          (hh.m ? '<span class="hcat">' + esc(hh.m) + '</span>' : '') + '</div>' +
          '<div class="htext">' + esc(hh.t) + '</div>' +
          (hh.r ? '<div class="href">' + esc(hh.r) + '</div>' : '') + '</div>';
      }
      var vs = '';
      for (var v = 0; v < (b.v || []).length; v++) vs += '<div class="ghaz-v">' + esc(b.v[v]) + '</div>';
      cards += '<div class="hcard gh-card" id="gh' + j + '">' +
        '<div class="gh-head"><div><div class="gh-name">' + esc(b.n) + '</div>' +
        '<div class="gh-sub">' + esc(b.y) + ' · ' + esc(b.pl) + ' · ' + esc(b.res) + '</div></div>' +
        '<span class="gh-year">' + esc(b.date) + '</span></div>' +
        '<div class="gh-meta"><span>الطرف الآخر: ' + esc(b.foe) + '</span><span>العدد: ' + esc(b.num) + '</span></div>' +
        '<div class="htext" style="font-size:.95rem;line-height:1.95;margin-top:8px">' + esc(b.x) + '</div>' + vs +
        '<details class="gdet"><summary>المواقف والتفاصيل (' + ar(b.inc.length) + ')</summary>' + inc +
        (hd ? '<div class="gh-hd-t">أحاديث ثابتة في هذه الغزوة (' + ar(b.h.length) + ')</div>' + hd : '') +
        '</details></div>';
    }
    return '<div class="card gmap-card"><div class="card-head"><h2>خريطة الغزوات</h2><span class="chip-count">' + GHAZ.length + ' محطة</span></div>' +
      '<div class="gmap">' + svg + '</div>' +
      '<div class="muted" style="margin:8px 4px 0" id="glab">المحطة: —</div>' +
      '<div class="muted" style="margin:4px 4px 0;font-size:.7rem">خريطة تقريبية لتوضيح مواضع الغزوات وترتيبها الزمني، وليست خريطة جغرافية دقيقة. اضغط على أي محطة للانتقال إليها.</div></div>' +
      '<div class="card"><div class="card-head"><h2>الغزوات والمواقف</h2><span class="chip-count">' + GHAZ.length + ' غزوة</span></div>' +
      '<div class="muted" style="margin:0 4px 12px">كل غزوة بمواقفها، وأقوال من قال، ومن روى، وشرح مختصر، والمصدر ودرجته.</div>' +
      '<div id="glist">' + cards + '</div></div>';
  }
  function gmapUpdate() {
    var g = document.getElementById('gmark'), path = document.getElementById('groute');
    var list = document.getElementById('glist'), m = $('#main');
    if (!g || !path || !list || !m) return;
    var box = list.getBoundingClientRect(), mb = m.getBoundingClientRect();
    var prog = (mb.top + 90 - box.top) / Math.max(1, box.height);
    prog = Math.max(0, Math.min(1, prog));
    var len = 0;
    try { len = path.getTotalLength(); } catch (e) { return; }
    var pt = path.getPointAtLength(len * prog);
    g.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ',' + pt.y.toFixed(1) + ')');
    var cards = list.querySelectorAll('.gh-card'), cur = -1;
    for (var i = 0; i < cards.length; i++) {
      var r = cards[i].getBoundingClientRect();
      if (r.top <= mb.top + 160) cur = i;
    }
    for (var j = 0; j < GHAZ.length; j++) {
      var mk = document.getElementById('gmk' + j);
      if (mk) { if (j === cur) mk.classList.add('on'); else mk.classList.remove('on'); }
    }
    var lbl = document.getElementById('glab');
    if (lbl) lbl.textContent = 'المحطة: ' + (cur >= 0 ? GHAZ[cur].n : '—');
  }
  function ghazGo(i) {
    var el = document.getElementById('gh' + i);
    if (!el) return;
    var d = el.querySelector('details');
    if (d) d.open = true;
    try { el.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (e) { var m = $('#main'); if (m) m.scrollTop = el.offsetTop - 70; }
    buzz(12);
  }

  function seerahUpdate() {
    var list = document.getElementById('selist'), m = $('#main'), fill = document.getElementById('sebar-fill');
    if (!list || !m || !fill) return;
    var mb = m.getBoundingClientRect(), lb = list.getBoundingClientRect();
    var prog = (mb.top + 120 - lb.top) / Math.max(1, lb.height);
    prog = Math.max(0, Math.min(1, prog));
    fill.style.width = (prog * 100).toFixed(1) + '%';
    var cards = list.querySelectorAll('.se-card'), cur = '';
    for (var i = 0; i < cards.length; i++) {
      var r = cards[i].getBoundingClientRect();
      if (r.top <= mb.top + 160) cur = cards[i].querySelector('.se-t').textContent;
    }
    var lab = document.getElementById('selab');
    if (lab) lab.textContent = 'المحطة: ' + (cur || '—');
  }
  function seerahTo(i) {
    var cards = document.querySelectorAll('#selist .se-card');
    var el = cards[i];
    if (!el) return;
    var m = $('#main');
    if (m) { m.style.scrollBehavior = 'smooth'; m.scrollTop = el.offsetTop - 80; }
  }

  function smapUpdate() {
    var g = document.getElementById('smark'), path = document.getElementById('sroute');
    if (!g || !path) return;
    var tl = document.getElementById('stl'), m = $('#main');
    if (!tl || !m) return;
    var box = tl.getBoundingClientRect(), mb = m.getBoundingClientRect();
    var prog = (mb.top + 60 - box.top) / Math.max(1, box.height);
    prog = Math.max(0, Math.min(1, prog));
    var len = 0;
    try { len = path.getTotalLength(); } catch (e) { return; }
    var pt = path.getPointAtLength(len * prog);
    g.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ',' + pt.y.toFixed(1) + ')');
    var items = tl.querySelectorAll('.tl-item'), cur = '';
    for (var i = 0; i < items.length; i++) {
      var r = items[i].getBoundingClientRect();
      if (r.top <= mb.top + 120) cur = items[i].getAttribute('data-pl') || cur;
    }
    var lbl = document.getElementById('splace');
    if (lbl && cur) lbl.textContent = 'المحطة: ' + cur;
  }

  function hadithCards() {
    var list = sunList(), q = (S.sunQ || '').trim();
    var qd = q.replace(/[٠-٩]/g, function (d) { return '0123456789'['٠١٢٣٤٥٦٧٨٩'.indexOf(d)]; });
    if (/^[0-9]{1,5}$/.test(qd)) {
      var one = hadithByNo(parseInt(qd, 10));
      list = one ? [one] : [];
    } else if (q) {
      /* v20.11: من الفهرس مباشرة، ومتجاهل التشكيل */
      var cats0 = sunCats(), cat0 = (S.sunCat >= 0 && S.sunCat < cats0.length) ? cats0[S.sunCat] : '';
      var ids0 = SX.find('had', q, 240), f = [];
      for (var i0 = 0; i0 < ids0.length; i0++) {
        var x0 = HAD()[ids0[i0].d.i];
        if (!x0) continue;
        if (cat0 && x0.cat !== cat0) continue;
        f.push(x0);
      }
      list = f;
    }
    var lim = Math.min(q ? (S.sunQlim || 20) : (S.sunLimit || 20), list.length), cards = '';
    for (var k = 0; k < lim; k++) {
      var x2 = list[k], g = x2.grade || '';
      var cls = g.indexOf('صحيح') === 0 ? 'ok' : 'good';
      cards += '<div class="hcard"><div class="hhead"><span class="hbadge ' + cls + '">' + esc(g) + '</span>' +
        '<span class="hnum-badge" onclick="App.openHadith(' + (x2.no || 0) + ')">رقم ' + ar(x2.no || 0) + '</span>' +
        '<span class="hcat">' + esc(x2.cat || '') + '</span></div>' +
        '<div class="htext">' + esc(x2.text) + '</div>' +
        (x2.sharh ? '<details class="sharh"><summary>الشرح</summary><p>' + esc(x2.sharh) + '</p></details>' : '') +
        '<div class="href">' + esc(x2.ref || '') + '</div>' +
        '<div class="hact"><button class="btn btn-ghost sm" onclick="App.shareHadith(' + (x2.no || 0) + ')">مشاركة كصورة</button></div></div>';
    }
    if (!cards) cards = '<div class="muted" style="padding:12px 4px">لا توجد نتائج. جرّب كلمة أخرى.</div>';
    return { cards: cards, total: list.length, lim: lim };
  }
  function paintHadith() {
    var r = hadithCards();
    var el = $('#hlist'); if (el) el.innerHTML = r.cards;
    var c = $('#hcount'); if (c) c.textContent = ar(r.total) + ' حديثًا صالحًا للبحث، المعروض ' + ar(r.lim);
    var m = $('#hmore');
    if (m) m.innerHTML = (r.lim < r.total) ? '<button class="btn btn-ghost" style="margin-bottom:14px" onclick="App.moreHadith()">المزيد</button>' : '';
  }
  /* v20.24: البحث مبقاش بيشتغل مع كل حرف — استنى لحد ما يبطّل كتابة، عشان الجهاز ما يعلّقش */
  var _sT = 0;
  function search(q) {
    if (q === S.sunQ) return;
    S.sunQ = q; S.sunQlim = 20;
    clearTimeout(_sT);
    _sT = setTimeout(function () { try { paintHadith(); } catch (e) {} }, 180);
  }

  function setSunTab(t) { S.sunTab = t; render(); }
  function setSunCat(i) { S.sunCat = i; S.sunLimit = 20; render(); }
  function moreHadith() { if (S.sunQ) S.sunQlim = (S.sunQlim || 20) + 20; else S.sunLimit = (S.sunLimit || 20) + 20; paintHadith(); }

  function sahabi(i) {
    var SAH = window.SAHABA || [], b = SAH[i];
    if (!b) return;
    var nm = String(b.n || '').replace(/^(أبو|أبي|عبد)\s*/, '').trim();
    var key = nm.split(' ')[0];
    var hits = '', n = 0;
    for (var k = 0; k < HAD().length && n < 6; k++) {
      var x = HAD()[k];
      if (key.length > 2 && (x.text || '').indexOf(key) >= 0) {
        hits += '<div class="hcard gh-h"><div class="hhead"><span class="hbadge ' + ((x.grade || '').indexOf('صحيح') === 0 ? 'ok' : 'good') + '">' + esc(x.grade) + '</span></div>' +
          '<div class="htext" style="font-size:.92rem">' + esc(x.text) + '</div>' +
          (x.ref ? '<div class="href">' + esc(x.ref) + '</div>' : '') + '</div>';
        n++;
      }
    }
    var html = '<div class="card"><div class="card-head"><h2>' + esc(b.n) + '</h2><span class="chip-count">صحابي</span></div>' +
      '<div class="hsub" style="margin-bottom:8px">' + esc(b.t) + '</div>' +
      '<div class="se-x">' + esc(b.x) + '</div>' +
      (b.s ? '<div class="inc-src" style="margin-top:10px">المصدر: ' + esc(b.s) + '</div>' : '') +
      '</div>' + (hits ? '<div class="card"><div class="card-head"><h2>أحاديث فيها ذكره</h2><span class="chip-count">' + ar(n) + '</span></div>' + hits + '</div>' : '');
    var body = document.getElementById('tbody');
    if (body) { body.innerHTML = html; var tp = $('#tpanel'); if (tp) tp.classList.add('on'); }
  }

  function amin() { toast('آمين يا رب العالمين'); buzz(20); }


  /* ---------------- tools: tasbih, qibla, friday, ramadan, search ---------------- */
  function applyFont() {
    var f = parseFloat(load('fs', '1')) || 1;
    try { document.documentElement.style.fontSize = (16 * f).toFixed(1) + 'px'; } catch (e) {}
  }
  function setFont(v) { store('fs', String(v)); applyFont(); renderSettings(); toast('حجم الخط: ' + Math.round(v * 100) + '%'); }

  function tasbihCount() { return parseInt(load('tasbih_' + dayKey(), '0'), 10) || 0; }
  function tasbihAll() { return parseInt(load('tasbihAll', '0'), 10) || 0; }
  function renderTasbih() {
    var n = tasbihCount(), tot = tasbihAll(), target = parseInt(load('tasbihTarget', '33'), 10) || 33;
    var pct = Math.min(1, n / Math.max(1, target));
    var h = '<div class="card"><div class="card-head"><h2>المسبحة</h2><span class="chip-count">الهدف ' + ar(target) + '</span></div>' +
      '<div class="tb-wrap"><div class="ring" style="width:200px;height:200px">' + ringSVG(pct, 200, 9, 'var(--gold)') +
      '<div class="val" style="font-size:2.3rem" id="tbn">' + ar(n) + '</div></div></div>' +
      '<button class="btn btn-primary tb-btn" onclick="App.tasbihTap()">سبّح</button>' +
      '<div class="btn-row" style="margin-top:10px"><button class="btn btn-ghost" onclick="App.tasbihSub()">تراجع</button>' +
      '<button class="btn btn-ghost" onclick="App.tasbihReset()">تصفير اليوم</button></div>' +
      '<div class="muted" style="margin-top:12px;text-align:center">إجمالي التسبيح المسجّل: <b>' + ar(tot) + '</b></div></div>';
    var seg = '<div class="card"><div class="card-head"><h2>الهدف</h2></div><div class="seg">';
    var opts = [33, 100, 300, 1000];
    for (var i = 0; i < opts.length; i++) seg += '<button class="' + (target === opts[i] ? 'on' : '') + '" onclick="App.tasbihTarget(' + opts[i] + ')">' + ar(opts[i]) + '</button>';
    seg += '<span class="ind"></span></div><div class="muted" style="margin-top:10px">اختر الهدف، ولك هزّة خفيفة مع كل تسبيحة.</div></div>';
    $('#main').innerHTML = '<div class="screen">' + h + seg + '</div>';
    afterRender();
  }
  function tasbihTap() {
    var n = tasbihCount() + 1;
    store('tasbih_' + dayKey(), String(n)); store('tasbihAll', String(tasbihAll() + 1));
    buzz(14);
    var el = $('#tbn'); if (el) el.textContent = ar(n);
    var ring = document.querySelector('.tb-wrap circle:nth-of-type(2)');
    var target = parseInt(load('tasbihTarget', '33'), 10) || 33;
    if (ring) {
      var r = 95.5, c = 2 * Math.PI * r;
      ring.style.strokeDashoffset = (c * (1 - Math.min(1, n / target))).toFixed(1);
    }
    if (n === target) { toast('تمّ الهدف — تقبّل الله'); buzz(40); v20celebrate('تقبّل الله'); }
  }
  function tasbihSub() { var n = Math.max(0, tasbihCount() - 1); store('tasbih_' + dayKey(), String(n)); renderTasbih(); }
  function tasbihReset() { store('tasbih_' + dayKey(), '0'); renderTasbih(); toast('تم التصفير لليوم'); }
  function tasbihTarget(n) { store('tasbihTarget', String(n)); renderTasbih(); }

  function qiblaBearing() {
    var lat = LOC.lat * Math.PI / 180, lon = LOC.lon * Math.PI / 180;
    var klat = 21.4225 * Math.PI / 180, klon = 39.8262 * Math.PI / 180;
    var d = klon - lon;
    var y = Math.sin(d), x = Math.cos(lat) * Math.tan(klat) - Math.sin(lat) * Math.cos(d);
    return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
  }
  function qiblaKm() {
    var R = 6371, dLat = (21.4225 - LOC.lat) * Math.PI / 180, dLon = (39.8262 - LOC.lon) * Math.PI / 180;
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(LOC.lat * Math.PI / 180) * Math.cos(21.4225 * Math.PI / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  }
  function renderQibla() {
    var b = qiblaBearing(), hd = parseFloat(load('heading', '0')) || 0;
    var rot = (b - hd + 360) % 360;
    var n = native();
    var h = '<div class="card"><div class="card-head"><h2>القبلة</h2><span class="chip-count">' + ar(Math.round(b)) + '° من الشمال</span></div>' +
      '<div class="qb-wrap"><div class="qb-dial">' +
      '<svg viewBox="0 0 220 220" class="qb-svg">' +
      '<circle cx="110" cy="110" r="104" fill="none" stroke="var(--line)" stroke-width="1.5"/>' +
      '<circle cx="110" cy="110" r="88" fill="none" stroke="var(--line2)" stroke-width="1"/>' +
      '<g id="qbticks"></g>' +
      '<text x="110" y="24" text-anchor="middle" class="qb-lbl">ش</text>' +
      '<text x="110" y="206" text-anchor="middle" class="qb-lbl">ج</text>' +
      '<text x="20" y="114" text-anchor="middle" class="qb-lbl">غ</text>' +
      '<text x="200" y="114" text-anchor="middle" class="qb-lbl">ق</text>' +
      '</svg>' +
      '<div class="qb-needle" id="qbNeedle" style="transform:rotate(' + rot.toFixed(1) + 'deg)">' +
      '<div class="qb-arrow"></div><div class="qb-kaaba">' + icon('mosque', 18) + '</div></div>' +
      '<div class="qb-center"></div></div></div>' +
      '<div class="muted" style="text-align:center">المسافة إلى الكعبة: <b>' + ar(qiblaKm()) + ' كم</b> من ' + esc(LOC.name) + '.</div>' +
      '<div class="btn-row" style="margin-top:12px">' +
      (n ? '<button class="btn btn-primary" onclick="App.compassOn()">تشغيل البوصلة</button>' : '') +
      '<button class="btn btn-ghost" onclick="App.openLoc()">تغيير الموقع</button></div>' +
      '<div class="muted" style="margin-top:10px">وجّه أعلى الهاتف إلى الشمال ثم اتّبع السهم الذهبي. إذا لم تعمل البوصلة فيبقى السهم صحيحًا بالنسبة للشمال.</div></div>';
    $('#main').innerHTML = '<div class="screen">' + h + '</div>';
    var g = document.getElementById('qbticks');
    if (g) {
      var t = '';
      for (var i = 0; i < 72; i++) {
        var a = i * 5 * Math.PI / 180, long = (i % 6 === 0);
        var r1 = long ? 88 : 94, r2 = 100;
        t += '<line x1="' + (110 + r1 * Math.sin(a)).toFixed(1) + '" y1="' + (110 - r1 * Math.cos(a)).toFixed(1) +
          '" x2="' + (110 + r2 * Math.sin(a)).toFixed(1) + '" y2="' + (110 - r2 * Math.cos(a)).toFixed(1) +
          '" stroke="' + (long ? 'var(--gold)' : 'var(--line2)') + '" stroke-width="' + (long ? 1.6 : 1) + '"/>';
      }
      g.innerHTML = t;
    }
    afterRender();
  }
  function compassOn() {
    var n = native();
    if (n && n.compass) { try { n.compass(true); toast('البوصلة شغالة — حرّك الهاتف'); } catch (e) { toast('البوصلة تحتاج تطبيق الجوال'); } }
    else toast('البوصلة تحتاج جهاز أندرويد');
  }
  function setHeading(d) {
    store('heading', String(d));
    var el = document.getElementById('qbNeedle');
    if (el) el.style.transform = 'rotate(' + ((qiblaBearing() - d + 360) % 360).toFixed(1) + 'deg)';
    var lab = document.getElementById('qbdeg');
    if (lab) lab.textContent = Math.round(d) + '°';
  }

  function fridayState() { return loadJSON('friday_' + dayKey(), {}); }
  function renderFriday() {
    var st = fridayState();
    var items = [
      ['ghusl', 'الغُسل يوم الجمعة', 'اغتسل وتطهّر قبل الخروج'],
      ['tib', 'الطِّيب والسواك', 'من سنن الجمعة الظاهرة'],
      ['bukoor', 'التبكير إلى المسجد', 'من بكّر كان له من الأجر ما ورد'],
      ['kahf', 'قراءة سورة الكهف', 'نور بين الجمعتين'],
      ['salawat', 'الصلاة على النبي ﷺ', 'أكثِر منها يوم الجمعة'],
      ['dua', 'دعاء ساعة الإجابة', 'آخر ساعة قبل المغرب']
    ];
    var rows = '';
    for (var i = 0; i < items.length; i++) {
      var k = items[i][0], on = !!st[k];
      rows += '<div class="set-row"><div><div class="t">' + items[i][1] + '</div><div class="d">' + items[i][2] + '</div></div>' +
        '<button class="sw' + (on ? ' on' : '') + '" onclick="App.fridayToggle(\'' + k + '\')"></button></div>';
    }
    var sw = parseInt(load('salawat_' + dayKey(), '0'), 10) || 0;
    var h = '<div class="card"><div class="card-head"><h2>الجمعة</h2><span class="chip-count">' + hijri() + '</span></div>' +
      '<div class="muted" style="margin:0 4px 10px">قائمة الجمعة وسورة الكهف والصلاة على النبي ﷺ.</div>' + rows + '</div>' +
      '<div class="card"><div class="card-head"><h2>سورة الكهف</h2><span class="chip-count">١٠٨ آية</span></div>' +
      '<div class="muted">من قرأها يوم الجمعة أضاء له من النور ما بين الجمعتين.</div>' +
      '<button class="btn btn-primary" style="margin-top:12px" onclick="App.openSurah(18)">افتح سورة الكهف</button></div>' +
      '<div class="card"><div class="card-head"><h2>الصلاة على النبي ﷺ</h2><span class="chip-count">' + ar(sw) + '</span></div>' +
      '<button class="btn btn-primary" onclick="App.salawat()">صلِّ على النبي ﷺ</button>' +
      '<div class="muted" style="margin-top:10px">من صلّى عليّ صلاةً صلّى الله عليه بها عشرًا — رواه مسلم.</div></div>';
    $('#main').innerHTML = '<div class="screen">' + h + '</div>';
    afterRender();
  }
  function fridayToggle(k) {
    var st = fridayState();
    st[k] = !st[k];
    store('friday_' + dayKey(), JSON.stringify(st));
    buzz(10);
    renderFriday();
  }
  function salawat() {
    var n = (parseInt(load('salawat_' + dayKey(), '0'), 10) || 0) + 1;
    store('salawat_' + dayKey(), String(n));
    buzz(12);
    var el = document.querySelector('.screen .chip-count');
    renderFriday();
    toast('صلّى الله عليه وسلّم — ' + ar(n));
  }

  function hijriParts() {
    /* hijri() بترجّع أرقام عربية، و\d في جافاسكريبت مابيمسكهاش. من غير التحويل ده
       الشهر كان بيرجع فاضي، والكشف عن رمضان ما كانش بيشتغل أصلًا. */
    var s2 = hijri().replace(/[٠-٩]/g, function (d) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)); });
    var m = /(\d+)\s+(\S+)\s+(\d+)/.exec(s2);
    if (!m) return { day: 1, month: '', year: 0 };
    return { day: parseInt(m[1], 10), month: m[2], year: parseInt(m[3], 10) };
  }
  /* ===== بطاقة الموسم على الرئيسية: الجمعة ورمضان ===== */
  function seasonSkin() { try { return document.documentElement.getAttribute('data-skin') || ''; } catch (e) { return ''; } }
  /* الموسم بيتقرر من تاريخ الجهاز ومن نفس التاريخ الهجري اللي في الهيدر (hijriParts بيقرا من hijri)،
     مش من حساب تاني. تلقائي = الجمعة لحد المغرب، ورمضان طول الشهر (وأول شوّال بيرجّعه لوحده). */
  function seasonNow() {
    var hp = {};
    try { hp = hijriParts(); } catch (e) {}
    if (hp && hp.month === 'رمضان') return 'ramadan';
    if (new Date().getDay() === 5) {
      var mg = 0;
      try { mg = times(0).maghrib || 0; } catch (e) {}
      if (!mg || Date.now() < mg) return 'friday';             /* بعد المغرب الجمعة خلصت */
    }
    return '';
  }
  function seasonTog(kind, k) {
    if (kind === 'f') { var st = fridayState(); st[k] = !st[k]; store('friday_' + dayKey(), JSON.stringify(st)); }
    else { store(k + '_' + dayKey(), load(k + '_' + dayKey(), '') === '1' ? '0' : '1'); }
    try { buzz(12); } catch (e) {}
    render();
  }
  /* كل شهور السنة الهجرية بالترتيب، وكل واحد بعدد بنوده */
  var MONTH_NAMES = ['محرم', 'صفر', 'ربيع الأول', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة', 'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'];
  function monthsWithItems() {
    var n = 0, i;
    for (i = 0; i < MONTH_NAMES.length; i++) if (shownMonthCount(MONTH_NAMES[i])) n++;
    return n;
  }
  function openUrl(u) {
    try { if (window.Android && Android.openUrl) { Android.openUrl(u); return; } } catch (e) {}
    try { window.open(u, '_blank'); } catch (e) {}
  }
  function monthsList() {
    var rows = '', i, m, n;
    for (i = 0; i < MONTH_NAMES.length; i++) {
      m = MONTH_NAMES[i]; n = shownMonthCount(m);
      rows += '<div class="ms-mrow' + (n ? '' : ' off') + '"' + (n ? ' onclick="App.openMonth(\'' + esc(m) + '\')"' : '') + '>' +
        '<span class="ms-mname">' + esc(m) + '</span>' +
        '<span class="ms-mcnt">' + (n ? ar(n) + ' بند' : 'لا يوجد') + '</span></div>';
    }
    var el = document.getElementById('msheet');
    if (!el) { el = document.createElement('div'); el.id = 'msheet'; document.body.appendChild(el); }
    el.className = 'msheet on';
    el.innerHTML = '<div class="ms-panel"><div class="ms-head"><h2>أذكار وأسنّة الشهور</h2>' +
      '<button class="cbtn" onclick="App.closeMonth()">إغلاق</button></div>' +
      '<div class="ms-body">' + rows + '</div>' +
      '<div class="ms-foot">الشهور اللي مكتوب جنبها «لا يوجد» معناها إن مفيش بند فيها عدّى الفلتر.</div></div>';
  }
  function seasonCard() {
    var sk = seasonSkin();
    if (sk === 'friday') {
      var st = fridayState();
      var items = [['ghusl', 'الغُسل', 'اغتسل وتطهّر قبل الخروج'], ['tib', 'الطِّيب والسواك', 'من سنن الجمعة الظاهرة'],
        ['bukoor', 'التبكير إلى المسجد', 'من بكّر كان له من الأجر ما ورد'], ['kahf', 'قراءة سورة الكهف', 'نور بين الجمعتين'],
        ['salawat', 'الصلاة على النبي ﷺ', 'أكثِر منها يوم الجمعة'], ['dua', 'دعاء ساعة الإجابة', 'آخر ساعة قبل المغرب']];
      var done = 0, rows = '';
      for (var i = 0; i < items.length; i++) {
        var on = !!st[items[i][0]]; if (on) done++;
        rows += '<div class="sea-row" onclick="App.seasonTog(\'f\',\'' + items[i][0] + '\')">' +
          '<div class="sea-t"><b>' + items[i][1] + '</b><span>' + items[i][2] + '</span></div>' +
          '<div class="sw' + (on ? ' on' : '') + '"></div></div>';
      }
      return '<div class="card sea"><div class="card-head"><h2>اليوم الجمعة</h2><span class="chip-count">' + ar(done) + ' من ' + ar(items.length) + '</span></div>' +
        '<div class="sea-hero" onclick="App.openSurah(18)"><div class="sea-hi">' + icon('book', 20) + '</div>' +
        '<div class="sea-ht"><b>سورة الكهف</b><span>١٠٨ آية · نور بين الجمعتين</span></div><i class="sea-hb">افتح</i></div>' + rows + '</div>';
    }
    if (sk === 'ramadan') {
      var t = times(0), now = Date.now(), iftar = t.maghrib, tm = times(1);
      var fastOn = load('fast_' + dayKey(), '') === '1';
      var tar = load('taraweeh_' + dayKey(), '') === '1';
      var qiy = load('qiyam_' + dayKey(), '') === '1';
      var doneR = parseInt(load('ramadanDone', '0'), 10) || 0;
      var kk = parseInt(load('khatmaCount', '1'), 10) || 1;
      var totalR = 604 * kk, pctR = Math.min(1, doneR / totalR);
      var big, small, lbl;
      if (iftar - now > 0) { big = iftar; lbl = 'باقي للإفطار'; small = 'السحور لحد ' + fmtTime(t.fajr); }
      else { big = tm.fajr; lbl = 'باقي للسحور'; small = 'الإفطار ' + fmtTime(iftar); }
      return '<div class="card sea"><div class="card-head"><h2>رمضان</h2><button class="chip on" onclick="App.openMonth(\'رمضان\')">أذكار وأسنّة رمضان · ' + ar(shownMonthCount('رمضان')) + '</button></div>' +
        '<div class="sea-cd"><div class="sea-cdl">' + lbl + '</div><div class="sea-cdn" data-ts="' + big + '">' + countdown(big) + '</div>' +
        '<div class="sea-cds">' + small + '</div></div>' +
        '<div class="sea-two"><div><b>' + fmtTime(t.fajr) + '</b><span>السحور</span></div><div><b>' + fmtTime(iftar) + '</b><span>الإفطار</span></div></div>' +
        '<div class="sea-row" onclick="App.seasonTog(\'r\',\'fast\')"><div class="sea-t"><b>صمت اليوم</b><span>تسجيل الصيام</span></div><div class="sw' + (fastOn ? ' on' : '') + '"></div></div>' +
        '<div class="sea-row" onclick="App.seasonTog(\'r\',\'taraweeh\')"><div class="sea-t"><b>التراويح</b><span>قيام الليل بعد العشاء</span></div><div class="sw' + (tar ? ' on' : '') + '"></div></div>' +
        '<div class="sea-row" onclick="App.seasonTog(\'r\',\'qiyam\')"><div class="sea-t"><b>القيام</b><span>العشر الأواخر وقيام الليل</span></div><div class="sw' + (qiy ? ' on' : '') + '"></div></div>' +
        '<div class="sea-kh"><div class="sea-khl"><b>الختمة</b><span>' + ar(doneR) + ' من ' + ar(totalR) + ' صفحة</span></div>' +
        '<div class="sea-bar"><i style="width:' + Math.round(pctR * 100) + '%"></i></div></div>' +
        '<button class="btn btn-ghost" style="margin-top:8px" onclick="App.go(\'adhkar\')">ورد رمضان · أذكار الصباح والمساء</button></div>';
    }
    return '';
  }

  /* أذكار وأسنّة الشهر الهجري: كل بند من حديث في التطبيق نفسه */
  var _hadMap = null;
  var _hadMapN = -1;
  function hadMap() {
    var h = HAD();
    if (_hadMap && _hadMapN === h.length) return _hadMap;
    _hadMap = {}; for (var i = 0; i < h.length; i++) _hadMap[h[i].no] = h[i];
    _hadMapN = h.length;
    return _hadMap;
  }
  function shownMonthCount(name) {
    var m = name || ''; if (!m) { try { m = hijriParts().month || ''; } catch (e) {} }
    var l = (window.MONTHS || {})[m] || [], mp = hadMap(), n = 0, it, x;
    for (var i = 0; i < l.length; i++) {
      it = l[i];
      if (it.q) { if (it.who && it.src && it.u) n++; continue; }
      x = mp[it.h];
      if (x && /^(صحيح|حسن)/.test(x.grade || '')) n++;
    }
    return n;
  }
  /* يفصل السند عن المتن: بنقطع بعد آخر «قال» جاي بعد آخر لفظ من ألفاظ التحمل،
     ولو مفيش سند بنقطع عند ذكر رسول الله ﷺ. المقارنة بتتجاهل التشكيل. */
  var ISN_MARKS = ['قال رسول الله', 'أن رسول الله', 'سمعت رسول الله', 'عن رسول الله', 'عن النبي', 'أن النبي', 'قال النبي', 'كان رسول الله'];
  var ISN_CHAIN = ['حدثنا', 'أخبرنا', 'حدثني', 'أخبرني'];
  function splitIsnad(txt) {
    var t = String(txt == null ? '' : txt), n = '', map = [], i, c, k, q, last = -1, cut = -1, at = -1, m, re;
    for (i = 0; i < t.length; i++) { c = t.charCodeAt(i); if (!((c >= 0x64B && c <= 0x652) || c === 0x670 || (c >= 0x6D6 && c <= 0x6ED) || c === 0x640)) { n += t.charAt(i); map.push(i); } }
    for (k = 0; k < ISN_CHAIN.length; k++) { q = n.lastIndexOf(ISN_CHAIN[k]); if (q > last) last = q; }
    if (last >= 0) {
      re = /قال|قالت/g; re.lastIndex = last; m = re.exec(n);
      if (m && m.index >= 20) at = m.index + m[0].length;
    }
    /* لو فيه ذكر لرسول الله ﷺ بعد السند، المتن يبدأ من عنده: دي كلمات النبي نفسه */
    var mk = -1;
    for (k = 0; k < ISN_MARKS.length; k++) { q = n.indexOf(ISN_MARKS[k]); if (q >= 20 && (mk < 0 || q < mk)) mk = q; }
    if (mk >= 0 && (at < 0 || mk >= at)) at = mk;
    if (at < 0) return { isn: '', matn: t };
    cut = map[at];
    if (cut > t.length * 0.8) return { isn: '', matn: t };
    return { isn: t.slice(0, cut).replace(/[\s\u060c:.]+$/, ''), matn: t.slice(cut).replace(/^[\s\u200f\u200e\u060c:."\u00ab\u00bb\u201d\u2019]+/, '') };
  }
  function msIsn(btn) {
    var d = btn && btn.nextElementSibling; if (!d) return;
    var on = d.classList.toggle('on');
    btn.textContent = on ? 'إخفاء السند' : 'السند';
  }
  function openMonth(name) {
    var m = name || '';
    if (!m) { try { m = hijriParts().month || ''; } catch (e) {} }
    var list = (window.MONTHS || {})[m] || [], mp = hadMap(), rows = '', shown = 0;
    for (var i = 0; i < list.length; i++) {
      var it = list[i], x = mp[it.h];
      if (it.q) {
        if (!it.who || !it.src || !it.u) continue;
        shown++;
        rows += '<div class="ms-it"><div class="ms-h">' + esc(it.t) + '</div>' +
          '<div class="ms-t">' + esc(it.q) + '</div>' +
          '<div class="ms-m"><span class="ms-r">' + esc(it.who) + '</span></div>' +
          '<div class="ms-m"><span class="ms-r">' + esc(it.src) + (it.d ? ' · ' + esc(it.d) : '') + '</span></div>' +
          '<button class="ms-isnb" onclick="App.openUrl(\'' + esc(it.u) + '\')">المصدر</button></div>';
        continue;
      }
      if (!x) continue;
      var g = x.grade || '';
      if (!/^(صحيح|حسن)/.test(g)) continue;
      shown++;
      var sp = splitIsnad(x.text);
      rows += '<div class="ms-it"><div class="ms-h">' + esc(it.t) + '</div>' +
        '<div class="ms-t">' + esc(sp.matn) + '</div>' +
        (sp.isn ? '<button class="ms-isnb" onclick="App.msIsn(this)">السند</button><div class="ms-isn">' + esc(sp.isn) + '</div>' : '') +
        '<div class="ms-m"><span class="hbadge ' + (g.indexOf('صحيح') === 0 ? 'ok' : 'good') + '">' + esc(g) + '</span>' +
        '<span class="ms-r">' + esc(x.ref || '') + '</span></div></div>';
    }
    var el = document.getElementById('msheet');
    if (!el) { el = document.createElement('div'); el.id = 'msheet'; document.body.appendChild(el); }
    el.className = 'msheet on';
    el.innerHTML = '<div class="ms-panel"><div class="ms-head"><h2>أذكار وأسنّة ' + esc(m || 'الشهر') + '</h2>' +
      '<button class="cbtn" onclick="App.closeMonth()">إغلاق</button></div>' +
      '<div class="ms-body">' + (rows || '<div class="muted">مفيش محتوى مسجّل للشهر ده لسه.</div>') + '</div>' +
      '<div class="ms-foot">كل بند منقول من حديث جوه التطبيق، بدرجته ومصدره. اللي درجته ضعيف ما بيتعرضش.</div></div>';
  }
  function closeMonth() { var el = document.getElementById('msheet'); if (el) el.className = 'msheet'; }

  function renderRamadan() {
    var k = parseInt(load('khatmaCount', '1'), 10) || 1;
    var hp = hijriParts();
    var isRam = (hp.month || '').indexOf('رمضان') >= 0;
    var daysLeft = isRam ? Math.max(1, 30 - hp.day + 1) : 30;
    var perDay = Math.ceil(604 * k / daysLeft);
    var done = parseInt(load('ramadanDone', '0'), 10) || 0;
    var total = 604 * k;
    var pct = Math.min(1, done / total);
    var seg = '<div class="seg" style="margin:0 0 8px">';
    for (var i = 1; i <= 10; i++) seg += '<button class="' + (k === i ? 'on' : '') + '" onclick="App.khatmaCount(' + i + ')">' + ar(i) + '</button>';
    seg += '<span class="ind"></span></div>';
    var t = times(0);
    var taraweeh = load('taraweeh_' + dayKey(), '') === '1';
    var h = '<div class="card"><div class="card-head"><h2>رمضان</h2><span class="chip-count">' + (isRam ? 'رمضان ' + ar(hp.day) : 'خطة رمضان') + '</span></div>' +
      '<div class="muted" style="margin:0 4px 10px">' + (isRam ? 'أنت في رمضان — باقي ' + ar(daysLeft) + ' يومًا.' : 'التقويم الآن ' + esc(hp.month) + '، وهذه خطتك لرمضان.') + '</div>' +
      '<div class="times-row" style="margin-bottom:12px">' +
      '<div class="tp"><div class="n">السحور ينتهي</div><div class="t">' + fmtTime(t.fajr) + '</div></div>' +
      '<div class="tp now"><div class="n">الإفطار</div><div class="t">' + fmtTime(t.maghrib) + '</div></div>' +
      '<div class="tp"><div class="n">العشاء</div><div class="t">' + fmtTime(t.isha) + '</div></div></div>' +
      '<div class="muted ram-note">هذه مواقيت اليوم كما هي الآن؛ وفي رمضان تُحسب أوقات السحور والإفطار لكل يوم.</div>' +
      '<div class="muted" style="margin-bottom:8px">عدد الختمات في رمضان</div>' + seg +
      '<div class="ram-box"><div class="ram-lbl">الورد اليومي</div><div class="ram-num">' + ar(perDay) + '</div><div class="ram-lbl">صفحة في اليوم لـ ' + ar(k) + ' ختمة</div></div>' +
      '<div class="bar"><span style="width:' + (pct * 100).toFixed(1) + '%"></span></div>' +
      '<div class="ram-cnt">تم ' + ar(done) + ' من ' + ar(total) + ' صفحة</div>' +
      '<button class="btn btn-primary" style="margin-top:12px" onclick="App.ramadanDone(' + perDay + ')">تم قراءة ورد اليوم</button>' +
      '<button class="btn btn-ghost" style="margin-top:8px" onclick="App.ramadanReset()">تصفير الختمة</button></div>' +
      '<div class="card"><div class="card-head"><h2>التراويح والقيام</h2></div>' +
      '<div class="set-row"><div><div class="t">صلّيت التراويح الليلة</div><div class="d">سجّل قيامك حتى تتابع لياليك</div></div>' +
      '<button class="sw' + (taraweeh ? ' on' : '') + '" onclick="App.taraweeh()"></button></div>' +
      '<div class="muted" style="margin-top:10px">من قام رمضان إيمانًا واحتسابًا غُفر له ما تقدّم من ذنبه — متفق عليه.</div></div>' +
      '<div class="card"><div class="card-head"><h2>العشر الأواخر</h2></div>' +
      '<div class="muted">الليالي الوترية: ٢١، ٢٣، ٢٥، ٢٧، ٢٩. وأكثِر من: اللهم إنك عفو تحب العفو فاعف عني.</div>' +
      '<button class="btn btn-ghost" style="margin-top:10px" onclick="App.sunTab(0)">أحاديث الصيام ورمضان</button></div>';
    $('#main').innerHTML = '<div class="screen">' + h + '</div>';
    afterRender();
  }
  function khatmaCount(n) { store('khatmaCount', String(n)); renderRamadan(); }
  function ramadanDone(n) { var d = (parseInt(load('ramadanDone', '0'), 10) || 0) + n; store('ramadanDone', String(d)); buzz(20); toast('تم تسجيل ' + ar(n) + ' صفحة'); renderRamadan(); }
  function ramadanReset() { store('ramadanDone', '0'); renderRamadan(); }
  function taraweeh() { store('taraweeh_' + dayKey(), load('taraweeh_' + dayKey(), '') === '1' ? '0' : '1'); buzz(12); renderRamadan(); }

  function renderSearch() {
    var q = S.gq || '';
    var h = '<div class="card"><div class="card-head"><h2>بحث شامل</h2><span class="chip-count">الكل</span></div>' +
      '<div class="hsearch"><input id="gq" type="search" inputmode="search" placeholder="ابحث في الأذكار والحديث والقرآن والسيرة" value="' + esc(q) + '" oninput="App.gsearch(this.value)"></div>' +
      '<div class="muted" style="margin:6px 4px 0">البحث يتجاهل التشكيل وصيغ الألف والهمزة.</div></div>' +
      '<div id="gres"></div>';
    $('#main').innerHTML = '<div class="screen">' + h + '</div>';
    paintSearch();
    afterRender();
  }
  var _gT = 0;
  function gsearch(v) {
    if (v === S.gq) return;
    S.gq = v;
    clearTimeout(_gT);
    _gT = setTimeout(function () { try { paintSearch(); } catch (e) {} }, 220);
  }
  function suggest(w) {
    S.gq = w;
    var i = document.getElementById('gq');
    if (i) i.value = w;
    paintSearch();
    V20.hap('tap');
  }
  /* فهرس البحث: تطبيع النص بيتحسب مرة واحدة لكل سجل ويتخزن عليه، بدل ما يتطبّع
     ٢٦٠٨١ نص مع كل حرف. ده اللي كان بيخلي الكتابة تتقطع. */
  function nText(x) { if (x._n === undefined) x._n = normAr(x.text || ''); return x._n; }
  function nSharh(x) { if (x._s === undefined) x._s = normAr(x.sharh || ''); return x._s; }
  var _warm = 0, _wT0 = 0, _wH = 0, _wD = 0, _wI = 0;
  function _wNow() { return (window.performance && performance.now) ? performance.now() : Date.now(); }
  /* v20.28: الفهرس كان بيتبني في حلقة واحدة (~٣٠٠ مللي) فبيقطع سحب المصحف لو الإصبع
     كان على الشاشة في نفس اللحظة. بقى بيتبني شرائح ٦ مللي، وبيتأجل خالص وقت السحب. */
  function warmSearchIndex() {
    if (_warm) return;
    if (!_wT0) _wT0 = _wNow();
    var h = HAD(), t0 = _wNow(), did = 0, it;
    while (_wNow() - t0 < 6) {
      while (_wH < h.length && did < 300) { nText(h[_wH]); if (h[_wH].sharh) nSharh(h[_wH]); _wH++; did++; }
      if (_wH >= h.length) {
        if (_wD >= DATA.length) { _warm = 1; window.__searchIndexMs = Math.round(_wNow() - _wT0); return; }
        it = DATA[_wD].items || [];
        while (_wI < it.length && did < 600) { nText(it[_wI]); _wI++; did++; }
        if (_wI >= it.length) { _wD++; _wI = 0; }
      }
      if (!did) { _warm = 1; window.__searchIndexMs = Math.round(_wNow() - _wT0); return; }
    }
    scheduleWarm();
  }
  function scheduleWarm() {
    if (_warm) return;
    var busy = document.querySelector('.mp-dragging');
    if (busy) { setTimeout(scheduleWarm, 250); return; }
    if (window.requestIdleCallback) requestIdleCallback(warmSearchIndex, { timeout: 1200 }); else setTimeout(warmSearchIndex, 60);
  }
  setTimeout(scheduleWarm, 1500);

  function paintSearch() {
    var q = normAr(S.gq || '');
    var el = $('#gres');
    if (!el) return;
    if (q.length < 2) {
      var words = ['الصبر', 'الاستغفار', 'الكهف', 'الرحمة', 'الوتر', 'السكينة'];
      var chips = '';
      for (var wi = 0; wi < words.length; wi++) {
        chips += '<button class="chip" onclick="App.suggest(\'' + words[wi] + '\')">' + words[wi] + '</button>';
      }
      el.innerHTML = '<div class="v20-empty">' +
        '<div class="v20-empty-m">' + v20star(104, 've' + Date.now()) + '</div>' +
        '<div class="v20-empty-t">ابحث في كل المحتوى</div>' +
        '<div class="v20-empty-s">أذكار وحديث وتفسير وسيرة، والبحث يتجاهل التشكيل وصيغ الألف والهمزة.</div>' +
        '<div class="v20-chips">' + chips + '</div></div>';
      return;
    }
    var out = '', n = 0;
    var i, x;
    for (i = 0; i < DATA.length && n < 12; i++) {
      for (var j = 0; j < DATA[i].items.length && n < 12; j++) {
        x = DATA[i].items[j];
        if (nText(x).indexOf(q) >= 0) {
          out += '<div class="hcard"><div class="hcat">' + esc(DATA[i].title) + '</div><div class="htext" style="font-size:.95rem">' + esc(x.text) + '</div></div>';
          n++;
        }
      }
    }
    var hh = 0;
    for (i = 0; i < HAD().length && hh < 15; i++) {
      x = HAD()[i];
      if (nText(x).indexOf(q) >= 0 || (x.sharh && nSharh(x).indexOf(q) >= 0)) {
        out += '<div class="hcard"><div class="hhead"><span class="hbadge ' + ((x.grade || '').indexOf('صحيح') === 0 ? 'ok' : 'good') + '">' + esc(x.grade) + '</span><span class="hcat">حديث</span></div>' +
          '<div class="htext" style="font-size:.95rem">' + esc(x.text) + '</div><div class="href">' + esc(x.ref) + '</div></div>';
        hh++;
      }
    }
    var qr = searchQuran(S.gq || '');
    for (i = 0; i < qr.length && i < 8; i++) {
      out += '<div class="hcard"><div class="hcat">القرآن · صفحة ' + ar(qr[i].page) + '</div>' +
        '<div class="htext" style="font-size:1rem">' + esc(qr[i].t) + '</div>' +
        '<button class="btn btn-ghost" style="margin-top:8px" onclick="App.openPage(' + qr[i].page + ')">افتح الصفحة</button></div>';
    }
    var src = SEERAH2.length ? SEERAH2 : SEERAH;
    for (i = 0; i < src.length && i < 6; i++) {
      x = src[i];
      if (normAr(x.t + ' ' + x.x).indexOf(q) >= 0) {
        out += '<div class="hcard"><div class="hcat">السيرة · ' + esc(x.y) + '</div><div class="se-t" style="font-size:.9rem">' + esc(x.t) + '</div>' +
          '<div class="muted" style="margin-top:6px">' + esc(x.x.slice(0, 220)) + '</div></div>';
      }
    }
    el.innerHTML = out || '<div class="muted" style="padding:8px 4px">لا توجد نتائج. جرّب كلمة أخرى.</div>';
    try { afterRender(); } catch (e2) { window.__arErr = String(e2 && e2.message); }
  }

  /* ---------------- B: whole-app search ---------------- */
  var GS = { rows: [], more: {} };
  var GS_SCREENS = [
    ['الرئيسية', 'home', 'مواقيت الصلاة اليوم'], ['المصحف', 'mushaf', 'قرآن صفحة'], ['الأذكار', 'adhkar', 'أذكار الصباح المساء'],
    ['المكتبة', 'books', 'كتب'], ['السنة', 'sunnah', 'حديث سيرة غزوات صحابة'], ['الإعدادات', 'settings', 'ضبط'],
    ['المسبحة', 'tasbih', 'تسبيح عداد'], ['القبلة', 'qibla', 'اتجاه'], ['يوم الجمعة', 'friday', 'جمعة'], ['رمضان', 'ramadan', 'صيام'],
    ['ملخّص التقدم', 'stats', 'إحصاءات'], ['أدعية من القرآن', 'duas', 'دعاء ربنا'], ['أدعية المواقف', 'mawaqif', 'دعاء'],
    ['التقويم', 'cal', 'هجري'], ['جدول الشهر', 'mtimes', 'مواقيت الشهر'], ['الختمة', 'khatma', 'خطة ختم'], ['قصص الأنبياء', 'prophets', 'نبي'],
    ['القرّاء', 'audio', 'صوت تلاوة قارئ'], ['وضع الحفظ', 'hifz', 'حفظ مراجعة'], ['بحث في القرآن', 'qsearch', 'آية'],
    ['الأربعون النووية', 'nawawi', 'حديث نووي'], ['أسماء الله الحسنى', 'names', 'اسم'], ['رياض الصالحين', 'riyad', 'حديث'], ['سجل الدخول', 'sec', 'أمان']
  ];
  var GS_SET = ['المظهر', 'ألوان وخطوط', 'آية اليوم', 'حجم الخط', 'الإشعارات', 'الأذونات والتشغيل', 'التذكيرات الدورية', 'الأرقام والتعلّم', 'وضع التركيز وقت الصلاة', 'الأمان وسجل الدخول', 'قفل التطبيق', 'النسخ التلقائي', 'موقع الصلاة', 'أوقات التذكير', 'تذكيراتي', 'بعد الصلاة', 'صوت الأذان', 'النسخة الاحتياطية', 'الورد والحفظ', 'التنبيهات', 'عن التطبيق'];
  function gsPush(sec, tag, t, s, f) { sec.push({ tag: tag, t: t, s: s || '', f: f }); }
  function gsSnip(txt, nq) {
    var s = String(txt || '').replace(/\s+/g, ' ');
    if (s.length <= 150) return s;
    var k = normAr(s).indexOf(nq); k = k < 0 ? 0 : Math.max(0, k - 30);
    return (k > 0 ? '… ' : '') + s.slice(k, k + 150) + ' …';
  }
  function gsScrollTo(sel, i) {
    setTimeout(function () { var l = document.querySelectorAll(sel), el = l[i], m = $('#main'); if (el && m) m.scrollTop = Math.max(0, el.offsetTop - 90); }, 80);
  }
  function gsCollect(raw) {
    var nq = normAr(raw), S2 = [], i, j, x;
    var sec = function (k, title) { var o = { k: k, title: title, rows: [] }; S2.push(o); return o.rows; };
    var A = sec('scr', 'الشاشات والإعدادات');
    GS_SCREENS.forEach(function (r) { if (normAr(r[0] + ' ' + r[2]).indexOf(nq) >= 0) gsPush(A, 'شاشة', r[0], '', function () { go(r[1]); }); });
    GS_SET.forEach(function (n) { if (normAr(n).indexOf(nq) >= 0) gsPush(A, 'الإعدادات', n, '', function () { go('settings'); setTimeout(function () { var h = document.querySelectorAll('#main .card-head h2'); for (var k = 0; k < h.length; k++) if (h[k].textContent.trim() === n) { var c = h[k].closest('.card'); if (c) c.classList.remove('collapsed'); var m = $('#main'); if (m && c) m.scrollTop = Math.max(0, c.offsetTop - 90); } }, 120); }); });
    var B = sec('sur', 'السور');
    SURAHS.forEach(function (s) { if (normAr(s.name).indexOf(nq) >= 0 || normAr('سورة ' + s.name).indexOf(nq) >= 0) gsPush(B, 'سورة', 'سورة ' + s.name, ar(s.ayahs) + ' آية · ' + s.type + ' · صفحة ' + ar(s.page), function () { openSurah(s.n); }); });
    var C = sec('ay', 'القرآن');
    if (nq.length >= 2) searchQuran(raw).forEach(function (r) { gsPush(C, r.tm ? 'القرآن (التفسير)' : 'القرآن', surahName(r.s) + ' · آية ' + ar(r.a), gsSnip(r.tm ? r.f : r.t, nq), function () { openAt(r.page, r.a); }); });
    var D = sec('adh', 'الأذكار');
    SX.find('adh', raw, 400).forEach(function (h) { var it = h.d, c = DATA[it.ci]; if (!c) return; gsPush(D, c.title, c.title, gsSnip(it.text, nq), function () { goCat(it.ci); }); });
    var E = sec('had', 'الأحاديث');
    SX.find('had', raw, 400).forEach(function (r0) { var h = HAD()[r0.d.i]; if (!h) return; gsPush(E, h.grade || 'حديث', 'حديث رقم ' + ar(h.no), gsSnip(h.text, nq) + (h.ref ? ' (' + h.ref + ')' : ''), function () { S.sunTab = 0; go('sunnah'); setTimeout(function () { openHadith(h.no); }, 120); }); });
    var F = sec('nw', 'الأربعون النووية');
    SX.find('naw', raw, 400).forEach(function (r1) { var h = NAWAWI[r1.d.i]; if (!h) return; gsPush(F, 'الأربعون', 'حديث ' + ar(h.n), gsSnip(h.text, nq), function () { go('nawawi'); gsScrollTo('#main .hcard.nw', r1.d.i); }); });
    var G = sec('riy', 'رياض الصالحين');
    SX.find('riy', raw, 400).forEach(function (r2) { var x2 = RIY().h[r2.d.i]; if (!x2) return; gsPush(G, 'رياض الصالحين', x2[3] || 'حديث', gsSnip(x2[2], nq), function () { RY.q = raw; RY.b = -1; RY.lim = 25; go('riyad'); }); });
    var H = sec('bk', 'الكتب');
    SX.find('bk', raw, 400).forEach(function (r3) { var b = (window.BOOKS || [])[r3.d.i]; if (!b) return; gsPush(H, b.c || 'كتاب', b.t, b.a, function () { BK.q = b.t; BK.cat = 'الكل'; go('books'); }); });
    var I = sec('nm', 'أسماء الله الحسنى');
    SX.find('nm', raw, 400).forEach(function (r4) { var n4 = NAMES99[r4.d.i]; if (!n4) return; gsPush(I, 'الأسماء', n4.ar, n4.mean, function () { go('names'); gsScrollTo('#main .name-row', r4.d.i); }); });
    var J = sec('du', 'الأدعية');
    try { SX.find('du', raw, 400).forEach(function (r5) { var d = qDuas()[r5.d.i]; if (!d) return; gsPush(J, 'دعاء من القرآن', surahName(d.s) + ' · آية ' + ar(d.n), gsSnip(d.t, nq), function () { go('duas'); }); }); } catch (e) {}
    var K = sec('se', 'السيرة');
    SX.find('se', raw, 400).forEach(function (r6) { var s6 = (SEERAH2.length ? SEERAH2 : SEERAH)[r6.d.i]; if (!s6) return; gsPush(K, s6.y || 'السيرة', s6.t, gsSnip(s6.x, nq), function () { S.sunTab = 2; go('sunnah'); gsScrollTo('#selist .se-card', r6.d.i); }); });
    var L = sec('rc', 'القرّاء');
    RECS.forEach(function (r) { if (normAr(r.n).indexOf(nq) >= 0) gsPush(L, 'قارئ', String(r.n).replace(/\s*[(（][^)）]*[)）]\s*/g, ''), '', function () { go('audio'); }); });
    return S2;
  }
  var _gsPaint0 = paintSearch;
  paintSearch = function () {
    var raw = (S.gq || '').trim(), nq = normAr(raw), el = $('#gres');
    if (!el) return;
    if (nq.length < 2) { _gsPaint0(); return; }
    var secs = gsCollect(raw), h = '', total = 0;
    GS.rows = [];
    secs.forEach(function (s) {
      if (!s.rows.length) return;
      total += s.rows.length;
      var lim = GS.more[s.k] || 5;
      h += '<div class="card gs-sec"><div class="card-head"><h2>' + esc(s.title) + '</h2><span class="chip-count">' + ar(s.rows.length) + '</span></div>';
      s.rows.slice(0, lim).forEach(function (r) {
        GS.rows.push(r);
        h += '<button class="gs-row" onclick="App.gsGo(' + (GS.rows.length - 1) + ')"><span class="gs-tag">' + esc(r.tag) + '</span><b>' + esc(r.t) + '</b>' + (r.s ? '<span class="gs-s">' + esc(r.s) + '</span>' : '') + '</button>';
      });
      if (s.rows.length > lim) h += '<button class="btn btn-ghost sm gs-more" onclick="App.gsMore(\'' + s.k + '\')">عرض المزيد (' + ar(s.rows.length - lim) + ')</button>';
      h += '</div>';
    });
    el.innerHTML = total ? h : '<div class="muted" style="padding:8px 4px">لا توجد نتائج. جرّب كلمة أخرى.</div>';
  };
  function gsGo(i) { var r = GS.rows[i]; if (r && r.f) r.f(); }
  function gsMore(k) { GS.more[k] = (GS.more[k] || 5) + 15; var m = $('#main'), t = m ? m.scrollTop : 0; paintSearch(); if (m) m.scrollTop = t; }
  function openGSearch() { S.gq = ''; GS.more = {}; go('search'); setTimeout(function () { var i = document.getElementById('gq'); if (i) i.focus(); }, 120); }

  /* ---------------- settings ---------------- */
  function loadLoc() {
    var o = null, n = native();
    if (n) { try { o = JSON.parse(n.loc()); } catch (e) {} }
    if (!o || !o.lat) o = loadJSON('loc', null);
    if (o && o.lat) {
      LOC = { name: o.name || 'القاهرة', lat: o.lat, lon: o.lon, tz: o.tz || 'Africa/Cairo' };
      LAT = LOC.lat; LON = LOC.lon;
    }
  }

  function setCity(name, lat, lon, tz) {
    LOC = { name: name || 'موقعي', lat: lat, lon: lon, tz: tz || '' };
    LAT = lat; LON = lon;
    store('loc', JSON.stringify(LOC));
    var n = native();
    if (n) { try { n.setLoc(lat, lon, LOC.name, LOC.tz); } catch (e) {} }
    closeLoc();
    buzz(12);
    toast('موقع الصلاة: ' + LOC.name);
    render();
  }

  function openLoc() { paintLocs(''); var el = $('#locs'); if (el) el.classList.add('on'); }
  function closeLoc() { var el = $('#locs'); if (el) el.classList.remove('on'); }

  function paintLocs(f) {
    var el = $('#lbody');
    if (!el) return;
    var q = (f || '').trim();
    var h = '<div style="display:flex;gap:8px;margin-bottom:12px">' +
      '<button class="btn" style="flex:1" onclick="App.useDevice()">استخدم موقعي الحالي</button></div>' +
      '<div class="muted" style="margin-bottom:10px">الموقع الحالي: <b>' + esc(LOC.name) + '</b> · <span dir="ltr">' +
      LOC.lat.toFixed(3) + ', ' + LOC.lon.toFixed(3) + '</span></div>' +
      '<input class="qin" id="lq" placeholder="ابحث عن مدينة" oninput="App.locFilter(this.value)" value="' + esc(q) + '">' +
      '<div style="margin-top:10px">';
    var shown = 0;
    for (var i = 0; i < LOCS.length; i++) {
      var c = LOCS[i];
      if (q && c[0].indexOf(q) < 0) continue;
      shown++;
      var on = (c[0] === LOC.name);
      h += '<button class="surah' + (on ? ' on' : '') + '" onclick="App.setCity(\'' + c[0] + '\',' + c[1] + ',' + c[2] + ',\'' + c[3] + '\')">' +
        '<span class="snm">' + esc(c[0]) + '</span>' +
        '<span class="stp" dir="ltr">' + c[1].toFixed(2) + ', ' + c[2].toFixed(2) + '</span>' +
        (on ? '<span class="spg">الحالي</span>' : '') + '</button>';
    }
    if (!shown) h += '<div class="muted">لا توجد مدينة بهذا الاسم. جرّب «موقعي الحالي».</div>';
    h += '</div>';
    el.innerHTML = h;
  }
  function locFilter(v) { paintLocs(v); var i = $('#lq'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }

  function useDevice() {
    var n = native();
    if (!n) { toast('تحديد الموقع متاح داخل التطبيق'); return; }
    toast('جاري تحديد موقعك…');
    try { n.deviceLoc(); } catch (e) { toast('تعذّر تحديد موقعك'); }
  }
  window.onDeviceLoc = function (o) {
    if (!o || o.err) { toast('تعذّر تحديد موقعك. اختر مدينة من القائمة'); return; }
    var tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    setCity(o.name || 'موقعي', o.lat, o.lon, tz);
  };

  function dndOn() {
    var n = native();
    if (n && n.dndGranted) { try { return !!n.dndGranted(); } catch (e) {} }
    return false;
  }
  function openDnd() {
    var n = native();
    if (n && n.openDndAccess) { try { n.openDndAccess(); return; } catch (e) {} }
    toast('هذه صلاحية من إعدادات النظام: الصوت و«عدم الإزعاج»');
  }
  function renderSettings() {
    var s = { prayer: true, pre: true, hourly: true, content: true, ongoing: false, adhkar: true, wird: true, ask: true };
    var n = native();
    if (n) { try { var o = JSON.parse(n.settings()); for (var k in o) if (o.hasOwnProperty(k)) s[k] = o[k]; } catch (e) {} }

    function row(k, t, d) {
      return '<div class="set-row"><div><div class="t">' + t + '</div><div class="d">' + d + '</div></div>' +
        '<button class="sw' + (s[k] ? ' on' : '') + '" onclick="App.togglePref(\'' + k + '\')" aria-label="' + t + '"></button></div>';
    }
    var hc = load('hc', '0') === '1';
    var tp = themePref();
    var seg = '<div class="seg" style="margin:0 0 4px">' +
      '<button class="' + (tp === 'auto' ? 'on' : '') + '" onclick="App.setTheme(\'auto\')">تلقائي</button>' +
      '<button class="' + (tp === 'day' ? 'on' : '') + '" onclick="App.setTheme(\'day\')">نهار</button>' +
      '<button class="' + (tp === 'night' ? 'on' : '') + '" onclick="App.setTheme(\'night\')">ليل</button>' +
      '<button class="' + (tp === 'amoled' ? 'on' : '') + '" onclick="App.setTheme(\'amoled\')">أسود</button>' +
      '<span class="ind"></span></div>';
    var h = '<div class="card"><div class="card-head"><h2>المظهر</h2></div>' + seg +
      '<div class="muted" style="margin:0 4px 2px">الموسم بيتغيّر لوحده: الجمعة يوم الجمعة لحد المغرب، ورمضان طول الشهر.</div>' +
      '<div class="set-row" style="margin-top:12px"><div><div class="t">تباين عالٍ</div><div class="d">نصوص أوضح وحدود أقوى</div></div>' +
      '<button class="sw' + (hc ? ' on' : '') + '" onclick="App.toggleHC()"></button></div>' +
      '<div class="muted" style="margin-top:10px">يبدّل الوضع التلقائي بين النهار والليل بحسب الصلاة: نهاري من قبل الفجر بنصف ساعة حتى المغرب، وليلي بعد ذلك.</div></div>';

    var fs = load('fs', '1');
    h += '<div class="card"><div class="card-head"><h2>حجم الخط</h2></div><div class="seg">' +
      '<button class="' + (fs === '0.9' ? 'on' : '') + '" onclick="App.setFont(0.9)">صغير</button>' +
      '<button class="' + (fs === '1' ? 'on' : '') + '" onclick="App.setFont(1)">عادي</button>' +
      '<button class="' + (fs === '1.12' ? 'on' : '') + '" onclick="App.setFont(1.12)">كبير</button>' +
      '<button class="' + (fs === '1.25' ? 'on' : '') + '" onclick="App.setFont(1.25)">أكبر</button>' +
      '<span class="ind"></span></div><div class="muted" style="margin-top:10px">يغيّر حجم كل نصوص التطبيق.</div></div>';

    h += '<div class="card"><div class="card-head"><h2>الإشعارات</h2></div>' +
      row('prayer', 'تنبيه عند الأذان', 'خمس صلوات في مواعيدها') +
      row('pre', 'تنبيه قبل الصلاة ' + ar(parseInt(load('preMin', '10'), 10) || 10) + ' دقائق', 'استعداد مبكر') +
      row('adhkar', 'تذكير أذكار الصباح والمساء والنوم', 'بعد الفجر والعصر وبعد العشاء') +
      row('adhanSound', 'تشغيل الصوت مع إشعار الأذان', 'لو مقفول، الإشعار ييجي بدون صوت') +
      row('keepAlive', 'العمل الدائم في الخلفية', 'إشعار ثابت يمنع النظام من إيقاف التطبيق') +
      row('wird', 'تذكير ورد القرآن', 'كل يوم الساعة ٨ مساءً') +
      row('content', 'حديث ومعلومة', 'حديث أو معلومة كل ٤ ساعات') +
      row('ongoing', 'إشعار دائم', 'يظهر في شريط الإشعارات') +
      '<div class="set-row"><div><div class="t">استثناء الأذان من «لا تزعجني»</div><div class="d">' +
      (dndOn() ? 'مفعّل — الأذان هيوصل حتى لو الهاتف في وضع الصامت' : 'محتاج صلاحية الوصول لسياسة الإشعارات') +
      '</div></div><button class="btn btn-ghost" style="width:auto;padding:0 14px;height:36px;flex:0 0 auto" onclick="App.openDnd()">افتح</button></div>' +
      '<div class="muted" style="margin:6px 4px 0">من إشعار الأذان يمكنك الضغط على «صليت» فيُغلق الإشعار ويتوقف الصوت، أو «ذكّرني بعد ١٠ دقائق».</div>' +
      '<div class="muted" style="margin:10px 4px 0">تذكير الذكر والصلاة على النبي ﷺ يعمل كل ساعة دائمًا ولا يحتاج إلى تفعيل. يمكنك ضبط بدايته ونهايته من «أوقات التذكير».</div>' +
      '</div>';

    var ps = permState();
    function pill(ok, t) { return '<span class="pstat' + (ok ? ' ok' : '') + '">' + (ok ? '✓ ' : '✕ ') + t + '</span>'; }
    h += '<div class="card"><div class="card-head"><h2>الأذونات والتشغيل</h2><span class="chip-count">' +
      (ps.notif && ps.exact ? 'جاهز' : 'يحتاج إكمال') + '</span></div>' +
      '<div class="pstats">' + pill(ps.notif, 'الإشعارات') + pill(ps.exact, 'تنبيهات دقيقة') + pill(ps.fullscreen, 'شاشة كاملة') +
      pill(ps.battery, 'توفير الطاقة') + pill(ps.location, 'الموقع') + '</div>' +
      updRowHTML() +
      '<div class="btn-row" style="margin-top:12px">' +
      '<button class="btn" onclick="App.openSetup()">شاشة الإعداد</button>' +
      '<button class="btn btn-ghost" onclick="App.testAdhan(2)">أذان تجريبي</button>' +
      '</div>' +
      '<div class="muted" style="margin-top:10px">«أذان تجريبي» يفتح شاشة الأذان كما ستظهر في موعد الصلاة.</div></div>';

    var re = parseInt(load('rotaEvery', '2'), 10) || 2;
    var qOn = loadBool('quietOn');
    var qf = parseInt(load('quietFrom', '23'), 10), qt = parseInt(load('quietTo', '6'), 10);
    function qseg(cur, fn, opts) {
      var o = '<div class="seg">';
      for (var i = 0; i < opts.length; i++) o += '<button class="' + (cur === opts[i][0] ? 'on' : '') + '" onclick="App.' + fn + '(\'' + opts[i][0] + '\')">' + opts[i][1] + '</button>';
      return o + '</div>';
    }
    var ab = {};
    if (n && n.autoBackupState) { try { ab = JSON.parse(n.autoBackupState()) || {}; } catch (e) {} }
    var abTxt = ab.ts ? ar(new Date(ab.ts).toLocaleString('ar-EG')) : 'لم يحصل نسخ تلقائي بعد';
    h += '<div class="card"><div class="card-head"><h2>التذكيرات الدورية</h2><span class="chip-count">' + ar(re) + ' ساعات</span></div>' +
      '<div class="muted" style="margin-bottom:8px">ذكر، أو صلاة على النبي ﷺ، أو حديث بمصدره، أو آية، أو فائدة — بالتبادل بدون تكرار متتالٍ.</div>' +
      qseg(re, 'setRotaEvery', [['1','كل ساعة'],['2','كل ساعتين'],['3','كل ٣ ساعات'],['4','كل ٤ ساعات']]) +
      '<div class="set-row" style="margin-top:12px"><div><div class="t">ساعات الهدوء</div><div class="d">توقف التذكيرات في وقت نومك</div></div>' +
      '<button class="sw' + (qOn ? ' on' : '') + '" onclick="App.setQuiet(' + (qOn ? 'false' : 'true') + ')"></button></div>' +
      (qOn ? quietTimesHTML() : '') +
      '</div>';

    var nm = load('numerals', 'ar'), ad = load('adapt', '1') === '1';
    h += '<div class="card"><div class="card-head"><h2>الأرقام والتعلّم</h2></div>' +
      '<div class="set-row" style="margin-top:12px"><div><div class="t">تذكير الورد في وقتك</div><div class="d">تذكير الورد قبل موعدك المعتاد بساعة</div></div><button class="sw' + (ad ? ' on' : '') + '" onclick="App.toggleAdapt()"></button></div>' +
      '<div class="set-row"><div><div class="t">تذكير متحرك</div><div class="d">آية تظهر كل فترة ومعها اسم السورة ورقم الآية</div></div><button class="sw' + (load('remOff', '0') === '1' ? '' : ' on') + '" onclick="App.remOff()"></button></div></div>';
    h += focusCardHTML();
    h += '<div class="card"><div class="card-head"><h2>الأمان وسجل الدخول</h2></div><div class="muted" style="margin-bottom:10px">وقت كل فتح للتطبيق ومحاولات الرمز الخاطئ وإنذار المتسلل.</div><button class="btn btn-ghost" onclick="App.go(\'sec\')">افتح سجل الدخول</button></div>';
    var lk = lockOn();
    h += '<div class="card"><div class="card-head"><h2>قفل التطبيق</h2><span class="chip-count">' + (lk ? 'مفعّل' : 'غير مفعّل') + '</span></div>' +
      '<div class="muted" style="margin-bottom:12px">رمز من ٤ أرقام يمنع فتح التطبيق لغيرك. الرمز محفوظ مشفّرًا على الجهاز.</div>' +
      '<div class="btn-row"><button class="btn" onclick="App.askSetPin()">' + (lk ? 'تغيير الرمز' : 'تفعيل القفل') + '</button>' +
      (lk ? '<button class="btn btn-ghost" onclick="App.setLockPin(\'\')">إيقاف القفل</button>' : '') + '</div></div>';

    h += '<div class="card"><div class="card-head"><h2>النسخ التلقائي</h2><span class="chip-count">' + (ab.exists ? 'موجود' : 'لا يوجد') + '</span></div>' +
      '<div class="muted" style="margin-bottom:10px">نسخة كاملة من بياناتك تُحفظ داخل ملفات التطبيق كل يوم، وتُستعاد تلقائيًا إذا احتجت إليها. آخر نسخة: ' + esc(abTxt) + '.</div>' +
      '<button class="btn btn-ghost" onclick="App.autoBackupNow(true)">اعمل نسخة الآن</button></div>';

    h += '<div class="card"><div class="card-head"><h2>موقع الصلاة</h2></div>' +
      '<div class="muted" style="margin-bottom:10px">المواقيت محسوبة لـ <b>' + esc(LOC.name) + '</b> <span dir="ltr">(' +
      LOC.lat.toFixed(3) + ', ' + LOC.lon.toFixed(3) + ')</span>. الحساب بدون إنترنت.</div>' +
      '<div class="btn-row"><button class="btn" onclick="App.openLoc()">تغيير الموقع</button>' +
      '<button class="btn btn-ghost" onclick="App.useDevice()">موقعي الحالي</button></div></div>';

    var wh = load('wirdHour', '20'), hf = load('hourlyFrom', '8'), ht = load('hourlyTo', '22'), pm = load('preMin', '10');
    function numseg(cur, opts, fn) {
      var o = '<div class="seg" style="margin:0 0 4px">';
      for (var i = 0; i < opts.length; i++) o += '<button class="' + (cur === opts[i][0] ? 'on' : '') + '" onclick="App.' + fn + '(\'' + opts[i][0] + '\')">' + opts[i][1] + '</button>';
      return o + '</div>';
    }
    h += timesCardHTML();
    h += customCardHTML();

    var askMin = load('askMin', '12');
    h += '<div class="card"><div class="card-head"><h2>بعد الصلاة</h2></div>' +
      row('ask', 'سؤال بعد كل صلاة', 'هل صليت؟ مع أزرار: صليت / بعد ١٥ دقيقة') +
      '<div class="muted" style="margin:10px 0 8px">وقت السؤال بعد دخول الوقت</div>' +
      numseg(askMin, [['10','١٠ دقائق'],['12','١٢ دقيقة'],['15','١٥ دقيقة'],['20','٢٠ دقيقة']], 'setAskMin') +
      '<div class="muted" style="margin-top:8px">لو ضغطت «صليت» يفتح التطبيق أذكار ما بعد الصلاة ويسجّل الصلاة في سجل الصلوات بالرئيسية.</div></div>';

    var mz = load('muezzin', '0');
    h += '<div class="card"><div class="card-head"><h2>نغمة الأذان</h2></div>' +
      '<div class="seg" style="margin:0 0 8px">' +
      '<button class="' + (mz === '0' ? 'on' : '') + '" onclick="App.setMuezzin(\'0\')">أذان كامل</button>' +
      '<button class="' + (mz === '1' ? 'on' : '') + '" onclick="App.setMuezzin(\'1\')">أذان قصير</button>' +
      '<span class="ind"></span></div>' +
      '<div class="muted">الأذان يعمل بدون إنترنت.<br>' +
      '«أذان كامل» مدته ٢:٣٤، و«أذان قصير» مدته ٠:٤٢. اسمع الاثنين بزر «اسمع الصوت المختار».</div>' +
      '<div class="btn-row" style="margin-top:10px"><button class="btn btn-primary" onclick="App.adhanTry()">اسمع الصوت المختار</button>' +
      '<button class="btn btn-ghost" onclick="App.adhanStopPreview()">إسكات</button></div></div>';

    h += '<div class="card"><div class="card-head"><h2>النسخة الاحتياطية</h2></div>' +
      '<div class="muted" style="margin-bottom:10px">تحفظ النسخة تقدّمك: الورد والحفظ والأذكار والموقع والإعدادات. انسخها أو شاركها (واتساب، ملاحظات، بريد) واستعدها في أي وقت.</div>' +
      '<div class="btn-row"><button class="btn" onclick="App.backupCopy()">انسخ النسخة</button>' +
      '<button class="btn btn-ghost" onclick="App.backupShare()">شارك</button></div>' +
      '<div class="btn-row" style="margin-top:8px"><button class="btn btn-primary" onclick="App.backupFile()">احفظ في ملف</button>' +
      '<button class="btn btn-ghost" onclick="App.restoreFile()">استعادة من ملف</button></div>' +
      '<div class="btn-row" style="margin-top:8px"><button class="btn btn-ghost" onclick="App.backupPaste()">استعادة من الحافظة</button></div>' +
      '<textarea id="bkp" class="qin" style="height:92px;margin-top:10px;font-size:.72rem" placeholder="أو الصق نص النسخة هنا ثم اضغط استعادة"></textarea>' +
      '<button class="btn btn-ghost" style="margin-top:8px" onclick="App.backupRestoreText()">استعادة من النص</button></div>';

    var ws = wirdPerDay(), mp = memPerDay();
    var wseg = '<div class="seg" style="margin:0 0 4px">';
    var sizes = [10, 15, 20, 30];
    for (var si = 0; si < sizes.length; si++) {
      wseg += '<button class="' + (ws === sizes[si] ? 'on' : '') + '" onclick="App.setWird(' + sizes[si] + ')">' + sizes[si] + '</button>';
    }
    wseg += '</div>';
    var mseg = '<div class="seg" style="margin:0 0 4px">';
    for (var mi = 1; mi <= 3; mi++) {
      mseg += '<button class="' + (mp === mi ? 'on' : '') + '" onclick="App.setMem(' + mi + ')">' + mi + '</button>';
    }
    mseg += '</div>';
    h += '<div class="card"><div class="card-head"><h2>الورد والحفظ</h2></div>' +
      '<div class="muted" style="margin-bottom:8px">عدد صفحات ورد القرآن في اليوم</div>' + wseg +
      '<div class="muted" style="margin:10px 0 8px">عدد صفحات الحفظ في اليوم (جزء عمّ من الآخر)</div>' + mseg + '</div>';

    h += '<div class="card"><div class="card-head"><h2>التنبيهات</h2></div>' +
      '<button class="btn btn-ghost" onclick="App.testNotify()">جرّب إشعارًا الآن</button>' +
      '<div class="btn-row"><button class="btn btn-ghost" onclick="App.openNotifySettings()">إعدادات الإشعارات</button>' +
      '<button class="btn btn-ghost" onclick="App.openBattery()">البطارية</button></div>' +
      '<div class="muted" style="margin-top:10px">إذا لم تصل الإشعارات، فاسمح بها واستثنِ التطبيق من توفير البطارية.</div></div>';

    h += '<div class="card"><div class="card-head"><h2>عن التطبيق</h2></div>' +
      '<div class="muted">Sakinah — الإصدار <span id="verTaps">' + (updAr(updInfo().name) || '') + '</span><br>أذكار الصباح والمساء والنوم وبعد الصلاة، مواقيت الصلاة لموقعك بدون إنترنت، ورد ١٥ صفحة يوميًا، وصفحة حفظ من جزء عمّ.<br><br>نصوص الأذكار من حصن المسلم. صفحات المصحف من مصحف المدينة (رواية حفص).</div><div style="margin-top:10px"><button class="btn btn-ghost" onclick="App.vpProbe()">فحص دعم تصدير الفيديو</button><div class="muted" id="vpProbeOut" style="margin-top:8px;direction:rtl"></div></div></div>';

    /* v20.35: شاشة قياس واحدة، زر واحد، أرقام من الجهاز نفسه */
    h += '<div class="card"><div class="card-head"><h2>قياس</h2></div>' +
      '<div class="muted">يقيس النسخة، وتنزيل باب واحد من الموسوعة، وترميز مقطع ٣ ثواني على الجهاز ده.</div>' +
      '<div class="btn-row"><button class="btn" onclick="App.diagRun()">ابدأ القياس</button>' +
      '<button class="btn btn-ghost" onclick="App.diagCopy()">انسخ النتيجة</button></div>' +
      '<div class="btn-row"><button class="btn btn-ghost" onclick="App.diagSave()">احفظ فيديو تجربة</button></div>' +
      '<div id="diagSaved"></div>' +
      '<pre id="diagOut" class="muted" style="white-space:pre-wrap;direction:ltr;text-align:left;font-size:12px;margin-top:10px"></pre></div>';

    $('#main').innerHTML = '<div class="screen">' + updTopCard() + h + '</div>';
  }

  /* ================= v20.35: measurement, one screen ================= */
  var DIAG = { txt: '' };
  function diagLine(k, v) {
    DIAG.txt += k + ': ' + v + '\n';
    var o = document.getElementById('diagOut');
    if (o) o.textContent = DIAG.txt;
  }
  function diagRun(cb) {
    DIAG.cb = cb || null;
    var n = native(), t0 = Date.now();
    DIAG.txt = '';
    diagLine('t', new Date().toISOString());
    try { var vi = JSON.parse(n.versionInfo()); diagLine('versionInfo', 'name=' + vi.name + ' code=' + vi.code); }
    catch (e) { diagLine('versionInfo', 'ERR ' + e); }
    try { diagLine('version', String(n.version ? n.version() : 'no method')); } catch (e) { diagLine('version', 'ERR ' + e); }
    try { diagLine('webview', String(navigator.userAgent || '').slice(0, 140)); } catch (e) {}
    var has = '';
    try { has = String(n.dlHas ? n.dlHas('ch-01.json.gz') : 'no method'); } catch (e) { has = 'ERR ' + e; }
    diagLine('dlHas(ch-01)', JSON.stringify(has));
    try { diagLine('dlStatus', String(n.dlStatus ? n.dlStatus() : 'no method')); } catch (e) { diagLine('dlStatus', 'ERR ' + e); }
    diagLine('parts', MWB.PARTS.length + ' total=' + MWB.total);
    try { var _df = devFree(); diagLine('device free MB', _df >= 0 ? String(Math.round(_df / 1048576)) : 'unknown'); } catch (e) {}
    try { diagLine('export mime', String(VP_REC.mime || 'not picked yet')); } catch (e) {}
    try { diagLine('export save', String(window.__vpSave || 'none')); } catch (e) {}
    if (navigator.storage && navigator.storage.estimate) {
      navigator.storage.estimate().then(function (est) {
        diagLine('space MB', 'quota=' + Math.round((est.quota || 0) / 1048576) + ' usage=' + Math.round((est.usage || 0) / 1048576));
        diagChapter();
      }).catch(function (e) { diagLine('space', 'ERR ' + e); diagChapter(); });
    } else diagChapter();
  }
  function diagChapter() {
    var n = native(), p = MWB.PARTS[0], t0 = Date.now();
    var before = '';
    try { before = String(n.dlHas('ch-01.json.gz')); } catch (e) { before = 'ERR ' + e; }
    diagLine('ch-01 on device', JSON.stringify(before));
    if (before && before !== '') {
      try { n.dlDelete('ch-01.json.gz'); diagLine('ch-01 stale deleted', 'yes'); } catch (e) {}
    }
    var st = setInterval(function () {
      try { var s2 = String(n.dlStatus ? n.dlStatus() : ''); if (s2 && s2 !== '[]') diagLine('  status', s2 + ' at ' + (Date.now() - t0) + 'ms'); } catch (e) {}
    }, 1500);
    mwbDlOne(p).then(function () {
      diagLine('download done ms', Date.now() - t0);
      return mwbReadJson(p.n);
    }).then(function (txt) {
      clearInterval(st);
      var cnt = 0;
      try { cnt = JSON.parse(txt).length; } catch (e) { diagLine('parse', 'ERR ' + e); }
      diagLine('ch-01 chars', txt.length);
      diagLine('ch-01 entries', cnt + ' expected ' + p.c);
      diagLine('ch-01 total ms', Date.now() - t0);
      diagVideo();
    }).catch(function (e) {
      clearInterval(st);
      diagLine('ch-01 ERR', String((e && e.message) || e) + ' after ' + (Date.now() - t0) + 'ms');
      diagVideo();
    });
  }
  function diagVideo() {
    var W = 1080, H = 1920, FPS = 60, N = 3 * FPS;
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var ctx = cv.getContext('2d', { alpha: false });
    var t0 = Date.now(), drew = 0;
    vpPickVideo(W, H, false).then(function (vc) {
      diagLine('codec', vc ? vc.codec : 'none');
      if (!vc) { diagLine('video', 'no codec on this device'); return; }
      /* v20.37: بنقيس المسار اللي التصدير بيمشي فيه فعلاً، مش مسار مش موجود */
      if (!vc.mp4) {
        W = 720; H = 1280; FPS = 30; N = 3 * FPS;
        cv.width = W; cv.height = H;
        ctx = cv.getContext('2d', { alpha: false });
        diagLine('video size', W + 'x' + H + '@' + FPS);
      }
      return vpEncode(cv, ctx, N, FPS, function (i) {
        drew = i + 1;
        ctx.fillStyle = (i % 2) ? '#0b2d22' : '#0e3a2c';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#e8d9a8';
        ctx.fillRect(80, 200 + (i % 40) * 20, 900, 60);
      }, vc).then(function (frames) {
        diagLine('video', 'ok frames=' + frames.length + ' pushed=' + drew + ' flush=resolved ms=' + (Date.now() - t0));
      });
    }).catch(function (e) {
      diagLine('video ERR', String((e && e.message) || e) + ' pushed=' + drew + ' ms=' + (Date.now() - t0));
    }).then(function () {
      var f = DIAG.cb; DIAG.cb = null;
      if (f) { try { f(); } catch (e) {} }
    });
  }
  /* v20.37: الجهاز بيقيس نفسه أول تشغيل بعد كل نسخة، من غير ما نطلب منه حاجة */
  function diagAuto() {
    var n = native();
    if (!n || window.__diagBusy) return;
    var code = '';
    try { code = String(JSON.parse(n.versionInfo()).code || ''); } catch (e) { return; }
    if (!code || load('diagCode', '') === code) return;
    window.__diagBusy = 1;
    store('diagCode', code);
    diagRun(function () {
      window.__diagBusy = 0;
      store('diagLast', DIAG.txt);
      if (S.screen === 'home') { try { renderHome(); } catch (e) {} }
    });
  }
  function diagHomeCard() {
    var t = load('diagLast', '');
    if (!t) return '';
    return '<div class="card"><div class="card-head"><h2>قياس الجهاز</h2>' +
      '<button class="btn btn-ghost" onclick="App.diagCopyLast()">انسخ</button></div>' +
      '<pre class="muted" style="white-space:pre-wrap;direction:ltr;text-align:left;font-size:11px;max-height:240px;overflow:auto">' + esc(t) + '</pre></div>';
  }
  function diagCopyLast() {
    var t = load('diagLast', '');
    try { native().copyText(t); toast('النتيجة اتنسخت'); } catch (e) { toast('النسخ مش متاح'); }
  }
  /* v20.38: حفظ على الجهاز عبر MediaStore، على كارت القياس الأول لحد ما يتأكد */
  function diagSave() {
    var n = native();
    if (!n || !n.saveVideo) { toast('الحفظ على الجهاز مش متاح في النسخة دي'); return; }
    var W = 720, H = 1280, FPS = 30, N = 3 * FPS;
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var ctx = cv.getContext('2d', { alpha: false });
    diagLine('save', 'building');
    vpPickVideo(W, H, false).then(function (vc) {
      if (!vc) throw new Error('no-codec');
      return vpEncode(cv, ctx, N, FPS, function (i) {
        ctx.fillStyle = (i % 2) ? '#0b2d22' : '#0e3a2c';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#e8d9a8';
        ctx.fillRect(60, 200 + (i % 30) * 24, W - 120, 80);
      }, vc).then(function (frames) {
        var blocks = [], k;
        for (k = 0; k < frames.length; k++) blocks.push({ track: 1, ts: frames[k].ts, data: frames[k].data, key: frames[k].key });
        var out = wmMux({
          w: W, h: H, vcodec: vc.cid, frameDurNs: Math.round(1e9 / FPS),
          durationMs: Math.round(N * 1000 / FPS), opusHead: v17opusHead(2, 0),
          codecDelayNs: 0, blocks: blocks
        });
        var blob = new Blob([out], { type: 'video/webm' });
        return new Promise(function (res, rej) {
          var fr = new FileReader();
          fr.onerror = function () { rej(new Error('read')); };
          fr.onabort = function () { rej(new Error('abort')); };
          fr.onload = function () { res(String(fr.result || '')); };
          fr.readAsDataURL(blob);
        }).then(function (b64) {
          var name = 'sakinah-test-' + Date.now() + '.webm';
          var r = '';
          try { r = String(n.saveVideo(name, b64, 'video/webm') || ''); } catch (e) { r = 'ERR|call|' + e; }
          diagLine('save', r);
          var p = r.split('|'), box = document.getElementById('diagSaved');
          if (p[0] === 'OK') {
            toast('اتحفظ في Downloads/Sakinah');
            if (box) box.innerHTML = '<div class="muted" style="direction:ltr;text-align:left;-webkit-user-select:text;user-select:text">' + esc(p[2]) + '</div>' +
              '<button class="btn btn-ghost" onclick="App.diagOpen(\'' + esc(p[1]) + '\',\'video/webm\')">افتح الفيديو</button>';
          } else {
            toast('الحفظ فشل: ' + (p[2] || r));
            if (box) box.innerHTML = '<div class="muted" style="direction:ltr;text-align:left">' + esc(r) + '</div>';
          }
        });
      });
    }).catch(function (e) {
      diagLine('save ERR', String((e && e.message) || e));
      toast('تعذّر تجهيز فيديو التجربة');
    });
  }
  function diagOpen(uri, mime) {
    var n = native(), r = '';
    try { r = String(n.openVideo(uri, mime) || ''); } catch (e) { r = 'ERR|call|' + e; }
    if (!r) return;
    var p = r.split('|');
    if (p[1] === 'no-player') toast('مفيش مشغّل فيديو على الجهاز');
    else toast('مش قدرت أفتح الفيديو');
  }
  function diagCopy() {
    try { native().copyText(DIAG.txt); toast('النتيجة اتنسخت'); } catch (e) { toast('النسخ مش متاح'); }
  }
  (function diagAttach(t) {
    if (window.App) { window.App.diagRun = diagRun; window.App.diagCopy = diagCopy; window.App.diagCopyLast = diagCopyLast; window.App.diagSave = diagSave; window.App.diagOpen = diagOpen; return; }
    if ((t || 0) < 200) setTimeout(function () { diagAttach((t || 0) + 1); }, 25);
  })(0);


  /* v20.10: التحديث المعلّق بيبقى أول كارت في الإعدادات ومفتوح، مش مدفون جوه كارت مطوي.
     ده كان سبب إنه ما لقاش زر التحديث أصلًا في v20.7. */
  function updTopCard() {
    var p = updPending(), cur = updInfo().code || 0;
    if (!p || p.code <= cur) return '';
    return '<div class="card upd-card"><div class="card-head"><h2>تحديث جاهز</h2><span class="chip-count">النسخة ' + esc(updAr(p.name)) + '</span></div>' +
      '<div class="muted">النسخة اللي عندك ' + (updAr(updInfo().name) || '—') + '، والجديدة ' + esc(updAr(p.name)) + '. نزّلها وثبّتها وهتشتغل لوحدها.</div>' +
      (p.tries > 0 ? '<div class="muted" style="margin-top:6px;color:var(--gold)">التثبيت لسه ما تمّ. لو النظام رفض، فعّل «تثبيت التطبيقات» وارجع هنا.</div>' : '') +
      '<div class="btn-row" style="margin-top:10px">' +
      '<button class="btn btn-primary" onclick="App.updOpen()">' + (p.tries > 0 ? 'نزّله تاني' : 'نزّل التحديث') + '</button>' +
      (p.tries > 0 ? '<button class="btn btn-ghost" onclick="App.updRetry()">افتح المثبّت</button>' : '') + '</div></div>';
  }

  /* ---------------- backup / restore ---------------- */
  function bk() {
    var n = native();
    if (n) { try { return n.backup(); } catch (e) {} }
    var o = { __app: 'adhkar-youssef', __v: 1, __at: Date.now() };
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        o[k] = localStorage.getItem(k);
      }
    } catch (e) {}
    return JSON.stringify(o);
  }
  function backupCopy() {
    var s = bk(), n = native();
    if (n) { try { n.copyText(s); toast('تم نسخ النسخة الاحتياطية'); return; } catch (e) {} }
    toast('النسخة جاهزة تحت في الصندوق');
    var t = $('#bkp'); if (t) t.value = s;
  }
  function backupShare() {
    var s = bk(), n = native();
    if (n) { try { n.shareText(s); return; } catch (e) {} }
    backupCopy();
  }
  function doRestore(txt) {
    if (!txt || txt.length < 8) { toast('لا يوجد نص للاستعادة'); return false; }
    var o;
    try { o = JSON.parse(txt); } catch (e) { toast('هذا النص ليس نسخة صحيحة'); return false; }
    if (!o || o.__app !== 'adhkar-youssef') { toast('هذا النص ليس نسخة من التطبيق'); return false; }
    var n = native();
    if (n) {
      var r = 'bad';
      try { r = n.restore(txt); } catch (e) {}
      if (r && r.indexOf('ok') === 0) { toast('تم استرجاع النسخة'); setTimeout(function () { location.reload(); }, 700); return true; }
      toast('تعذّرت استعادة النسخة'); return false;
    }
    try {
      for (var k in o) if (o.hasOwnProperty(k) && k.indexOf('__') !== 0) localStorage.setItem(k, String(o[k]));
    } catch (e) {}
    toast('تم استرجاع النسخة'); setTimeout(function () { location.reload(); }, 700);
    return true;
  }
  function backupFile() {
    var n = native();
    if (n && n.saveBackupFile) { try { n.saveBackupFile(bk()); toast('اختار مكان الملف'); return; } catch (e) {} }
    backupShare();
  }
  function restoreFile() {
    var n = native();
    if (n && n.openBackupFile) { try { n.openBackupFile(); return; } catch (e) {} }
    toast('استعادة الملفات تحتاج أندرويد');
  }
  function restoreFromText(t) { doRestore(t); }

  function backupPaste() {
    var n = native();
    if (n) { try { var t = n.pasteText(); doRestore(t); return; } catch (e) {} }
    toast('الصق النص في الصندوق');
  }
  function backupRestoreText() {
    var t = $('#bkp');
    doRestore(t ? t.value : '');
  }

  function togglePref(k) {
    var n = native();
    var cur = true;
    if (n) { try { cur = !!JSON.parse(n.settings())[k]; } catch (e) {} }
    if (n) { try { n.setPref(k, !cur); } catch (e) {} }
    if (n && k === 'keepAlive' && n.setKeepAlive) { try { n.setKeepAlive(!cur); } catch (e) {} }
    else if (!n) { store('pref_' + k, (!cur) ? '1' : '0'); }
    buzz(10);
    toast(!cur ? 'تم التشغيل' : 'تم الإيقاف');
    renderSettings();
  }
  function setTimePref(k, v, msg) {
    store(k, String(v));
    var n = native();
    if (n) { try { n.reschedule(); } catch (e) {} }
    buzz(10);
    if (msg) toast(msg);
    renderSettings();
  }
  function setWirdHour(v) { setTimePref('wirdHour', v, 'تذكير الورد: ' + v + ':00'); }
  function setHourFrom(v) { setTimePref('hourlyFrom', v, 'التذكير يبدأ ' + v + ':00'); }
  function setHourTo(v) { setTimePref('hourlyTo', v, 'التذكير ينتهي ' + v + ':00'); }
  function setAskMin(v) { setTimePref('askMin', v, 'سؤال بعد الصلاة بعد ' + v + ' دقيقة'); }
  function setPreMin(v) { setTimePref('preMin', v, 'تنبيه قبل الصلاة ' + v + ' دقائق'); }

  function setMuezzin(v) {
    store('muezzin', String(v));
    var n = native();
    if (n) { try { n.reschedule(); } catch (e) {} }
    buzz(10);
    toast(v === '1' ? 'صوت الأذان: أذان ٢' : 'صوت الأذان: أذان ١');
    renderSettings();
  }
  function setWird(n) { store('wirdSize', String(n)); buzz(10); renderSettings(); }
  function setMem(n) { store('memPerDay', String(n)); buzz(10); renderSettings(); }
  function applyHC() {
    try { document.documentElement.classList.toggle('hc', load('hc', '0') === '1'); } catch (e) {}
  }
  function toggleHC() { store('hc', load('hc', '0') === '1' ? '0' : '1'); applyHC(); renderSettings(); }

  function setTheme(p) { store('theme', p); applyTheme(); renderSettings(); toast(p === 'auto' ? 'تلقائي' : p === 'day' ? 'وضع النهار' : (p === 'amoled' ? 'الأسود الكامل' : 'وضع الليل')); }
  function testNotify() { var n = native(); if (n) { try { n.testNotification(); toast('تم إرسال إشعار تجريبي'); } catch (e) {} } else if (window.Notification) { Notification.requestPermission().then(function (r) { if (r === 'granted') new Notification('Sakinah', { body: 'هذا إشعار تجريبي' }); else toast('الإشعارات غير مسموحة'); }); } else toast('الإشعارات تحتاج تطبيق الجوال'); }
  function openNotifySettings() { var n = native(); if (n) { try { n.openNotificationSettings(); } catch (e) {} } else toast('إعدادات الإشعارات في تطبيق الجوال'); }
  function openBattery() { var n = native(); if (n) { try { n.openBatterySettings(); } catch (e) {} } else toast('الإشعارات تحتاج تطبيق الجوال'); }

  /* ---------------- boot ---------------- */
  var _navStack = [];
  function back() {
    try {
      var bk = document.getElementById('bread');
      if (bk && bk.classList.contains('on')) { try { App.bookClose(); } catch (e0) {} return true; }
      var m = $('#duaModal');
      if (m && m.classList.contains('on')) { m.classList.remove('on'); return true; }
      var tp = $('#tpanel');
      if (tp && tp.classList.contains('on')) { tp.classList.remove('on'); return true; }
      var lc = $('#locs');
      if (lc && lc.classList.contains('on')) { lc.classList.remove('on'); return true; }
      var v = $('#viewer');
      if (v && v.classList.contains('on')) { (function () { var _e = document.getElementById('asheet'); if (_e && _e.parentNode) _e.parentNode.removeChild(_e); if (S.sel) S.sel = null; })(); v.classList.remove('on'); S.viewer = null; render(); return true; }
      if (document.getElementById('asheet')) { (function () { var _e = document.getElementById('asheet'); if (_e && _e.parentNode) _e.parentNode.removeChild(_e); if (S.sel) S.sel = null; })(); return true; }
      if (S.screen !== 'home') { S.screen = 'home'; render(); return true; }
      if (_navStack.length) { S.screen = _navStack.pop(); render(); return true; }
    } catch (e) {}
    return false;
  }

  function go(s) {
    /* v26: شيت الآية عايش جوه #viewer ومحدش كان بيشيله، فكان بيفضل ظاهر بعد التنقل.
       أي خروج من المصحف بيقفل الشيت وبيشيله من الشجرة. */
    if (s !== 'mushaf') {
      (function () {
        var _e = document.getElementById('asheet');
        if (_e) { _e.classList.remove('on', 'dragging', 'half', 'full'); if (_e.parentNode) _e.parentNode.removeChild(_e); }
        var _v2 = document.getElementById('viewer'); if (_v2) _v2.classList.remove('shon');
        if (S.sel) { S.sel = null; }
      })();
    }
    try { document.body.classList.add('enter'); setTimeout(function () { document.body.classList.remove('enter'); }, 700); } catch (e) {}
    if (s === 'mushaf' && S.screen !== 'mushaf') {
      S.screen = 'mushaf';
      render();
      return;
    }
    if (S.screen !== s) { _navStack.push(S.screen); if (_navStack.length > 12) _navStack.shift(); }
    S.screen = s;
    render();
  }
  function lastPageCard() {
    var lp = parseInt(load('lastPage', '0'), 10) || 0;
    if (!lp) return '';
    return '<div class="card resume"><div class="card-head"><h2>متابعة القراءة</h2><span class="chip-count">صفحة ' + ar(lp) + '</span></div>' +
      '<div class="muted">آخر صفحة وقفت عندها.</div>' +
      '<button class="btn btn-primary" style="margin-top:10px" onclick="App.openPage(' + lp + ')">افتح صفحة ' + ar(lp) + '</button></div>';
  }
  function goCat(i) { S.cat = i; S.screen = 'adhkar'; render(); }


  /* ================= v9: adhan screen ================= */
  function adhanKey(pi) {
    return ['fajr', 'dhuhr', 'dhuhr', 'asr', 'maghrib', 'isha'][Math.max(0, Math.min(5, pi | 0))] || 'isha';
  }
  function renderAdhanScreen(qo) {
    var pi = parseInt(qo.pi || '2', 10);
    var nm = qo.pn || NAMES[pi] || 'الظهر';
    var ts = parseInt(qo.ts || '0', 10) || Date.now();
    var key = adhanKey(pi);
    var d = document.createElement('div');
    d.className = 'adhan-screen ad-' + key;
    d.innerHTML =
      '<div class="ad-bg" style="background-image:url(img/mosque_' + key + '.png)"></div>' +
      '<div class="ad-scrim"></div>' +
      '<div class="ad-body">' +
      '<div class="ad-brand">Sakinah</div>' +
      '<div class="ad-badge">حان الآن وقت صلاة</div>' +
      '<div class="ad-name">' + esc(nm) + '</div>' +
      '<div class="ad-time">' + fmtTime(ts) + '</div>' +
      '<div class="ad-phrase">اللهُ أكبر اللهُ أكبر · لا إله إلا الله</div>' +
      '<div class="ad-btns">' +
      '<button class="ad-btn primary" onclick="App.adhanPost()">أذكار بعد الصلاة</button>' +
      '<button class="ad-btn" onclick="App.adhanStop()">إسكات</button>' +
      '</div>' +
      '<div class="ad-hint">الصوت يشتغل من خدمة الأذان، ويقف تلقائيًا بعد انتهائه.</div>' +
      '</div>';
    document.body.appendChild(d);
    setTimeout(function () { d.classList.add('in'); }, 60);
    try { document.body.classList.add('adhan-mode'); } catch (e) {}
  }
  function adhanStop() {
    var n = native();
    if (n) { try { n.closeAdhanScreen(); return; } catch (e) {} }
    var d = document.querySelector('.adhan-screen');
    if (d) d.remove();
  }
  function adhanPost() {
    var n = native();
    if (n) { try { n.openPostPrayer(2); return; } catch (e) {} }
    adhanStop();
  }
  function testAdhan(pi, nm) {
    var n = native();
    if (n && n.adhanTest) { try { n.adhanTest(pi || 2, nm || NAMES[pi || 2]); toast('تم تشغيل شاشة الأذان التجريبية'); return; } catch (e) {} }
    renderAdhanScreen({ pi: String(pi || 2), pn: nm || NAMES[pi || 2], ts: String(Date.now()) });
  }

  /* ================= v9: onboarding / permissions ================= */
  var PERM_ROWS = [
    { k: 'notif', t: 'الإشعارات', d: 'لتنبيهك بمواقيت الصلاة والأذكار والورد. بدونها لن تصلك التنبيهات.' },
    { k: 'exact', t: 'التنبيهات الدقيقة', d: 'تجعل الأذان يعمل في وقته بالثانية، حتى لو كان الهاتف نائمًا أو موفّرًا للطاقة.' },
    { k: 'fullscreen', t: 'شاشة الأذان الكاملة', d: 'تفتح شاشة الأذان بالمسجد فوق أي تطبيق وقت الأذان.' },
    { k: 'battery', t: 'استثناء من توفير الطاقة', d: 'تمنع النظام من إيقاف التطبيق، فيبقى يعمل ويأتي بالمواعيد بدقة.' },
    { k: 'location', t: 'الموقع', d: 'يحسب مواقيت الصلاة على مكانك بالظبط بدل القاهرة.' },
    { k: 'overlay', t: 'الظهور فوق التطبيقات', d: 'اختياري: يساعد شاشة الأذان تظهر فوق أي شاشة.' }
  ];
  function permState() {
    var n = native(), o = {};
    if (n && n.permStatus) { try { o = JSON.parse(n.permStatus()) || {}; } catch (e) { o = {}; } }
    return o;
  }
  function renderSetup() {
    var st = permState();
    var rows = '';
    for (var i = 0; i < PERM_ROWS.length; i++) {
      var r = PERM_ROWS[i], ok = !!st[r.k];
      rows += '<div class="perm-row' + (ok ? ' ok' : '') + '">' +
        '<div class="perm-ic">' + (ok ? '✓' : icon('star', 18)) + '</div>' +
        '<div class="perm-tx"><div class="perm-t">' + esc(r.t) + '</div><div class="perm-d">' + esc(r.d) + '</div></div>' +
        (ok ? '<div class="perm-on">مفعّل</div>' : '<button class="btn btn-sm" onclick="App.askPerm(\'' + r.k + '\')">اسمح</button>') +
        '</div>';
    }
    var allOk = true;
    for (var j = 0; j < PERM_ROWS.length; j++) if (PERM_ROWS[j].k !== 'overlay' && !st[PERM_ROWS[j].k]) allOk = false;
    var h = '<div class="setup-wrap">' +
      '<div class="setup-hero"><div class="setup-logo">' + icon('star', 34) + '</div>' +
      '<h1>Sakinah</h1>' +
      '<p>خطوتان فقط: الأذان في وقته، وشاشة أذان كاملة، وأذكار تصلك حين تحتاج إليها.</p></div>' +
      '<div class="card">' + rows + '</div>' +
      '<button class="btn btn-primary btn-wide" onclick="App.finishSetup()">' + (allOk ? 'ابدأ الآن' : 'ابدأ (وأكمل الأذونات لاحقًا من الإعدادات)') + '</button>' +
      '<div class="muted" style="text-align:center;margin:12px 0 26px">يمكنك العودة إلى هذه الشاشة في أي وقت من الإعدادات ← الأذونات.</div>' +
      '</div>';
    $('#main').innerHTML = '<div class="screen setup-screen">' + h + '</div>';
  }
  function askPerm(k) {
    var n = native();
    try {
      if (n) {
        if (k === 'notif' && n.askNotif) n.askNotif();
        else if (k === 'exact' && n.askExact) n.askExact();
        else if (k === 'fullscreen' && n.askFullscreen) n.askFullscreen();
        else if (k === 'battery' && n.askBattery) n.askBattery();
        else if (k === 'location' && n.askLocation) n.askLocation();
        else if (k === 'overlay') overlayHelp();
      } else {
        toast('تظهر هذه الأذونات على الهاتف');
      }
    } catch (e) {}
    setTimeout(function () { if (S.screen === 'setup') renderSetup(); }, 900);
    setTimeout(function () { if (S.screen === 'setup') renderSetup(); }, 2500);
  }
  function finishSetup() {
    store('ob', '1');
    S.screen = 'home';
    render();
    toast('أهلًا بك. جعله الله في ميزان حسناتك');
  }
  function openSetup() { S.screen = 'setup'; render(); }

  /* ================= v9: hadith by number ================= */
  function hadithByNo(n) {
    n = parseInt(n, 10);
    if (!n || n < 1 || n > HAD().length) return null;
    return HAD()[n - 1];
  }
  function openHadith(n) {
    var x = hadithByNo(n);
    if (!x) { toast('رقم غير موجود، الأرقام من ١ إلى ' + ar(HAD().length)); return; }
    var g = x.grade || '', cls = g.indexOf('صحيح') === 0 ? 'ok' : 'good';
    var html = '<div class="card"><div class="card-head"><h2>حديث رقم ' + ar(x.no) + '</h2><span class="hbadge ' + cls + '">' + esc(g) + '</span></div>' +
      '<div class="htext" style="font-size:1rem">' + esc(x.text) + '</div>' +
      (x.sharh && x.sharhBy ? '<div class="tfsr" style="margin-top:10px"><b>الشرح:</b> ' + esc(x.sharh) + '<div class="hby">' + esc(x.sharhBy) + '</div></div>' : '') +
      '<div class="href" style="margin-top:10px">' + esc(x.ref || '') + '</div>' +
      (x.cat ? '<div class="hcat" style="margin-top:8px">' + esc(x.cat) + '</div>' : '') +
      '<div class="hrow">' +
      '<button class="cbtn" onclick="App.copyHadith(' + x.no + ')">نسخ</button>' +
      '<button class="cbtn" onclick="App.shareHadith(' + x.no + ')">مشاركة</button>' +
      '<button class="cbtn" onclick="App.openHadith(' + (x.no > 1 ? x.no - 1 : 1) + ')">السابق</button>' +
      '<button class="cbtn" onclick="App.openHadith(' + (x.no < HAD().length ? x.no + 1 : x.no) + ')">التالي</button>' +
      '</div></div>';
    var body = document.getElementById('tbody');
    if (body) { body.innerHTML = html; var tp = $('#tpanel'); if (tp) tp.classList.add('on'); }
  }
  /* ---- full-screen hadith card (every 4 hours) ---- */
  function openHadithFull(k) {
    var tries = 0;
    function draw() {
      var arr = null;
      try { arr = HAD(); } catch (e) {}
      if (!arr || !arr.length) { if (tries++ < 40) setTimeout(draw, 250); return; }
      var x = arr[((k % arr.length) + arr.length) % arr.length];
      var g = x.grade || '', cls = g.indexOf('صحيح') === 0 ? 'ok' : 'good';
      var old = document.getElementById('hfull');
      if (old && old.parentNode) old.parentNode.removeChild(old);
      var d = document.createElement('div');
      d.id = 'hfull';
      d.innerHTML = '<div class="hfull-in">' +
        '<div class="hfull-top"><span class="hfull-k">حديث الساعة</span>' +
        '<button class="hfull-x" onclick="App.closeHadithFull()" aria-label="إغلاق">✕</button></div>' +
        (g ? '<div class="hfull-badge ' + cls + '">' + esc(g) + '</div>' : '') +
        '<div class="hfull-t">' + esc(x.text) + '</div>' +
        (x.sharh && x.sharhBy ? '<div class="hfull-s"><b>الشرح:</b> ' + esc(x.sharh) + '<div class="hfull-by">' + esc(x.sharhBy) + '</div></div>' : '') +
        (x.ref ? '<div class="hfull-r">' + esc(x.ref) + '</div>' : '') +
        '<div class="hfull-btns">' +
        '<button class="btn btn-primary" onclick="App.closeHadithFull()">تم</button>' +
        '<button class="btn btn-ghost" onclick="App.shareHadith(' + x.no + ')">مشاركة</button>' +
        '</div></div>';
      document.body.appendChild(d);
      setTimeout(function () { d.classList.add('on'); }, 20);
      buzz(12);
    }
    draw();
  }
  function closeHadithFull() {
    var d = document.getElementById('hfull');
    if (!d) return;
    d.classList.remove('on');
    setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 240);
  }

  function hadithPlain(n) {
    var x = hadithByNo(n);
    if (!x) return '';
    return x.text + '\n\n' + (x.grade ? x.grade + ' — ' : '') + (x.ref || '') + '\n\nمن تطبيق Sakinah';
  }
  function copyHadith(n) { copyText(hadithPlain(n)); toast('تم النسخ'); }
  function shareHadith(n) {
    var t = hadithPlain(n), na = native();
    if (na && na.shareText) { try { na.shareText(t); return; } catch (e) {} }
    copyText(t); toast('تم النسخ');
  }
  function jumpHadith() {
    var el = $('#hno'), v = el ? el.value : '';
    v = String(v).replace(/[٠-٩]/g, function (d) { return '0123456789'['٠١٢٣٤٥٦٧٨٩'.indexOf(d)]; });
    openHadith(parseInt(v, 10));
  }
  function browseHadith(page) {
    var per = 100, total = HAD().length, pages = Math.ceil(total / per);
    page = Math.max(1, Math.min(pages, page || 1));
    var from = (page - 1) * per + 1, to = Math.min(total, page * per), g = '';
    for (var n = from; n <= to; n++) g += '<button class="hnum" onclick="App.openHadith(' + n + ')">' + ar(n) + '</button>';
    var pn = '';
    for (var p2 = 1; p2 <= pages; p2++) {
      if (pages > 12 && Math.abs(p2 - page) > 4 && p2 !== 1 && p2 !== pages) continue;
      pn += '<button class="hpage' + (p2 === page ? ' on' : '') + '" onclick="App.browseHadith(' + p2 + ')">' + ar(p2) + '</button>';
    }
    var body = document.getElementById('tbody');
    if (body) {
      body.innerHTML = '<div class="card"><div class="card-head"><h2>تصفح بالأرقام</h2><span class="chip-count">' + ar(from) + ' – ' + ar(to) + '</span></div>' +
        '<div class="muted" style="margin-bottom:10px">كل الأحاديث مرقّمة من ١ إلى ' + ar(total) + '. اضغط رقمًا لقراءته.</div>' +
        '<div class="hgrid">' + g + '</div><div class="hpager">' + pn + '</div></div>';
      var tp = $('#tpanel'); if (tp) tp.classList.add('on');
    }
  }

  /* ================= v9: celebrate ================= */
  function celebrate(msg) {
    try {
      var box = document.createElement('div');
      box.className = 'confetti';
      var html = '';
      for (var i = 0; i < 26; i++) {
        var left = Math.random() * 100, delay = (Math.random() * 0.5).toFixed(2), dur = (1.1 + Math.random() * 0.9).toFixed(2);
        var ch = ['✦', '✧', '❋', '•'][i % 4];
        html += '<span style="left:' + left.toFixed(1) + '%;animation-delay:' + delay + 's;animation-duration:' + dur + 's">' + ch + '</span>';
      }
      box.innerHTML = html;
      document.body.appendChild(box);
      if (msg) toast(msg);
      setTimeout(function () { box.remove(); }, 2600);
    } catch (e) {}
  }

  /* ================= v9: storage mirror ================= */
  function mirrorAll() {
    var n = native();
    if (!n || !n.save) return;
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k) n.save(k, localStorage.getItem(k));
      }
    } catch (e) {}
  }


  /* ================= v10: rotating 2-hour reminders ================= */
  var SALAWAT = [
    'اللهم صلِّ وسلِّم على نبينا محمد',
    'اللهم صلِّ على محمد وعلى آل محمد كما صليت على إبراهيم وعلى آل إبراهيم',
    'اللهم صلِّ على محمد وعلى أزواجه وذريته كما صليت على آل إبراهيم',
    'صلّوا على الحبيب ﷺ — اللهم صلِّ وسلم عليه',
    'اللهم صلِّ على محمد عدد ما ذكره الذاكرون',
    'اللهم صلِّ على محمد في الأولين والآخرين'
  ];
  var BENEFITS = [
    'من قال «سبحان الله وبحمده» مئة مرة حُطَّت خطاياه وإن كانت مثل زبد البحر.',
    'أحبُّ الكلام إلى الله أربع: سبحان الله، والحمد لله، ولا إله إلا الله، والله أكبر.',
    'الصلاة على النبي ﷺ تُفرِّج الهمّ، وتُطفئ الخطايا كما يُطفئ الماءُ النار.',
    'قرآنٌ في صدرك خيرٌ من مالٍ في يدك — اقرأ ولو آية.',
    'الاستغفار يفتح الأرزاق، ويُوسِّع الصدر، ويُذهب الهمّ.',
    'صلاة الوتر خيرٌ من الدنيا وما فيها — لا تتركها ولو بركعة.',
    'من قرأ آية الكرسي دُبُر كل صلاة مكتوبة لم يمنعه من دخول الجنة إلا الموت.',
    'سُبْحانَ اللهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ، ورِضا نَفْسِهِ، وزِنَةَ عَرْشِهِ، ومِدادَ كَلِماتِهِ.',
    'الدعاء هو العبادة — لا تنسَ أن تسأل الله حاجتك اليوم.',
    'صدقةٌ خفيةٌ تُطفئ غضب الرب، وتُبارك في المال والولد.',
    'أقرب ما يكون العبد من ربه وهو ساجد — فأكثِر الدعاء في سجودك.',
    'من صلّى الفجر في جماعة فهو في ذمة الله حتى يُمسي.'
  ];

  function rotaPool() {
    var items = [], i;
    // adhkar (short, repeatable)
    for (i = 0; i < DATA.length; i++) {
      var cat = DATA[i];
      for (var j = 0; j < cat.items.length; j++) {
        var it = cat.items[j];
        if (it.text && it.text.length > 20 && it.text.length < 300) {
          items.push({ k: 'dhikr', t: 'ذكر — ' + cat.title, b: it.text + (it.count > 1 ? '  (× ' + it.count + ')' : '') });
        }
      }
    }
    // salawat
    for (i = 0; i < SALAWAT.length; i++) items.push({ k: 'salat', t: 'الصلاة على النبي ﷺ', b: SALAWAT[i] });
    // hadith (with source)
    var step = Math.max(1, Math.floor(HAD().length / 160));
    for (i = 0; i < HAD().length; i += step) {
      var h = HAD()[i];
      if (!h || !h.text) continue;
      items.push({ k: 'hadith', t: 'حديث — ' + (h.grade || ''), b: h.text.slice(0, 320) + '\n' + (h.ref || '') });
    }
    // ayat
    var pages = [], pk;
    for (pk in QUR()) if (QUR().hasOwnProperty(pk)) pages.push(pk);
    pages.sort(function (a, b) { return parseInt(a, 10) - parseInt(b, 10); });
    var pstep = Math.max(1, Math.floor(pages.length / 90));
    for (i = 0; i < pages.length; i += pstep) {
      var arr = QUR()[pages[i]];
      if (!arr || !arr.length) continue;
      var a = arr[Math.floor(arr.length / 2)];
      if (a && a[2]) items.push({ k: 'ayah', t: 'آية — ' + surahName(a[0]) + ' ' + a[1], b: '﴿' + a[2] + '﴾' });
    }
    // benefits
    for (i = 0; i < BENEFITS.length; i++) items.push({ k: 'benefit', t: 'فائدة', b: BENEFITS[i] });
    // interleave types so two of the same kind never sit next to each other
    var buckets = {};
    for (i = 0; i < items.length; i++) { (buckets[items[i].k] = buckets[items[i].k] || []).push(items[i]); }
    var order = ['dhikr', 'salat', 'hadith', 'ayah', 'benefit'], out = [], added = true, lastK = '';
    while (added) {
      added = false;
      for (var oi = 0; oi < order.length; oi++) {
        var k = order[oi];
        if (k === lastK) continue;
        var b = buckets[k];
        if (b && b.length) { out.push(b.shift()); lastK = k; added = true; }
      }
    }
    return out;
  }
  function pushRotaPool() {
    var n = native();
    if (!n || !n.setRotaPool) return;
    try { n.setRotaPool(JSON.stringify(rotaPool())); } catch (e) {}
  }
  function setRotaEvery(h) {
    store('rotaEvery', String(h));
    var n = native();
    if (n && n.setRotaEvery) { try { n.setRotaEvery(h); } catch (e) {} }
    toast('تذكير كل ' + ar(h) + ' ساعات');
    renderSettings();
  }
  function setQuiet(on) {
    storeBool('quietOn', on);
    var n = native();
    var f = parseInt(load('quietFrom', '23'), 10), t = parseInt(load('quietTo', '6'), 10);
    if (n && n.setQuiet) { try { n.setQuiet(!!on, f, t); } catch (e) {} }
    renderSettings();
  }
  function setQuietHour(which, h) {
    store(which === 'from' ? 'quietFrom' : 'quietTo', String(h));
    var n = native();
    var on = loadBool('quietOn');
    if (n && n.setQuiet) { try { n.setQuiet(on, parseInt(load('quietFrom', '23'), 10), parseInt(load('quietTo', '6'), 10)); } catch (e) {} }
    renderSettings();
  }

  /* ================= v10: stats & achievements ================= */
  function prayerDaysFull() {
    var n = 0, d0 = new Date();
    for (var d = 0; d < 60; d++) {
      var dd = new Date(d0.getTime() - d * 86400000);
      var k = dd.getFullYear() + '-' + pad(dd.getMonth() + 1) + '-' + pad(dd.getDate());
      var idxs = [0, 2, 3, 4, 5], c = 0;
      for (var i = 0; i < idxs.length; i++) if (load('prayed_' + k + '_' + idxs[i], '') === '1') c++;
      if (c === 5) n++;
    }
    return n;
  }
  function prayerStreak() {
    var d0 = new Date(), streak = 0;
    for (var d = 0; d < 400; d++) {
      var dd = new Date(d0.getTime() - d * 86400000);
      var k = dd.getFullYear() + '-' + pad(dd.getMonth() + 1) + '-' + pad(dd.getDate());
      var idxs = [0, 2, 3, 4, 5], c = 0;
      for (var i = 0; i < idxs.length; i++) if (load('prayed_' + k + '_' + idxs[i], '') === '1') c++;
      if (c >= 4) streak++;
      else if (d > 0) break;
    }
    return streak;
  }
  function adhkarDoneDays() {
    var n = 0, d0 = new Date();
    for (var d = 0; d < 400; d++) {
      var dd = new Date(d0.getTime() - d * 86400000);
      var k = dd.getFullYear() + '-' + pad(dd.getMonth() + 1) + '-' + pad(dd.getDate());
      var any = false;
      for (var ci = 0; ci < DATA.length; ci++) {
        var pr = loadJSON('prog_' + ci, null);
        if (pr && pr.d === k && pr.i >= DATA[ci].items.length) { any = true; break; }
      }
      if (any) n++;
    }
    return n;
  }
  function hifzCount() {
    var n = 0;
    for (var p = 1; p <= 604; p++) if (load('memStage_' + p, '0') !== '0') n++;
    return n;
  }
  function statsModel() {
    var st = {
      prayers: prayerDaysFull(),
      streak: prayerStreak(),
      adhkar: adhkarDoneDays(),
      wird: parseInt(load('wirdTotal', '0'), 10) || 0,
      hifz: hifzCount(),
      tasbih: parseInt(load('tasbihAll', '0'), 10) || 0,
      notes: 0,
      bookmarks: (loadJSON('marks', []) || []).length
    };
    try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf('note_') === 0) st.notes++; } } catch (e) {}
    return st;
  }
  function achievements(st) {
    return [
      { t: 'أول خطوة', d: 'أكملت أذكار الصباح مرة', ok: st.adhkar >= 1 },
      { t: 'أسبوع كامل', d: '٧ أيام فيها أذكار', ok: st.adhkar >= 7 },
      { t: 'شهر من الذكر', d: '٣٠ يومًا من الأذكار', ok: st.adhkar >= 30 },
      { t: 'خمسة فروض', d: 'يوم كامل بخمس صلوات', ok: st.prayers >= 1 },
      { t: 'أسبوع صلاة', d: '٧ أيام بخمس صلوات', ok: st.prayers >= 7 },
      { t: 'مثابر', d: 'سلسلة ١٤ يومًا', ok: st.streak >= 14 },
      { t: 'مسبحة مئة', d: '١٠٠ تسبيحة', ok: st.tasbih >= 100 },
      { t: 'ألف تسبيحة', d: '١٠٠٠ تسبيحة', ok: st.tasbih >= 1000 },
      { t: 'ورد الختمة', d: '١٠٠ صفحة من الورد', ok: st.wird >= 100 },
      { t: 'حافظ صغير', d: 'حفظت ٥ صفحات', ok: st.hifz >= 5 },
      { t: 'حافظ متقدم', d: 'حفظت ٢٣ صفحة (جزء عمّ)', ok: st.hifz >= 23 },
      { t: 'مدوِّن', d: '٢٠ ملاحظة على الآيات', ok: st.notes >= 20 }
    ];
  }
  function renderStats() {
    var st = statsModel(), ach = achievements(st), earned = 0;
    var cards = '';
    for (var i = 0; i < ach.length; i++) {
      if (ach[i].ok) earned++;
      cards += '<div class="ach' + (ach[i].ok ? ' on' : '') + '"><div class="ach-ic">' + icon('star', 18) + '</div>' +
        '<div><div class="ach-t">' + esc(ach[i].t) + '</div><div class="ach-d">' + esc(ach[i].d) + '</div></div></div>';
    }
    var h = '<div class="card stat-hero"><div class="sh-lbl">إنجازاتك</div>' +
      '<div class="sh-num">' + ar(earned) + ' من ' + ar(ach.length) + '</div>' +
      '<div class="sh-bar"><span style="width:' + Math.round(earned / ach.length * 100) + '%"></span></div>' +
      '<div class="sh-sub">' + (earned >= 8 ? 'ما شاء الله، استمر' : 'كل يوم خطوة صغيرة') + '</div></div>';
    function tile(n, t, ic) { return '<div class="stat-tile"><div class="st-ic">' + ic + '</div><div class="st-n" data-od="' + n + '">' + ar(n) + '</div><div class="st-t">' + t + '</div></div>'; }
    h += '<div class="card"><div class="card-head"><h2>ملخّص</h2><span class="chip-count">كل الوقت</span></div><div class="stat-grid">' +
      tile(st.prayers, 'يوم بخمس صلوات', icon('mosque', 20)) + tile(st.streak, 'سلسلة صلوات', icon('star', 20)) +
      tile(st.adhkar, 'يوم أذكار', icon('beads', 20)) + tile(st.tasbih, 'تسبيحة', icon('heart', 20)) +
      tile(st.wird, 'صفحة ورد', icon('book', 20)) + tile(st.hifz, 'صفحة حفظ', icon('moon', 20)) +
      tile(st.notes, 'ملاحظة', icon('arrow', 20)) + tile(st.bookmarks, 'علامة', icon('drop', 20)) +
      '</div></div>';
    h += '<div class="card"><div class="card-head"><h2>الأوسمة</h2><span class="chip-count">' + ar(earned) + ' مفتوح</span></div>' + cards + '</div>';
    $('#main').innerHTML = '<div class="screen stats-screen">' + h + '</div>';
    afterRender();
  }

  /* ================= v10: app lock ================= */
  function lockOn() {
    var n = native();
    if (n && n.lockState) { try { return !!JSON.parse(n.lockState()).on; } catch (e) {} }
    return loadBool('lockOn');
  }
  function showLock() {
    if (document.querySelector('.lock-screen')) return;
    var d = document.createElement('div');
    d.className = 'lock-screen';
    d.innerHTML = '<div class="lock-box"><div class="lock-ic">' + icon('star', 30) + '</div>' +
      '<div class="lock-t">Sakinah</div>' +
      '<div class="lock-d">اكتب الرمز للدخول</div>' +
      '<div class="lock-dots"><span></span><span></span><span></span><span></span></div>' +
      '<div class="lock-pad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (x) { return '<button onclick="App.lockTap(' + x + ')">' + ar(x) + '</button>'; }).join('') +
      '<button class="empty"></button><button onclick="App.lockTap(0)">' + ar(0) + '</button><button onclick="App.lockDel()">⌫</button></div>' +
      '</div>';
    document.body.appendChild(d);
    d._pin = '';
  }
  function lockTap(x) {
    var d = document.querySelector('.lock-screen');
    if (!d) return;
    d._pin = (d._pin || '') + String(x);
    var dots = d.querySelectorAll('.lock-dots span');
    for (var i = 0; i < dots.length; i++) dots[i].className = i < d._pin.length ? 'on' : '';
    if (d._pin.length >= 4) {
      var pin = d._pin;
      var n = native(), ok = false;
      if (n && n.checkPin) { try { ok = !!n.checkPin(pin); } catch (e) {} }
      else ok = (pin === load('lockPinPlain', ''));
      if (ok) { d.remove(); buzz(12); }
      else { d._pin = ''; for (var j = 0; j < dots.length; j++) dots[j].className = ''; buzz([20, 60, 20]); d.querySelector('.lock-d').textContent = 'الرمز غير صحيح، حاول مرة أخرى'; }
    }
  }
  function lockDel() {
    var d = document.querySelector('.lock-screen');
    if (!d) return;
    d._pin = (d._pin || '').slice(0, -1);
    var dots = d.querySelectorAll('.lock-dots span');
    for (var i = 0; i < dots.length; i++) dots[i].className = i < d._pin.length ? 'on' : '';
  }
  function setLockPin(v) {
    var n = native();
    var has = !!(v && v.length >= 4);
    if (n && n.setPin) {
      /* java owns lockOn as a boolean; writing a string here made getBoolean() throw and the lock never showed */
      try { n.setPin(v || ''); } catch (e) {}
    } else {
      store('lockPinPlain', v || '');
      storeBool('lockOn', has);
    }
    toast(v && v.length >= 4 ? 'تم تفعيل قفل التطبيق' : 'تم إيقاف القفل');
    renderSettings();
  }
  function askSetPin() {
    var v = prompt('اكتب رمزًا من ٤ أرقام (أو اتركه فارغًا للإلغاء)');
    if (v === null) return;
    v = String(v).replace(/[^0-9]/g, '');
    if (v.length !== 0 && v.length !== 4) { toast('الرمز لازم ٤ أرقام'); return; }
    setLockPin(v);
  }

  /* ================= v10: auto backup ================= */
  function autoBackupNow(force) {
    var n = native();
    if (!n || !n.autoBackup) return;
    var last = parseInt(load('autoBackupTs', '0'), 10) || 0;
    if (!force && Date.now() - last < 86400000) return;
    try {
      if (n.autoBackup(backupJSON())) { store('autoBackupTs', String(Date.now())); }
    } catch (e) {}
  }

  function renderMawaqif() {
    var M = window.MAWAQIF || [];
    var h = '<div class="card"><div class="card-head"><h2>أدعية المواقف</h2><span class="chip-count">' + ar(M.length) + ' موقفًا</span></div>' +
      '<div class="muted" style="margin-bottom:4px">أدعية السفر والمنزل والهمّ والكرب وغيرها، من «حصن المسلم» للقحطاني.</div></div>';
    for (var i = 0; i < M.length; i++) {
      var c = M[i], rows = '';
      for (var j = 0; j < c.items.length; j++) {
        var it = c.items[j];
        rows += '<div class="mv-item"><div class="mv-text">' + esc(it.text) + '</div>' +
          (it.repeat > 1 ? '<div class="mv-rep">التكرار: ' + ar(it.repeat) + '</div>' : '') + '</div>';
      }
      h += '<div class="card"><div class="card-head"><h2>' + esc(c.title) + '</h2></div>' + rows +
        '<div class="mv-src">' + esc(c.src) + '</div></div>';
    }
    $('#main').innerHTML = '<div class="screen">' + h + '</div>';
    afterRender();
  }

  /* ================= v10: Nawawi 40 & 99 names ================= */
  function renderNawawi() {
    if (lzStatus('naw') !== 'ok') { $('#main').innerHTML = lzCard('naw'); return; }
    var cards = '';
    for (var i = 0; i < NAWAWI.length; i++) {
      var x = NAWAWI[i];
      cards += '<div class="hcard nw"><div class="hhead"><span class="hnum-badge">حديث ' + ar(x.n) + '</span>' +
        '<span class="hcat">الأربعون النووية</span></div>' +
        '<div class="htext">' + esc(x.text) + '</div>' +
        (x.ref ? '<div class="href">' + esc(x.ref) + '</div>' : '') +
        (x.sharh ? '<details class="sharh"><summary>الشرح</summary><p>' + esc(x.sharh) + '</p>' +
          '<div class="hby">' + esc(x.sharhBy || 'الدرر السنية — الموسوعة الحديثية') + '</div></details>' : '') +
        '</div>';
    }
    var h = '<div class="card"><div class="card-head"><h2>الأربعون النووية</h2><span class="chip-count">' + ar(NAWAWI.length) + ' حديثًا</span></div>' +
      '<div class="muted" style="margin-bottom:12px">أربعون حديثًا جمعها الإمام يحيى بن شرف النووي، كل حديث منها قاعدة من قواعد الدين. النص من sunnah.com، والشرح من الدرر السنية — الموسوعة الحديثية.</div>' +
      '<div class="stagger">' + cards + '</div></div>';
    $('#main').innerHTML = '<div class="screen">' + h + '</div>';
    afterRender();
  }
  function renderNames() {
    var rows = '';
    for (var i = 0; i < NAMES99.length; i++) {
      var x = NAMES99[i];
      rows += '<div class="name-row"><div class="nm">' + esc(x.ar) + '</div><div class="nm-mean">' + esc(x.mean || '') + '</div></div>';
    }
    var h = '<div class="card"><div class="card-head"><h2>أسماء الله الحسنى</h2><span class="chip-count">' + ar(NAMES99.length) + '</span></div>' +
      '<div class="muted" style="margin-bottom:12px">أسماء الله الحسنى التسعة والتسعون، ومعانيها المختصرة.</div>' + rows + '</div>';
    $('#main').innerHTML = '<div class="screen">' + h + '</div>';
    afterRender();
  }

  /* ================= v10: rawatib ================= */
  function rawatibHTML() {
    var items = [['قبل الفجر', 2], ['قبل الظهر', 4], ['بعد الظهر', 2], ['بعد المغرب', 2], ['بعد العشاء', 2]];
    var k = dayKey(), rows = '', done = 0;
    for (var i = 0; i < items.length; i++) {
      var on = load('raw_' + k + '_' + i, '') === '1';
      if (on) done++;
      rows += '<button class="raw-btn' + (on ? ' on' : '') + '" onclick="App.rawatib(' + i + ')">' +
        (on ? '✓ ' : '') + items[i][0] + ' <span>' + ar(items[i][1]) + '</span></button>';
    }
    return '<div class="card"><div class="card-head"><h2>السنن الرواتب</h2><span class="chip-count">' + ar(done) + '/٥</span></div>' +
      '<div class="raw-wrap">' + rows + '</div>' +
      '<div class="muted" style="margin-top:10px">اثنتا عشرة ركعة في اليوم: اثنتان قبل الفجر، وأربع قبل الظهر واثنتان بعده، واثنتان بعد المغرب، واثنتان بعد العشاء.</div></div>';
  }
  function rawatib(i) {
    var k = dayKey(), key = 'raw_' + k + '_' + i;
    store(key, load(key, '') === '1' ? '0' : '1');
    buzz(10);
    render();
  }


  /* ================= v10.1 ================= */
  function tasbihPrompt() {
    if (document.querySelector('.tb-prompt')) return;
    var d = document.createElement('div');
    d.className = 'tb-prompt';
    d.innerHTML = '<div class="tbp-t">تقبّل الله. تكمل بالمسبحة؟</div><div class="tbp-b">' +
      '<button class="btn btn-primary" onclick="App.tbpGo()">افتح المسبحة</button>' +
      '<button class="btn btn-ghost" onclick="App.tbpClose()">لاحقًا</button></div>';
    document.body.appendChild(d);
  }
  function tbpClose() { var d = document.querySelector('.tb-prompt'); if (d) d.remove(); }
  function tbpGo() { tbpClose(); go('tasbih'); }

  function qDuas() {
    var out = [], pages = [], k;
    for (k in QUR()) if (QUR().hasOwnProperty(k)) pages.push(k);
    pages.sort(function (a, b) { return parseInt(a, 10) - parseInt(b, 10); });
    for (var i = 0; i < pages.length; i++) {
      var arr = QUR()[pages[i]];
      for (var j = 0; j < arr.length; j++) {
        var a = arr[j];
        if (!a || !a[2]) continue;
        var n = a[2].replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '').replace(/[\u0671]/g, '\u0627');
        if (/^(ربنا|رب |ربي|اللهم)/.test(n) && n.length < 260) out.push({ s: a[0], n: a[1], t: a[2] });
      }
    }
    return out;
  }
  function renderDuas() {
    var list = qDuas(), rows = '';
    for (var i = 0; i < list.length; i++) {
      rows += '<div class="dua-row"><div class="dua-t">' + esc(list[i].t) + '</div><div class="dua-s">' + esc(surahName(list[i].s)) + ' · آية ' + ar(list[i].n) + '</div><div class="hact"><button class="btn btn-ghost sm" onclick="App.shareDua(' + i + ')">مشاركة كصورة</button></div></div>';
    }
    var own = DUAS.morning ? '<div class="dua-own"><b>دعاؤك:</b> ' + esc(DUAS.morning) + '</div>' : '';
    var h = '<div class="card"><div class="card-head"><h2>أدعية من القرآن</h2><span class="chip-count">' + ar(list.length) + '</span></div>' +
      '<div class="muted" style="margin-bottom:12px">الآيات التي تبدأ بدعاء («ربنا»، «ربّ»...) من المصحف نفسه، مع السورة ورقم الآية.</div>' + own + rows + '</div>';
    $('#main').innerHTML = '<div class="screen">' + h + '</div>';
    afterRender();
  }

  /* ================= v11 ================= */
  var HM = ['', 'المحرّم', 'صفر', 'ربيع الأول', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة', 'رجب', 'شعبان', 'رمضان', 'شوّال', 'ذو القعدة', 'ذو الحجة'];
  var HFMT = null;
  function hij(d) {
    try {
      if (!HFMT) HFMT = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'numeric', year: 'numeric' });
      var o = {}, ps = HFMT.formatToParts(d);
      for (var i = 0; i < ps.length; i++) o[ps[i].type] = parseInt(ps[i].value, 10);
      return { d: o.day, m: o.month, y: o.year };
    } catch (e) { return { d: 1, m: 1, y: 1447 }; }
  }
  function addDays(d, n) { var x = new Date(d.getTime()); x.setDate(x.getDate() + n); return x; }
  function dkey(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }

  /* ---- virtuous / fasting days ---- */
  function dayInfo(d) {
    var h = hij(d), wd = d.getDay(), tags = [], fast = '', noFast = false;
    if (h.m === 9) { tags.push('رمضان'); noFast = false; fast = 'صيام رمضان'; }
    if (h.m === 10 && h.d === 1) { tags.push('عيد الفطر'); noFast = true; fast = ''; }
    if (h.m === 12 && h.d === 10) { tags.push('عيد الأضحى'); noFast = true; fast = ''; }
    if (h.m === 12 && h.d >= 11 && h.d <= 13) { tags.push('أيام التشريق'); noFast = true; fast = ''; }
    if (!noFast && h.m !== 9) {
      if (h.m === 12 && h.d === 9) { tags.push('يوم عرفة'); fast = 'صيام يوم عرفة'; }
      else if (h.m === 12 && h.d >= 1 && h.d <= 8) { tags.push('عشر ذي الحجة'); fast = 'صيام من عشر ذي الحجة'; }
      else if (h.m === 1 && h.d === 10) { tags.push('عاشوراء'); fast = 'صيام عاشوراء'; }
      else if (h.m === 1 && h.d === 9) { tags.push('تاسوعاء'); fast = 'صيام تاسوعاء'; }
      else if (h.d >= 13 && h.d <= 15) { tags.push('الأيام البيض'); fast = 'صيام الأيام البيض'; }
      else if (h.m === 10 && h.d >= 2 && h.d <= 30) { tags.push('ست من شوال'); fast = 'صيام ست من شوال'; }
      else if (wd === 1) { tags.push('الاثنين'); fast = 'صيام يوم الاثنين'; }
      else if (wd === 4) { tags.push('الخميس'); fast = 'صيام يوم الخميس'; }
      if (wd === 1 && fast && tags.indexOf('الاثنين') < 0 && tags.length) tags.push('الاثنين');
      if (wd === 4 && fast && tags.indexOf('الخميس') < 0 && tags.length) tags.push('الخميس');
    }
    if (wd === 5) tags.push('الجمعة');
    return { h: h, tags: tags, fast: fast, noFast: noFast, wd: wd };
  }
  function buildFastPlan() {
    var out = [], base = new Date(); base.setHours(0, 0, 0, 0);
    for (var i = 1; i <= 45; i++) {
      var d = addDays(base, i), inf = dayInfo(d);
      if (!inf.fast || inf.h.m === 9) continue;
      var ts = addDays(d, -1); var fm0 = prefMin('fastMin', 1200); ts.setHours(Math.floor(fm0 / 60), fm0 % 60, 0, 0);
      if (ts.getTime() <= Date.now()) continue;
      out.push({ ts: ts.getTime(), ti: 'غدًا: ' + inf.fast, bo: (inf.tags.length ? inf.tags.join(' · ') + '. ' : '') + 'انوِ الصيام من الليلة، وتسحّروا فإن في السحور بركة.' });
    }
    return out;
  }
  function pushFastPlan() {
    var n = native();
    if (!n || !n.setFastPlan) return;
    var on = load('fastRem', '1') === '1';
    try { n.setFastPlan(JSON.stringify(on ? buildFastPlan() : [])); } catch (e) {}
  }
  function toggleFastRem() { store('fastRem', load('fastRem', '1') === '1' ? '0' : '1'); pushFastPlan(); render(); }

  var CAL = { off: 0 };
  /* ---- monthly prayer table ---- */
  function renderMonthTimes() {
    var now = new Date(), y = now.getFullYear(), m = now.getMonth();
    var days = new Date(y, m + 1, 0).getDate(), today = now.getDate();
    var mn = '';
    try { mn = ar(now.toLocaleDateString('ar-EG', { month: 'long', year: 'numeric' })); } catch (e) { mn = ''; }
    var rows = '';
    for (var d = 1; d <= days; d++) {
      var t = times(d - today);
      rows += '<tr' + (d === today ? ' class="on"' : '') + '>' +
        '<td class="d">' + ar(d) + '</td>' +
        '<td>' + fmtTime(t.fajr) + '</td>' +
        '<td>' + fmtTime(t.sunrise) + '</td>' +
        '<td>' + fmtTime(t.dhuhr) + '</td>' +
        '<td>' + fmtTime(t.asr) + '</td>' +
        '<td>' + fmtTime(t.maghrib) + '</td>' +
        '<td>' + fmtTime(t.isha) + '</td></tr>';
    }
    var h = '<div class="card"><div class="card-head"><h2 style="white-space:nowrap">مواقيت الشهر</h2>' +
      '<button class="btn btn-ghost sm" style="width:auto;flex:0 0 auto;padding:6px 14px" onclick="App.go(\'home\')">رجوع</button></div>' +
      '<div class="muted" style="margin-bottom:10px">' + esc(mn) + ' — ' + esc((window.LOC && LOC.name) || 'القاهرة') + '، محسوبة على الجهاز نفسه بدون إنترنت.</div>' +
      '<div class="mt-wrap"><table class="mt"><thead><tr>' +
      '<th>اليوم</th><th>الفجر</th><th>الشروق</th><th>الظهر</th><th>العصر</th><th>المغرب</th><th>العشاء</th>' +
      '</tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<div class="muted" style="margin-top:10px">اليوم الحالي معلّم. الحساب بطريقة الهيئة المصرية العامة للمساحة.</div></div>';
    $('#main').innerHTML = '<div class="screen">' + h + '</div>';
    afterRender();
  }

  function renderCal() {
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var t0 = hij(today), mm = t0.m - 1 + CAL.off, yy = t0.y + Math.floor(mm / 12);
    mm = ((mm % 12) + 12) % 12 + 1;
    // find the Gregorian date of day 1 of that hijri month
    var g = addDays(today, (CAL.off) * 29 - (t0.d - 1)), guard = 0;
    while (guard++ < 80) { var q = hij(g); if (q.y === yy && q.m === mm && q.d === 1) break; var diff = (q.y * 12 + q.m) - (yy * 12 + mm); g = addDays(g, diff > 0 ? -(q.d) : (diff < 0 ? 1 : -(q.d - 1))); }
    var cells = '', first = g.getDay(), i;
    for (i = 0; i < first; i++) cells += '<div class="cal-c emp"></div>';
    var len = 0, cur = g;
    for (i = 0; i < 30; i++) {
      var d = addDays(g, i), inf = dayInfo(d);
      if (inf.h.m !== mm) break;
      len++;
      var cls = 'cal-c' + (dkey(d) === dkey(today) ? ' today' : '') + (inf.noFast ? ' eid' : (inf.fast ? ' fast' : '')) + (inf.wd === 5 ? ' jum' : '');
      cells += '<div class="' + cls + '" onclick="App.calDay(' + d.getTime() + ')"><b>' + ar(inf.h.d) + '</b><small>' + ar(d.getDate()) + '</small>' + (inf.fast ? '<i></i>' : '') + '</div>';
    }
    var head = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'].map(function (x) { return '<div class="cal-h">' + x + '</div>'; }).join('');
    // upcoming list
    var up = '', n = 0;
    for (i = 0; i < 90 && n < 8; i++) {
      var dd = addDays(today, i), ii = dayInfo(dd);
      if (!ii.fast && !ii.noFast) continue;
      if (ii.h.m === 9 && i > 0) continue;
      n++;
      up += '<div class="up-row"><div><b>' + esc(ii.noFast ? ii.tags.join(' · ') + ' (لا يُصام)' : ii.fast) + '</b><small>' + ar(ii.h.d) + ' ' + HM[ii.h.m] + ' · ' + ar(dd.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' })) + '</small></div><span>' + (i === 0 ? 'اليوم' : (i === 1 ? 'غدًا' : (i === 2 ? 'بعد يومين' : 'بعد ' + ar(i) + (i <= 10 ? ' أيام' : ' يومًا')))) + '</span></div>';
    }
    var fr = load('fastRem', '1') === '1';
    var h = '<div class="card"><div class="card-head"><h2>التقويم الهجري</h2><span class="chip-count">' + HM[mm] + ' ' + ar(yy) + '</span></div>' +
      '<div class="cal-nav"><button class="btn btn-ghost" onclick="App.calMove(-1)">‹ الشهر السابق</button><button class="btn btn-ghost" onclick="App.calMove(1)">الشهر التالي ›</button></div>' +
      '<div class="cal-grid">' + head + cells + '</div>' +
      '<div class="cal-key"><span><i class="k fast"></i>صيام مستحب</span><span><i class="k eid"></i>لا يُصام</span><span><i class="k jum"></i>جمعة</span></div></div>' +
      '<div class="card"><div class="card-head"><h2>القادم</h2></div>' + up + '</div>' +
      '<div class="card"><div class="set-row"><div><div class="t">تذكير قبل أيام الصيام</div><div class="d">إشعار الساعة ٨ مساءً قبل يوم الصيام (اثنين، خميس، أيام بيض، عرفة، عاشوراء...)</div></div>' +
      '<button class="sw' + (fr ? ' on' : '') + '" onclick="App.toggleFastRem()"></button></div></div>';
    $('#main').innerHTML = '<div class="screen">' + h + '</div>';
    afterRender();
  }
  function calMove(n) { CAL.off += n; renderCal(); }
  function calDay(ts) {
    var d = new Date(ts), inf = dayInfo(d);
    toast(ar(inf.h.d) + ' ' + HM[inf.h.m] + (inf.tags.length ? ' · ' + inf.tags.join(' · ') : ''));
  }

  /* ---- khatma plans ---- */
  function khPlan() { return loadJSON('khPlan', null); }
  function khStart(days) {
    days = Math.max(3, Math.min(365, parseInt(days, 10) || 30));
    store('khPlan', JSON.stringify({ start: dkey(new Date()), days: days, read: 0 }));
    renderKhatma();
  }
  function khCustom() { var v = prompt('كم يومًا تريد لختم المصحف؟ (٣ إلى ٣٦٥)', '45'); if (v) khStart(v); }
  function khLog(pages) {
    var p = khPlan(); if (!p) return;
    p.read = Math.max(0, Math.min(604, p.read + pages));
    store('khPlan', JSON.stringify(p));
    logAct('khatma');
    if (p.read >= 604) { celebrate('ما شاء الله، ختمت المصحف'); }
    renderKhatma();
  }
  function khReset() { if (confirm('حذف خطة الختمة؟')) { store('khPlan', ''); renderKhatma(); } }
  function khModel(p) {
    var s = Date.parse(p.start + 'T00:00:00'), now = new Date(); now.setHours(0, 0, 0, 0);
    var elapsed = Math.max(0, Math.round((now.getTime() - s) / 86400000));
    var left = Math.max(1, p.days - elapsed), remain = Math.max(0, 604 - p.read);
    var perDay = Math.ceil(remain / left), plain = Math.ceil(604 / p.days);
    var expected = Math.min(604, plain * elapsed);
    return { elapsed: elapsed, left: left, remain: remain, perDay: perDay, plain: plain, behind: Math.max(0, expected - p.read), ahead: Math.max(0, p.read - expected) };
  }
  function renderKhatma() {
    var p = khPlan(), h;
    if (!p) {
      function planBtn(days, label) {
        return '<button class="kh-opt" onclick="App.khStart(' + days + ')"><b>' + label + '</b>' +
          '<span>' + ar(Math.ceil(604 / days)) + ' صفحة في اليوم</span></button>';
      }
      h = '<div class="card"><div class="card-head"><h2>خطة الختمة</h2><span class="chip-count">٦٠٤ صفحة</span></div>' +
        '<div class="muted" style="margin-bottom:12px">اختر مدة الختمة، والتطبيق يحسب ورد كل يوم ويعدّله لو تأخرت أو سبقت.</div>' +
        '<div class="kh-opts">' + planBtn(30, 'شهر') + planBtn(60, 'شهرين') + planBtn(90, '٣ شهور') + '</div>' +
        '<div class="btn-row" style="margin-top:10px"><button class="btn btn-ghost" onclick="App.khCustom()">مدة أخرى</button></div></div>';
    } else {
      var m = khModel(p), pct = Math.min(1, p.read / 604);
      h = '<div class="card"><div class="card-head"><h2>ختمتك</h2><span class="chip-count">' + ar(p.days) + ' يومًا</span></div>' +
        '<div class="tb-wrap"><div class="ring" style="width:170px;height:170px">' + ringSVG(pct, 170, 9, 'var(--brand2)') + '<div class="val" style="font-size:1.6rem">' + ar(p.read) + '/٦٠٤</div></div></div>' +
        '<div class="kh-line">ورد اليوم: <b>' + ar(m.perDay) + ' صفحة</b></div>' +
        '<div class="muted" style="text-align:center">باقي ' + ar(m.left) + ' يومًا · ' + ar(m.remain) + ' صفحة' + (m.behind > 0 ? ' · متأخر ' + ar(m.behind) + ' صفحة (تم توزيعها على الأيام الباقية)' : (m.ahead > 0 ? ' · متقدم ' + ar(m.ahead) + ' صفحة' : ' · ماشي على الخطة')) + '</div>' +
        '<div class="btn-row" style="margin-top:14px"><button class="btn btn-primary" onclick="App.khLog(' + m.perDay + ')">قرأت ورد اليوم (+' + ar(m.perDay) + ')</button></div>' +
        '<div class="btn-row" style="margin-top:8px"><button class="btn btn-ghost" onclick="App.khLog(5)">+٥ صفحات</button><button class="btn btn-ghost" onclick="App.khLog(-5)">−٥</button></div>' +
        '<div class="btn-row" style="margin-top:8px"><button class="btn btn-ghost" onclick="App.go(\'mushaf\')">افتح المصحف</button><button class="btn btn-ghost" onclick="App.khReset()">حذف الخطة</button></div></div>';
    }
    $('#main').innerHTML = '<div class="screen">' + h + '</div>';
    afterRender();
  }

  /* ---- memorization coach (spaced repetition + hide-words test) ---- */
  var CO = { p: 0, lvl: 1, hidden: {}, rec: false };
  function coachCards() { return loadJSON('coach', {}); }
  function coachDue() {
    var c = coachCards(), now = dayNo(), out = [];
    for (var k in c) if (c.hasOwnProperty(k) && c[k].due <= now) out.push(parseInt(k, 10));
    return out.sort(function (a, b) { return b - a; });
  }
  function coachRate(q) {
    var c = coachCards(), s = c[CO.p] || { ease: 2.5, iv: 0, n: 0 };
    try {
      var td = dayNo(), ltd = parseInt(load('coachLast', '0'), 10), stk = parseInt(load('coachStreak', '0'), 10);
      if (ltd !== td) { stk = (ltd === td - 1) ? stk + 1 : 1; store('coachStreak', String(stk)); store('coachLast', String(td)); }
    } catch (e) {}
    if (q === 0) { s.n = 0; s.iv = 1; s.ease = Math.max(1.3, s.ease - 0.3); }
    else { s.n++; s.iv = s.n === 1 ? 1 : (s.n === 2 ? 3 : Math.round(Math.max(1, s.iv) * s.ease * (q === 2 ? 1.3 : 1))); s.ease = Math.max(1.3, s.ease + (q === 2 ? 0.1 : -0.05)); }
    s.due = dayNo() + s.iv;
    c[CO.p] = s;
    store('coach', JSON.stringify(c));
    logAct('coach');
    toast('المراجعة القادمة بعد ' + ar(s.iv) + ' يوم');
    CO.p = 0; renderCoach();
  }
  function coachOpen(p) { CO.p = p; CO.lvl = 1; CO.hidden = {}; CO.rec = false; renderCoach(); }
  function coachLvl(l) { CO.lvl = l; CO.hidden = {}; renderCoach(); }
  function coachReveal(k) { CO.hidden[k] = 1; renderCoach(); }
  function coachRevealAll() { for (var i = 0; i < 4000; i++) CO.hidden[i] = 1; renderCoach(); }
  function coachAdd() { var v = prompt('رقم الصفحة (١ إلى ٦٠٤)', String(memPage())); var p = parseInt(v, 10); if (p >= 1 && p <= 604) coachOpen(p); }
  function renderCoach() {
    var h = '';
    if (!CO.p) {
      var due = coachDue(), c = coachCards(), all = Object.keys(c).length, rows = '';
      var today = dayNo(), up = [], k;
      for (k in c) if (c.hasOwnProperty(k)) { var dd = c[k].due; if (dd > today) up.push([parseInt(k, 10), dd]); }
      up.sort(function (a, b) { return a[1] - b[1]; });
      function dLabel(dn) {
        var d = new Date(dn * 86400000), diff = dn - today;
        var wd = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'][d.getUTCDay()];
        var mo = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'][d.getUTCMonth()];
        var when;
        if (diff === 1) when = 'غدًا';
        else if (diff === 2) when = 'بعد غد';
        else if (diff >= 3 && diff <= 10) when = 'بعد ' + ar(diff) + ' أيام';
        else if (diff > 10) when = 'بعد ' + ar(diff) + ' يومًا';
        else when = 'اليوم';
        return when + ' · ' + wd + ' ' + ar(d.getUTCDate()) + ' ' + mo;
      }
      for (var i = 0; i < due.length; i++) rows += '<div class="rv-row"><span>صفحة ' + ar(due[i]) + '</span><button class="btn btn-ghost btn-sm" onclick="App.coachOpen(' + due[i] + ')">اختبر نفسك</button></div>';
      var streak = parseInt(load('coachStreak', '0'), 10) || 0;
      h = '<div class="card"><div class="card-head"><h2>مدرّب الحفظ</h2><span class="chip-count">' + (due.length ? ar(due.length) + ' مستحقة' : 'لا شيء مستحق') + '</span></div>' +
        '<div class="muted" style="margin-bottom:12px">اختبر نفسك بإخفاء كلمات الصفحة، ثم قيّم نفسك، ويحدد المدرّب موعد المراجعة القادمة (تكرار متباعد).</div>' +
        '<div class="co-stats"><div class="co-s"><b>' + ar(all) + '</b><span>صفحة متسجّلة</span></div>' +
        '<div class="co-s"><b>' + ar(due.length) + '</b><span>مستحقة اليوم</span></div>' +
        '<div class="co-s"><b>' + ar(up.length) + '</b><span>مراجعة قادمة</span></div>' +
        '<div class="co-s"><b>' + ar(streak) + '</b><span>يوم متواصل</span></div></div>' +
        (rows || '<div class="empty"><div class="e-i">✦</div><div class="e-t">' + (all ? 'لا شيء مستحق اليوم' : 'ابدأ من هنا') + '</div>' +
          '<div class="e-s">' + (all ? 'المدرّب رجّع كل صفحاتك لمواعيد جاية — شوف الجدول تحت.' : 'صفحة واحدة تكفي: اضغط «صفحة حفظ اليوم»، غطّي الكلمات، وقيّم نفسك. المدرّب يبني عليك بعدها.') + '</div>' +
          '<button class="btn btn-primary" onclick="App.coachOpen(' + memPage() + ')">ابدأ بصفحة ' + ar(memPage()) + '</button></div>') +
        '<div class="btn-row" style="margin-top:12px">' + (all ? '<button class="btn btn-primary" onclick="App.coachOpen(' + memPage() + ')">صفحة حفظ اليوم (' + ar(memPage()) + ')</button>' : '') +
        '<button class="btn btn-ghost" onclick="App.coachAdd()">صفحة أخرى</button></div></div>';

      h += '<div class="card"><div class="card-head"><h2>المراجعة القادمة</h2><span class="chip-count">' + (up.length ? ar(up.length) : '—') + '</span></div>';
      if (up.length) {
        h += '<div class="co-list">';
        for (var u = 0; u < Math.min(6, up.length); u++) {
          h += '<div class="co-row" onclick="App.coachOpen(' + up[u][0] + ')"><span class="co-p">صفحة ' + ar(up[u][0]) + '</span>' +
            '<span class="co-d">' + dLabel(up[u][1]) + '</span></div>';
        }
        h += '</div>';
        if (up.length > 6) h += '<div class="muted" style="margin-top:8px">و' + ar(up.length - 6) + ' صفحة أخرى في الجدول.</div>';
      } else {
        h += '<div class="empty"><div class="e-i">🗓</div><div class="e-t">لا توجد مواعيد قادمة</div>' +
          '<div class="e-s">بعد أن تختبر صفحة وتقيّم نفسك، يظهر هنا موعد المراجعة القادم.</div></div>';
      }
      h += '</div>';
    } else {
      var arr = pageAyahs(CO.p), words = '', k = 0, frac = [0, 0.25, 0.5, 0.75, 1][CO.lvl];
      for (var a = 0; a < arr.length; a++) {
        var ws = String(arr[a][2]).split(/\s+/).filter(function (x) { return x; });
        for (var w = 0; w < ws.length; w++) {
          var hide = !CO.hidden[k] && ((k * 2654435761 % 100) / 100) < frac;
          words += hide ? '<span class="cw hid" onclick="App.coachReveal(' + k + ')">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span> ' : '<span class="cw">' + esc(ws[w]) + '</span> ';
          k++;
        }
        words += '<span class="cw-n">﴿' + ar(arr[a][1]) + '﴾</span> ';
      }
      var lv = '<div class="seg" style="margin:0 0 10px">' + ['كاملة', '٢٥٪', '٥٠٪', '٧٥٪', 'كلها'].map(function (t, i) { return '<button class="' + (CO.lvl === i ? 'on' : '') + '" onclick="App.coachLvl(' + i + ')">' + t + '</button>'; }).join('') + '</div>';
      h = '<div class="card"><div class="card-head"><h2>صفحة ' + ar(CO.p) + '</h2><span class="chip-count">مراجعة</span></div>' + lv +
        '<div class="coach-text">' + words + '</div>' +
        '<div class="muted" style="margin:8px 0">اضغط على الفراغ لإظهار الكلمة.</div>' +
        '<div class="btn-row"><button class="btn btn-ghost" onclick="App.coachRevealAll()">أظهر الكل</button><button class="btn btn-ghost" onclick="App.coachClose()">رجوع</button></div></div>' +
        '<div class="card"><div class="card-head"><h2>سجّل صوتك</h2></div><div class="muted" style="margin-bottom:10px">اقرأ الصفحة بصوتك ثم استمع لنفسك وقارن مع المصحف. ولا يُرفع التسجيل من جهازك.</div>' +
        '<div class="btn-row"><button class="btn btn-primary" onclick="App.recToggle()">' + (CO.rec ? 'إيقاف التسجيل' : 'ابدأ التسجيل') + '</button><button class="btn btn-ghost" onclick="App.recPlay()">استمع</button></div></div>' +
        '<div class="card"><div class="card-head"><h2>كيف كان حفظك؟</h2></div><div class="btn-row"><button class="btn btn-ghost" onclick="App.coachRate(0)">صعب</button><button class="btn btn-ghost" onclick="App.coachRate(1)">جيد</button><button class="btn btn-primary" onclick="App.coachRate(2)">سهل</button></div></div>';
    }
    $('#main').innerHTML = '<div class="screen">' + h + '</div>';
    afterRender();
  }
  function coachClose() { CO.p = 0; renderCoach(); }
  function recToggle() {
    var n = native();
    if (!n || !n.recStart) { toast('التسجيل يعمل على أندرويد فقط'); return; }
    if (!CO.rec) {
      var r = n.recStart();
      if (r === 'perm') { toast('اسمح بالميكروفون ثم اضغط ابدأ مرة أخرى'); return; }
      if (r !== 'ok') { toast('تعذّر بدء التسجيل'); return; }
      CO.rec = true;
    } else { n.recStop(); CO.rec = false; toast('تم حفظ التسجيل'); }
    renderCoach();
  }
  function recPlay() {
    var n = native();
    if (!n || !n.recPlay) { toast('التشغيل يعمل على أندرويد فقط'); return; }
    var r = n.recPlay();
    if (r === 'none') toast('لا يوجد تسجيل بعد'); else if (r !== 'ok') toast('تعذّر التشغيل');
  }

  /* ---- prophets' stories, with Quranic references ---- */
  var PROPHETS = [
    { n: 'آدم', s: 'أول البشر، خلقه الله وعلّمه الأسماء، وأسجد له الملائكة، وأُهبط إلى الأرض بعد الأكل من الشجرة وتاب الله عليه.', r: [[2, 30, 39]] },
    { n: 'إدريس', s: 'نبي صدّيق رفعه الله مكانًا عليًا.', r: [[19, 56, 57]] },
    { n: 'نوح', s: 'دعا قومه قرونًا فلم يؤمن معه إلا قليل، فصنع السفينة بأمر الله ونجا المؤمنون من الطوفان.', r: [[11, 25, 48]] },
    { n: 'هود', s: 'أُرسل إلى قوم عاد، وذكّرهم بنعم الله فكذّبوه فأهلكهم الله بريح صرصر.', r: [[11, 50, 60]] },
    { n: 'صالح', s: 'أُرسل إلى ثمود، وأتاهم بناقة آية، فعقروها فأخذتهم الصيحة.', r: [[11, 61, 68]] },
    { n: 'إبراهيم', s: 'خليل الرحمن، حطّم الأصنام، ونجّاه الله من النار، وبنى الكعبة مع ابنه إسماعيل.', r: [[21, 51, 70], [2, 258, 260]] },
    { n: 'لوط', s: 'أُرسل إلى قومه فنهاهم عن الفاحشة فكذّبوه، فنجّاه الله وأهله إلا امرأته.', r: [[11, 77, 83]] },
    { n: 'إسماعيل', s: 'ابن إبراهيم الصابر، الذي استسلم لأمر الله وفداه الله بذبح عظيم.', r: [[37, 100, 111]] },
    { n: 'يوسف', s: 'رأى الرؤيا في صغره، وكاده إخوته، وابتُلي بالسجن والفتنة، ثم مكّن الله له في مصر.', r: [[12, 4, 6], [12, 99, 101]] },
    { n: 'شعيب', s: 'أُرسل إلى مدين ينهاهم عن تطفيف الكيل والميزان، فكذّبوه فأخذتهم الرجفة.', r: [[11, 84, 95]] },
    { n: 'أيوب', s: 'ابتلاه الله في جسده وماله فصبر، ثم كشف عنه الضر ورحمه.', r: [[38, 41, 44]] },
    { n: 'موسى', s: 'كليم الله، أُرسل إلى فرعون وبني إسرائيل، ونجّاه الله من فرعون وفلق له البحر.', r: [[20, 9, 48], [28, 3, 14]] },
    { n: 'هارون', s: 'أخو موسى ووزيره، سأل موسى ربه أن يشركه في أمره.', r: [[20, 29, 36]] },
    { n: 'داود', s: 'آتاه الله الملك والحكمة وألان له الحديد، وسخّر معه الجبال تسبّح.', r: [[38, 17, 25]] },
    { n: 'سليمان', s: 'ورث النبوة عن أبيه، وسخّر الله له الريح والجن، وتعلّم منطق الطير.', r: [[27, 15, 19]] },
    { n: 'إلياس', s: 'أُرسل إلى قوم يعبدون «بعلًا» فدعاهم إلى عبادة الله وحده.', r: [[37, 123, 132]] },
    { n: 'يونس', s: 'ذهب مغاضبًا فالتقمه الحوت، فنادى في الظلمات بالتسبيح فنجّاه الله.', r: [[37, 139, 148]] },
    { n: 'زكريا', s: 'نادى ربه نداءً خفيًا فوهبه يحيى على الكبر.', r: [[19, 2, 11]] },
    { n: 'يحيى', s: 'أُوتي الحكم صبيًا، وكان برًا بوالديه تقيًا.', r: [[19, 12, 15]] },
    { n: 'عيسى', s: 'وُلد من مريم بكلمة الله، وأيّده الله بالمعجزات، وبشّر بمحمد ﷺ.', r: [[19, 16, 36], [3, 45, 51]] },
    { n: 'محمد ﷺ', s: 'خاتم النبيين، أُرسل رحمة للعالمين، وقد جُمعت سيرته وشمائله في قسم «السنة».', r: [[33, 40, 40], [48, 29, 29]] }
  ];
  function quranRange(s, a, b) {
    var out = [];
    for (var k in QUR()) if (QUR().hasOwnProperty(k)) {
      var arr = QUR()[k];
      for (var i = 0; i < arr.length; i++) if (arr[i][0] === s && arr[i][1] >= a && arr[i][1] <= b) out.push(arr[i]);
    }
    out.sort(function (x, y) { return x[1] - y[1]; });
    return out;
  }
  var PR = { i: -1 };
  function renderProphets() {
    var h = '';
    if (PR.i < 0) {
      var rows = '';
      for (var i = 0; i < PROPHETS.length; i++) rows += '<button class="pr-row" onclick="App.prOpen(' + i + ')"><b>' + esc(PROPHETS[i].n) + '</b><span>' + ar(PROPHETS[i].r.length) + ' مرجع قرآني</span></button>';
      h = '<div class="card"><div class="card-head"><h2>قصص الأنبياء</h2><span class="chip-count">' + ar(PROPHETS.length) + '</span></div>' +
        '<div class="muted" style="margin-bottom:10px">لكل نبي ملخص قصير، والمرجع هو الآيات المعروضة من المصحف نفسه بالسورة والآية. الملخص مكتوب بتصرف ولا يغني عن قراءة الآيات.</div>' + rows + '</div>';
    } else {
      var P = PROPHETS[PR.i], body = '';
      for (var r = 0; r < P.r.length; r++) {
        var q = quranRange(P.r[r][0], P.r[r][1], P.r[r][2]), tx = '';
        for (var j = 0; j < q.length; j++) tx += esc(q[j][2]) + ' <span class="cw-n">﴿' + ar(q[j][1]) + '﴾</span> ';
        body += '<div class="pr-ref"><div class="dua-t">' + tx + '</div><div class="dua-s">' + esc(surahName(P.r[r][0])) + ' · ' + (P.r[r][1] === P.r[r][2] ? 'آية ' + ar(P.r[r][1]) : 'الآيات ' + ar(P.r[r][1]) + '–' + ar(P.r[r][2])) + '</div></div>';
      }
      h = '<div class="card"><div class="card-head"><h2>' + esc(P.n) + '</h2><button class="btn btn-ghost sm" onclick="App.prOpen(-1)">رجوع</button></div><div class="muted" style="margin-bottom:12px">' + esc(P.s) + '</div>' + body + '</div>';
    }
    $('#main').innerHTML = '<div class="screen">' + h + '</div>';
    afterRender();
  }
  function prOpen(i) { PR.i = i; renderProphets(); }

  /* ---- share cards (hadith / dhikr / dua) ---- */
  function cardImage(title, text, src) {
    var W = 1080, pad2 = 100, cv = document.createElement('canvas'), ctx = cv.getContext('2d');
    function wrap(t, font, width) {
      ctx.font = font;
      var ws = String(t).split(/\s+/).filter(function (x) { return x; }), ls = [], cu = '';
      for (var i = 0; i < ws.length; i++) { var q = cu ? cu + ' ' + ws[i] : ws[i]; if (ctx.measureText(q).width > width && cu) { ls.push(cu); cu = ws[i]; } else cu = q; }
      if (cu) ls.push(cu);
      return ls;
    }
    var fs = text.length > 420 ? 46 : (text.length > 220 ? 54 : 62), font = '700 ' + fs + 'px Amiri, serif', lh = Math.round(fs * 1.75);
    var lines = wrap(text, font, W - pad2 * 2);
    if (lines.length > 16) { lines = lines.slice(0, 16); lines[15] += ' …'; }
    var H = 420 + lines.length * lh + 220;
    cv.width = W; cv.height = H; ctx = cv.getContext('2d');
    var g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0b4a3a'); g.addColorStop(1, '#14705a');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(227,197,117,.7)'; ctx.lineWidth = 3; ctx.strokeRect(40, 40, W - 80, H - 80);
    ctx.strokeStyle = 'rgba(227,197,117,.3)'; ctx.lineWidth = 1; ctx.strokeRect(58, 58, W - 116, H - 116);
    ctx.textAlign = 'center'; ctx.direction = 'rtl';
    ctx.fillStyle = '#e3c575'; ctx.font = '700 40px Cairo, sans-serif'; ctx.fillText(title, W / 2, 160);
    ctx.beginPath(); ctx.moveTo(W / 2 - 90, 200); ctx.lineTo(W / 2 + 90, 200); ctx.stroke();
    ctx.fillStyle = '#ffffff'; ctx.font = font;
    var y = 320; for (var i = 0; i < lines.length; i++) { ctx.fillText(lines[i], W / 2, y); y += lh; }
    ctx.fillStyle = '#e3c575'; ctx.font = '600 32px Cairo, sans-serif'; ctx.fillText(src || '', W / 2, y + 50);
    ctx.fillStyle = 'rgba(255,255,255,.65)'; ctx.font = '400 26px Cairo, sans-serif'; ctx.fillText('Sakinah', W / 2, H - 92);
    try { return cv.toDataURL('image/png'); } catch (e) { return ''; }
  }
  function shareCard(title, text, src, name) {
    var url = cardImage(title, text, src), n = native();
    if (url && n && n.shareImage) { try { n.shareImage(url, name || 'card'); toast('جاري تجهيز الصورة للمشاركة'); return; } catch (e) {} }
    if (url) {
      var d = document.createElement('div');
      d.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#111;display:flex;align-items:center;justify-content:center';
      d.onclick = function () { d.remove(); };
      d.innerHTML = '<img src="' + url + '" style="max-width:100%;max-height:100%">';
      document.body.appendChild(d);
    }
  }
  function hadithByNo(no) { for (var i = 0; i < HAD().length; i++) if (HAD()[i].no === no) return HAD()[i]; return HAD()[no - 1] || null; }
  function shareHadith(no) { var x = hadithByNo(no); if (x) shareCard('حديث نبوي · ' + (x.grade || '').split(' · ')[0], x.text, x.ref || '', 'hadith-' + no); }
  function shareDua(i) { var l = qDuas()[i]; if (l) shareCard('دعاء من القرآن', l.t, surahName(l.s) + ' · آية ' + ar(l.n), 'dua-' + i); }

  /* ---- activity log + smart suggestions ---- */
  function logAct(kind) {
    try {
      var a = loadJSON('act_' + kind, []); if (!Array.isArray(a)) a = [];
      var d = new Date(); a.push(d.getHours() + d.getMinutes() / 60);
      if (a.length > 40) a = a.slice(a.length - 40);
      store('act_' + kind, JSON.stringify(a));
    } catch (e) {}
  }
  function usualHour(kind, dflt) {
    var a = loadJSON('act_' + kind, []);
    if (!Array.isArray(a) || a.length < 5) return dflt;
    a = a.slice().sort(function (x, y) { return x - y; });
    return a[Math.floor(a.length / 2)];
  }
  function adaptReminders() {
    if (load('adapt', '1') !== '1') return;
    var a = loadJSON('act_wird', []);
    if (!Array.isArray(a) || a.length < 5) return;
    var h = Math.max(5, Math.min(23, Math.floor(usualHour('wird', 20)) - 1));
    if (String(h) !== load('wirdHour', '20')) { try { setWirdHour(String(h)); } catch (e) {} }
  }
  function catDone(id) {
    for (var i = 0; i < DATA.length; i++) if (DATA[i].id === id) return catProgress(i).i >= DATA[i].items.length;
    return false;
  }
  function smartNext() {
    var now = Date.now(), t = times(0), hr = new Date().getHours() + new Date().getMinutes() / 60;
    var due = (typeof memReviewList === 'function') ? memReviewList().length : 0, cd = coachDue().length;
    if (!catDone('morning') && now > t.fajr && now < t.dhuhr) return { t: 'أذكار الصباح', d: 'الوقت أفضل ما يكون بعد الفجر', go: "App.goCat(" + catIndex('morning') + ")" };
    if (!catDone('evening') && now > t.asr && now < t.isha + 3600000) return { t: 'أذكار المساء', d: 'بعد العصر إلى المغرب أفضل وقت', go: "App.goCat(" + catIndex('evening') + ")" };
    if (!catDone('sleep') && hr >= 21.5) return { t: 'أذكار النوم', d: 'اختم يومك بالأذكار', go: "App.goCat(" + catIndex('sleep') + ")" };
    if (wirdDone().length < wirdTarget() && hr >= usualHour('wird', 17) - 0.5) return { t: 'ورد اليوم', d: 'باقي ' + ar(wirdTarget() - wirdDone().length) + ' صفحة، وقتك المعتاد الآن', go: "App.go('mushaf')" };
    if (cd > 0) return { t: 'مراجعة الحفظ', d: ar(cd) + ' صفحة مستحقة في المدرّب', go: "App.go('coach')" };
    if (due > 0) return { t: 'مراجعة الحفظ', d: ar(due) + ' صفحة مستحقة', go: "App.go('mushaf')" };
    var tom = dayInfo(addDays(new Date(), 1));
    if (tom.fast && hr >= 17) return { t: 'غدًا: ' + tom.fast, d: 'انوِ الصيام وتسحّر', go: "App.go('cal')" };
    var kp = khPlan();
    if (kp) { var m = khModel(kp); return { t: 'ختمتك', d: 'ورد اليوم ' + ar(m.perDay) + ' صفحة', go: "App.go('khatma')" }; }
    return { t: 'سبّح الله', d: 'كل تسبيحة صدقة', go: "App.go('tasbih')" };
  }
  function catIndex(id) { for (var i = 0; i < DATA.length; i++) if (DATA[i].id === id) return i; return 0; }
  function smartCardHTML() {
    var s = smartNext();
    return '<div class="card smart"><div class="smart-l">الخطوة المقترحة الآن</div><div class="smart-t">' + esc(s.t) + '</div><div class="smart-d">' + esc(s.d) + '</div>' +
      '<button class="btn btn-primary" onclick="' + s.go + '">ابدأ</button></div>';
  }

  /* ---- security: open log, wrong attempts, intruder alert ---- */
  function secEntries() {
    var n = native(), a = [];
    if (n && n.secLog) { try { a = JSON.parse(n.secLog()); } catch (e) {} }
    return a.reverse();
  }
  function renderSec() {
    var a = secEntries(), rows = '', labels = { open: 'فتح التطبيق', unlock: 'فتح بالرمز', wrong: 'رمز خاطئ', focus: 'وضع التركيز' };
    for (var i = 0; i < a.length && i < 120; i++) {
      var d = new Date(a[i].t);
      rows += '<div class="sec-row ' + a[i].k + '"><div><b>' + (labels[a[i].k] || a[i].k) + '</b><small>' + esc(a[i].d || '') + '</small></div><span>' + ar(d.toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' })) + ' ' + ar(d.toLocaleTimeString('ar-EG', { hour: 'numeric', minute: '2-digit' })) + '</span></div>';
    }
    var wrong = a.filter(function (x) { return x.k === 'wrong'; }).length;
    var no = load('notifyOpen', '0') === '1', ia = load('intruder', '0') === '1';
    var h = '<div class="card"><div class="card-head"><h2>سجل الدخول</h2><span class="chip-count">' + ar(wrong) + ' محاولة خاطئة</span></div>' +
      '<div class="muted" style="margin-bottom:10px">يسجّل وقت كل فتح للتطبيق ومحاولات الرمز الخاطئ. السجل على هذا الجهاز فقط، ولا يُرسل لأي مكان (لا يوجد خادم، فلا يمكن إرسال رسالة واتساب أو بريد من التطبيق).</div>' +
      '<div class="set-row"><div><div class="t">إشعار عند كل فتح</div><div class="d">إشعار على هذا الجهاز بوقت الفتح</div></div><button class="sw' + (no ? ' on' : '') + '" onclick="App.setSecOpt(\'notifyOpen\')"></button></div>' +
      '<div class="set-row"><div><div class="t">إنذار المتسلل</div><div class="d">بعد ٣ محاولات خاطئة: إشعار وصوت منبّه عالٍ ٦ ثوانٍ (يتطلب تفعيل القفل)</div></div><button class="sw' + (ia ? ' on' : '') + '" onclick="App.setSecOpt(\'intruder\')"></button></div>' +
      '<div class="btn-row" style="margin-top:12px"><button class="btn btn-ghost" onclick="App.clearSec()">مسح السجل</button></div></div>' +
      '<div class="card"><div class="card-head"><h2>آخر الأحداث</h2></div>' + (rows || '<div class="muted">لا توجد أحداث بعد (يعمل السجل على أندرويد).</div>') + '</div>';
    $('#main').innerHTML = '<div class="screen">' + h + '</div>';
    afterRender();
  }
  function setSecOpt(k) {
    store(k, load(k, '0') === '1' ? '0' : '1');
    var n = native();
    if (n && n.setSecOpts) { try { n.setSecOpts(load('notifyOpen', '0') === '1', load('intruder', '0') === '1'); } catch (e) {} }
    renderSec();
  }
  function clearSec() { var n = native(); if (n && n.clearSecLog) { try { n.clearSecLog(); } catch (e) {} } renderSec(); }

  /* ---- focus mode (do not disturb during prayer) ---- */
  function focusCardHTML() {
    var n = native(), ok = false;
    if (n && n.focusGranted) { try { ok = !!n.focusGranted(); } catch (e) {} }
    var on = loadBool('focusOn'), min = parseInt(load('focusMin', '15'), 10) || 15;
    var seg = '<div class="seg">' + [10, 15, 20, 30].map(function (m) { return '<button class="' + (min === m ? 'on' : '') + '" onclick="App.setFocusMin(' + m + ')">' + ar(m) + ' د</button>'; }).join('') + '</div>';
    return '<div class="card"><div class="card-head"><h2>وضع التركيز وقت الصلاة</h2><span class="chip-count">' + (ok ? 'مسموح' : 'يحتاج إذن') + '</span></div>' +
      '<div class="muted" style="margin-bottom:10px">عند دخول وقت الصلاة يكتم الهاتف الإشعارات (عدا ما تسمح به في «عدم الإزعاج») لعدد الدقائق ثم يعيد الوضع السابق.</div>' +
      (ok ? '<div class="set-row"><div><div class="t">تفعيل الوضع</div></div><button class="sw' + (on ? ' on' : '') + '" onclick="App.toggleFocus()"></button></div>' + seg : '<button class="btn btn-primary" onclick="App.askFocusAccess()">امنح إذن «عدم الإزعاج»</button>') + '</div>';
  }
  function toggleFocus() { storeBool('focusOn', !loadBool('focusOn')); syncFocus(); renderSettings(); }
  function setFocusMin(m) { store('focusMin', String(m)); syncFocus(); renderSettings(); }
  function syncFocus() { var n = native(); if (n && n.setFocus) { try { n.setFocus(loadBool('focusOn'), parseInt(load('focusMin', '15'), 10) || 15); } catch (e) {} } }
  function askFocusAccess() { var n = native(); if (n && n.askFocus) { try { n.askFocus(); } catch (e) {} } else toast('يعمل على أندرويد فقط'); }

  /* ---- widget data ---- */
  function pushWidgetData() {
    var n = native();
    if (!n || !n.setWidgetData) return;
    try {
      var pg = wirdPages(), ay = '', ref = '';
      var arr = pageAyahs(pg[0]);
      if (arr && arr.length) { var a0 = arr[dayNo() % arr.length]; ay = '﴿' + a0[2] + '﴾'; ref = surahName(a0[0]) + ' · آية ' + ar(a0[1]); }
      var wd = wirdDone().length;
      n.setWidgetData(ay, ref, 'ورد اليوم: صفحات ' + ar(pg[0]) + ' إلى ' + ar(pg[pg.length - 1]) + ' (' + ar(wd) + '/' + ar(wirdTarget()) + ')');
      if (n.setHadithWidget) {
        var L = HAD();
        if (L && L.length) {
          var hx = L[(dayNo() * 7 + Math.floor(Date.now() / 14400000)) % L.length];
          if (hx && hx.text) n.setHadithWidget(hx.text, hx.ref || hx.src || '');
        }
      }
    } catch (e) {}
  }

  /* ---- settings: theme extras + numerals ---- */
  function setNumerals(v) { store('numerals', v); render(); }

  /* ================= v12 ================= */
  var BSM_N = 'بسم الله الرحمن الرحيم';
  function ayWords(a) {
    var t = String(a[2]).replace(/^\uFEFF/, ''), ws = t.split(/\s+/).filter(function (x) { return x; }), b = false;
    if (a[1] === 1 && a[0] !== 1 && a[0] !== 9 && ws.length > 4 && normAr(ws.slice(0, 4).join(' ')) === BSM_N) { ws = ws.slice(4); b = true; }
    return { ws: ws, bsm: b };
  }
  function ayObj(p, a) {
    var arr = pageAyahs(p);
    for (var i = 0; i < arr.length; i++) if (arr[i][1] === a) return arr[i];
    return null;
  }
  function ayKey(p, a) { return p + ':' + a; }
  function ayBms() { return loadJSON('abm', []); }
  function ayHl() { return loadJSON('ahl', {}); }
  function sName(n) { var s = surahName(n); return /^سورة/.test(s) ? s : 'سورة ' + s; }
  function pageMeta(p) {
    var arr = pageAyahs(p), first = null, last = null, groups = [], band = false;
    for (var i = 0; i < arr.length; i++) {
      if (i === 0) first = arr[i][1];
      last = arr[i][1];
      if (arr[i][1] === 1) band = true;
      var g = groups[groups.length - 1];
      if (g && g.s === arr[i][0]) g.e = arr[i][1];
      else groups.push({ s: arr[i][0], b: arr[i][1], e: arr[i][1] });
    }
    if (!arr.length) return { names: '', range: '' };
    if (groups.length === 1) {
      return {
        names: band ? '' : sName(groups[0].s),
        range: (first === last ? 'الآية ' + ar(first) : 'الآيات ' + ar(first) + ' إلى ' + ar(last))
      };
    }
    var parts = [];
    for (var j = 0; j < groups.length; j++) {
      var gg = groups[j];
      parts.push(surahName(gg.s) + ' ' + (gg.b === gg.e ? ar(gg.b) : ar(gg.b) + ' إلى ' + ar(gg.e)));
    }
    return { names: '', range: parts.join(' · ') };
  }
  /* v20.51: صفحة المصحف بسطور ثابتة.
     التقسيم هو تقسيم مصحف المدينة (٦٠٤ صفحة، ١٥ سطر في الصفحة)، وأرقام أسطر كل
     كلمة جاية من بيانات المصحف نفسه (data/qlines.json). قبل كده كان النص بيتصب
     كلام متصل والمتصفح بيكسره على عرض الشاشة، فالصفحة اللي كلامها أقل كانت بتطلع
     أقصر وسطرها أخير ناقص. دلوقتي كل صفحة ١٥ سطر بالظبط زي المطبوع: مقاس خط واحد
     لكل الصفحات، وكل سطر مليان بعرض الصفحة. لو بيانات السطور مش موجودة، الصفحة
     بترجع للعرض القديم بدل ما تبان فاضية. */
  var ML_MARKS = /[\u064B-\u0652\u0653-\u0656\u0670\u06D6-\u06ED\u0640\u0610-\u061A]/g;
  function mlIsMark(t) { return !!t && !/[\u0621-\u064A]/.test(String(t).replace(ML_MARKS, '')); }
  function mlHas(p) { if (mlFlowPage(p)) { window.__mlWhy = p + ':frame'; return false; } var R = mlRows(p); if (!R) { window.__mlWhy = p + ':nodata'; return false; } if (!mlPageOK(p, R)) { window.__mlWhy = p + ':hole'; return false; } return true; }
  function mlWorst() { return [570, 1]; }   /* أطول سطر في المصحف بالحروف */

  /* v20.52: رقم سطر كل كلمة جاي من بيانات المصحف مربوطة بسورة:آية وموقع الكلمة
     جوّه الآية، مش بترقيم جاري. الترقيم الجاري كان بيتزح لو تقطيع الكلمات اختلف،
     فكان السطر بيتقسم في نص آية وشريط السورة يطلع فاضي. */
  function mlRows(p) {
    var map = QLIN()[String(p)];
    if (!map) return null;
    var toks = mlToks(p), rows = [], used = {}, cur = 0, filled = 0, i, L;
    for (L = 0; L < 15; L++) rows.push([]);
    for (i = 0; i < toks.length; i++) {
      var t = toks[i], key = t[0][0] + ':' + t[0][1], dg = map[key];
      if (!dg) return null;
      var ln = cur;
      if (!mlIsMark(t[2])) {
        var n = used[key] || 0;
        ln = n < dg.length ? parseInt(dg.charAt(n), 16) : (cur || 1);
        used[key] = n + 1;
      } else if (!ln) {
        var n2 = used[key] || 0;      /* علامة في أول الصفحة: تاخد سطر أول كلمة */
        ln = n2 < dg.length ? parseInt(dg.charAt(n2), 16) : 1;
      }
      if (!ln || ln < 1 || ln > 15 || ln < cur) return null;
      cur = ln;
      rows[ln - 1].push(i);
    }
    for (L = 0; L < 15; L++) if (rows[L].length) filled++;
    if (!filled) return null;
    return { rows: rows, toks: toks, filled: filled };
  }
  /* سطر فاضي مسموح في تلات حالات بس: شريط سورة، بسملة الشريط اللي قبله، أو
     آخر سطر في الصفحة وسورة جديدة بادئة في أول الصفحة اللي بعدها. غير كده
     الصفحة دي بترجع للعرض القديم بدل ما تطلع فيها فجوة. */
  /* سطور فاضية في آخر الصفحة مسموحة: المطبوع بيحط فيها إطار مزخرف (صفحة ٢
     مثلًا فيها إطار البقرة، اتأكدنا منه من صورة الصفحة المطبوعة). الفاضي في
     النص لازم يكون شريط سورة أو بسملة، وإلا الصفحة بترجع للعرض القديم. */
  function mlBlankOk(p, R, L) {
    var nxt = -1, i;
    for (i = L + 1; i < 15; i++) if (R.rows[i].length) { nxt = i; break; }
    if (nxt < 0) return 1;                       /* آخر الصفحة */
    var f = R.toks[R.rows[nxt][0]];
    return (f[0][1] === 1 && f[1] === 0) ? 1 : 0;   /* اللي بعد الفاضي بداية سورة */
  }
  /* الصفحة ١ بس هي اللي بتفضل بالعرض القديم: الفاتحة مطبوعة في إطار لوحدها */
  function mlFlowPage(p) { return p === 1; }
  function mlPageOK(p, R) {
    for (var L = 0; L < 15; L++) if (!R.rows[L].length && !mlBlankOk(p, R, L)) return false;
    return true;
  }
  function mlBannerHTML(s) { return '<div class="mline mbanner"><div class="sbanner"><span>' + esc(sName(s)) + '</span></div></div>'; }
  function mlBsmHTML() { return '<div class="mline mbsm"><div class="bsm">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div></div>'; }
  function mlLineHTML(p, st, c, toks) {
    var bms = ayBms(), hl = ayHl(), h = '', cur = null, k, t, ay, ai, nw, wtxt, wcls, wspan;
    for (k = st; k < st + c; k++) {
      t = toks[k]; ay = t[0]; ai = t[1]; nw = t[3];
      if (cur !== ay) {
        if (cur) h += '</span>';
        var kk = ayKey(p, ay[1]);
        var cls = 'ay' + (bms.indexOf(kk) >= 0 ? ' bm' : '') + (hl[kk] ? ' hl' + hl[kk] : '') +
          (S.sel && S.sel.p === p && S.sel.a === ay[1] ? ' sel' : '') +
          (AUD.cur && AUD.cur.p === p && AUD.cur.a === ay[1] ? ' playing' : '');
        h += '<span class="' + cls + '"' + (k === st ? ' id="ay-' + ay[1] + '"' : '') + ' data-a="' + ay[1] + '">';
        cur = ay;
      }
      wcls = 'w' + (S.sel && S.sel.p === p && S.sel.a === ay[1] && S.sel.i === ai ? ' wsel' : '') +
        (t[2].indexOf('\u06E9') >= 0 ? ' saj' : '');
      wtxt = esc(t[2]);
      if (wtxt.indexOf('\u06E9') >= 0) wtxt = wtxt.replace('\u06E9', '').replace(/\s+$/, '') + '<span class="sjd" aria-label="سجدة">۩ سجدة</span>';
      wspan = '<span class="' + wcls + '" data-a="' + ay[1] + '" data-i="' + ai + '">' + wtxt + '</span>';
      if (ai === nw - 1) h += '<span class="tail">' + wspan + '<span class="an" data-a="' + ay[1] + '" data-i="-1">' + ar(ay[1]) + '</span></span>';
      else h += wspan;
      /* v20.51: علامات الوقف بتلزق في الكلمة اللي قبلها بدل ما تعد كلمة لوحدها
         وتتباعد في سطر مضبوط — في المطبوع هي ملزوقة بالكلمة */
      var nm = (k + 1 < st + c) ? toks[k + 1][2] : '';
      if (!nm || mlIsMark(nm)) h += '';
      else h += ' ';
    }
    if (cur) h += '</span>';
    return h;
  }
  function linePageHTML(p) {
    if (window.__mlOff) return '';        /* مفتاح الرجوع: العرض القديم بكلمة واحدة */
    if (mlFlowPage(p)) { window.__mlWhy = p + ':frame'; return ''; }
    var R = mlRows(p);
    if (!R || !mlPageOK(p, R)) { window.__mlWhy = p + (R ? ':hole' : ':nodata'); return ''; }
    var pm = pageMeta(p), toks = R.toks, h = '';
    /* صفحة آخرها سطور فاضية (زي صفحة ٢: المطبوع بيحط فيها إطار) بنوسّط
       كلامها زي المطبوع بدل ما يبان فاضي من تحت */
    var lastF = -1, L0;
    for (L0 = 0; L0 < 15; L0++) if (R.rows[L0].length) lastF = L0;
    var tail = lastF >= 0 && lastF < 14;
    if (tail) { var nA = pageAyahs(p + 1); if (nA.length && nA[0][1] === 1) tail = false; }
    var hd = '<div class="mtext mlines" data-p="' + p + '">' +
      '<div class="mframe" aria-hidden="true"><i></i><i></i><i></i><i></i></div>' +
      '<div class="mph"><b>' + esc(pm.names) + '</b><span>' + pm.range + '</span></div>' +
      '<div class="mpbody' + (tail ? ' mltail' : '') + '">';
    var banner = 0;
    for (var L = 0; L < 15; L++) {
      var row = R.rows[L];
      if (!row.length) {
        var nx = null;
        for (var i2 = L + 1; i2 < 15; i2++) if (R.rows[i2].length) { nx = toks[R.rows[i2][0]]; break; }
        if (!nx) {
          var na = pageAyahs(p + 1);
          if (na.length && na[0][1] === 1) { h += mlBannerHTML(na[0][0]); continue; }
          h += '<div class="mline mblank"></div>'; continue;
        }
        var starts = nx[0][1] === 1 && nx[1] === 0;
        if (starts && !banner) { h += mlBannerHTML(nx[0][0]); banner = 1; }
        else if (starts) { h += mlBsmHTML(); banner = 0; }
        else h += '<div class="mline mblank"></div>';
        continue;
      }
      var st = row[0], c = row.length;
      var last = toks[st + c - 1];
      var surahEnd = last && last[1] === last[3] - 1 && isSurahEnd(p, last[0]);
      h += '<div class="mline' + (surahEnd ? ' mlend' : '') + '">' + mlLineHTML(p, st, c, toks) + '</div>';
      banner = 0;
    }
    return hd + h + '</div></div>';
  }
  function mlToks(p) {
    var arr = pageAyahs(p), out = [], i, j;
    for (i = 0; i < arr.length; i++) {
      var o = ayWords(arr[i]), nw = o.ws.length;
      for (j = 0; j < nw; j++) out.push([arr[i], j, o.ws[j], nw]);
    }
    return out;
  }
  function isSurahEnd(p, ay) {
    var arr = pageAyahs(p);
    for (var i = 0; i < arr.length; i++) if (arr[i][1] === ay) return i === arr.length - 1 || arr[i + 1][0] !== arr[i][0];
    return false;
  }
  function textPageHTML(p) {
    var arr = pageAyahs(p), pm = pageMeta(p), bms = ayBms(), hl = ayHl();
    var h = '<div class="mtext" data-p="' + p + '">' +
      '<div class="mframe" aria-hidden="true"><i></i><i></i><i></i><i></i></div>' +
      '<div class="mph"><b>' + esc(pm.names) + '</b><span>' + pm.range + '</span></div>' +
      '<div class="mpbody">';
    for (var i = 0; i < arr.length; i++) {
      var a = arr[i], o = ayWords(a);
      if (a[1] === 1) {
        h += '<div class="sbanner"><span>' + esc(sName(a[0])) + '</span></div>';
        if (a[0] !== 1 && a[0] !== 9) h += '<div class="bsm">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>';
      }
      var k = ayKey(p, a[1]);
      var cls = 'ay' + (bms.indexOf(k) >= 0 ? ' bm' : '') + (hl[k] ? ' hl' + hl[k] : '');
      if (S.sel && S.sel.p === p && S.sel.a === a[1]) cls += ' sel';
      if (AUD.cur && AUD.cur.p === p && AUD.cur.a === a[1]) cls += ' playing';
      h += '<span class="' + cls + '" id="ay-' + a[1] + '" data-a="' + a[1] + '">';
      var mk = pageMark(p, a[1]);
      if (mk) h += '<span class="qloz" aria-label="' + mk + '"></span>';
      var nw = o.ws.length;
      for (var j = 0; j < nw; j++) {
        var wcls = 'w' + (S.sel && S.sel.p === p && S.sel.a === a[1] && S.sel.i === j ? ' wsel' : '') + (o.ws[j].indexOf('\u06E9') >= 0 ? ' saj' : '');
        var wtxt = esc(o.ws[j]);
        if (wtxt.indexOf('\u06E9') >= 0) wtxt = wtxt.replace('\u06E9', '').replace(/\s+$/, '') + '<span class="sjd" aria-label="سجدة">۩ سجدة</span>';
        var wspan = '<span class="' + wcls + '" data-a="' + a[1] + '" data-i="' + j + '">' + wtxt + '</span>';
        if (j === nw - 1) h += '<span class="tail">' + wspan + '<span class="an" data-a="' + a[1] + '" data-i="-1">' + ar(a[1]) + '</span></span>';
        else h += wspan + ' ';
      }
      h += '</span> ';
    }
    var jz = P_JUZ[String(p)], hz = P_HIZB[String(p)];
    h += '</div><div class="mpn"><span class="mjz">' + (jz ? 'الجزء ' + ar(jz) : '') + '</span>' +
      '<span class="med">' + ar(p) + '</span>' +
      '<span class="mhz2">' + (hz ? 'الحزب ' + ar(hz) : '') + '</span></div></div>';
    return h;
  }
  function pageFootHTML(p, mode) {
    var mk = marksList().indexOf(p) >= 0, tx = S.vtext;
    var h = '<div class="mfoot">' +
      '<button class="fb" onclick="App.vBookmark()"><i>' + (mk ? '★' : '☆') + '</i><span>' + (mk ? 'علامة موجودة' : 'علامة') + '</span></button>' +
      '<button class="fb" onclick="App.pgTafsir()"><i>' + icon('book', 18) + '</i><span>تفسير الصفحة</span></button>' +
      '<button class="fb" onclick="App.pgShare()"><i>↗</i><span>شارك الصفحة</span></button>' +
      '<button class="fb" onclick="App.pgCopy()"><i>⧉</i><span>انسخ الصفحة</span></button>' +
      '<button class="fb" onclick="App.pgPlay()"><i>▶</i><span>استمع</span></button>' +
      '<button class="fb" onclick="App.testMode()"><i>◐</i><span>اختبار</span></button>'
    if (mode) {
      var on = mode === 'wird' ? (wirdDone().indexOf(p) >= 0) : (loadJSON('memList_' + dayKey(), []).indexOf(p) >= 0);
      h += '<button class="fb fb-ok' + (on ? ' on' : '') + '" onclick="App.vdone()"><i>✓</i><span>' + (on ? 'تمت ✓ (إلغاء)' : 'تمت القراءة') + '</span></button>';
    }
    return h + '</div>';
  }
  function showViewer() {
    var p = S.viewerList[S.viewerIdx];
    var mode = pageMode(p);
    var sn = surahAt(p);
    S.vtext = pageAyahs(p).length > 0;   /* v20.5: text only */
    $('#vTitle').textContent = 'صفحة ' + ar(p) + ' · ' + (sn || '');
    var dir = S.vdir || 0, vb = $('#vBody'), keep = S.vkeep ? vb.scrollTop : 0;
    var still = S.vkeep ? ' still' : '';
    var inner = S.vtext
      ? '<div class="mpage txt' + still + (dir > 0 ? ' turnR' : dir < 0 ? ' turnL' : '') + '">' + textPageHTML(p) + '<div class="pnum">' + ar(p) + '</div>' + pageFootHTML(p, mode) + '</div>'
      : '<div class="mpage' + still + (dir > 0 ? ' turnR' : dir < 0 ? ' turnL' : '') + '"><img src="' + imgPath(p) + '" alt="صفحة ' + p + '" class="pld" data-pg="1" decoding="async" fetchpriority="high" onerror="App.imgFail(' + p + ')"><div class="pnum">' + ar(p) + '</div>' + pageFootHTML(p, mode) + '</div>';
    var _pre = null;
    try { _pre = window.__mpAdopt ? window.__mpAdopt(p) : null; } catch (e7) { _pre = null; }
    if (_pre) {
      /* v20.57: بنمسك مرجع الصفحة اللي سايبينها بس، من غير أي قياس أو layout
         على لحظة القلب. تحويلها لجارة بيحصل في وقت الفراغ. */
      var _old = vb.querySelector('.mpage');
      vb.innerHTML = '';
      vb.appendChild(_pre);
      if (_old) { window.__mpKeepOld = _old; }
    }
    else { vb.innerHTML = inner; }
    S.__lastPage = p;
    pagePrefetch(p + 1);
    vb.classList.toggle('zoomed', (parseFloat(load('mzoom', '1')) || 1) > 1.001);
    S.vdir = 0;
    vb.scrollTop = S.vkeep ? keep : 0;
    S.vkeep = false;
    var pi = $('#vPage'); if (pi) pi.textContent = ar(p) + ' / ' + ar(604);
    var v = $('#viewer');
    v.classList.add('on');
    v.classList.toggle('vtxt', !!S.vtext);
    var tp = $('#tpanel'); if (tp) tp.classList.remove('on');
    if (!(S.sel && S.sel.p === p)) shClose(true);
    try { v16pos(); } catch (e) {}
  }
  function repaintPage(keepScroll) { S.vkeep = !!keepScroll; showViewer(); }
  /* v20.5: search the whole Quran from the reader, prefilled with the picked word */
  function qSearchOpen() {
    var w = ''; try { w = selWordText() || ''; } catch (e) {}
    try { V15API.vOptsClose(); } catch (e) {}
    try { shClose(true); } catch (e) {}
    vClose();
    S.screen = 'qsearch'; S.qQ = w; S.qLim = 40;
    render();
  }
  function vBookmark() { bookmark(); repaintPage(true); }

  /* ---- ayah sheet (tap word / long-press ayah) ---- */
  var SH = { pane: '' };
  function selAyah() { return S.sel ? ayObj(S.sel.p, S.sel.a) : null; }
  function selWordText() {
    var a = selAyah(); if (!a || S.sel.i < 0) return '';
    return ayWords(a).ws[S.sel.i] || '';
  }
  function selectAt(p, a, i, whole) {
    S.sel = { p: p, a: a, i: whole ? -1 : i };
    SH.pane = '';
    repaintPage(true);
    sheetPaint();
  }
  function sheetEl() {
    var e = document.getElementById('asheet');
    if (!e) { e = document.createElement('div'); e.id = 'asheet'; e.className = 'asheet'; var v = $('#viewer'); (v || document.body).appendChild(e); }
    return e;
  }
  function shTeardown() {
    try {
      var e = document.getElementById('asheet');
      if (e) { e.classList.remove('on', 'dragging', 'half', 'full'); if (e.parentNode) e.parentNode.removeChild(e); }
      var vv = document.getElementById('viewer'); if (vv) vv.classList.remove('shon');
      if (S.sel) { S.sel = null; try { repaintPage(true); } catch (e2) {} }
    } catch (e3) {}
  }
  function shClose(quiet) {
    var e = document.getElementById('asheet');
    if (e) e.classList.remove('on');
    var vv = $('#viewer'); if (vv) vv.classList.remove('shon');
    if (!quiet && S.sel) { S.sel = null; repaintPage(true); }
    else if (quiet) { /* page repaint handles highlight */ }
  }
  function sheetPaint() {
    var a = selAyah(); if (!a) return;
    var e = sheetEl(), w = selWordText(), k = ayKey(S.sel.p, a[1]);
    var bm = ayBms().indexOf(k) >= 0, hl = ayHl()[k] || 0;
    var h = '<div class="ash-grab"></div><div class="ash-h"><div class="ash-t"><b>' + esc(sName(a[0])) + ' · آية ' + ar(a[1]) + '</b>' +
      (w ? '<span class="ash-w">الكلمة: <em>' + esc(w) + '</em></span>' : '<span class="ash-w">الآية كاملة</span>') +
      '</div><button class="ash-x" onclick="App.shClose()">✕</button></div>';
    if (SH.pane === 'taf') h += '<div class="ash-pane">' + tafPaneHTML(a) + '</div>';
    else if (SH.pane === 'mean') h += '<div class="ash-pane">' + meaningHTML(a, w) + '</div>';
    else if (SH.pane === 'note') h += '<div class="ash-pane"><textarea id="ashNote" class="qin" style="height:84px" placeholder="اكتب ملاحظتك على هذه الآية">' + esc(load('note_' + S.sel.p + '_' + a[1], '')) + '</textarea><button class="btn btn-primary" style="margin-top:8px" onclick="App.shNoteSave()">حفظ الملاحظة</button></div>';
    h += '<div class="ash-grid">';
    function b(ic, t, fn, cls) { return '<button class="ab' + (cls ? ' ' + cls : '') + '" onclick="' + fn + '"><i>' + ic + '</i><span>' + t + '</span></button>'; }
    if (w) h += b('⧉', 'انسخ الكلمة', 'App.shCopyWord()');
    h += b('❝', 'انسخ الآية', 'App.shCopyAyah()');
    h += b('↗', 'شارك نصًا', 'App.shShareText()');
    h += b('▣', 'شارك صورة', 'App.shShareImg()');
    h += b(icon('book', 20), 'التفسير', "App.shPane('taf')", SH.pane === 'taf' ? 'on' : '');
    h += b('؟', 'معنى الكلمة', "App.shPane('mean')", SH.pane === 'mean' ? 'on' : '');
    h += b('▶', 'استمع للآية', 'App.shPlay()');
    h += b(bm ? '★' : '☆', bm ? 'إزالة العلامة' : 'علامة الآية', 'App.shBm()', bm ? 'on' : '');
    h += b('✦', 'تمييز' + (hl ? ' (' + ar(hl) + ')' : ''), 'App.shHl()');
    h += b('✎', 'ملاحظة', "App.shPane('note')", SH.pane === 'note' ? 'on' : '');
    h += b('▷', 'مشاركة فيديو', 'App.shVideo()');
    h += b('❐', 'تحديد آيات', 'App.shMulti()');
    h += '</div>';
    e.innerHTML = h;
    e.classList.add('on');
    var vv = $('#viewer'); if (vv) vv.classList.add('shon');
    var ae = document.getElementById('ay-' + a[1]), vb2 = $('#vBody');
    if (ae && vb2 && !S.noScrollSel) { try { var r = ae.getBoundingClientRect(), vr = vb2.getBoundingClientRect(); if (r.top > vr.top + vr.height * 0.45 || r.top < vr.top) vb2.scrollTop += r.top - vr.top - 60; } catch (e2) {} }
  }
  function meaningFor(a, w) {
    var key = normAr(w).replace(/^(وال|فال|بال|كال|لل|ال|و|ف|ب|ل)(?=.{2,})/, '');
    if (key.length < 2) return '';
    var t = String(a[3] || ''), re = /\(([^()]{1,70})\)\s*([^()]{2,400})/g, m, best = '';
    while ((m = re.exec(t))) {
      var kn = normAr(m[1]).replace(/^(وال|فال|بال|كال|لل|ال|و|ف|ب|ل)(?=.{2,})/, '');
      if (kn === key || (kn.length >= 3 && key.length >= 3 && (kn.indexOf(key) >= 0 || key.indexOf(kn) >= 0))) { best = m[1] + ' ' + m[2].trim(); break; }
    }
    return best;
  }
  function meaningHTML(a, w) {
    if (!w) return '<div class="muted">اضغط على كلمة بعينها (لا على رقم الآية) لتعرف معناها.</div>';
    var m = meaningFor(a, w);
    var h = '<div class="ash-ph">معنى «' + esc(w) + '»</div>';
    if (m) h += '<div class="ash-pt">' + esc(m) + '</div><div class="muted" style="margin-top:6px">من شرح الكلمات داخل التفسير الميسر.</div>';
    else h += '<div class="muted">لا يوجد شرح منفصل لهذه الكلمة في التفسير الميسر، فاقرأ تفسير الآية بالزر المجاور، أو ابحث عنها في المعجم.</div>';
    h += '<div class="btn-row" style="margin-top:10px"><button class="btn btn-ghost" onclick="App.shWbw()">ترجمة الكلمات (إنجليزي)</button><button class="btn btn-ghost" onclick="App.shDict()">معجم المعاني</button></div>' +
      '<div id="wbw" class="wbw">' + wbwCached(a) + '</div><div class="muted" style="margin-top:6px">الزرّان يحتاجان إنترنت. ترجمة الكلمات من Quran.com، والمعجم من almaany.com.</div>';
    return h;
  }
  var WBW = {};
  function wbwCached(a) {
    var k = a[0] + ':' + a[1], d = WBW[k];
    if (!d) return '';
    var h = '<div class="wbwl">';
    for (var i = 0; i < d.length; i++) h += '<div class="wbwi' + (S.sel && S.sel.i === i ? ' on' : '') + '"><span class="wa">' + esc(d[i][0]) + '</span><span class="we">' + esc(d[i][1]) + '</span></div>';
    return h + '</div>';
  }
  function shWbw() {
    var a = selAyah(); if (!a) return;
    var k = a[0] + ':' + a[1], box = document.getElementById('wbw');
    if (WBW[k]) { if (box) box.innerHTML = wbwCached(a); return; }
    if (box) box.innerHTML = '<div class="muted">جاري التحميل…</div>';
    try {
      fetch('https://api.quran.com/api/v4/verses/by_key/' + k + '?words=true&language=en&word_fields=text_uthmani').then(function (r) { return r.json(); }).then(function (j) {
        var ws = (j.verse && j.verse.words) || [], out = [];
        for (var i = 0; i < ws.length; i++) if (ws[i].char_type_name !== 'end') out.push([ws[i].text_uthmani || '', (ws[i].translation && ws[i].translation.text) || '']);
        WBW[k] = out; var b2 = document.getElementById('wbw'); if (b2) b2.innerHTML = wbwCached(a);
      }).catch(function () { var b3 = document.getElementById('wbw'); if (b3) b3.innerHTML = '<div class="muted">تعذّر التحميل. تأكد من الإنترنت.</div>'; });
    } catch (e) { toast('الإنترنت غير متاح'); }
  }
  function shPane(x) { SH.pane = SH.pane === x ? '' : x; sheetPaint(); }
  function shCopyWord() { var w = selWordText(); if (w) copyText(w); }
  function ayCopyText(a) { return '﴿' + ayWords(a).ws.join(' ') + '﴾ [' + surahName(a[0]) + ': ' + a[1] + ']'; }
  function shCopyAyah() { var a = selAyah(); if (a) copyText(ayCopyText(a)); }
  function shShareText() {
    var a = selAyah(); if (!a) return;
    var out = ayCopyText(a) + '\n\nمن تطبيق Sakinah', n = native();
    if (n && n.shareText) { try { n.shareText(out); return; } catch (e) {} }
    copyText(out);
  }
  function shShareImg() { if (S.sel) shareAyahImage(S.sel.p, S.sel.a); }
  function shDict() {
    var w = selWordText(); if (!w) return;
    var u = 'https://www.almaany.com/ar/dict/ar-ar/' + encodeURIComponent(normAr(w)) + '/', n = native();
    if (n && n.openUrl) { try { n.openUrl(u); return; } catch (e) {} }
    try { window.open(u, '_blank'); } catch (e) {}
  }
  function shBm() {
    var a = selAyah(); if (!a) return;
    var k = ayKey(S.sel.p, a[1]), l = ayBms(), i = l.indexOf(k);
    if (i >= 0) { l.splice(i, 1); toast('أُزيلت علامة الآية'); } else { l.push(k); toast('حُفظت علامة على الآية'); }
    store('abm', JSON.stringify(l)); buzz(12);
    repaintPage(true); sheetPaint();
  }
  function shHl() {
    var a = selAyah(); if (!a) return;
    var k = ayKey(S.sel.p, a[1]), m = ayHl(), c = ((m[k] || 0) + 1) % 5;
    if (c) m[k] = c; else delete m[k];
    store('ahl', JSON.stringify(m)); buzz(10);
    repaintPage(true); sheetPaint();
  }
  function shNoteSave() {
    var el = document.getElementById('ashNote'), a = selAyah();
    if (el && a) { saveNote(S.sel.p, a[1], el.value); }
  }
  function shPlay() { if (S.sel) audPlayAyah(S.sel.p, S.sel.a, false); }
  function pageText(p) {
    var arr = pageAyahs(p), out = [];
    for (var i = 0; i < arr.length; i++) out.push(ayWords(arr[i]).ws.join(' ') + ' ﴿' + arr[i][1] + '﴾');
    return out.join(' ');
  }
  function curPage() { return S.viewerList[S.viewerIdx]; }
  function pgCopy() { var p = curPage(); copyText(pageText(p) + '\n— المصحف، صفحة ' + p); }
  function pgShare() {
    var p = curPage(), out = pageText(p) + '\n— المصحف، صفحة ' + p + '\n\nمن تطبيق Sakinah', n = native();
    if (n && n.shareText) { try { n.shareText(out); return; } catch (e) {} }
    copyText(out);
  }
  function pgTafsir() { S.sel = null; shClose(true); S.selW = null; toggleTafsir(); }
  function pgPlay() {
    var p = curPage(), arr = pageAyahs(p);
    if (!arr.length) return;
    audPlayAyah(p, arr[0][1], true);
  }

  /* ---- reciters / audio ---- */
  var EA = 'https://everyayah.com/data/', MQ = 'https://cdn.mp3quran.net/audio/';
  var RECS = [
    { id: 'minshawi', n: 'محمد صديق المنشاوي (مرتّل)', ea: 'Minshawy_Murattal_128kbps', mq: MQ + 'muhammad-minshawi/r1/' },
    { id: 'minshawiM', n: 'المنشاوي (مجوّد)', ea: 'Minshawy_Mujawwad_192kbps', mq: MQ + 'muhammad-minshawi/r2/' },
    { id: 'husary', n: 'محمود خليل الحصري (مرتّل)', ea: 'Husary_128kbps', mq: MQ + 'mahmoud-husary/r1/' },
    { id: 'husaryM', n: 'الحصري (مجوّد)', ea: 'Husary_128kbps_Mujawwad', mq: MQ + 'mahmoud-husary/r2/' },
    { id: 'basit', n: 'عبد الباسط عبد الصمد (مرتّل)', ea: 'Abdul_Basit_Murattal_192kbps', mq: MQ + 'abdulbasit-abdulsamad/r3/' },
    { id: 'basitM', n: 'عبد الباسط (مجوّد)', ea: 'Abdul_Basit_Mujawwad_128kbps', mq: MQ + 'abdulbasit-abdulsamad/r1/' },
    { id: 'dosari', n: 'ياسر الدوسري', ea: 'Yasser_Ad-Dussary_128kbps', mq: MQ + 'yasser-dosari/r1/' },
    { id: 'ayyub', n: 'محمد أيوب', ea: 'Muhammad_Ayyoub_128kbps', mq: MQ + 'muhammad-ayyub/r1/' },
    { id: 'mustafa', n: 'مصطفى إسماعيل', ea: 'Mustafa_Ismail_48kbps', mq: MQ + 'mustafa-ismail/r1/' },
    { id: 'alafasy', n: 'مشاري العفاسي', ea: 'Alafasy_128kbps', mq: '' },
    { id: 'sudais', n: 'عبد الرحمن السديس', ea: 'Abdurrahmaan_As-Sudais_192kbps', mq: '' },
    { id: 'muaiqly', n: 'ماهر المعيقلي', ea: 'MaherAlMuaiqly128kbps', mq: '' },
    { id: 'hudhaify', n: 'علي الحذيفي', ea: 'Hudhaify_128kbps', mq: '' },
    { id: 'shuraym', n: 'سعود الشريم', ea: 'Saood_ash-Shuraym_128kbps', mq: '' },
    { id: 'shaatree', n: 'أبو بكر الشاطري', ea: 'Abu_Bakr_Ash-Shaatree_128kbps', mq: '' },
    { id: 'qasim', n: 'محسن القاسم', ea: 'Muhsin_Al_Qasim_192kbps', mq: '' },
    { id: 'bukhatir', n: 'صلاح بو خاطر', ea: 'Salaah_AbdulRahman_Bukhatir_128kbps', mq: '' },
    { id: 'basfar', n: 'عبد الله بصفر', ea: 'Abdullah_Basfar_192kbps', mq: '' },
    { id: 'rifai', n: 'هاني الرفاعي', ea: 'Hani_Rifai_192kbps', mq: '' },
    { id: 'jibreel', n: 'محمد جبريل', ea: 'Muhammad_Jibreel_128kbps', mq: '' },
    { id: 'ajamy', n: 'أحمد بن علي العجمي', ea: 'ahmed_ibn_ali_al_ajamy_128kbps', mq: '' },
    { id: 'jaber', n: 'علي جابر', ea: 'Ali_Jaber_64kbps', mq: '' },
    { id: 'abbad', n: 'فارس عباد', ea: 'Fares_Abbad_64kbps', mq: '' },
    { id: 'qatami', n: 'ناصر القطامي', ea: 'Nasser_Alqatami_128kbps', mq: '' },
    { id: 'ghamadi', n: 'سعد الغامدي', ea: 'Ghamadi_40kbps', mq: '' },
    { id: 'qahtani', n: 'خالد القحطاني', ea: 'Khaalid_Abdullaah_al-Qahtaanee_192kbps', mq: '' },
    { id: 'salamah', n: 'ياسر سلامة', ea: 'Yaser_Salamah_128kbps', mq: '' },
    { id: 'sowaid', n: 'أيمن سويد', ea: 'Ayman_Sowaid_64kbps', mq: '' },
    { id: 'banna', n: 'محمود علي البنا', ea: 'mahmoud_ali_al_banna_32kbps', mq: '' },
    { id: 'tunaiji', n: 'خليفة الطنيجي', ea: 'khalefa_al_tunaiji_64kbps', mq: '' }
  ];
  var AUD = { el: null, list: [], idx: -1, cur: null, mode: '', label: '' };
  function recById(id) { for (var i = 0; i < RECS.length; i++) if (RECS[i].id === id) return RECS[i]; return RECS[0]; }
  function curRec() { return recById(load('reciter', 'minshawi')); }
  function pad3(n) { return (n < 10 ? '00' : n < 100 ? '0' : '') + n; }
  function audBind(el) {
    el.addEventListener('ended', audNext);
    el.addEventListener('error', function () { toast('تعذّر تشغيل الصوت. تأكد من الإنترنت'); audPaint(); });
    el.addEventListener('play', audPaint);
    el.addEventListener('pause', audPaint);
    el.addEventListener('timeupdate', audProg);
    return el;
  }
  function audEl() {
    if (!AUD.el) { AUD.el = new Audio(); AUD.el.preload = 'auto'; audBind(AUD.el); }
    return AUD.el;
  }
  /* v16.4: تحميل الآية اللي بعدها قبل ما الحالية تخلص، عشان الصفحة تمشي ورا بعضها */
  function audPreload(i) {
    var it = AUD.list[i];
    if (!it) { AUD.nx = null; return; }
    if (!AUD.nx) { AUD.nx = new Audio(); AUD.nx.preload = 'auto'; }
    if (AUD.nx.src !== it.url) { try { AUD.nx.src = it.url; AUD.nx.load(); } catch (e) {} }
    audMeasure(it.url);
  }
  /* v20.28: ملفات الآيات بتبدأ بسكتة قصيرة، والسكتة دي هي اللي بتتسمع كقطع بين كل
     آية واللي بعدها. بنقيس أول لحظة صوت في الملف مرة واحدة ونبدأ التشغيل منها،
     فالصوت يفضل متصل من غير ما نغيّر التسجيل ولا نقص منه حاجة. */
  var AUD_ONSET = {}, AUD_MEAS = {};
  function audMeasure(url) {
    if (AUD_ONSET[url] !== undefined || AUD_MEAS[url]) return;
    AUD_MEAS[url] = 1;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC || !window.fetch || !url || url.indexOf('file://') === 0) return;
    fetch(url).then(function (r) { return r.arrayBuffer(); }).then(function (b) {
      var ac = new AC();
      ac.decodeAudioData(b, function (buf) {
        var ch = buf.getChannelData(0), n = ch.length, i, pk = 0;
        for (i = 0; i < n; i += 16) { var v = ch[i] < 0 ? -ch[i] : ch[i]; if (v > pk) pk = v; }
        var th = pk * 0.02;
        for (i = 0; i < n; i++) { var w = ch[i] < 0 ? -ch[i] : ch[i]; if (w > th) break; }
        AUD_ONSET[url] = i / buf.sampleRate;
        try { ac.close(); } catch (e) {}
      }, function () { AUD_ONSET[url] = 0; try { ac.close(); } catch (e) {} });
    }).catch(function () { AUD_ONSET[url] = 0; });
  }
  var AUD_SEEK_WARNED = 0;
  function audSeekWarn() {
    if (AUD_SEEK_WARNED) return; AUD_SEEK_WARNED = 1;
    toast('مصدر الصوت ده مش بيسمح بالتنقّل جوّاه، فهتلاقي وقفة قصيرة بين الآيات');
  }
  function audSeekOnset(el, url) {
    audMeasure(url);
    var o = AUD_ONSET[url];
    if (o === undefined) return;
    var at = Math.max(0, o - 0.02);
    if (at <= 0.02) return;
    var set = function () {
      try { el.currentTime = at; } catch (e) { audSeekWarn(); return; }
      /* لو المصدر مش بيسمح بالتنقّل، التقديم بيسكت من غير خطأ — لازم يبان مش يعدّي */
      setTimeout(function () { try { if (el.currentTime < at * 0.5) audSeekWarn(); } catch (e) {} }, 600);
    };
    if (el.readyState >= 1) set();
    else el.addEventListener('loadedmetadata', function h() { el.removeEventListener('loadedmetadata', h); set(); });
  }

  function audBar() {
    var b = document.getElementById('audbar');
    if (!b) { b = document.createElement('div'); b.id = 'audbar'; b.className = 'audbar'; document.body.appendChild(b); }
    return b;
  }
  /* v20.2: keep the recitation alive in the background + media notification */
  function tilawaHook() {
    try {
      if (!(window.Android && window.Android.tilawaBegin)) return;
      var playing = !!(AUD.el && !AUD.el.paused && AUD.list && AUD.list.length);
      var lbl = AUD.label || 'تلاوة';
      if (playing) { Android.tilawaBegin(lbl); Android.tilawaUpdate(lbl, true); }
      else if (AUD.list && AUD.list.length) { Android.tilawaUpdate(lbl, false); }
      else { Android.tilawaEnd(); }
    } catch (e) {}
  }
  function audPaint() {
    var b = audBar();
    if (!AUD.list.length || AUD.idx < 0) { b.classList.remove('on'); tilawaHook(); return; }
    var playing = AUD.el && !AUD.el.paused;
    b.innerHTML = '<div class="ab-main"><div class="ab-t"><b>' + esc(AUD.label || '') + '</b><span>' + esc(curRec().n) + '</span></div>' +
      '<div class="ab-c"><button onclick="App.audPrev()">⏮</button><button class="ab-p" onclick="App.audToggle()">' + (playing ? '⏸' : '▶') + '</button><button onclick="App.audNext()">⏭</button><button onclick="App.audStop()">✕</button></div></div>' +
      '<div class="ab-bar"><i id="abfill"></i></div>';
    b.classList.add('on');
    tilawaHook();
  }
  /* v20.6: the player that follows you around the app — surah, reciter,
     play/pause, close, and a thin progress line, on every screen */
  var _audPaint0 = audPaint;
  audPaint = function () {
    var b = audBar();
    if (!AUD.list.length || AUD.idx < 0) {
      b.classList.remove('on');
      document.body.classList.remove('hasmp');
      tilawaHook();
      return;
    }
    var playing = AUD.el && !AUD.el.paused;
    var lbl = AUD.label || 'تلاوة';
    var rec = curRec();
    var art = mpArt(lbl);
    b.innerHTML = '<div class="ab-main">' +
        '<div class="ab-art">' + art + '</div>' +
        '<div class="ab-t"><b>' + esc(lbl) + '</b><span>' + esc(String(rec.n).replace(/\s*[(（][^)）]*[)）]\s*/g,"").trim()) + '</span></div>' +
        '<div class="ab-c">' +
          '<button class="ab-i" onclick="App.audPrev()" aria-label="السابق"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6v12L9 12zM7 6v12"/></svg></button>' +
          '<button class="ab-p" onclick="App.audToggle()" aria-label="' + (playing ? 'إيقاف مؤقت' : 'تشغيل') + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + (playing ? '<path d="M8.2 5h2.7v14H8.2zM13.1 5h2.7v14h-2.7z"/>' : '<path d="M8 5.4l11 6.6-11 6.6z"/>') + '</svg></button>' +
          '<button class="ab-i" onclick="App.audNext()" aria-label="التالي"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6v12l9-6zM17 6v12"/></svg></button>' +
          '<button class="ab-i ab-x" onclick="App.audStop()" aria-label="إغلاق"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg></button>' +
        '</div></div>' +
        '<div class="ab-bar"><i id="abfill"></i></div>';
    b.classList.add('on');
    document.body.classList.add('hasmp');
    mpDragInit(b);
    mpPlace(b);
    tilawaHook();
  };
  /* surah badge: gold eight-point frame with the surah number, drawn here so it needs no files */
  function mpArt(lbl) {
    var n = 0, nm = String(lbl || '').replace('سورة ', '').trim();
    try { for (var j = 0; j < SURAHS.length; j++) if (nm.indexOf(SURAHS[j].name) === 0 || SURAHS[j].name === nm) { n = SURAHS[j].n; break; } } catch (e) {}
    return '<svg viewBox="0 0 40 40" aria-hidden="true"><path class="mp-st" d="M20 2l5 5.2 7.2-.4-.4 7.2L37.8 20l-5 5.2.4 7.2-7.2-.4L20 37.8l-5-5.2-7.2.4.4-7.2L2.2 20l5-5.2-.4-7.2 7.2.4z"/>' +
      (n ? '<text x="20" y="25.4" text-anchor="middle" class="mp-n">' + ar(n) + '</text>' : '<circle cx="20" cy="20" r="4.2" class="mp-dot"/>') + '</svg>';
  }
  /* drag anywhere; remembers where he left it */
  var MPPOS = null;
  function mpClamp(b, x, y) {
    var w = b.offsetWidth, h = b.offsetHeight, vw = window.innerWidth, vh = window.innerHeight;
    return { x: Math.max(4, Math.min(vw - w - 4, x)), y: Math.max(4, Math.min(vh - h - 4, y)) };
  }
  function mpPlace(b) {
    if (!MPPOS) { try { MPPOS = JSON.parse(load('mpPos', 'null')); } catch (e) { MPPOS = null; } }
    if (!MPPOS) { b.style.left = ''; b.style.top = ''; b.style.right = ''; b.style.bottom = ''; return; }
    var c = mpClamp(b, MPPOS.x, MPPOS.y);
    b.style.left = c.x + 'px'; b.style.top = c.y + 'px'; b.style.right = 'auto'; b.style.bottom = 'auto';
  }
  function mpDragInit(b) {
    if (b._mpDrag) return; b._mpDrag = true;
    var st = null;
    b.addEventListener('touchstart', function (e) { e.stopPropagation(); }, { passive: true });
    b.addEventListener('pointerdown', function (e) {
      e.stopPropagation();
      if (e.target.closest('button')) return;
      var r = b.getBoundingClientRect();
      st = { id: e.pointerId, sx: e.clientX, sy: e.clientY, ox: r.left, oy: r.top, moved: false };
      try { b.setPointerCapture(e.pointerId); } catch (x) {}
    });
    b.addEventListener('pointermove', function (e) {
      if (!st || e.pointerId !== st.id) return;
      var dx = e.clientX - st.sx, dy = e.clientY - st.sy;
      if (!st.moved && Math.abs(dx) + Math.abs(dy) < 6) return;
      st.moved = true;
      var c = mpClamp(b, st.ox + dx, st.oy + dy);
      b.style.left = c.x + 'px'; b.style.top = c.y + 'px'; b.style.right = 'auto'; b.style.bottom = 'auto';
      MPPOS = c;
    });
    function end(e) {
      if (!st || e.pointerId !== st.id) return;
      if (st.moved && MPPOS) store('mpPos', JSON.stringify(MPPOS));
      st = null;
    }
    b.addEventListener('pointerup', end); b.addEventListener('pointercancel', end);
    window.addEventListener('resize', function () { mpPlace(b); });
  }
  function audProg() {
    var f = document.getElementById('abfill'), e = AUD.el;
    if (f && e && e.duration) f.style.width = Math.min(100, e.currentTime / e.duration * 100) + '%';
  }
  function audMark(c) {
    AUD.cur = c;
    if (S.viewer && S.viewerList && c && c.p) {
      var pn = curPage();
      if (pn !== c.p) {
        var i = S.viewerList.indexOf(c.p);
        if (i >= 0) { S.viewerIdx = i; S.vdir = 1; showViewer(); }
      } else {
        var olds = document.querySelectorAll('.ay.playing');
        for (var k = 0; k < olds.length; k++) olds[k].classList.remove('playing');
      }
      var el = document.getElementById('ay-' + c.a);
      if (el) { el.classList.add('playing'); try { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {} }
    }
  }
  function audStart(i) {
    AUD.idx = i;
    var it = AUD.list[i]; if (!it) return;
    var e = audEl();
    e.src = it.url;
    audSeekOnset(e, it.url);
    AUD.label = it.label || '';
    audMark(it.p ? { p: it.p, a: it.a } : null);
    var pr = e.play();
    if (pr && pr.catch) pr.catch(function () { toast('تعذّر تشغيل الصوت. تأكد من الإنترنت'); });
    audPaint();
    audPreload(i + 1);
  }
  function audPlayAyah(p, a, wholePage) {
    var r = curRec();
    if (!r.ea) {
      toast(r.n + ' متاح بالسورة كاملة فقط. اخترت لك المنشاوي للآيات.');
      store('reciter', 'minshawi'); r = curRec();
    }
    var list = [], pg = p, started = false;
    for (var q = 0; q < 3; q++) {
      var arr = pageAyahs(pg);
      for (var i = 0; i < arr.length; i++) {
        var x = arr[i];
        if (!started) { if (pg === p && x[1] === a) started = true; else continue; }
        list.push({ url: ayUrl(r, x[0], x[1]), s: x[0], p: pg, a: x[1], label: surahName(x[0]) + ' · آية ' + ar(x[1]) });
      }
      if (!wholePage && q === 0) { /* keep flowing into next pages too */ }
      pg++; if (pg > 604) break;
    }
    AUD.list = list; AUD.mode = 'ayah';
    audStart(0);
  }
  function audPlaySurah(n) {
    var r = curRec();
    if (!r.mq) {
      toast(r.n + ' متاح بالآية فقط من المصحف. اخترت لك المنشاوي للسور.');
      store('reciter', 'minshawi'); r = curRec();
    }
    var list = [];
    for (var s = n; s <= Math.min(114, n + 2); s++) list.push({ url: offUrl(r, s), s: s, label: 'سورة ' + surahName(s) });
    AUD.list = list; AUD.mode = 'surah';
    audStart(0);
  }
  function audNext() {
    var i = AUD.idx + 1;
    if (i >= AUD.list.length) { audStop(); return; }
    var it = AUD.list[i];
    if (AUD.nx && AUD.nx.src === it.url && AUD.nx.readyState >= 2 && !AUD.nx.error) {
      try { AUD.el.pause(); } catch (e) {}
      var old = AUD.el;
      AUD.el = AUD.nx; AUD.nx = null;
      audBind(AUD.el);
      audSeekOnset(AUD.el, it.url);
      AUD.idx = i;
      if (it.label) AUD.label = it.label;
      audMark(it.p ? { p: it.p, a: it.a } : null);
      var pr2 = AUD.el.play();
      if (pr2 && pr2.catch) pr2.catch(function () { audStart(i); });
      audPaint();
      audPreload(i + 1);
      try { old.removeAttribute('src'); old.load(); } catch (e2) {}
      return;
    }
    audStart(i);
  }
  function audPrev() { if (AUD.idx > 0) audStart(AUD.idx - 1); }
  function audToggle() {
    var e = audEl();
    if (e.paused) {
      /* v20.49: زر التشغيل كان بيسكت لو الصوت ما اشتغلش (شبكة أو ملف ناقص) */
      var pr = e.play();
      if (pr && pr.catch) pr.catch(function () { toast('تعذّر تشغيل الصوت. تأكد من الإنترنت'); });
    } else e.pause();
  }
  function audStop() {
    try { audEl().pause(); } catch (e) {}
    AUD.list = []; AUD.idx = -1; AUD.cur = null;
    var olds = document.querySelectorAll('.ay.playing');
    for (var k = 0; k < olds.length; k++) olds[k].classList.remove('playing');
    audPaint();
  }
  function setReciter(id) { store('reciter', id); toast('القارئ: ' + recById(id).n); renderAudio(); }
  function homeMore() { store('hm', load('hm', '0') === '1' ? '0' : '1'); render(); }
  var AUQ = '';
  function recQ(v) { AUQ = v || ''; var box = document.querySelector('.recs'); renderAudio(); var q = document.getElementById('recq'); if (q) { q.focus(); try { q.setSelectionRange(q.value.length, q.value.length); } catch (e) {} } }
  function recPreview(id) {
    store('reciter', id);
    var r = recById(id);
    toast('نسمعك ' + r.n + ' — الفاتحة');
    try { audSurah(1); } catch (e) { toast('التشغيل محتاج إنترنت'); }
    renderAudio();
  }
  function renderAudio() {
    var cur = load('reciter', 'minshawi'), rows = '';
    var qq = normAr(AUQ);
    for (var i = 0; i < RECS.length; i++) {
      var r = RECS[i];
      if (qq && normAr(r.n).indexOf(qq) < 0) continue;
      rows += '<button class="rec' + (cur === r.id ? ' on' : '') + '" onclick="App.setReciter(\'' + r.id + '\')"><span class="rn">' + esc(r.n) + '</span>' +
        '<span class="rs">' + (r.ea ? 'آية آية' : '') + (r.ea && r.mq ? ' · ' : '') + (r.mq ? 'سورة كاملة' : '') + '</span>' +
        '<span class="rp" onclick="event.stopPropagation();App.recPreview(\'' + r.id + '\')">▶</span></button>';
    }
    var sr = '';
    for (var j = 0; j < SURAHS.length; j++) {
      sr += '<button class="chip" onclick="App.audSurah(' + SURAHS[j].n + ')">' + ar(SURAHS[j].n) + '. ' + esc(SURAHS[j].name) + '</button>';
    }
    var h = '<div class="card"><div class="card-head"><h2>القرّاء</h2><span class="chip-count">' + ar(RECS.length) + '</span></div>' +
      '<div class="muted" style="margin-bottom:10px">التلاوة تنزل على جهازك وتشتغل بعدها من غير إنترنت. اختر القارئ، وحدّد من شاشة الاستماع تنزّل الآية أو الصفحة أو السورة كاملة.</div>' +
      '<input class="qin" id="recq" placeholder="دوّر على قارئ" oninput="App.recQ(this.value)" value="' + esc(AUQ) + '" style="margin-bottom:10px">' +
      '<div class="recs">' + (rows || '<div class="empty"><div class="e-i">⌕</div><div class="e-t">لا يوجد قارئ بهذا الاسم</div><div class="e-s">جرّب جزءًا من الاسم، مثل «الحصري» أو «السديس».</div><button class="btn btn-ghost" onclick="App.recQ(\'\')">امسح البحث</button></div>') + '</div></div>' +
      '<div class="card"><div class="card-head"><h2>سور كاملة</h2><span class="chip-count">' + esc(recById(cur).n) + '</span></div><div class="chips">' + sr + '</div></div>' +
      '<div class="card"><div class="card-head"><h2>عن التلاوات</h2></div><div class="muted" style="line-height:1.9">' +
      'التلاوات تُبَثّ من الإنترنت ولا تُحفظ على الجهاز. حقوق التلاوات لقرّائها.</div></div>';
    $('#main').innerHTML = '<div class="screen">' + h + '</div>';
  }

  /* ---- Riyad as-Salihin ---- */
  var RY = { b: -1, lim: 25, q: '', one: -1, bm: null };
  function ryList() {
    var out = [], q = normAr(RY.q);
    for (var i = 0; i < RIY().h.length; i++) {
      var x = RIY().h[i];
      if (RY.b >= 0 && x[0] !== RY.b) continue;
      if (q && normAr(x[2]).indexOf(q) < 0) continue;
      out.push(x);
    }
    return out;
  }
  function renderRiyad() {
    var h = '', cnt = {}, g = { 'صحيح': 0, 'حسن': 0, 'حسن صحيح': 0 };
    for (var i = 0; i < RIY().h.length; i++) { cnt[RIY().h[i][0]] = (cnt[RIY().h[i][0]] || 0) + 1; g[RIY().h[i][3]]++; }
    h += '<div class="card"><div class="card-head"><h2>رياض الصالحين</h2><span class="chip-count">' + ar(RIY().h.length) + ' حديثًا</span></div>' +
      '<div class="muted" style="line-height:1.9">للإمام النووي، مقسّمًا بحسب كتبه. هذا التطبيق يعرض من الكتاب فقط ما هو في الصحيحين (' + ar(g['صحيح']) + ') أو قال عنه الترمذي «حسن» (' + ar(g['حسن'] + g['حسن صحيح']) + ')، ويترك ما لم تثبت درجته. المصدر: sunnah.com — الموسوعة الحديثية.</div>' +
      '<input class="qin" id="ryq" placeholder="ابحث في الأحاديث" value="' + esc(RY.q) + '" oninput="App.ryQuery(this.value)" style="margin-top:12px"></div>';
    h += '<div class="card"><div class="chips">' +
      '<button class="chip' + (RY.b < 0 ? ' on' : '') + '" onclick="App.ryBook(-1)">الكل</button>';
    for (var k = 0; k < RIY().books.length; k++) {
      var b = RIY().books[k];
      h += '<button class="chip' + (RY.b === b[0] ? ' on' : '') + '" onclick="App.ryBook(' + b[0] + ')">' + esc(b[1].replace(/^كتاب /, '')) + ' · ' + ar(cnt[b[0]] || 0) + '</button>';
    }
    h += '</div></div><div id="ryl"></div>';
    $('#main').innerHTML = '<div class="screen">' + h + '</div>';
    ryPaint();
  }
  function ryPaint() {
    var l = ryList(), el = document.getElementById('ryl'); if (!el) return;
    var h = '<div class="muted" style="margin:0 6px 8px">' + ar(l.length) + ' حديث</div>';
    if (!l.length) {
      el.innerHTML = '<div class="empty"><div class="e-i">⌕</div><div class="e-t">لا يوجد حديث بهذه الكلمة</div>' +
        '<div class="e-s">جرّب كلمة أقل، أو امسح البحث وارجع للتصنيفات.</div>' +
        '<button class="btn btn-ghost" onclick="App.ryQuery(\'\')">امسح البحث</button></div>';
      return;
    }
    var books = {}; for (var i = 0; i < RIY().books.length; i++) books[RIY().books[i][0]] = RIY().books[i][1];
    function bmList() { try { return JSON.parse(load('rybm', '[]')) || []; } catch (e) { return []; } }
    function isBm(idx) { return bmList().indexOf(idx) >= 0; }
    function meta(x, idx) {
      return '<div class="hmeta"><span class="gchip g-' + (x[3] === 'صحيح' ? 's' : 'h') + '">' + esc(x[3]) + '</span>' +
        '<span class="muted">' + esc(x[4]) + ' · ' + esc((books[x[0]] || '').replace(/^كتاب /, '')) + ' · رقم ' + ar(x[1]) + '</span>' +
        '<button class="ry-star' + (isBm(idx) ? ' on' : '') + '" onclick="event.stopPropagation();App.ryBm(' + idx + ')">' + (isBm(idx) ? '★' : '☆') + '</button></div>';
    }
    if (RY.one >= 0 && RY.one < RIY().h.length) {
      var x1 = RIY().h[RY.one];
      h = '<div class="card hcard"><div class="ry-nav"><button class="btn btn-ghost btn-sm" onclick="App.ryStep(-1)"' + (RY.one <= 0 ? ' disabled' : '') + '>السابق</button>' +
        '<span class="muted">' + ar(RY.one + 1) + ' / ' + ar(RIY().h.length) + '</span>' +
        '<button class="btn btn-ghost btn-sm" onclick="App.ryStep(1)"' + (RY.one >= RIY().h.length - 1 ? ' disabled' : '') + '>التالي</button></div>' +
        '<div class="htext ry-big">' + esc(x1[2]) + '</div>' + meta(x1, RY.one) +
        '<div class="btn-row" style="margin-top:10px"><button class="btn btn-ghost btn-sm" onclick="App.ryCopy(' + RY.one + ')">نسخ</button>' +
        '<button class="btn btn-ghost btn-sm" onclick="App.ryShare(' + RY.one + ')">مشاركة</button>' +
        '<button class="btn btn-ghost btn-sm" onclick="App.ryClose()">رجوع للقائمة</button></div></div>';
      el.innerHTML = h; return;
    }
    for (var j = 0; j < Math.min(RY.lim, l.length); j++) {
      var x = l[j], idx = RIY().h.indexOf(x);
      h += '<div class="card hcard" onclick="App.ryOpen(' + idx + ')"><div class="htext">' + esc(x[2]) + '</div>' + meta(x, idx) +
        '<div class="btn-row" style="margin-top:8px"><button class="btn btn-ghost btn-sm" onclick="event.stopPropagation();App.ryCopy(' + idx + ')">نسخ</button><button class="btn btn-ghost btn-sm" onclick="event.stopPropagation();App.ryShare(' + idx + ')">مشاركة</button></div></div>';
    }
    if (l.length > RY.lim) h += '<button class="btn btn-ghost btn-wide" onclick="App.ryMore()">عرض المزيد</button>';
    el.innerHTML = h;
  }
  function ryTxt(i) { var x = RIY().h[i]; return x[2] + '\n\n— ' + x[4] + ' (' + x[3] + ')، رياض الصالحين، رقم ' + x[1] + '\n\nمن تطبيق Sakinah'; }
  function ryOpen(i) { RY.one = i; ryPaint(); try { var m = document.getElementById('main'); if (m) m.scrollTop = 0; } catch (e) {} }
  function ryClose() { RY.one = -1; ryPaint(); }
  function ryStep(d) { var n = RY.one + d; if (n >= 0 && n < RIY().h.length) ryOpen(n); }
  function ryBm(i) {
    var l = []; try { l = JSON.parse(load('rybm', '[]')) || []; } catch (e) { l = []; }
    var k = l.indexOf(i);
    if (k >= 0) l.splice(k, 1); else l.push(i);
    store('rybm', JSON.stringify(l)); ryPaint(); toast(k >= 0 ? 'شلت العلامة' : 'علّمت الحديث');
  }
  function ryCopy(i) { copyText(ryTxt(i)); }
  function ryShare(i) { var n = native(); if (n && n.shareText) { try { n.shareText(ryTxt(i)); return; } catch (e) {} } copyText(ryTxt(i)); }

  /* ---- free time pickers + custom reminders ---- */
  function hm(min) { min = parseInt(min, 10) || 0; var h = Math.floor(min / 60) % 24, m = min % 60; return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m; }
  function toMin(v) { var p = String(v || '').split(':'); return (parseInt(p[0], 10) || 0) * 60 + (parseInt(p[1], 10) || 0); }
  function prefMin(k, defMin) { var v = load(k, ''); return v === '' ? defMin : (parseInt(v, 10) || 0); }
  function timeRow(t, d, id, val, fn) {
    return '<div class="set-row"><div><div class="t">' + t + '</div>' + (d ? '<div class="d">' + d + '</div>' : '') + '</div>' +
      '<button type="button" class="tin" id="' + id + '" value="' + val + '" data-v="' + val + '" onclick="App.pickTime(\'' + id + '\',\'' + fn + '\')">' + tinFmt(val) + '</button></div>';
  }
  function timesCardHTML() {
    var fajr = load('wirdHour', '20') === 'fajr';
    var wm = prefMin('wirdMin', parseInt(load('wirdHour', '20'), 10) * 60 || 1200);
    var hf = prefMin('hourlyFromMin', (parseInt(load('hourlyFrom', '8'), 10) || 8) * 60);
    var ht = prefMin('hourlyToMin', (parseInt(load('hourlyTo', '22'), 10) || 22) * 60);
    var pm = parseInt(load('preMin', '10'), 10) || 5, ak = parseInt(load('askMin', '12'), 10) || 12;
    var fm = prefMin('fastMin', 1200);
    var h = '<div class="card"><div class="card-head"><h2>أوقات التذكير</h2><span class="chip-count">أي وقت تختاره</span></div>' +
      '<div class="muted" style="margin-bottom:6px">اضغط على الوقت واختره من الساعة، أي دقيقة في اليوم.</div>' +
      '<div class="set-row"><div><div class="t">تذكير ورد القرآن بعد الفجر</div><div class="d">عند تشغيله يتجاهل الوقت المحدد تحته</div></div><button class="sw' + (fajr ? ' on' : '') + '" onclick="App.wirdFajrToggle()"></button></div>' +
      timeRow('وقت تذكير الورد', '', 'tWird', hm(wm), 'setWirdTime') +
      timeRow('تذكير كل ساعة: يبدأ', '', 'tHf', hm(hf), 'setHourlyFrom') +
      timeRow('تذكير كل ساعة: ينتهي', '', 'tHt', hm(ht), 'setHourlyTo') +
      timeRow('تذكير الصيام (الليلة قبل يوم الفضل)', '', 'tFast', hm(fm), 'setFastTime') +
      '<div class="set-row"><div><div class="t">التنبيه قبل الصلاة</div><div class="d">بالدقائق، من ١ إلى ٦٠</div></div><input type="number" min="1" max="60" class="tin tnum" value="' + pm + '" onchange="App.setNumPref(\'preMin\',this.value)"></div>' +
      '<div class="set-row"><div><div class="t">تنبيه قبل الصلاة</div><div class="d">اختيار سريع</div></div><div class="chips-row"><button class="chip" onclick="App.setPreMin(5)">٥</button><button class="chip" onclick="App.setPreMin(10)">١٠</button><button class="chip" onclick="App.setPreMin(15)">١٥</button><button class="chip" onclick="App.setPreMin(20)">٢٠</button></div></div>' +
      '<div class="set-row"><div><div class="t">سؤال «هل صليت؟» بعد الأذان</div><div class="d">بالدقائق، من ١ إلى ٦٠</div></div><input type="number" min="1" max="60" class="tin tnum" value="' + ak + '" onchange="App.setNumPref(\'askMin\',this.value)"></div>' +
      '<div class="muted" style="margin-top:8px">التغييرات تُطبّق على الإشعارات القادمة فورًا.</div></div>';
    return h;
  }
  function wirdFajrToggle() {
    var fajr = load('wirdHour', '20') === 'fajr';
    if (fajr) { var wm = prefMin('wirdMin', 1200); store('wirdHour', String(Math.floor(wm / 60))); }
    else store('wirdHour', 'fajr');
    var n = native(); if (n) { try { n.reschedule(); } catch (e) {} }
    buzz(10); renderSettings();
  }
  function setWirdTime(v) { var m = toMin(v); store('wirdMin', String(m)); store('wirdHour', String(Math.floor(m / 60))); resched('تذكير الورد ' + hm(m)); }
  function setHourlyFrom(v) { var m = toMin(v); store('hourlyFromMin', String(m)); store('hourlyFrom', String(Math.floor(m / 60))); resched('التذكير كل ساعة يبدأ ' + hm(m)); }
  function setHourlyTo(v) { var m = toMin(v); store('hourlyToMin', String(m)); store('hourlyTo', String(Math.floor(m / 60))); resched('وينتهي ' + hm(m)); }
  function setFastTime(v) { var m = toMin(v); store('fastMin', String(m)); pushFastPlan(); resched('تذكير الصيام ' + hm(m)); }
  function setNumPref(k, v) { v = Math.max(1, Math.min(60, parseInt(v, 10) || 5)); store(k, String(v)); resched('تم: ' + ar(v) + ' دقيقة'); }
  function resched(msg) { var n = native(); if (n) { try { n.reschedule(); } catch (e) {} } buzz(10); if (msg) toast(msg); }
  function quietTimesHTML() {
    var qf = prefMin('quietFromM', (parseInt(load('quietFrom', '23'), 10) || 23) * 60), qt = prefMin('quietToM', (parseInt(load('quietTo', '6'), 10) || 6) * 60);
    return timeRow('من', '', 'tQf', hm(qf), 'setQuietFrom') + timeRow('إلى', '', 'tQt', hm(qt), 'setQuietTo');
  }
  function setQuietM(which, v) {
    var m = toMin(v);
    store(which === 'from' ? 'quietFromM' : 'quietToM', String(m));
    store(which === 'from' ? 'quietFrom' : 'quietTo', String(Math.floor(m / 60)));
    var n = native(), on = loadBool('quietOn');
    if (n && n.setQuiet) { try { n.setQuiet(on, parseInt(load('quietFrom', '23'), 10), parseInt(load('quietTo', '6'), 10)); } catch (e) {} }
    toast('ساعات الهدوء ' + (which === 'from' ? 'من ' : 'إلى ') + hm(m));
  }
  function setQuietFrom(v) { setQuietM('from', v); }
  function setQuietTo(v) { setQuietM('to', v); }

  var DAYS = ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'];
  var DAYN = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  function customList() { return loadJSON('customRem', []); }
  function saveCustom(l) { store('customRem', JSON.stringify(l)); resched(''); }
  function customCardHTML() {
    var l = customList(), rows = '';
    for (var i = 0; i < l.length; i++) {
      var r = l[i], ds = (r.d && r.d.length && r.d.length < 7) ? r.d.map(function (x) { return DAYN[x]; }).join('، ') : 'كل يوم';
      rows += '<div class="crow"><div class="ct"><b>' + hm(r.t) + '</b><div><div class="cl">' + esc(r.l || 'تذكيرك') + '</div><div class="muted">' + esc(ds) + '</div></div></div>' +
        '<div class="cb"><button class="sw' + (r.on !== false ? ' on' : '') + '" onclick="App.crToggle(' + i + ')"></button><button class="ico-x" onclick="App.crDel(' + i + ')">حذف</button></div></div>';
    }
    var dchips = '';
    for (var d = 0; d < 7; d++) dchips += '<button type="button" class="dchip on" id="cd' + d + '" onclick="this.classList.toggle(\'on\')">' + DAYN[d].replace('ال', '') + '</button>';
    return '<div class="card"><div class="card-head"><h2>تذكيراتي</h2><span class="chip-count">' + ar(l.length) + '</span></div>' +
      '<div class="muted" style="margin-bottom:10px">أضف أي عدد من التذكيرات في أي ساعة ودقيقة، باسمك وأيامك.</div>' + rows +
      '<div class="cadd"><div class="set-row"><div class="t">الوقت</div><button type="button" class="tin" id="crT" value="09:00" data-v="09:00" onclick="App.pickTime(\'crT\')">' + tinFmt('09:00') + '</button></div>' +
      '<input class="qin" id="crL" placeholder="اسم التذكير (مثلًا: ورد الكهف، دواء، اتصال بأمي)" style="margin:8px 0">' +
      '<div class="dchips">' + dchips + '</div>' +
      '<button class="btn btn-primary btn-wide" style="margin-top:10px" onclick="App.crAdd()">أضف التذكير</button></div></div>';
  }
  function crAdd() {
    var t = toMin(($('#crT') || {}).value || '09:00'), lb = (($('#crL') || {}).value || '').trim(), ds = [];
    for (var d = 0; d < 7; d++) { var e = document.getElementById('cd' + d); if (e && e.classList.contains('on')) ds.push(d); }
    if (!ds.length) { toast('اختر يومًا واحدًا على الأقل'); return; }
    var l = customList(); l.push({ t: t, l: lb, d: ds, on: true });
    saveCustom(l); toast('أُضيف التذكير ' + hm(t)); renderSettings();
  }
  function crToggle(i) { var l = customList(); if (l[i]) { l[i].on = l[i].on === false; saveCustom(l); renderSettings(); } }
  function crDel(i) { var l = customList(); l.splice(i, 1); saveCustom(l); renderSettings(); }

  /* ---- permissions ---- */
  function overlayHelp() {
    var d = document.createElement('div'); d.id = 'ovh'; d.className = 'ovh';
    d.innerHTML = '<div class="ovh-in"><h3>الظهور فوق التطبيقات</h3>' +
      '<p>في بعض الأجهزة يفتح أندرويد قائمة بكل التطبيقات. اضغط الزر الأول، وإذا ظهرت القائمة فابحث عن «Sakinah». وإن لم تجده فالزر الثاني يفتح صفحة التطبيق نفسه، وفيها: «متقدم» ← «الظهور فوق التطبيقات».</p>' +
      '<button class="btn btn-primary btn-wide" onclick="App.ovGo(1)">افتح صفحة الإذن</button>' +
      '<button class="btn btn-ghost btn-wide" style="margin-top:8px" onclick="App.ovGo(2)">افتح صفحة التطبيق</button>' +
      '<button class="btn btn-ghost btn-wide" style="margin-top:8px" onclick="App.ovGo(0)">إغلاق</button></div>';
    document.body.appendChild(d);
  }
  function ovGo(k) {
    var n = native(), d = document.getElementById('ovh');
    if (k === 1 && n && n.askOverlay) { try { n.askOverlay(); } catch (e) {} }
    if (k === 2 && n && n.openAppDetails) { try { n.openAppDetails(); } catch (e) {} }
    if (d) d.parentNode.removeChild(d);
  }
  function permResume() {
    try {
      if (S.screen === 'setup') renderSetup();
      else if (S.screen === 'settings') { var m = $('#main'), st = m ? m.scrollTop : 0; renderSettings(); if (m) m.scrollTop = st; }
    } catch (e) {}
  }

  /* ---- ripple + press feedback on every button ---- */
  function initFx() {
    document.addEventListener('pointerdown', function (e) {
      var t = e.target && e.target.closest ? e.target.closest('button,.tool,.thumb,.ring-item,.chip,.rec') : null;
      if (!t || t.classList.contains('sw') || t.classList.contains('tin')) return;
      var r = t.getBoundingClientRect(), s = Math.max(r.width, r.height) * 1.2;
      var sp = document.createElement('span'); sp.className = 'rip';
      sp.style.cssText = 'width:' + s + 'px;height:' + s + 'px;left:' + (e.clientX - r.left - s / 2) + 'px;top:' + (e.clientY - r.top - s / 2) + 'px';
      var cs = window.getComputedStyle(t);
      if (cs.position === 'static') t.style.position = 'relative';
      t.style.overflow = t.style.overflow || 'hidden';
      t.appendChild(sp);
      setTimeout(function () { if (sp.parentNode) sp.parentNode.removeChild(sp); }, 600);
    }, { passive: true });
  }
  function initV12() {
    var vb = $('#vBody'); if (!vb) return;
    var lpT = null, lpDone = false, sx = 0, sy = 0;
    function tgt(e) { return e.target && e.target.closest ? e.target.closest('.w,.an') : null; }
    vb.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    vb.addEventListener('touchstart', function (e) {
      lpDone = false; clearTimeout(lpT);
      var w = tgt(e); if (!w || !e.touches || e.touches.length !== 1) return;
      if (S.vtext) return;   /* v20.5: the system long-press selects text now, so no custom ayah long-press */
      sx = e.touches[0].clientX; sy = e.touches[0].clientY;
      lpT = setTimeout(function () {
        lpDone = true; buzz(25);
        var p = curPage(), aa = parseInt(w.getAttribute('data-a'), 10);
        if (window.App && App.msStart) { App.msStart(aa); return; }
        selectAt(p, aa, -1, true);
      }, 450);
    }, { passive: true });
    vb.addEventListener('touchmove', function (e) {
      if (!lpT || !e.touches || !e.touches.length) return;
      if (Math.abs(e.touches[0].clientX - sx) > 10 || Math.abs(e.touches[0].clientY - sy) > 10) { clearTimeout(lpT); lpT = null; }
    }, { passive: true });
    vb.addEventListener('touchend', function () { clearTimeout(lpT); lpT = null; }, { passive: true });
    vb.addEventListener('click', function (e) {
      if (window.App && App.msTap && App.msTap(e)) return;
      if (lpDone) { lpDone = false; return; }
      var w = tgt(e), v = $('#viewer');
      if (v && v.classList.contains('testing')) return;
      if (!w) { if (S.sel) { S.sel = null; shClose(true); repaintPage(true); } return; }
      var a = parseInt(w.getAttribute('data-a'), 10), i = parseInt(w.getAttribute('data-i'), 10);
      buzz(8);
      selectAt(curPage(), a, i, i < 0);
    });
    initFx();
  }
  var PRM = null;
  function marksCard() {
    var mk = marksList(), rows = '', ab = ayBms(), arows = '';
    for (var i = 0; i < mk.length; i++) rows += '<button class="chip" onclick="App.openPage(' + mk[i] + ')">صفحة ' + ar(mk[i]) + '</button>';
    for (var j = 0; j < ab.length; j++) {
      var pa = ab[j].split(':'), ao = ayObj(parseInt(pa[0], 10), parseInt(pa[1], 10));
      arows += '<button class="chip" onclick="App.openAt(' + pa[0] + ',' + pa[1] + ')">' + esc(ao ? surahName(ao[0]) : '') + ' ' + ar(pa[1]) + '</button>';
    }
    return '<div class="card"><div class="card-head"><h2>العلامات</h2><span class="chip-count">' + ar(mk.length + ab.length) + '</span></div>' +
      ((rows || arows) ? '<div class="chips">' + rows + arows + '</div>' : '<div class="muted">افتح أي صفحة واضغط «علامة»، أو اضغط على كلمة واختر «علامة الآية».</div>') +
      (mk.length ? '<button class="btn btn-ghost" style="margin-top:8px" onclick="App.clearMarks()">مسح علامات الصفحات</button>' : '') + '</div>';
  }


  /* ================= v13 ================= */
  var V13API = {};
  function v13el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function sel2(v, cur) { return v === cur ? ' selected' : ''; }

  /* ---- ayah index ---- */
  var AYI = null;
  function ayIdx() {
    if (AYI) return AYI;
    AYI = { by: {}, list: [], norm: null };
    var q = QUR(), pg = [];
    for (var k in q) if (q.hasOwnProperty(k)) pg.push(parseInt(k, 10));
    pg.sort(function (a, b) { return a - b; });
    for (var i = 0; i < pg.length; i++) {
      var arr = q[String(pg[i])];
      for (var j = 0; j < arr.length; j++) {
        var x = arr[j];
        var rec = { s: x[0], a: x[1], t: x[2], f: x[3], p: pg[i] };
        (AYI.by[x[0]] = AYI.by[x[0]] || []).push(rec);
        AYI.list.push(rec);
      }
    }
    return AYI;
  }
  function cleanAy(t, s, a) { t = String(t || ''); if (a === 1 && s !== 1 && s !== 9) { var m = t.replace(/^\uFEFF/, ''); var k = m.indexOf('ٱلرَّحِيمِ'); if (k >= 0 && k < 60) m = m.slice(k + 10).trim(); return m || t; } return t.replace(/^\uFEFF/, ''); }

  /* ---- 7: themes, paper, font size, auto night ---- */
  var ACCENTS = [['emerald', 'زمرّدي', '#14705A'], ['ocean', 'محيط', '#1F6FA8'], ['plum', 'بنفسجي', '#7A4A9C'], ['rose', 'وردي', '#B04A6A'], ['amber', 'عنبري', '#B0742A'], ['slate', 'رمادي', '#4F6272']];
  var PAPERS = [['cream', 'كريمي'], ['sepia', 'سيبيا'], ['white', 'أبيض'], ['dark', 'داكن']];
  function applyLook() {
    var r = document.documentElement;
    r.setAttribute('data-accent', load('accent', 'emerald'));
    r.setAttribute('data-paper', load('paper', 'cream'));
    var fs = parseFloat(load('mfs', '1.42')) || 1.42, lh = parseFloat(load('mlh', '2.45')) || 2.45;
    r.style.setProperty('--mfs', fs + 'rem'); r.style.setProperty('--mlh', String(lh));
    var mz = parseFloat(load('mzoom', '1')) || 1;
    r.style.setProperty('--mzoom', String(mz));
    var _vb = document.getElementById('vBody');
    if (_vb) _vb.classList.toggle('zoomed', mz > 1.001);
  }
  V13API.setAccent = function (k) { store('accent', k); applyLook(); buzz(10); renderSettings(); };
  V13API.setPaper = function (k) { store('paper', k); applyLook(); if (S.viewer) { try { showViewer(); } catch (e) {} } aaPaint(); if (S.screen === 'settings') renderSettings(); };
  V13API.fontStep = function (d) {
    var v = Math.max(1.05, Math.min(2.2, (parseFloat(load('mfs', '1.42')) || 1.42) + d * 0.08)); store('mfs', v.toFixed(2));
    var z = Math.max(1, Math.min(2.4, (parseFloat(load('mzoom', '1')) || 1) + d * 0.12)); store('mzoom', z.toFixed(2));
    applyLook(); aaPaint();
    if (z > 1.001) toast('حجم الصفحة: ' + Math.round(z * 100) + '%');
  };
  V13API.spaceStep = function (d) { var v = Math.max(1.7, Math.min(3.4, (parseFloat(load('mlh', '2.45')) || 2.45) + d * 0.15)); store('mlh', v.toFixed(2)); applyLook(); aaPaint(); };
  V13API.autoNight = function () { store('autoNight', load('autoNight', '1') === '1' ? '0' : '1'); _thC = 0; applyTheme(); renderSettings(); };
  var _thC = 0, _thV = 'day';
  var _resolveTheme0 = resolveTheme;
  resolveTheme = function () {
    var p = themePref();
    if (p !== 'auto') return _resolveTheme0();
    if (load('autoNight', '1') !== '1') { var h = new Date().getHours(); return (h >= 6 && h < 18) ? 'day' : 'night'; }
    var now = Date.now();
    if (now - _thC < 60000) return _thV;
    try { var t = times(0); _thV = (now >= t.maghrib || now < t.fajr) ? 'night' : 'day'; } catch (e) { var h2 = new Date().getHours(); _thV = (h2 >= 6 && h2 < 18) ? 'day' : 'night'; }
    _thC = now; return _thV;
  };
  function aaPaint() {
    var d = document.getElementById('aaPanel'); if (!d) return;
    /* v20.8: the font-size and line-spacing rows are gone. The page fits the screen on its own
       (that was the point of 20.7) so the two controls changed a number and nothing on screen. */
    var pp = load('paper', 'cream'), h = '<div class="aa-row"><span>ورقة المصحف</span></div><div class="aa-papers">';
    for (var i = 0; i < PAPERS.length; i++) h += '<button class="pp pp-' + PAPERS[i][0] + (pp === PAPERS[i][0] ? ' on' : '') + '" onclick="App.setPaper(\'' + PAPERS[i][0] + '\')">' + PAPERS[i][1] + '</button>';
    d.innerHTML = '<div class="aa-in">' + h + '</div><button class="aa-x" onclick="App.aaClose()">تم</button>';
  }
  V13API.aaOpen = function () { var d = document.getElementById('aaPanel'); if (!d) { d = v13el('div', 'aa-panel'); d.id = 'aaPanel'; document.body.appendChild(d); } aaPaint(); d.classList.add('on'); };
  V13API.aaClose = function () { var d = document.getElementById('aaPanel'); if (d) d.classList.remove('on'); };

  /* ---- 5: more tafsir ---- */
  var TAFS = [['mu', 'الميسر', 0], ['sa', 'السعدي', 91], ['ik', 'ابن كثير', 14], ['bg', 'البغوي', 94]];
  var TAFC = {};
  function tafPaneHTML(a) {
    var cur = SH.tf || 'mu', h = '<div class="taf-chips">';
    for (var i = 0; i < TAFS.length; i++) h += '<button class="chip' + (cur === TAFS[i][0] ? ' on' : '') + '" onclick="App.tafSel(\'' + TAFS[i][0] + '\')">' + TAFS[i][1] + '</button>';
    h += '</div>';
    if (cur === 'mu') return h + '<div class="ash-ph">التفسير الميسر</div><div class="ash-pt">' + esc(a[3] || '') + '</div>';
    var id = 0, nm = ''; for (var j = 0; j < TAFS.length; j++) if (TAFS[j][0] === cur) { id = TAFS[j][2]; nm = TAFS[j][1]; }
    var key = id + ':' + a[0] + ':' + a[1], c = TAFC[key];
    if (c) return h + '<div class="ash-ph">تفسير ' + nm + '</div><div class="ash-pt">' + esc(c) + '</div><div class="muted" style="margin-top:6px">من Quran.com (يحتاج إنترنت).</div>';
    var tt = setTimeout(function () {}, 0);
    try {
      fetch('https://api.quran.com/api/v4/tafsirs/' + id + '/by_ayah/' + a[0] + ':' + a[1]).then(function (r) { return r.json(); }).then(function (j) {
        var t = (j.tafsir && j.tafsir.text) || ''; t = t.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').trim();
        TAFC[key] = t || 'لا يوجد تفسير لهذه الآية في هذا الكتاب.';
        if (SH.pane === 'taf' && SH.tf === cur) sheetPaint();
      }).catch(function () { TAFC[key] = 'تعذّر التحميل. تأكد من الإنترنت ثم أعد المحاولة.'; if (SH.pane === 'taf') sheetPaint(); });
    } catch (e) {}
    return h + '<div class="muted">جاري تحميل تفسير ' + nm + '…</div>';
  }
  V13API.tafSel = function (k) { SH.tf = k; sheetPaint(); };

  /* ---- 4: Quran search ---- */
  var QS = { q: '', lim: 30 };
  function qn(s) { return normAr(s).replace(/[\u0627\u0621\u0624\u0626\u0647\u0629]/g, function (c) { return c === '\u0647' || c === '\u0629' ? 'h' : ''; }).replace(/\u0647/g, 'h'); }
  function qnMap(t) {
    var out = '', idx = [];
    for (var i = 0; i < t.length; i++) {
      var c = t.charAt(i);
      if (/[\u064B-\u0652\u0670\u06D6-\u06ED\u0640\uFEFF]/.test(c)) continue;
      var n = qn(c);
      if (!n && c !== ' ') continue;
      if (c === ' ' && out.charAt(out.length - 1) === ' ') continue;
      out += n; for (var k = 0; k < n.length; k++) idx.push(i);
    }
    return { s: out, idx: idx };
  }
  function qsRun() {
    var q = qn(QS.q), out = [], I = ayIdx();
    if (q.length < 2) return { n: 0, rows: [] };
    if (!I.norm) { I.norm = new Array(I.list.length); for (var i = 0; i < I.list.length; i++) I.norm[i] = qnMap(cleanAy(I.list[i].t, I.list[i].s, I.list[i].a)).s; }
    for (var k = 0; k < I.list.length; k++) if (I.norm[k].indexOf(q) >= 0) out.push(I.list[k]);
    return { n: out.length, rows: out };
  }
  function hiMatch(t, q) {
    var m = qnMap(t), i = m.s.indexOf(q);
    if (i < 0) return esc(t);
    var a = m.idx[i], b = m.idx[i + q.length - 1] + 1;
    while (b < t.length && /[\u064B-\u0652\u0670\u06D6-\u06ED\u0640]/.test(t.charAt(b))) b++;
    return esc(t.slice(0, a)) + '<mark>' + esc(t.slice(a, b)) + '</mark>' + esc(t.slice(b));
  }
  function qsPaint() {
    var el = document.getElementById('qres'); if (!el) return;
    var r = qsRun(), q = qn(QS.q), h = '';
    if (q.length < 2) { el.innerHTML = '<div class="muted" style="padding:8px 4px">اكتب كلمة أو أكثر. البحث يتجاهل التشكيل وصيغ الهمزة.</div>'; return; }
    h = '<div class="muted" style="margin:4px 4px 10px">' + ar(r.n) + ' آية</div>';
    for (var i = 0; i < r.rows.length && i < QS.lim; i++) {
      var x = r.rows[i];
      h += '<div class="qres-i" onclick="App.qsOpen(' + x.p + ',' + x.a + ')"><div class="qr-h"><b>' + esc(sName(x.s)) + '</b><span>آية ' + ar(x.a) + ' · صفحة ' + ar(x.p) + '</span></div>' +
        '<div class="qr-t">' + hiMatch(cleanAy(x.t, x.s, x.a), q) + '</div></div>';
    }
    if (r.n > QS.lim) h += '<div class="btn-row"><button class="btn btn-ghost" onclick="App.qsMore()">عرض المزيد</button></div>';
    el.innerHTML = h;
  }
  function renderQSearch() {
    var h = '<div class="card"><div class="card-head"><h2>بحث في القرآن</h2><span class="chip-count">٦٢٣٦ آية</span></div>' +
      '<div class="hsearch"><input id="qsq" type="search" inputmode="search" placeholder="اكتب كلمة من الآية" value="' + esc(QS.q) + '" oninput="App.qsInput(this.value)"></div></div><div id="qres"></div>';
    $('#main').innerHTML = '<div class="screen">' + h + '</div>';
    qsPaint(); afterRender();
  }
  var _qst = 0;
  V13API.qsInput = function (v) { QS.q = v; QS.lim = 30; clearTimeout(_qst); _qst = setTimeout(qsPaint, 180); };
  V13API.qsMore = function () { QS.lim += 30; qsPaint(); };
  V13API.qsOpen = function (p, a) { S.screen = 'mushaf'; render(); setTimeout(function () { openAt(p, a); }, 40); };

  /* ---- 2: hifz mode ---- */
  var HZ = { s: 1, from: 1, to: 7, reps: 3, mode: 'hint', hid: {}, test: null, view: 'setup' };
  function hzStore() { return loadJSON('hz', {}); }
  function hzSave(o) { store('hz', JSON.stringify(o)); }
  function hzDue() {
    var o = hzStore(), n = dayNo(), out = [];
    for (var k in o) if (o.hasOwnProperty(k) && o[k].due <= n) out.push(k);
    return out;
  }
  function hzRange() { var I = ayIdx(), arr = I.by[HZ.s] || [], out = []; for (var i = 0; i < arr.length; i++) if (arr[i].a >= HZ.from && arr[i].a <= HZ.to) out.push(arr[i]); return out; }
  function hzMask(t, mode, open) {
    var ws = cleanAy(t).split(/\s+/);
    if (open || mode === 'full') return ws.join(' ');
    if (mode === 'hint') return ws.map(function (w, i) { return i === 0 ? w : '<span class="hzb">' + '●'.repeat(Math.min(4, Math.max(2, Math.round(w.length / 3)))) + '</span>'; }).join(' ');
    return '<span class="hzb">' + ws.map(function () { return '●●'; }).join(' ') + '</span>';
  }
  function renderHifz() {
    var I = ayIdx(), h = '';
    var nmax = (I.by[HZ.s] || []).length || 1;
    if (HZ.to > nmax) HZ.to = nmax; if (HZ.from > HZ.to) HZ.from = 1;
    var opts = '';
    for (var i = 0; i < SURAHS.length; i++) opts += '<option value="' + SURAHS[i].n + '"' + sel2(SURAHS[i].n, HZ.s) + '>' + ar(SURAHS[i].n) + '. ' + esc(SURAHS[i].name) + '</option>';
    var due = hzDue(), o = hzStore(), tot = 0; for (var kk in o) if (o.hasOwnProperty(kk)) tot++;
    h += '<div class="card"><div class="card-head"><h2>وضع الحفظ</h2><span class="chip-count">' + ar(tot) + ' محفوظة</span></div>' +
      '<div class="hz-row"><label>السورة</label><select id="hzS" onchange="App.hzSet(\'s\',this.value)">' + opts + '</select></div>' +
      '<div class="hz-row"><label>من آية</label><input id="hzF" type="number" min="1" max="' + nmax + '" value="' + HZ.from + '" onchange="App.hzSet(\'from\',this.value)">' +
      '<label>إلى آية</label><input id="hzT" type="number" min="1" max="' + nmax + '" value="' + HZ.to + '" onchange="App.hzSet(\'to\',this.value)"></div>' +
      '<div class="hz-row"><label>التكرار</label><input id="hzR" type="number" min="1" max="50" value="' + HZ.reps + '" onchange="App.hzSet(\'reps\',this.value)"><span class="muted">مرة لكل آية</span></div>' +
      '<div class="seg" style="margin:8px 0"><button class="' + (HZ.mode === 'full' ? 'on' : '') + '" onclick="App.hzSet(\'mode\',\'full\')">ظاهرة</button><button class="' + (HZ.mode === 'hint' ? 'on' : '') + '" onclick="App.hzSet(\'mode\',\'hint\')">أول كلمة</button><button class="' + (HZ.mode === 'hide' ? 'on' : '') + '" onclick="App.hzSet(\'mode\',\'hide\')">مخفية</button><span class="ind"></span></div>' +
      '<div class="btn-row"><button class="btn btn-primary" onclick="App.hzPlay()">استمع وكرّر</button><button class="btn btn-primary" onclick="App.hzTest()">اختبر نفسك</button></div></div>';
    var rows = hzRange(), lst = '';
    for (var j = 0; j < rows.length && j < 60; j++) {
      var x = rows[j], k = HZ.s + ':' + x.a, open = HZ.hid[k];
      lst += '<div class="hz-ay' + (open ? ' open' : '') + '" onclick="App.hzReveal(\'' + k + '\')"><span class="hz-n">' + ar(x.a) + '</span><span class="hz-t">' + hzMask(x.t, HZ.mode, open) + '</span></div>';
    }
    h += '<div class="card"><div class="card-head"><h2>الآيات</h2><span class="chip-count">اضغط لتكشف الآية</span></div><div class="hz-list">' + lst + '</div></div>';
    h += '<div class="card"><div class="card-head"><h2>المراجعة</h2><span class="chip-count">' + (due.length ? ar(due.length) + ' مستحقة اليوم' : 'لا شيء اليوم') + '</span></div>';
    if (due.length) {
      h += '<div class="chips">' + due.slice(0, 20).map(function (k) { var p = k.split(':'); return '<button class="chip" onclick="App.hzPick(\'' + k + '\')">' + esc(surahName(parseInt(p[0], 10))) + ' ' + ar(p[1]) + '</button>'; }).join('') + '</div>';
    } else h += '<div class="muted">بعد أي اختبار تضغط فيه «حفظتها» يجدولها التطبيق للمراجعة بفواصل متزايدة (يوم، ٣ أيام، أسبوع…).</div>';
    h += '</div>';
    $('#main').innerHTML = '<div class="screen">' + h + '</div>';
    afterRender();
  }
  V13API.hzSet = function (k, v) {
    if (k === 'mode') HZ.mode = v; else if (k === 's') { HZ.s = parseInt(v, 10) || 1; HZ.from = 1; HZ.to = Math.min(7, (ayIdx().by[HZ.s] || []).length || 1); }
    else HZ[k] = Math.max(1, parseInt(v, 10) || 1);
    HZ.hid = {}; renderHifz();
  };
  V13API.hzReveal = function (k) { HZ.hid[k] = !HZ.hid[k]; renderHifz(); };
  V13API.hzPick = function (k) { var p = k.split(':'); HZ.s = parseInt(p[0], 10); HZ.from = parseInt(p[1], 10); HZ.to = HZ.from; HZ.hid = {}; renderHifz(); };
  V13API.hzPlay = function () {
    var r = curRec(), rows = hzRange(); if (!rows.length) return;
    if (!r.ea) { toast(r.n + ' سورة كاملة فقط. اخترت لك المنشاوي.'); store('reciter', 'minshawi'); r = curRec(); }
    var list = [];
    for (var i = 0; i < rows.length; i++) for (var q = 0; q < HZ.reps; q++) list.push({ url: EA + r.ea + '/' + pad3(rows[i].s) + pad3(rows[i].a) + '.mp3', label: surahName(rows[i].s) + ' · آية ' + ar(rows[i].a) + ' (' + ar(q + 1) + '/' + ar(HZ.reps) + ')' });
    AUD.list = list; AUD.mode = 'hifz'; audStart(0);
  };
  V13API.hzTest = function () {
    var rows = hzRange(); if (!rows.length) return;
    var x = rows[Math.floor(Math.random() * rows.length)];
    HZ.test = { x: x, open: false, prev: (ayIdx().by[x.s] || [])[x.a - 2] || null };
    renderHzTest();
  };
  function renderHzTest() {
    var T = HZ.test, x = T.x;
    var h = '<div class="card"><div class="card-head"><h2>اختبر نفسك</h2><span class="chip-count">' + esc(sName(x.s)) + ' · ' + ar(x.a) + '</span></div>';
    if (T.prev) h += '<div class="muted" style="margin-bottom:6px">الآية السابقة:</div><div class="hz-prev">' + esc(cleanAy(T.prev.t, T.prev.s, T.prev.a)) + '</div>';
    else h += '<div class="muted" style="margin-bottom:6px">أول آية في السورة. ابدأ من الاستعاذة والبسملة.</div>';
    h += '<div class="muted" style="margin:12px 0 6px">أكمل الآية التالية من حفظك:</div><div class="hz-ay big' + (T.open ? ' open' : '') + '"><span class="hz-t">' + (T.open ? esc(cleanAy(x.t, x.s, x.a)) : '<span class="hzb">● ● ● ● ●</span>') + '</span></div>';
    if (!T.open) h += '<div class="btn-row" style="margin-top:12px"><button class="btn btn-primary" onclick="App.hzOpen()">اكشف الآية</button></div>';
    else h += '<div class="btn-row" style="margin-top:12px"><button class="btn btn-primary" onclick="App.hzRate(1)">حفظتها</button><button class="btn btn-ghost" onclick="App.hzRate(0)">نسيت</button></div>';
    h += '<div class="btn-row" style="margin-top:8px"><button class="btn btn-ghost" onclick="App.hzBack()">رجوع</button></div></div>';
    $('#main').innerHTML = '<div class="screen">' + h + '</div>'; afterRender();
  }
  V13API.hzOpen = function () { HZ.test.open = true; renderHzTest(); };
  V13API.hzBack = function () { HZ.test = null; renderHifz(); };
  V13API.hzRate = function (ok) {
    var x = HZ.test.x, k = x.s + ':' + x.a, o = hzStore(), s = o[k] || { n: 0, iv: 0, ok: 0, bad: 0 };
    if (ok) { s.n++; s.ok++; s.iv = s.n === 1 ? 1 : (s.n === 2 ? 3 : Math.round(Math.max(1, s.iv) * 2.2)); } else { s.n = 0; s.bad++; s.iv = 1; }
    s.due = dayNo() + s.iv; s.last = dayNo(); o[k] = s; hzSave(o);
    try { logAct('hifz'); } catch (e) {}
    toast(ok ? 'المراجعة القادمة بعد ' + ar(s.iv) + ' يوم' : 'نراجعها غدًا');
    V13API.hzTest();
  };

  /* ---- 8: sleep timer ---- */
  var SLP = { end: 0, t: 0, adh: true, fade: 0 };
  V13API.sleepMenu = function () {
    var d = document.getElementById('slpMenu'); if (d) { d.remove(); return; }
    d = v13el('div', 'slp-menu'); d.id = 'slpMenu';
    var h = '<div class="slp-in"><h3>مؤقت النوم</h3><div class="chips">';
    [15, 30, 45, 60, 90].forEach(function (m) { h += '<button class="chip" onclick="App.sleepSet(' + m + ')">' + ar(m) + ' د</button>'; });
    h += '<button class="chip" onclick="App.sleepSet(-1)">نهاية الملف</button><button class="chip" onclick="App.sleepSet(0)">إلغاء</button></div>' +
      '<div class="set-row"><div><div class="t">افتح أذكار النوم بعد التوقف</div></div><button class="sw' + (SLP.adh ? ' on' : '') + '" onclick="App.sleepAdh(this)"></button></div>' +
      '<button class="btn btn-ghost btn-wide" onclick="App.sleepMenu()">إغلاق</button></div>';
    d.innerHTML = h; document.body.appendChild(d); setTimeout(function () { d.classList.add('on'); }, 10);
  };
  V13API.sleepAdh = function (b) { SLP.adh = !SLP.adh; b.classList.toggle('on', SLP.adh); };
  V13API.sleepSet = function (m) {
    clearInterval(SLP.t); SLP.end = 0;
    var d = document.getElementById('slpMenu'); if (d) d.remove();
    if (m === 0) { toast('أُلغي المؤقت'); audPaint(); return; }
    if (m === -1) { SLP.end = -1; toast('سيتوقف الصوت بنهاية الملف الحالي'); }
    else { SLP.end = Date.now() + m * 60000; toast('سيتوقف الصوت بعد ' + ar(m) + ' دقيقة'); }
    SLP.t = setInterval(sleepTick, 1000); audPaint();
  };
  function sleepFire() {
    clearInterval(SLP.t); SLP.end = 0;
    try { audEl().pause(); audEl().volume = 1; } catch (e) {}
    AUD.list = []; AUD.idx = -1; audPaint();
    toast('تصبح على خير 🌙');
    if (SLP.adh) { var ci = 2; for (var z = 0; z < DATA.length; z++) if (DATA[z].id === 'sleep') ci = z; S.screen = 'adhkar'; S.cat = ci; try { render(); } catch (e) {} }
  }
  function sleepTick() {
    if (!SLP.end) { clearInterval(SLP.t); return; }
    var e = audEl();
    if (SLP.end === -1) { if (e.duration && e.duration - e.currentTime < 1.2) sleepFire(); return; }
    var left = SLP.end - Date.now();
    if (left <= 0) { sleepFire(); return; }
    if (left < 20000) { try { e.volume = Math.max(0.05, left / 20000); } catch (x) {} }
    var sp = document.getElementById('slpLbl'); if (sp) sp.textContent = ar(Math.ceil(left / 60000)) + ' د';
  }
  var _audPaint0 = audPaint;
  audPaint = function () {
    _audPaint0();
    var b = document.getElementById('audbar');
    if (b && b.classList.contains('on')) {
      var c = b.querySelector('.ab-c');
      if (c && !c.querySelector('.ab-sl')) {
        var s = v13el('button', 'ab-sl', SLP.end ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 14.6A8.6 8.6 0 019.4 3.8a7.2 7.2 0 109.9 10.9"/></svg> <small id="slpLbl">' + (SLP.end === -1 ? 'الملف' : ar(Math.max(1, Math.ceil((SLP.end - Date.now()) / 60000))) + ' د') + '</small>' : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 14.6A8.6 8.6 0 019.4 3.8a7.2 7.2 0 109.9 10.9"/></svg>');
        s.setAttribute('onclick', 'App.sleepMenu()'); c.insertBefore(s, c.firstChild);
      }
    }
  };

  /* ---- 1: offline audio ---- */
  function offName(r, s) { return r.id + '_' + pad3(s) + '.mp3'; }
  function offPath(r, s) { var n = native(); if (!n || !n.dlHas) return ''; try { return n.dlHas(offName(r, s)) || ''; } catch (e) { return ''; } }
  function offUrl(r, s) { var p = offPath(r, s); return p ? 'file://' + p : r.mq + pad3(s) + '.mp3'; }
  function dlState() { var n = native(); if (!n || !n.dlStatus) return {}; try { return JSON.parse(n.dlStatus()); } catch (e) { return {}; } }
  V13API.dlOne = function (s) { var r = curRec(), n = native(); if (!r.mq) { toast('هذا القارئ بالآية فقط'); return; } if (!n || !n.dlStart) { toast('التحميل يعمل داخل تطبيق أندرويد'); return; } n.dlStart(r.mq + pad3(s) + '.mp3', offName(r, s)); toast('بدأ التحميل'); dlWatch(); };
  V13API.dlRange = function (a, b) {
    var r = curRec(), n = native(); if (!r.mq) { toast('هذا القارئ بالآية فقط'); return; } if (!n || !n.dlStart) { toast('التحميل يعمل داخل تطبيق أندرويد'); return; }
    if (b - a > 20 && !confirm('تحميل ' + ar(b - a + 1) + ' سورة قد يتجاوز ١ جيجا. تأكد أن عندك مساحة وواي فاي. أكمل؟')) return;
    for (var s = a; s <= b; s++) if (!offPath(r, s)) n.dlStart(r.mq + pad3(s) + '.mp3', offName(r, s));
    toast('بدأ التحميل'); dlWatch();
  };
  V13API.dlDel = function (s) { var r = curRec(), n = native(); if (n && n.dlDelete) { n.dlDelete(offName(r, s)); } renderAudio(); };

  /* ================= v20.9: التلاوة تبقى على الجهاز =================
     قبل كده كان اللي بيتخزّن هو السورة كاملة وبس. الآية كانت بتتبث من الإنترنت
     كل ما يغيّر قارئ أو يرجع لنفس الصفحة. دلوقتي آية آية كمان بتتخزّن، والاختيار
     بيتسأل مرة واحدة ويتذكر. الحجم تقديري من معدل بت الحزمة، ومحسوب على ٣٠ ثانية
     للآية — الرقم للتنظيم مش للفاتورة. */
  var DL_CAP = 260 * 1024 * 1024;
  var DL_SEEN = {};
  function dlKbps(r) { var m = /(\d+)kbps/i.exec((r && r.ea) || ''); return m ? parseInt(m[1], 10) : 128; }
  function dlAyahBytes(r) { return Math.round(dlKbps(r) * 1000 / 8 * 30); }
  function ayName(r, s, a) { return r.id + '_a_' + pad3(s) + pad3(a) + '.mp3'; }
  function ayRemote(r, s, a) { return EA + r.ea + '/' + pad3(s) + pad3(a) + '.mp3'; }
  function ayLocal(r, s, a) {
    var n = native();
    if (!n || !n.dlHas || !r.ea) return '';
    try { return n.dlHas(ayName(r, s, a)) || ''; } catch (e) { return ''; }
  }
  function ayUrl(r, s, a) { var p = ayLocal(r, s, a); return p ? 'file://' + p : ayRemote(r, s, a); }
  function dlLedger() { var l = loadJSON('ayDl', []); return (l && l.length !== undefined) ? l : []; }
  function dlKey(r, s, a) { return r.id + '|' + s + '|' + a; }
  function dlAdd(k) { var l = dlLedger(); if (l.indexOf(k) < 0) { l.push(k); if (l.length > 6000) l = l.slice(l.length - 6000); store('ayDl', JSON.stringify(l)); } }
  function dlTotal() { var l = dlLedger(), t = 0, i, p; for (i = 0; i < l.length; i++) { p = String(l[i]).split('|'); t += dlAyahBytes(recById(p[0])); } return t; }
  function dlMb(n) { return Math.round(n / 1048576); }
  function dlPrefName(v) {
    return v === 'ayah' ? 'هذه الآية فقط' : v === 'page' ? 'الصفحة كلها' : v === 'surah' ? 'السورة كاملة' : 'من غير تنزيل';
  }
  /* الملفات اللي التحميل بتاعها فشل بتتشال من الدفتر بدل ما تتعدّ محمّلة */
  function dlPrune(limit) {
    var n = native(); if (!n || !n.dlHas) return;
    var l = dlLedger(), keep = [], i, p, r, k = 0;
    for (i = 0; i < l.length; i++) {
      p = String(l[i]).split('|');
      if (k++ < (limit || 60)) {
        r = recById(p[0]);
        if (!ayLocal(r, parseInt(p[1], 10), parseInt(p[2], 10))) continue;
      }
      keep.push(l[i]);
    }
    if (keep.length !== l.length) store('ayDl', JSON.stringify(keep));
  }
  function dlNeed(s, a, p, scope) {
    var out = [], i, arr, recs;
    if (scope === 'ayah') { out.push([s, a]); return out; }
    if (scope === 'page') { arr = pageAyahs(p); for (i = 0; i < arr.length; i++) out.push([arr[i][0], arr[i][1]]); return out; }
    recs = ayIdx().by[s] || [];
    for (i = 0; i < recs.length; i++) out.push([s, recs[i].a]);
    return out;
  }
  function dlOneAyah(r, s, a) {
    var n = native();
    if (!n || !n.dlStart || !r.ea) return 0;
    if (ayLocal(r, s, a)) { dlAdd(dlKey(r, s, a)); return 1; }
    try { n.dlStart(ayRemote(r, s, a), ayName(r, s, a)); dlAdd(dlKey(r, s, a)); return 1; } catch (e) { return 0; }
  }
  function dlScope(s, a, p, scope, quiet) {
    var n = native(), r = curRec();
    if (!n || !n.dlStart) { if (!quiet) toast('التنزيل يعمل داخل تطبيق أندرويد فقط'); return 0; }
    if (!r.ea) { if (!quiet) toast(r.n + ' متاح بالسورة كاملة فقط، فالتنزيل آية آية مش ممكن معاه'); return 0; }
    if (scope === 'surah' && r.mq) {
      if (!offPath(r, s)) { try { n.dlStart(r.mq + pad3(s) + '.mp3', offName(r, s)); } catch (e) {} }
      if (!quiet) toast('بنزّل سورة ' + surahName(s) + ' على الجهاز');
      return 1;
    }
    var need = dlNeed(s, a, p, scope);
    if (!need.length) { if (!quiet) toast('مفيش آيات هنا'); return 0; }
    if (dlTotal() + need.length * dlAyahBytes(r) > DL_CAP) {
      if (!quiet) toast('مساحة التنزيل امتلأت. امسح صوت محمّل من الإعدادات، أو اختر السورة بس.');
      return 0;
    }
    var k = 0;
    for (var i = 0; i < need.length; i++) k += dlOneAyah(r, need[i][0], need[i][1]);
    if (!quiet) toast('بنزّل ' + ar(k) + ' آية على الجهاز');
    return k;
  }
  /* التنزيل التلقائي بيتبع الاختيار المحفوظ، وبيمشي مرة واحدة لكل سورة في الجلسة */
  function dlAuto(it) {
    var pref = load('dlPref', '');
    if (!pref || pref === 'off' || !it || !it.s) return;
    var r = curRec(), seen = r.id + '_' + it.s + '_' + pref;
    if (DL_SEEN[seen]) return;
    if (pref === 'ayah') { if (it.a && ayLocal(r, it.s, it.a)) return; }
    if (pref === 'page') { if (it.p && it.a && ayLocal(r, it.s, it.a)) return; }
    DL_SEEN[seen] = 1;
    dlScope(it.s, it.a, it.p, pref, true);
  }
  var _audStartDl = audStart;
  audStart = function (i) {
    _audStartDl(i);
    try { if (AUD.mode === 'ayah') dlAuto(AUD.list[i]); } catch (e) {}
  };
  V13API.lsDl = function (scope) {
    store('dlPref', scope);
    if (scope !== 'off') dlScope(LS.s, LS.a, LS.p, scope, false);
    else toast('هنسمع من الإنترنت من غير تنزيل');
    lsPaint();
  };
  V13API.dlForget = function () { store('dlPref', ''); DL_SEEN = {}; toast('اختار من جديد المرة الجاية'); lsPaint(); renderAudio(); };
  V13API.dlChange = function () { store('dlPref', ''); DL_SEEN = {}; toast('هنسألك تاني أول ما تشغّل تلاوة'); renderAudio(); };
  V13API.dlClear = function () {
    var n = native();
    if (!n || !n.dlDelete) { toast('الحذف يعمل داخل تطبيق أندرويد فقط'); return; }
    var l = dlLedger(), i, p, r = curRec();
    for (i = 0; i < l.length; i++) {
      p = String(l[i]).split('|');
      try { n.dlDelete(ayName(recById(p[0]), parseInt(p[1], 10), parseInt(p[2], 10))); } catch (e) {}
    }
    for (i = 1; i <= 114; i++) { try { if (offPath(r, i)) n.dlDelete(offName(r, i)); } catch (e) {} }
    store('ayDl', '[]'); DL_SEEN = {};
    toast('اتمسح كل الصوت المحمّل');
    renderAudio();
  };
  function dlCardHTML() {
    var pref = load('dlPref', ''), l = dlLedger();
    return '<div class="card"><div class="card-head"><h2>التلاوة على الجهاز</h2><span class="chip-count">' + esc(dlPrefName(pref || 'off')) + '</span></div>' +
      '<div class="muted">آيات محمّلة: ' + ar(l.length) + ' · حوالي ' + ar(dlMb(dlTotal())) + ' ميجا من ' + ar(dlMb(DL_CAP)) + ' ميجا.</div>' +
      '<div class="muted" style="margin-top:6px">لو خلصت المساحة، التطبيق بيوقف التنزيل ويقول لك. الصوت اللي نزل بيشتغل من غير إنترنت.</div>' +
      '<div class="btn-row" style="margin-top:10px">' +
      '<button class="btn btn-ghost" onclick="App.dlChange()">تغيير إعداد التنزيل</button>' +
      '<button class="btn btn-ghost" onclick="App.dlClear()">حذف كل الصوت المحمّل</button></div></div>';
  }
  var _dlT = 0;
  /* v20.24: المتابعة بتفضل شغالة حتى لو ساب الشاشة، وبتقول له خلص ولا فشل */
  var _dlPend = {}, _dlWas = {}, _dlMsg = '';
  function dlWatch() {
    clearInterval(_dlT);
    _dlT = setInterval(function () {
      var st = dlState(), act = {}, i, a;
      (st.active || []).forEach(function (x) { act[x.name] = x.pct; _dlPend[x.name] = 1; _dlWas[x.name] = 1; });
      for (var nm in _dlPend) {
        if (!_dlPend.hasOwnProperty(nm)) continue;
        if (act[nm] != null) continue;
        var r = curRec(), done = false;
        try { done = !!(native() && native().dlHas && native().dlHas(nm)); } catch (e) {}
        delete _dlPend[nm];
        if (done) { _dlMsg = 'تم تنزيل السورة'; toast('تم تنزيل السورة ✓'); }
        else { _dlMsg = 'فشل تنزيل السورة — جرّب تاني'; toast('فشل تنزيل السورة، جرّب تاني'); }
        try { if (S.screen === 'audio') render(); } catch (e) {}
      }
      try { renderAudioPatch(st); } catch (e) {}
      if (!st.active || !st.active.length) {
        var left = 0; for (var k2 in _dlPend) if (_dlPend.hasOwnProperty(k2)) left++;
        if (!left) clearInterval(_dlT);
      }
    }, 1500);
  }
  function renderAudioPatch(st) { var e = document.getElementById('offList'); if (e) e.innerHTML = offListHTML(st); }
  function offListHTML(st) {
    var r = curRec(), h = '';
    if (!r.mq) return '<div class="muted">القارئ المختار متاح بالآية فقط. اختر قارئًا متاحًا بالسورة كاملة (المنشاوي، الحصري، عبد الباسط، الدوسري، محمد أيوب، مصطفى إسماعيل).</div>';
    var act = {}; (st.active || []).forEach(function (a) { act[a.name] = a.pct; });
    for (var j = 0; j < SURAHS.length; j++) {
      var s = SURAHS[j].n, nm = offName(r, s), have = offPath(r, s), pc = act[nm];
      h += '<div class="off-i"><span>' + ar(s) + '. ' + esc(SURAHS[j].name) + '</span>' +
        (pc != null ? '<em>' + ar(pc) + '٪</em>' : have ? '<em class="ok">✓ محمّلة</em><button onclick="App.dlDel(' + s + ')">حذف</button>' : '<button onclick="App.dlOne(' + s + ')">تحميل</button>') + '</div>';
    }
    return h;
  }
  var _renderAudio0 = renderAudio;
  renderAudio = function () {
    _renderAudio0();
    var m = $('#main .screen'); if (!m) return;
    var r = curRec();
    var c = v13el('div', 'card', '<div class="card-head"><h2>التحميل للاستماع بدون إنترنت</h2><span class="chip-count">' + esc(r.n) + '</span></div>' +
      '<div class="btn-row"><button class="btn btn-ghost" onclick="App.dlRange(78,114)">جزء عمّ كله</button><button class="btn btn-ghost" onclick="App.dlRange(1,114)">المصحف كله</button></div>' +
      '<div class="muted" style="margin:8px 0">تُحفظ الملفات داخل التطبيق لهذا القارئ فقط. كل سورة تُشغَّل من الجهاز لو كانت محمّلة.</div>' +
      (_dlMsg ? '<div class="dl-msg" style="margin:0 4px 8px;color:var(--ok)">' + esc(_dlMsg) + '</div>' : '') +
      '<div id="offList" class="off-list">' + offListHTML(dlState()) + '</div>');
    m.insertBefore(c, m.children[1] || null);
    try { dlPrune(60); } catch (e) {}
    m.insertBefore(v13el('div', 'dl-card', dlCardHTML()), c.nextSibling || null);
    var st = dlState(); if (st.active && st.active.length) dlWatch();
  };

  /* ---- 3: khatma alert + 6: weekly stats + 10: daily ayah ---- */
  function khAlertOn() { var l = customList(); for (var i = 0; i < l.length; i++) if (l[i].k === 'kh') return i; return -1; }
  V13API.khAlert = function (on) {
    var l = customList(), i = khAlertOn(), tv = ($('#khT') || {}).value || load('khT', '21:00'); store('khT', tv);
    if (on === 0 && i >= 0) l.splice(i, 1);
    else if (on === 1) { var o = { t: toMin(tv), l: 'ورد الختمة', b: 'لم تسجّل ورد الختمة اليوم؟ افتح خطة الختمة وسجّل ما قرأته، ولو متأخرًا فلحّق ورد اليوم.', d: [0, 1, 2, 3, 4, 5, 6], on: true, k: 'kh' }; if (i >= 0) l[i] = o; else l.push(o); }
    saveCustom(l); toast(on ? 'فُعّل تنبيه الختمة ' + hm(toMin(tv)) : 'أُلغي التنبيه'); renderKhatma();
  };
  var _renderKhatma0 = renderKhatma;
  renderKhatma = function () {
    _renderKhatma0();
    var m = $('#main .screen'); if (!m) return;
    var p = khPlan(), on = khAlertOn() >= 0, tv = load('khT', '21:00');
    var late = '';
    if (p) { var md = khModel(p); if (md.behind > 0) late = '<div class="kh-late">متأخر ' + ar(md.behind) + ' صفحة عن الخطة. ورد اليوم المقترح لتلحق: ' + ar(md.perDay) + ' صفحة.</div>'; }
    var wd = wirdDone().length, wt = wirdTarget(), wl = Math.max(0, wt - wd);
    var wc = v13el('div', 'card', '<div class="card-head"><h2>وردك اليوم</h2><span class="chip-count">' + ar(wd) + ' من ' + ar(wt) + '</span></div>' +
      '<div class="kh-bar"><i style="width:' + Math.round(Math.min(1, wd / wt) * 100) + '%"></i></div>' +
      '<div class="muted" style="margin-top:8px">' + (wl ? 'باقي ' + ar(wl) + ' صفحة ويكتمل ورد اليوم.' : 'أتممت ورد اليوم ✓') + '</div>' +
      '<div class="btn-row" style="margin-top:10px"><button class="btn btn-primary" onclick="App.go(\'mushaf\')">افتح المصحف</button></div>');
    m.appendChild(wc);
    var c = v13el('div', 'card', '<div class="card-head"><h2>تنبيه الختمة</h2></div>' + late +
      '<div class="muted" style="margin-bottom:8px">تنبيه يومي يذكّرك بتسجيل الورد، وأي تأخر عن الخطة يظهر لك هنا وفي الرئيسية.</div>' +
      '<div class="hz-row"><button type="button" class="tin" id="khT" value="' + tv + '" data-v="' + tv + '" onclick="App.pickTime(\'khT\')">' + tinFmt(tv) + '</button><button class="btn btn-primary" onclick="App.khAlert(1)">' + (on ? 'حدّث الوقت' : 'فعّل') + '</button>' + (on ? '<button class="btn btn-ghost" onclick="App.khAlert(0)">إيقاف</button>' : '') + '</div>');
    m.appendChild(c);
  };
  var _renderHome0 = renderHome;
  renderHome = function () {
    _renderHome0();
    try {
      var p = khPlan(), m = $('#main .screen');
      if (p && m) { var md = khModel(p); if (md.behind > 0) { var d = v13el('div', 'card kh-home', '<div class="kh-late" onclick="App.go(\'khatma\')">ختمتك متأخرة ' + ar(md.behind) + ' صفحة. اضغط لتلحق.</div>'); m.insertBefore(d, m.children[1] || null); } }
    } catch (e) {}
  };
  function dstr(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function weekModel() {
    var out = [], d0 = new Date(), names = ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'];
    for (var i = 6; i >= 0; i--) {
      var dd = new Date(d0.getTime() - i * 86400000), k = dstr(dd), pr = 0, idxs = [0, 2, 3, 4, 5];
      for (var j = 0; j < idxs.length; j++) if (load('prayed_' + k + '_' + idxs[j], '') === '1') pr++;
      var ad = 0; for (var ci = 0; ci < DATA.length; ci++) { var g = loadJSON('prog_' + ci, null); if (g && g.d === k && g.i >= DATA[ci].items.length) ad++; }
      var wd = 0; try { wd = parseInt(load('wirdDone_' + k + '_n', '0'), 10) || 0; } catch (e) {}
      out.push({ k: k, n: names[dd.getDay()], pr: pr, ad: ad, wd: wd });
    }
    return out;
  }
  function streakOf(fn) { var n = 0, d0 = new Date(); for (var i = 0; i < 400; i++) { var ok = fn(dstr(new Date(d0.getTime() - i * 86400000))); if (ok) n++; else if (i > 0) break; } return n; }
  var _renderStats0 = renderStats;
  renderStats = function () {
    _renderStats0();
    var m = $('#main .screen'); if (!m) return;
    var w = weekModel(), sp = 0, sa = 0, bars = '';
    w.forEach(function (x) { sp += x.pr; sa += x.ad; bars += '<div class="wk-c"><i style="height:' + Math.max(6, x.pr / 5 * 64) + 'px"></i><b>' + x.n + '</b><small>' + ar(x.pr) + '</small></div>'; });
    var perf = w.filter(function (x) { return x.pr >= 5; }).length;
    var adSt = streakOf(function (k) { for (var ci = 0; ci < DATA.length; ci++) { var g = loadJSON('prog_' + ci, null); if (g && g.d === k && g.i >= DATA[ci].items.length) return true; } return false; });
    var hzd = 0, o = hzStore(); for (var q in o) if (o.hasOwnProperty(q) && o[q].last >= dayNo() - 6) hzd++;
    var c = v13el('div', 'card', '<div class="card-head"><h2>تقريرك الأسبوعي</h2><span class="chip-count">آخر ٧ أيام</span></div>' +
      '<div class="wk-bars">' + bars + '</div>' +
      '<div class="stat-grid"><div class="stat-tile"><div class="st-n">' + ar(sp) + '/٣٥</div><div class="st-t">صلاة سجّلتها</div></div>' +
      '<div class="stat-tile"><div class="st-n">' + ar(perf) + '</div><div class="st-t">يوم بخمس صلوات</div></div>' +
      '<div class="stat-tile"><div class="st-n">' + ar(adSt) + '</div><div class="st-t">سلسلة الأذكار</div></div>' +
      '<div class="stat-tile"><div class="st-n">' + ar(hzd) + '</div><div class="st-t">آيات راجعتها</div></div></div>' +
      '<button class="btn btn-primary" style="margin-top:12px" onclick="App.weekShare()">شارك التقرير كصورة</button>' +
      '<div class="muted" style="margin-top:8px">' + (perf >= 6 ? 'أسبوع ممتاز، ثبّتك الله.' : perf >= 3 ? 'جيد، حاول تزيد يومًا هذا الأسبوع.' : 'ابدأ بتسجيل صلواتك من الرئيسية. كل يوم خطوة.') + '</div>');
    m.insertBefore(c, m.children[1] || null);
  };

  /* daily ayah notification */
  function ayahPool() {
    var I = ayIdx(), L = I.list, out = [], step = Math.floor(L.length / 140);
    for (var i = 7; i < L.length && out.length < 140; i += step) {
      var x = L[i], t = cleanAy(x.t, x.s, x.a), f = String(x.f || '');
      var k = 0; while (t.length > 230 && k < 12) { x = L[i + (++k)] || x; t = cleanAy(x.t, x.s, x.a); f = String(x.f || ''); }
      if (!x || t.length > 260) continue;
      var tf = f.length > 240 ? f.slice(0, f.lastIndexOf(' ', 240)) + '…' : f;
      out.push({ t: 'آية اليوم · ' + sName(x.s) + ' ' + ar(x.a), b: '﴿' + t + '﴾\n' + tf });
    }
    return out;
  }
  V13API.ayahNotif = function (on) {
    var n = native(), tv = ($('#ayT') || {}).value || load('ayT', '08:00'); store('ayT', tv); store('ayahMin', String(toMin(tv)));
    if (n && n.setAyahPool) { try { n.setAyahPool(on ? JSON.stringify(ayahPool()) : ''); n.setPref('ayah', !!on); n.reschedule(); } catch (e) {} }
    store('ayahOn', on ? '1' : '0'); toast(on ? 'ستصلك آية يوميًا ' + hm(toMin(tv)) : 'أُوقفت آية اليوم'); renderSettings();
  };

  /* settings card */
  var _renderSettings0 = renderSettings;
  renderSettings = function () {
    _renderSettings0();
    var m = $('#main .screen'); if (!m) return;
    var ac = load('accent', 'emerald'), pp = load('paper', 'cream'), an = load('autoNight', '1') === '1', ayOn = load('ayahOn', '0') === '1', ayT = load('ayT', '08:00');
    var sw = ''; ACCENTS.forEach(function (a) { sw += '<button class="acc' + (ac === a[0] ? ' on' : '') + '" style="--c:' + a[2] + '" onclick="App.setAccent(\'' + a[0] + '\')"><i></i><span>' + a[1] + '</span></button>'; });
    var pap = ''; PAPERS.forEach(function (a) { pap += '<button class="pp pp-' + a[0] + (pp === a[0] ? ' on' : '') + '" onclick="App.setPaper(\'' + a[0] + '\')">' + a[1] + '</button>'; });
    var c = v13el('div', 'card', '<div class="card-head"><h2>ألوان وخطوط</h2></div>' +
      '<div class="muted" style="margin-bottom:6px">لون التطبيق</div><div class="accs">' + sw + '</div>' +
      '<div class="muted" style="margin:12px 0 6px">ورقة المصحف النصي</div><div class="aa-papers">' + pap + '</div>' +
      '<div class="set-row"><div><div class="t">وضع ليلي تلقائي بعد المغرب</div><div class="d">في وضع «تلقائي»: ليلي من المغرب حتى الفجر بدل ساعات ثابتة</div></div><button class="sw' + (an ? ' on' : '') + '" onclick="App.autoNight()"></button></div>');
    var d = v13el('div', 'card', '<div class="card-head"><h2>آية اليوم</h2></div><div class="muted" style="margin-bottom:8px">إشعار يومي بآية مع تفسير مختصر من الميسر.</div>' +
      '<div class="hz-row"><button type="button" class="tin" id="ayT" value="' + ayT + '" data-v="' + ayT + '" onclick="App.pickTime(\'ayT\')">' + tinFmt(ayT) + '</button><button class="btn btn-primary" onclick="App.ayahNotif(1)">' + (ayOn ? 'حدّث' : 'فعّل') + '</button>' + (ayOn ? '<button class="btn btn-ghost" onclick="App.ayahNotif(0)">إيقاف</button>' : '') + '</div>');
    m.insertBefore(c, m.children[1] || null); m.insertBefore(d, m.children[2] || null);
  };

  /* Aa button in viewer + screens */
  (function () { var o = renderAudio; });
  V13API.initV13 = function () {
    applyLook();
    var vt = document.querySelector('.vtop');
    if (vt && !document.getElementById('vAa')) { var last = vt.lastElementChild; var b = v13el('button', 'x', 'Aa'); b.id = 'vAa'; b.setAttribute('onclick', 'App.aaOpen()'); if (last && !last.id && last.tagName === 'DIV') vt.replaceChild(b, last); else vt.appendChild(b); }
  };

  /* ================= v14 ================= */
  var V14API = {};
  function v14enter() { try { document.body.classList.add('enter'); clearTimeout(v14enter._t); v14enter._t = setTimeout(function () { document.body.classList.remove('enter'); }, 700); } catch (e) {} }
  function v14rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function v14pat(c, W, H, col) {
    c.save(); c.globalAlpha = 0.5; c.strokeStyle = col; c.lineWidth = 1;
    var s = 46;
    for (var y = -s; y < H + s; y += s) {
      for (var x = -s; x < W + s; x += s) {
        var ox = (Math.round(y / s) % 2) ? s / 2 : 0;
        c.beginPath(); c.moveTo(x + ox, y - 9); c.lineTo(x + ox + 9, y); c.lineTo(x + ox, y + 9); c.lineTo(x + ox - 9, y); c.closePath(); c.stroke();
      }
    }
    c.restore();
  }
  function v14corner(c, x, y, s, col) {
    c.save(); c.strokeStyle = col; c.lineWidth = 2; c.beginPath();
    c.moveTo(x, y + s); c.lineTo(x, y); c.lineTo(x + s, y); c.stroke();
    c.beginPath(); c.arc(x + s * 0.62, y + s * 0.62, 3, 0, Math.PI * 2); c.fillStyle = col; c.fill();
    c.restore();
  }

  /* ---------- 1) back: one step ---------- */
  V14API.back = function () {
    try {
      var bk0 = document.getElementById('bread');
      if (bk0 && bk0.classList.contains('on')) { try { App.bookClose(); } catch (e0) {} return true; }
      var v = $('#viewer');
      if (v && v.classList.contains('on')) {
        try { shClose(true); } catch (e) {}
        S.sel = null; S.viewer = null; S.vkeep = false;
        v.classList.remove('on');
        var t0 = $('#tpanel'); if (t0) t0.classList.remove('on');
        try { var nn = native(); if (nn && nn.immersive) nn.immersive(false); } catch (e) {}
        v14enter(); render(); return true;
      }
      var m = $('#duaModal'); if (m && m.classList.contains('on')) { m.classList.remove('on'); return true; }
      var tp = $('#tpanel'); if (tp && tp.classList.contains('on')) { tp.classList.remove('on'); return true; }
      var lc = $('#locs'); if (lc && lc.classList.contains('on')) { lc.classList.remove('on'); return true; }
      if (S.screen !== 'home') { S.screen = 'home'; _navStack.length = 0; v14enter(); render(); return true; }
      _navStack.length = 0;
    } catch (e) {}
    return false;
  };

  V14API.go = function (s) {
    v14enter();
    if (s === 'mushaf' && S.screen !== 'mushaf') {
      S.screen = 'mushaf'; render();
      return;
    }
    _navStack.length = 0;
    S.screen = s;
    render();
  };
  V14API.goCat = function (i) { S.cat = i; S.screen = 'adhkar'; v14enter(); render(); };

  /* ---------- 2) one-screen mushaf ---------- */
  /* v20.6: set the type so the page fills the page box, and put the leftover
     space into the leading the way a printed page is set. */
  /* fitMushaf sizes the ayah text to fill #vBody .mpbody, growing the font until
     the text fills the box. It only knows height, so ANY change to the height of
     the header band or the footer changes the fitted type size and therefore the
     number of lines on the page. That is how page 293 silently went from 15
     printed lines to 12 when the footer was allowed to shrink to 16px: the fit
     spent the extra 40px on bigger type. The footer is pinned to 56px in v22.css
     for that reason. If you change header or footer geometry, run
     test/mushaf-fit.js: it asserts the fitted font size and the line count for
     five pages against recorded values, and it fails loudly. */
  /* v20.50: مقاس واحد لكل صفحات المصحف.
     قبل كده كل صفحة كانت بتاخد أكبر مقاس يوصّل آخر كلمة لآخر الصندوق، فالصفحة
     اللي فيها كلام أقل كانت بتطلع بخط أكبر وسطور أوسع — وده اللي المستخدم شافه
     «الخط بيكبر ويصغّر من صفحة لصفحة». المقاس دلوقتي بيتحسب مرة واحدة على أكثف
     صفحتين في المصحف، وكل الصفحات بتاخده زي المصحف المطبوع، وده كمان شال البحث
     الثنائي (١٢ قياس ولayout للصفحة كلها) من كل قلب صفحة. */
  var _mfx = {};
  /* أكثف الصفحات: ٣٠ أكتر كلمات، ٥٥٢ أكتر حروف، ٢٩٣ أكتر سطور مرسومة */
  var MFX_DENSE = [30, 293, 552];
  function mfxKey(m, box) {
    var fam = '';
    try { fam = getComputedStyle(m).fontFamily || ''; } catch (e) {}
    return 'mfx|' + (Math.round(box / 10) * 10) + '|' + fam + '|' + (document.documentElement.getAttribute('data-theme') || '') +
      '|' + (document.documentElement.getAttribute('data-paper') || '');
  }
  function mfxStale() {
    var m = document.querySelector('#viewer .mtext'), b = m && m.querySelector('.mpbody');
    if (!m || !b) return true;
    var box = b.clientHeight;
    if (box < 120) return true;
    if (m.classList && m.classList.contains('mlines')) return !_mlfit[mlKey(box, b)];
    return !_mfx[mfxKey(m, box)];
  }
  function mfxUsed(body) {
    var w = body.querySelectorAll('.w'), an = body.querySelectorAll('.an');
    var lw = w.length ? w[w.length - 1] : null, la = an.length ? an[an.length - 1] : null;
    var top = body.getBoundingClientRect().top, h = 0;
    if (lw) h = lw.getBoundingClientRect().bottom - top;
    if (la) h = Math.max(h, la.getBoundingClientRect().bottom - top);
    return h;
  }
  function mfxSearch(m, body, box) {
    var lo = 0.62, hi = 2.20, best = lo, i, mid;
    for (i = 0; i < 12; i++) {
      mid = (lo + hi) / 2;
      m.style.setProperty('font-size', mid.toFixed(3) + 'rem', 'important');
      if (mfxUsed(body) <= box - 8) { best = mid; lo = mid; } else { hi = mid; }
    }
    return Math.floor(best * 100) / 100;
  }
  /* بيقيس أكثف الصفحات مرة واحدة على نفس الصندوق والخط، ويرجّع أصغر مقاس
     يخلّي كل واحدة منهم تدخل من غير قص. */
  function mfxMeasure(m, body, box) {
    var keep = body.innerHTML, best = 0;
    for (var q = 0; q < MFX_DENSE.length; q++) {
      var frag = document.createElement('div');
      frag.innerHTML = textPageHTML(MFX_DENSE[q]);
      var nb = frag.querySelector('.mpbody');
      if (!nb) continue;
      body.innerHTML = nb.innerHTML;
      var sz = mfxSearch(m, body, box);
      if (!best || sz < best) best = sz;
    }
    body.innerHTML = keep;
    return best || 1.0;
  }
  /* تأمين رخيص لكل قلب صفحة: قياس واحد. لو الصفحة طلعت أطول من الصندوق،
     المقاس الموحّد بينزل للكل بدل ما آخر سطر يتقص. */
  function mfxGuard() {
    var m = document.querySelector('#viewer .mtext'), b = m && m.querySelector('.mpbody');
    if (!m || !b) return;
    var box = b.clientHeight;
    if (box < 120) return;
    if (m.classList && m.classList.contains('mlines')) return;   /* سطور ثابتة: مفيش تأمين محتاج */
    var k = mfxKey(m, box), f = _mfx[k];
    if (!f) { fitMushaf(); return; }        /* أول مرة: المقاس الموحّد من أكثف صفحة */
    if (mfxUsed(b) <= box - 1) return;
    var only = mfxSearch(m, b, box);
    if (only > 0 && only < f) {
      _mfx[k] = only;                       /* ينزل للكل، مش للصفحة دي لوحدها */
      m.style.setProperty('font-size', only.toFixed(2) + 'rem', 'important');
      S.vfit = only;
    }
  }
  /* v20.51: مقاس سطور المصحف. السطور ثابتة (١٥ في الصفحة) فالمقاس بيتحسب مرة
     واحدة من أطول سطر في المصحف (صفحة ٥٧٠ سطر ١) ومن ارتفاع السطر، وكل الصفحات
     بتاخده: خط واحد، صفحة مليانة، ومن غير أي بحث في كل قلب صفحة. */
  var _mlfit = {};
  /* v20.51b: وضعان لمقاس السطور، بيتغيّروا من غير بناء:
     max = المقاس اللي يخلّي أطول سطر في المصحف يدخل (الأمان التام)
     p90 = المقاس على سطر المئين ٩٠، والسطور الطويلة القليلة بتتضغط أفقيًا.
     نسبة 0.84 مقيسة على المصحف كله في تلات خطوط (أميري قرآن ٠.٨٤، نسخ ٠.٨٤،
     عثماني حفص ٠.٨٦). */
  /* v20.55: p90 بقى الافتراضي بدل ما يكون علم بيتظبط من الكونسول بس. القيمة
     الواحدة اللي ترجّعه: window.__mlSize='max'. */
  function mlMode() { return (window.__mlSize === 'max') ? 'max' : 'p90'; }
  /* نسبة أطول سطر مقبول من عرض الصفحة؛ الباقي بيتضغط أفقيًا. قابلة للتجربة
     من الكونسول (window.__mlP90) عشان نقدر نقيس أكتر من إعداد على المصحف كله. */
  function mlP90K() { var k = parseFloat(window.__mlP90); return (k > 0.6 && k < 1) ? k : 0.88; }
  function mlKey(box, body) {
    return 'ml|' + mlMode() + '|' + mlP90K() + '|' + (Math.round(box / 10) * 10) + '|' + (body.clientWidth || 0) + '|' +
      (document.documentElement.getAttribute('data-theme') || '') + '|' +
      (document.documentElement.getAttribute('data-paper') || '');
  }
  function mlProbe(body) {
    var host = document.getElementById('__mlp');
    if (!host) {
      host = document.createElement('div'); host.id = '__mlp';
      host.style.cssText = 'position:absolute;left:-9999px;top:0;visibility:hidden;pointer-events:none;';
      document.body.appendChild(host);
    }
    var wp = mlWorst(), R = mlRows(wp[0]);
    if (!R || !R.rows[wp[1] - 1].length) return null;
    var st = R.rows[wp[1] - 1][0], c = R.rows[wp[1] - 1].length;
    host.style.width = (body.clientWidth || 320) + 'px';
    host.innerHTML = '<div class="mpage txt"><div class="mtext mlines"><div class="mpbody">' +
      '<div class="mline">' + mlLineHTML(wp[0], st, c, mlToks(wp[0])) + '</div></div></div></div>';
    var mt = host.querySelector('.mtext'), ln = host.querySelector('.mline');
    mt.style.setProperty('font-size', '20px', 'important');
    mt.style.setProperty('line-height', '1', 'important');
    ln.style.whiteSpace = 'nowrap';
    return { w: ln.scrollWidth || 0, h: ln.scrollHeight || 20 };
  }
  function fitLines(m, body, box) {
    var k = mlKey(box, body), f = _mlfit[k];
    if (f) { window.__mlFitHit = (window.__mlFitHit || 0) + 1; }
    if (!f) {
      window.__mlFitMiss = (window.__mlFitMiss || 0) + 1;
      var pr = mlProbe(body);
      if (!pr || !pr.w) return;
      var avail = (body.clientWidth || 320) - 2;
      var byW = 20 * avail / pr.w;
      var byH = (box / 15) / (pr.h / 20);
      if (mlMode() === 'p90') byW = byW / mlP90K();
      f = Math.max(7, Math.min(40, Math.floor(Math.min(byW, byH) * 100) / 100));
      var ready = true;
      try { ready = !document.fonts || document.fonts.status === 'loaded'; } catch (e) {}
      if (ready) _mlfit[k] = f;
    }
    m.style.setProperty('font-size', f + 'px', 'important');
    /* 0.94: علامات الآيات والسجدة بتزوّد صندوق السطر شوية فوق الـ line-height،
       فالارتفاع بيتحسب أقل من ارتفاع الصف عشان الصفحة ما تتعدّاش الصندوق */
    m.style.setProperty('line-height', (box / 15 * 0.94).toFixed(2) + 'px', 'important');
    S.vfit = f / 16;
    if (mlMode() === 'p90') mlSqueeze(m);
  }
  /* السطور اللي أطول من العرض في وضع p90 بتتضغط أفقيًا بدل ما تتقص.
     قياس واحد لكل سطر (scrollWidth) — ١٥ قياس في قلب الصفحة. */
  function mlSqueeze(m) {
    var ls = m.querySelectorAll('.mline'), n = 0, worst = 1;
    for (var i = 0; i < ls.length; i++) {
      var el = ls[i];
      if (el.classList.contains('mbanner') || el.classList.contains('mbsm')) continue;
      el.style.transform = ''; el.style.transformOrigin = '';
      var cw = el.clientWidth, sw = el.scrollWidth;
      if (cw > 0 && sw > cw + 1) {
        var k = cw / sw;
        if (k < worst) worst = k;
        el.style.transformOrigin = 'right center';
        el.style.transform = 'scaleX(' + k.toFixed(4) + ')';
        n++;
      }
    }
    window.__mlSq = { n: n, worst: Math.round(worst * 1000) / 1000 };
  }
  function fitMushaf() {
    var m = document.querySelector('#viewer .mtext');
    if (!m) return;
    var body = m.querySelector('.mpbody');
    if (!body) return;
    var box = body.clientHeight;
    if (box < 120) return;
    if (document.querySelector('.mp-dragging')) { _fitPend = 1; return; }
    if (m.classList && m.classList.contains('mlines')) { fitLines(m, body, box); return; }
    var lh = parseFloat(load('mlh', '2.02')) || 2.02;
    lh = Math.max(1.75, Math.min(2.30, lh));
    m.style.setProperty('line-height', lh.toFixed(2), 'important');
    var k = mfxKey(m, box), f = _mfx[k];
    if (!f) {
      f = mfxMeasure(m, body, box);
      /* المقاس بيتخزن بس بعد ما الخطوط تحمّل؛ قبل كده القياس بيكون على خط بديل */
      var ready = true;
      try { ready = !document.fonts || document.fonts.status === 'loaded'; } catch (e) {}
      if (ready) _mfx[k] = f;
    }
    m.style.setProperty('font-size', f.toFixed(2) + 'rem', 'important');
    body.style.overflowY = '';
    S.vfit = f;
    /* تأمين رخيص: قياس واحد لكل صفحة. لو صفحة طلعت أطول من أكثف صفحة اتقاس
       عليها المقاس (مش المفروض)، بتتظبط لوحدها بدل ما تتقص. */
    if (mfxUsed(body) > box + 1) {
      var only = mfxSearch(m, body, box);
      if (only < f) { m.style.setProperty('font-size', only.toFixed(2) + 'rem', 'important'); S.vfit = only; }
    }
    if (_fitPend) { _fitPend = 0; }
  }
  var _fitKey = '', _fitTries = 0, _fitPend = 0, _fitCache = {};
  var _fitT = [];
  function fitWhenReady() {
    try {
      if (document.fonts && document.fonts.load) {
        document.fonts.load('1em "Amiri Quran"').then(function () {
          if (S.viewer) requestAnimationFrame(function () { if (S.viewer) fitMushaf(); });
        }).catch(function () { if (S.viewer) fitMushaf(); });
        return;
      }
    } catch (e) {}
    if (S.viewer) fitMushaf();
  }
  function scheduleFit() {
    for (var q = 0; q < _fitT.length; q++) clearTimeout(_fitT[q]);
    _fitT = [];
    /* v20.32: الضبط بيبدأ بعد ما الخط يجهز. قبل كده كان بيتبعت ٤ مرات (rAF و٠
       و١٦٠ و٥٦٠ مللي) وكل مرة بتبدأ بحث كامل بيقيس الصفحة ~٦٠ مرة. أول بحث
       كان بيقع بعد ما المستخدم يبدأ يسحب، فيقف. دلوقتي بحث واحد بس، وبعد الخط. */
    if (document.fonts && document.fonts.status !== 'loaded') return;
    requestAnimationFrame(fitWhenReady);
  }
  try {
    var _vb0 = document.getElementById('vBody');
    if (_vb0 && window.MutationObserver) new MutationObserver(function (recs) {
      /* v20.32: صفحة الجنب اللي بتتحضّر للسحب مش صفحة جديدة على الشاشة،
         فمش لازم تعمل إعادة ضبط للمقاس (كل ضبط بيمسح الصفحة كلها بالقياس). */
      for (var i = 0; i < recs.length; i++) {
        var an = recs[i].addedNodes || [];
        for (var j = 0; j < an.length; j++) {
          var el = an[j];
          if (el.nodeType === 1 && !(el.classList && el.classList.contains('mp-nei'))) { scheduleFit(); return; }
        }
      }
    }).observe(_vb0, { childList: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (S.viewer) scheduleFit(); });
    if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', function () { if (S.viewer) scheduleFit(); });
  } catch (e) {}

  function fitPage() {
    var vb = $('#vBody'); if (!vb) return;
    var mp = vb.querySelector('.mpage'); if (!mp) return;
    var ft = mp.querySelector('.mfoot'), pn = mp.querySelector('.pnum');
    var mt = mp.querySelector('.mtext');
    var base = parseFloat(load('mfs', '1.42')) || 1.42;
    var lh = parseFloat(load('mlh', '2.45')) || 2.45;
    lh = Math.max(1.75, Math.min(2.6, lh));
    var best, i, mid, lo, hi, guard;
    if (mt) {
      fitMushaf();
    } else {
      var im = mp.querySelector('img'), pw = mp.querySelector('.pwrap');
      if (im && pw) {
        if (!im.naturalWidth) { im.onload = function () { fitPage(); }; }
        else {
          var bw = pw.clientWidth, bh = pw.clientHeight;
          var nw = im.naturalWidth, nh = im.naturalHeight;
          var k = Math.min(bw / nw, bh / nh);
          if (k > 0) { im.style.width = Math.round(nw * k) + 'px'; im.style.height = Math.round(nh * k) + 'px'; }
          im.style.maxWidth = '100%'; im.style.maxHeight = '100%'; im.style.objectFit = 'contain';
        }
      }
    }
  }

  showViewer = function () {
    var p = S.viewerList[S.viewerIdx];
    var mode = pageMode(p);
    var sn = surahAt(p);
    S.vtext = pageAyahs(p).length > 0;   /* v20.5: text only */
    $('#vTitle').textContent = ar(p) + ' / ' + ar(604) + (sn ? ' · ' + sn : '');
    var dir = S.vdir || 0, vb = $('#vBody');
    var still = S.vkeep ? ' still' : '';
    var cls = 'mpage' + (S.vtext ? ' txt' : '') + still + (dir > 0 ? ' turnR' : dir < 0 ? ' turnL' : '');
    var inner = S.vtext
      ? '<div class="' + cls + '">' + (linePageHTML(p) || textPageHTML(p)) + '<div class="pnum">' + ar(p) + '</div>' + pageFootHTML(p, mode) + '</div>'
      : '<div class="' + cls + ' imode"><div class="pwrap"><img src="' + imgPath(p) + '" alt="صفحة ' + p + '" class="pld" data-pg="1" decoding="async" fetchpriority="high" onerror="App.imgFail(' + p + ')"></div><div class="pnum">' + ar(p) + '</div>' + pageFootHTML(p, mode) + '</div>';
    var _pre = null;
    try { _pre = window.__mpAdopt ? window.__mpAdopt(p) : null; } catch (e7) { _pre = null; }
    if (_pre) {
      /* v20.57: بنمسك مرجع الصفحة اللي سايبينها بس، من غير أي قياس أو layout
         على لحظة القلب. تحويلها لجارة بيحصل في وقت الفراغ. */
      var _old = vb.querySelector('.mpage');
      vb.innerHTML = '';
      vb.appendChild(_pre);
      if (_old) { window.__mpKeepOld = _old; }
    }
    else { vb.innerHTML = inner; }
    S.__lastPage = p;
    pagePrefetch(p + 1);
    S.vdir = 0;
    vb.scrollTop = 0;
    S.vkeep = false;
    var pi = $('#vPage'); if (pi) pi.textContent = ar(p) + ' / ' + ar(604);
    var v = $('#viewer');
    v.classList.add('on');
    v.classList.toggle('vtxt', !!S.vtext);
    var tp = $('#tpanel'); if (tp) tp.classList.remove('on');
    if (!(S.sel && S.sel.p === p)) shClose(true);
    try { var nn = native(); if (nn && nn.immersive) nn.immersive(true); } catch (e) {}
    /* v20.50: المقاس بقى واحد لكل الصفحات ومتخزّن، فقلب الصفحة مش محتاج ضبط
       خالص. الضبط بيتعاد بس أول مرة أو لما الصندوق أو الخط أو الثيم يتغيّر —
       قبل كده كان بيتبعت ٦ مرات في كل قلب صفحة، وكل مرة بحث كامل بيقيس الصفحة
       كلها، وده اللي كان بيخلي التقليب يتلخبط ويتأخر. */
    if (mlMode() === 'p90') {
      var pgEl = vb.querySelector('.mpage'), mtEl = vb.querySelector('.mtext.mlines');
      if (pgEl) pgEl.classList.add('mlp90');
      if (mtEl) mtEl.classList.add('mlp90');
    }
    mfxGuard();
    if (mfxStale() || mlMode() === 'p90') { requestAnimationFrame(fitPage); setTimeout(fitPage, 140); }
    /* v20.56: بعد ما الصفحة تستقر، جهّز اللي بعدها وهي مستخبية. ده اللي بيخلي
       التقليب اللي مش سحب (الزرار) ياخد صفحة جاهزة بدل ما يبنيها من الأول. */
    try { if (window.__mpPrefetch) setTimeout(window.__mpPrefetch, 280); } catch (e9) {}
    try { if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (S.viewer) fitPage(); }); } catch (e) {}
  };

  vClose = function () {
    var v = $('#viewer');
    if (v) v.classList.remove('on');
    S.viewer = null; S.sel = null; S.vkeep = false;
    try { var nn = native(); if (nn && nn.immersive) nn.immersive(false); } catch (e) {}
    v14enter(); render();
  };

  pageFootHTML = function (p, mode) {
    var mk = marksList().indexOf(p) >= 0, tx = S.vtext;
    var h = '<div class="mfoot">' +
      '<button class="fb" onclick="App.vBookmark()"><i>' + (mk ? '★' : '☆') + '</i><span>علامة</span></button>' +
      '<button class="fb" onclick="App.pgTafsir()"><i>۩</i><span>تفسير</span></button>' +
      '<button class="fb" onclick="App.pgPlay()"><i>▶</i><span>استمع</span></button>' +
      '<button class="fb" onclick="App.pgShare()"><i>↗</i><span>شارك</span></button>' +
      '<button class="fb" onclick="App.pgCopy()"><i>⧉</i><span>انسخ</span></button>' +
      '<button class="fb" onclick="App.testMode()"><i>◐</i><span>اختبار</span></button>'
    if (mode) {
      var on = mode === 'wird' ? (wirdDone().indexOf(p) >= 0) : (loadJSON('memList_' + dayKey(), []).indexOf(p) >= 0);
      h += '<button class="fb fb-ok' + (on ? ' on' : '') + '" onclick="App.vdone()"><i>✓</i><span>' + (on ? 'تمت' : 'تمت') + '</span></button>';
    }
    return h + '</div>';
  };

  /* ---------- 3) listen sheet: reciter + scope ---------- */
  var LS = { p: 1, a: 1, s: 1 };
  function lsEl() {
    var e = document.getElementById('lsheet');
    if (!e) {
      e = document.createElement('div'); e.id = 'lsheet'; e.className = 'asheet lsheet';
      var v = $('#viewer'); (v || document.body).appendChild(e);
    }
    return e;
  }
  function lsPaint() {
    var e = lsEl(), cur = load('reciter', 'minshawi'), h = '';
    h += '<div class="ash-grab"></div><div class="ash-h"><div class="ash-t"><b>الاستماع</b><span class="ash-w">' + esc(sName(LS.s)) + ' · آية ' + ar(LS.a) + '</span></div><button class="ash-x" onclick="App.lsClose()">✕</button></div>';
    h += '<div class="ls-sec">القارئ</div><div class="ls-recs">';
    for (var i = 0; i < RECS.length; i++) {
      var r = RECS[i];
      h += '<button class="ls-rec' + (cur === r.id ? ' on' : '') + '" onclick="App.lsRec(\'' + r.id + '\')"><span>' + esc(r.n) + '</span><em>' + (r.ea ? 'آية آية' : '') + (r.ea && r.mq ? ' · ' : '') + (r.mq ? 'سورة كاملة' : '') + '</em></button>';
    }
    h += '</div>';
    var dp = load('dlPref', '');
    h += '<div class="ls-sec">التلاوة على الجهاز</div>';
    if (!dp) {
      h += '<div class="ls-hint" style="margin:0 0 8px">تنزّل التلاوة مرة واحدة وتبقى على جهازك، وتشتغل من غير إنترنت بعد كده. اختار مرة واحدة وهنعمل كده كل مرة.</div>' +
        '<div class="ls-scopes">' +
        '<button class="ls-sc" onclick="App.lsDl(\'ayah\')"><b>هذه الآية فقط</b><span>أصغر حجم، وتشتغل من غير إنترنت</span></button>' +
        '<button class="ls-sc" onclick="App.lsDl(\'page\')"><b>الصفحة كلها</b><span>آيات الصفحة اللي أنت فيها</span></button>' +
        '<button class="ls-sc" onclick="App.lsDl(\'surah\')"><b>السورة كاملة</b><span>أكبر حجم، وتشتغل من غير إنترنت</span></button>' +
        '<button class="ls-sc" onclick="App.lsDl(\'off\')"><b>من غير تنزيل</b><span>اسمع من الإنترنت زي الأول</span></button>' +
        '</div>';
    } else {
      h += '<div class="ls-hint" style="margin:0 0 8px">التنزيل التلقائي: ' + esc(dlPrefName(dp)) + ' · <b onclick="App.dlForget()" style="color:var(--gold)">تغيير</b></div>';
    }
    h += '<div class="ls-sec">نطاق التلاوة</div><div class="ls-scopes">';
    h += '<button class="ls-sc" onclick="App.lsPlay(\'one\')"><i>١</i><b>هذه الآية</b><span>آية واحدة</span></button>';
    h += '<button class="ls-sc" onclick="App.lsPlay(\'page\')"><i>٢</i><b>باقي الصفحة</b><span>من الآية لنهاية الصفحة</span></button>';
    h += '<button class="ls-sc" onclick="App.lsPlay(\'surahEnd\')"><i>٣</i><b>باقي السورة</b><span>من الآية لنهاية السورة</span></button>';
    h += '<button class="ls-sc" onclick="App.lsPlay(\'surah\')"><i>٤</i><b>السورة كاملة</b><span>من أول السورة لآخرها</span></button>';
    h += '</div><div class="ls-hint">الصوت اللي نزّلته بيشتغل من غير إنترنت، والباقي بيتبثّ. بعض القرّاء متاحون بالسورة كاملة فقط، وعند اختيار «هذه الآية» معهم تُشغَّل السورة.</div>';
    e.innerHTML = h;
    e.classList.add('on');
    var vv = $('#viewer'); if (vv) vv.classList.add('shon');
  }
  function lsClose() {
    var e = document.getElementById('lsheet');
    if (e) e.classList.remove('on');
    var vv = $('#viewer'); if (vv) vv.classList.remove('shon');
  }
  V14API.lsClose = function () { lsClose(); };
  V14API.lsRec = function (id) { store('reciter', id); buzz(8); lsPaint(); };
  V14API.lsMenu = function (p, a) {
    if (S.sel) { p = S.sel.p; a = S.sel.a; }
    if (p == null) p = curPage();
    if (a == null) { var ar0 = pageAyahs(p); a = ar0.length ? ar0[0][1] : 1; }
    var o = ayObj(p, a);
    if (!o) { toast('اختَر آية أولًا'); return; }
    LS.p = p; LS.a = a; LS.s = o[0];
    lsPaint();
  };
  V14API.lsPlay = function (scope) {
    var r = curRec(), s = LS.s, p = LS.p, a = LS.a;
    lsClose();
    if (scope === 'surah') {
      if (r.mq) {
        audStop();
        AUD.list = [{ url: offUrl(r, s), s: s, label: 'سورة ' + surahName(s) }];
        AUD.mode = 'surah'; audStart(0);
        toast('سورة ' + surahName(s) + ' · ' + r.n);
        return;
      }
      scope = 'surahAll';
    }
    if (!r.ea) {
      if (r.mq) {
        audStop();
        AUD.list = [{ url: offUrl(r, s), s: s, label: 'سورة ' + surahName(s) }];
        AUD.mode = 'surah'; audStart(0);
        toast(r.n + ' متاح سورة كاملة · ' + surahName(s));
        return;
      }
      toast('لا يوجد مصدر صوت لهذا القارئ');
      return;
    }
    var list = [], pg, i, x, arr, started = false, stop = false;
    if (scope === 'one') {
      list.push({ url: ayUrl(r, s, a), p: p, a: a, s: s, label: surahName(s) + ' · آية ' + ar(a) });
    } else if (scope === 'surahAll') {
      var recs = ayIdx().by[s] || [];
      for (i = 0; i < recs.length; i++) list.push({ url: ayUrl(r, s, recs[i].a), p: recs[i].p, a: recs[i].a, s: s, label: surahName(s) + ' · آية ' + ar(recs[i].a) });
    } else {
      for (pg = p; pg <= 604 && !stop; pg++) {
        arr = pageAyahs(pg);
        for (i = 0; i < arr.length; i++) {
          x = arr[i];
          if (!started) { if (pg === p && x[1] === a) started = true; else continue; }
          if (x[0] !== s) { stop = true; break; }
          list.push({ url: ayUrl(r, x[0], x[1]), s: x[0], p: pg, a: x[1], label: surahName(x[0]) + ' · آية ' + ar(x[1]) });
        }
        if (scope === 'page' && pg === p) stop = true;
      }
    }
    if (!list.length) { toast('لا توجد آيات هنا'); return; }
    audStop();
    AUD.list = list; AUD.mode = 'ayah';
    audStart(0);
    toast(scope === 'one' ? 'استماع للآية' : 'استماع ' + ar(list.length) + ' آية');
  };
  V14API.pgPlay = function () { V14API.lsMenu(curPage(), null); };
  V14API.shPlay = function () { V14API.lsMenu(); };

  /* extra buttons inside the ayah sheet */
  var _shp0 = sheetPaint;
  sheetPaint = function () {
    _shp0();
    var e = document.getElementById('asheet');
    if (!e || !e.classList.contains('on')) return;
    var g = e.querySelector('.ash-grid');
    if (g && !g.querySelector('.ab-av')) {
      var b1 = document.createElement('button'); b1.className = 'ab ab-av'; b1.setAttribute('onclick', 'App.lsMenu()');
      b1.innerHTML = '<i>♪</i><span>قارئ ونطاق</span>';
      var b2 = document.createElement('button'); b2.className = 'ab ab-av'; b2.setAttribute('onclick', 'App.shShareAV()');
      b2.innerHTML = '<i>◈</i><span>صوت وصورة</span>';
      g.appendChild(b1); g.appendChild(b2);
    }
  };

  /* ---------- 4) share image + audio ---------- */
  V14API.shShareAV = function () {
    var a = selAyah();
    if (!a) return;
    var r = curRec();
    if (!r.ea) { toast(r.n + '  غير متاح آيةً آيةً. اختر قارئًا آخر من «قارئ ونطاق».'); return; }
    var url = ayahImageData(S.sel.p, a[1]);
    if (!url) { toast('تعذّر تجهيز الصورة'); return; }
    var au = EA + r.ea + '/' + pad3(a[0]) + pad3(a[1]) + '.mp3';
    var n = native();
    if (n && n.shareImageAudio) { try { n.shareImageAudio(url, 'ayah-' + a[0] + '-' + a[1], au); toast('جاري تجهيز الصورة والصوت…'); return; } catch (e) {} }
    if (n && n.shareImage) { try { n.shareImage(url, 'ayah-' + a[0] + '-' + a[1]); toast('الصوت غير مدعوم هنا، وأُرسلت الصورة'); return; } catch (e) {} }
    toast('تعذّرت المشاركة');
  };

  /* ---------- 5) new share artwork ---------- */
  ayahImageData = function (p, a) {
    var info = ayahText(p, a);
    if (!info || !info.t) return '';
    var o = ayObj(p, a) || [];
    var sNo = (o[0] != null ? o[0] : '');
    var nm = '';
    for (var q = 0; q < SURAHS.length; q++) if (String(SURAHS[q].n) === String(sNo)) { nm = SURAHS[q].name; break; }
    if (!nm) nm = surahName(sNo);
    var head = nm ? (/^سورة/.test(nm) ? nm : 'سورة ' + nm) : 'القرآن الكريم';
    var raw = String(info.t || '').replace(/^\uFEFF/, '').trim();
    var body = raw;
    if (String(a) === '1' && String(sNo) !== '1' && String(sNo) !== '9') {
      var nb = '', mp2 = [];
      for (var ci = 0; ci < raw.length; ci++) {
        var ch = raw.charAt(ci);
        if (ch === '\u0671') ch = '\u0627';
        if (/[\u064B-\u0652\u0670\u06D6-\u06ED\u0640]/.test(ch)) continue;
        mp2.push(ci); nb += ch;
      }
      var mm = nb.match(/^\s*\u0628\u0633\u0645\s+\u0627\u0644\u0644\u0647\s+\u0627\u0644\u0631\u062d\u0645\u0646\s+\u0627\u0644\u0631\u062d\u064a\u0645\s*/);
      if (mm && mm[0].length) body = raw.slice(mp2[mm[0].length - 1] + 1).trim();
    }
    if (!body) body = raw;
    var W = 1080, PAD = 96, maxW = W - PAD * 2;
    var cv = document.createElement('canvas'), ctx = cv.getContext('2d');
    var FQ = '"Amiri Quran","Amiri","Noto Naskh Arabic",serif';
    var FH = '"Cairo","El Messiri",sans-serif';
    function wrap(text, font, width) {
      ctx.font = font;
      var words = String(text).split(/\s+/).filter(function (x) { return x; }), lines = [], cur = '';
      for (var i = 0; i < words.length; i++) {
        var t = cur ? cur + ' ' + words[i] : words[i];
        if (ctx.measureText(t).width > width && cur) { lines.push(cur); cur = words[i]; }
        else cur = t;
      }
      if (cur) lines.push(cur);
      return lines;
    }
    var fs = 64, lines = [], lh = 0, guard = 0;
    while (guard++ < 30) {
      lines = wrap(body, '700 ' + fs + 'px ' + FQ, maxW);
      lh = Math.round(fs * 1.9);
      if (lines.length * lh <= 640 || fs <= 34) break;
      fs -= 2;
    }
    var bodyH = Math.max(lines.length * lh, 170);
    var H = 250 + bodyH + 220;
    cv.width = W; cv.height = H;
    ctx = cv.getContext('2d');
    var bg = ctx.createLinearGradient(0, 0, W * 0.35, H);
    bg.addColorStop(0, '#0E5744'); bg.addColorStop(0.55, '#0B4A3A'); bg.addColorStop(1, '#06322A');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    v14pat(ctx, W, H, 'rgba(227,197,117,.10)');
    var gl = ctx.createRadialGradient(W / 2, 40, 40, W / 2, 40, 760);
    gl.addColorStop(0, 'rgba(227,197,117,.20)'); gl.addColorStop(1, 'rgba(227,197,117,0)');
    ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H);
    var pg = ctx.createLinearGradient(0, 0, 0, H);
    pg.addColorStop(0, '#FFFDF7'); pg.addColorStop(0.55, '#FBF4E4'); pg.addColorStop(1, '#F3E6CA');
    ctx.fillStyle = pg; v14rr(ctx, 58, 58, W - 116, H - 116, 24); ctx.fill();
    ctx.strokeStyle = 'rgba(227,197,117,.95)'; ctx.lineWidth = 5; v14rr(ctx, 26, 26, W - 52, H - 52, 28); ctx.stroke();
    ctx.strokeStyle = 'rgba(227,197,117,.40)'; ctx.lineWidth = 1.5; v14rr(ctx, 44, 44, W - 88, H - 88, 20); ctx.stroke();
    v14corner(ctx, 74, 74, 34, 'rgba(176,138,46,.8)');
    ctx.save(); ctx.translate(W, 0); ctx.scale(-1, 1); v14corner(ctx, 74, 74, 34, 'rgba(176,138,46,.8)'); ctx.restore();
    ctx.save(); ctx.translate(0, H); ctx.scale(1, -1); v14corner(ctx, 74, 74, 34, 'rgba(176,138,46,.8)'); ctx.restore();
    ctx.save(); ctx.translate(W, H); ctx.scale(-1, -1); v14corner(ctx, 74, 74, 34, 'rgba(176,138,46,.8)'); ctx.restore();
    ctx.textAlign = 'center'; ctx.direction = 'rtl';
    ctx.fillStyle = '#0B4A3A'; ctx.font = '800 42px ' + FH;
    ctx.fillText(head, W / 2, 148);
    ctx.strokeStyle = 'rgba(176,138,46,.55)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(W / 2 - 140, 186); ctx.lineTo(W / 2 - 26, 186); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(W / 2 + 26, 186); ctx.lineTo(W / 2 + 140, 186); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(W / 2, 178); ctx.lineTo(W / 2 + 9, 186); ctx.lineTo(W / 2, 194); ctx.lineTo(W / 2 - 9, 186); ctx.closePath();
    ctx.fillStyle = '#B08A2E'; ctx.fill();
    ctx.fillStyle = '#1E2A22'; ctx.font = '700 ' + fs + 'px ' + FQ;
    var y = 250 + Math.round(lh * 0.86);
    for (var i = 0; i < lines.length; i++) { ctx.fillText(lines[i], W / 2, y); y += lh; }
    var by = 250 + bodyH + 34;
    ctx.strokeStyle = 'rgba(176,138,46,.45)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(W / 2 - 90, by); ctx.lineTo(W / 2 + 90, by); ctx.stroke();
    ctx.fillStyle = '#8A6A1E'; ctx.font = '700 36px ' + FH;
    ctx.fillText('آية ' + ar(a), W / 2, by + 58);
    ctx.fillStyle = 'rgba(30,42,34,.5)'; ctx.font = '600 26px ' + FH;
    ctx.fillText('Sakinah · المصحف الشريف', W / 2, H - 74);
    try { return cv.toDataURL('image/png'); } catch (e) { return ''; }
  };

  cardImage = function (title, text, src) {
    var W = 1080, PAD = 96;
    var cv = document.createElement('canvas'), ctx = cv.getContext('2d');
    var FH = '"Cairo","El Messiri",sans-serif', FB = '"Amiri","Noto Naskh Arabic",serif';
    function wrap(t, font, width) {
      ctx.font = font;
      var ws = String(t).split(/\s+/).filter(function (x) { return x; }), ls = [], cu = '';
      for (var i = 0; i < ws.length; i++) { var q = cu ? cu + ' ' + ws[i] : ws[i]; if (ctx.measureText(q).width > width && cu) { ls.push(cu); cu = ws[i]; } else cu = q; }
      if (cu) ls.push(cu);
      return ls;
    }
    var fs = String(text).length > 420 ? 44 : (String(text).length > 220 ? 52 : 60);
    var font = '700 ' + fs + 'px ' + FB, lh = Math.round(fs * 1.8), lines = wrap(text, font, W - PAD * 2);
    if (lines.length > 18) { lines = lines.slice(0, 18); lines[17] += ' …'; }
    var H = 300 + lines.length * lh + 240;
    cv.width = W; cv.height = H; ctx = cv.getContext('2d');
    var g = ctx.createLinearGradient(0, 0, W * 0.6, H);
    g.addColorStop(0, '#0B4A3A'); g.addColorStop(0.55, '#0E5744'); g.addColorStop(1, '#06322A');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    v14pat(ctx, W, H, 'rgba(227,197,117,.10)');
    var rl = ctx.createRadialGradient(W / 2, 0, 30, W / 2, 0, 700);
    rl.addColorStop(0, 'rgba(227,197,117,.22)'); rl.addColorStop(1, 'rgba(227,197,117,0)');
    ctx.fillStyle = rl; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(227,197,117,.9)'; ctx.lineWidth = 4; v14rr(ctx, 30, 30, W - 60, H - 60, 26); ctx.stroke();
    ctx.strokeStyle = 'rgba(227,197,117,.3)'; ctx.lineWidth = 1.5; v14rr(ctx, 48, 48, W - 96, H - 96, 18); ctx.stroke();
    v14corner(ctx, 66, 66, 34, 'rgba(227,197,117,.7)');
    ctx.save(); ctx.translate(W, 0); ctx.scale(-1, 1); v14corner(ctx, 66, 66, 34, 'rgba(227,197,117,.7)'); ctx.restore();
    ctx.save(); ctx.translate(0, H); ctx.scale(1, -1); v14corner(ctx, 66, 66, 34, 'rgba(227,197,117,.7)'); ctx.restore();
    ctx.save(); ctx.translate(W, H); ctx.scale(-1, -1); v14corner(ctx, 66, 66, 34, 'rgba(227,197,117,.7)'); ctx.restore();
    ctx.textAlign = 'center'; ctx.direction = 'rtl';
    ctx.fillStyle = '#E3C575'; ctx.font = '800 38px ' + FH;
    ctx.fillText(title, W / 2, 150);
    ctx.strokeStyle = 'rgba(227,197,117,.55)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(W / 2 - 120, 182); ctx.lineTo(W / 2 + 120, 182); ctx.stroke();
    ctx.fillStyle = '#F7F3E6'; ctx.font = font;
    var y = 300 + Math.round(lh * 0.4);
    for (var i = 0; i < lines.length; i++) { ctx.fillText(lines[i], W / 2, y); y += lh; }
    if (src) { ctx.fillStyle = '#E3C575'; ctx.font = '700 30px ' + FH; ctx.fillText(src, W / 2, y + 60); }
    ctx.fillStyle = 'rgba(247,243,230,.6)'; ctx.font = '600 26px ' + FH;
    ctx.fillText('Sakinah', W / 2, H - 76);
    try { return cv.toDataURL('image/png'); } catch (e) { return ''; }
  };

  /* ---------- 6) post-prayer ask screen ---------- */
  V14API.askYes = function () { var n = native(); if (n && n.askYes) { try { n.askYes(); return; } catch (e) {} } V14API.askClose(); };
  V14API.askLater = function () { var n = native(); if (n && n.askLater) { try { n.askLater(); return; } catch (e) {} } V14API.askClose(); };
  V14API.askClose = function () {
    var d = document.querySelector('.ask-screen');
    if (d) { d.classList.remove('in'); setTimeout(function () { d.remove(); }, 260); }
    var n = native(); if (n && n.askClose) { try { n.askClose(); return; } catch (e) {} }
  };
  function renderAskScreen(qo) {
    var pi = parseInt(qo.pi || '2', 10);
    if (isNaN(pi)) pi = 2;
    var nm = qo.pn || NAMES[pi] || 'الظهر';
    var old = document.querySelector('.ask-screen'); if (old) old.remove();
    var d = document.createElement('div');
    d.className = 'ask-screen';
    d.innerHTML =
      '<div class="ask-wrap">' +
      '<div class="ask-ring">✓</div>' +
      '<div class="ask-kicker">أذكار بعد الصلاة</div>' +
      '<h1 class="ask-q">خلصت صلاة <b>' + esc(nm) + '</b>؟</h1>' +
      '<p class="ask-sub">اضغط «صليت» وهنفتح لك أذكار ما بعد الصلاة على طول.</p>' +
      '<div class="ask-btns">' +
      '<button class="ask-yes" onclick="App.askYes()">صليت ✓</button>' +
      '<button class="ask-later" onclick="App.askLater()">لاحقًا</button>' +
      '</div>' +
      '<button class="ask-x" onclick="App.askClose()">إغلاق</button>' +
      '</div>';
    document.body.appendChild(d);
    setTimeout(function () { d.classList.add('in'); }, 40);
    try { document.body.classList.add('adhan-mode'); } catch (e) {}
  }

  /* ---------- 7) init ---------- */
  V14API.initV14 = function () {
    try { applyLook(); } catch (e) {}
    try { if (document.fonts && document.fonts.load) { document.fonts.load('700 62px "Amiri Quran"'); document.fonts.load('700 36px "Cairo"'); document.fonts.load('800 40px "Cairo"'); } } catch (e) {}
    try { if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', function () { if (S.viewer) fitPage(); }); } catch (e) {}
    try { window.addEventListener('resize', function () { if (S.viewer) setTimeout(fitPage, 60); }); } catch (e) {}
    try { window.addEventListener('orientationchange', function () { if (S.viewer) setTimeout(fitPage, 240); }); } catch (e) {}
    try { var vt = document.querySelector('.vtop'); if (vt) vt.style.paddingTop = 'calc(env(safe-area-inset-top,0px) + 6px)'; } catch (e) {}
  };

  /* ================= v15 ================= */
  var V15API = {};
  function v15ab(ic, t, fn, cls) { return '<button class="ab' + (cls ? ' ' + cls : '') + '" onclick="' + fn + '"><i>' + ic + '</i><span>' + t + '</span></button>'; }

  /* ---- 1) شريط المصحف: أيقونة واحدة + خيارات ---- */
  /* v20.3: the in-page button bar is gone. Every action lives in the menu,
     so a page is nothing but the mushaf itself. */
  pageFootHTML = function () { return ''; };
  function vOptsEl() {
    var e = document.getElementById('vopt');
    if (!e) { e = document.createElement('div'); e.id = 'vopt'; e.className = 'asheet vopts'; var v = $('#viewer'); (v || document.body).appendChild(e); }
    return e;
  }
  V15API.vOpts = function () {
    var p = curPage();
    var e = vOptsEl(), mk = marksList().indexOf(p) >= 0, tx = S.vtext;
    var h = '<div class="ash-grab"></div><div class="ash-h"><div class="ash-t"><b>خيارات الصفحة</b><span class="ash-w">صفحة ' + ar(p) + ' · ' + ar(604) + '</span></div><button class="ash-x" onclick="App.vOptsClose()">✕</button></div><div class="ash-grid">';
    h += v15ab(mk ? '★' : '☆', mk ? 'إزالة العلامة' : 'علامة الصفحة', 'App.vOptsClose();App.vBookmark()');
    h += v15ab('۩', 'تفسير الصفحة', 'App.vOptsClose();App.pgTafsir()');
    h += v15ab('▶', 'استماع / قارئ', 'App.vOptsClose();App.lsMenu()');
    h += v15ab('♪', 'تلاوة متزامنة', 'App.vOptsClose();App.syncOpen()');
    h += v15ab('↗', 'شارك الصفحة', 'App.vOptsClose();App.pgShare()');
    h += v15ab('⧉', 'انسخ الصفحة', 'App.vOptsClose();App.pgCopy()');
    h += v15ab('◐', 'وضع الاختبار', 'App.vOptsClose();App.testMode()');
    h += v15ab('⌕', 'بحث في القرآن', 'App.qSearchOpen()');
    var pm = pageMode(p);
    if (pm) {
      var done = pm === 'wird' ? (wirdDone().indexOf(p) >= 0) : (loadJSON('memList_' + dayKey(), []).indexOf(p) >= 0);
      h += v15ab('✓', done ? 'تمت القراءة' : 'تمت القراءة', 'App.vOptsClose();App.vdone()', done ? 'ok' : '');
    }
    h += v15ab('✕', 'إغلاق المصحف', 'App.vOptsClose();App.vClose()');
    h += '</div>';
    e.innerHTML = h;
    e.classList.add('on');
    var vv = $('#viewer'); if (vv) vv.classList.add('shon');
  };
  V15API.vOptsClose = function () {
    var e = document.getElementById('vopt');
    if (e) e.classList.remove('on');
    var vv = $('#viewer'); if (vv) vv.classList.remove('shon');
  };
  /* ضغطة طويلة على اسم السورة تفتح الخيارات */
  (function () {
    var t = null;
    document.addEventListener('touchstart', function (e) {
      var tg = e.target && e.target.closest ? e.target.closest('#vBody .sbanner') : null;
      if (!tg) return;
      clearTimeout(t);
      t = setTimeout(function () { buzz(18); V15API.vOpts(); }, 480);
    }, { passive: true });
    document.addEventListener('touchend', function () { clearTimeout(t); }, { passive: true });
    document.addEventListener('touchmove', function () { clearTimeout(t); }, { passive: true });
  })();

  /* ---- 2) التلاوة المتزامنة كلمة بكلمة ---- */
  var QDCR = [
    { id: 'dosari', q: 97, n: 'ياسر الدوسري' },
    { id: 'minshawi', q: 9, n: 'المنشاوي' },
    { id: 'husary', q: 6, n: 'الحصري' },
    { id: 'basit', q: 2, n: 'عبد الباسط' },
    { id: 'alafasy', q: 7, n: 'العفاسي' },
    { id: 'sudais', q: 3, n: 'السديس' },
    { id: 'shuraim', q: 10, n: 'الشريم' },
    { id: 'shatri', q: 4, n: 'الشاطري' }
  ];
  var SY = { s: 0, a: 0, p: 0, words: [], segs: [], url: '', from: 0, to: 0, audio: null, cache: {}, q: 97, approx: false, playing: false, raf: 0 };
  function qdcById(id) { for (var i = 0; i < QDCR.length; i++) if (QDCR[i].id === id) return QDCR[i]; return QDCR[0]; }
  function syRec() { return qdcById(load('srec', 'dosari')); }
  function syEl() {
    var e = document.getElementById('sy');
    if (!e) { e = document.createElement('div'); e.id = 'sy'; e.className = 'sy'; document.body.appendChild(e); }
    return e;
  }
  function syClose() {
    try { if (SY.audio) { SY.audio.pause(); } } catch (e) {}
    SY.playing = false;
    var e = document.getElementById('sy'); if (e) e.classList.remove('on');
    try { var nn = native(); if (nn && nn.immersive) nn.immersive(false); } catch (e) {}
  }
  V15API.syncClose = function () { syClose(); };
  function syPaint() {
    var e = syEl(), r = syRec();
    var h = '<div class="sy-top"><button class="sy-x" onclick="App.syncClose()">✕</button>' +
      '<div class="sy-t">' + esc(sName(SY.s)) + ' · آية ' + ar(SY.a) + '</div>' +
      '<button class="sy-rec" onclick="App.syncRecs()">' + esc(r.n) + '</button></div>';
    h += '<div class="sy-card"><div class="sy-words" id="syW">';
    for (var i = 0; i < SY.words.length; i++) h += '<span class="qwd" data-i="' + i + '">' + esc(SY.words[i]) + '</span> ';
    h += '</div><div class="sy-bar"><i id="syFill"></i></div></div>';
    h += '<div class="sy-bot">' +
      '<button class="sy-play" onclick="App.syncToggle()"><i id="syPI">▶</i></button>' +
      '<button class="sy-share" onclick="App.syncShare()">مشاركة فيديو</button></div>';
    h += '<div class="sy-note" id="syNote">التوقيتات من Quran.com لكل كلمة. الصوت يحتاج إنترنت.</div>';
    e.innerHTML = h;
    e.classList.add('on');
    try { syCenter(); } catch (e3) {}
    try { var nn = native(); if (nn && nn.immersive) nn.immersive(true); } catch (e2) {}
  }
  function syCenter() {
    var w = document.getElementById('syW');
    if (!w) return;
    w.style.paddingTop = '0px';
    var ks = w.querySelectorAll('.qwd');
    if (!ks.length) return;
    var lr = ks[ks.length - 1].getBoundingClientRect(), cr = w.getBoundingClientRect();
    var used = (lr.bottom - cr.top) + 8;
    var d = w.clientHeight - used;
    if (d > 4) w.style.paddingTop = Math.floor(d / 2) + 'px';
  }
  function syMark(t) {
    var ws = document.querySelectorAll('#syW .sw');
    if (!ws.length) return;
    var idx = -1, i;
    for (i = 0; i < SY.segs.length; i++) { if (t >= SY.segs[i][0] && t < SY.segs[i][1]) { idx = i; break; } }
    if (idx < 0) { for (i = 0; i < SY.segs.length; i++) if (t >= SY.segs[i][1]) idx = i; }
    for (i = 0; i < ws.length; i++) {
      var cl = i < idx ? 'qwd past' : (i === idx ? 'qwd now' : 'qwd next');
      if (ws[i].className !== cl) ws[i].className = cl;
    }
    var f = document.getElementById('syFill');
    if (f && SY.to > SY.from) f.style.width = Math.max(0, Math.min(100, (t - SY.from) / (SY.to - SY.from) * 100)) + '%';
    if (idx >= 0 && ws[idx] && ws[idx].scrollIntoView) { try { ws[idx].scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (e) {} }
  }
  function syBuild(p, a) {
    var o = ayObj(p, a); if (!o) { toast('اختَر آية'); return false; }
    var w = ayWords(o).ws;
    SY.p = p; SY.a = a; SY.s = o[0]; SY.words = w; SY.segs = []; SY.from = 0; SY.to = 0; SY.url = '';
    return true;
  }
  function syLoad(cb) {
    var r = syRec(), key = SY.s + '_' + r.q;
    function done(o) {
      if (!o || !o.verses) { toast('تعذّر جلب التوقيتات. تأكد من الإنترنت.'); return cb(false); }
      var v = null;
      for (var i = 0; i < o.verses.length; i++) if (String(o.verses[i].verse_key) === SY.s + ':' + SY.a) { v = o.verses[i]; break; }
      if (!v) { toast('لا يوجد توقيت لهذه الآية مع ' + r.n); return cb(false); }
      SY.url = o.url; SY.from = v.timestamp_from; SY.to = v.timestamp_to; SY.approx = false;
      var raw = (v.segments || []).filter(function (x) { return x && x.length >= 3; });
      var segs = [], i;
      if (raw.length === SY.words.length) {
        for (i = 0; i < raw.length; i++) segs.push([raw[i][1], raw[i][2]]);
      } else {
        SY.approx = true;
        var total = 0;
        for (i = 0; i < SY.words.length; i++) total += Math.max(1, SY.words[i].length);
        var t = SY.from;
        for (i = 0; i < SY.words.length; i++) {
          var d = (SY.to - SY.from) * Math.max(1, SY.words[i].length) / total;
          segs.push([t, t + d]); t += d;
        }
      }
      SY.segs = segs;
      cb(true);
    }
    if (SY.cache[key]) return done(SY.cache[key]);
    fetch('https://api.qurancdn.com/api/qdc/audio/reciters/' + r.q + '/audio_files?chapter=' + SY.s + '&segments=true')
      .then(function (x) { return x.json(); })
      .then(function (j) { var f = (j.audio_files || [])[0] || {}; var o = { url: f.audio_url || '', verses: f.verse_timings || [] }; SY.cache[key] = o; done(o); })
      .catch(function () { toast('تعذّر جلب التوقيتات'); cb(false); });
  }
  V15API.syncOpen = function () {
    var p = curPage(), a = null;
    if (S.sel) { p = S.sel.p; a = S.sel.a; }
    if (a == null) { var arr = pageAyahs(p); if (!arr.length) { toast('افتح صفحة نصية'); return; } a = arr[0][1]; }
    if (!syBuild(p, a)) return;
    SY.audio = SY.audio || new Audio();
    SY.audio.crossOrigin = 'anonymous';
    SY.audio.preload = 'auto';
    SY.audio.onloadedmetadata = function () { try { SY.audio.currentTime = Math.max(0, (SY.from - 120) / 1000); } catch (e) {} };
    SY.audio.ontimeupdate = function () { if (SY.playing) syMark(SY.audio.currentTime * 1000); };
    SY.audio.onended = function () { SY.playing = false; var b = document.getElementById('syPI'); if (b) b.textContent = '▶'; };
    syPaint();
    syLoad(function (ok) { if (ok) { if (SY.approx) { var n = document.getElementById('syNote'); if (n) n.textContent = 'توقيت تقريبي لهذا القارئ (التقسيم الدقيق غير متاح).'; } SY.audio.src = SY.url; } });
  };
  V15API.syncToggle = function () {
    if (!SY.url) { toast('جاري تجهيز الصوت…'); return; }
    var b = document.getElementById('syPI');
    if (SY.playing) { SY.audio.pause(); SY.playing = false; if (b) b.textContent = '▶'; return; }
    try { if (Math.abs(SY.audio.currentTime * 1000 - SY.from) > 4000) SY.audio.currentTime = Math.max(0, (SY.from - 120) / 1000); } catch (e) {}
    var pr = SY.audio.play();
    if (pr && pr.catch) pr.catch(function () { toast('تعذّر تشغيل الصوت'); });
    SY.playing = true; if (b) b.textContent = '❚❚';
  };
  V15API.syncRecs = function () {
    var e = syEl(), cur = load('srec', 'dosari'), h = '<div class="sy-top"><button class="sy-x" onclick="App.syncBack()">‹</button><div class="sy-t">اختَر القارئ</div><span style="width:34px"></span></div><div class="sy-recs">';
    for (var i = 0; i < QDCR.length; i++) h += '<button class="ls-rec' + (cur === QDCR[i].id ? ' on' : '') + '" onclick="App.syncSetRec(\'' + QDCR[i].id + '\')"><span>' + esc(QDCR[i].n) + '</span><em>توقيت كلمة بكلمة</em></button>';
    h += '</div>';
    e.innerHTML = h; e.classList.add('on');
  };
  V15API.syncBack = function () { syPaint(); };
  V15API.syncSetRec = function (id) {
    store('srec', id);
    SY.url = ''; SY.playing = false;
    if (SY.audio) { try { SY.audio.pause(); } catch (e) {} }
    syPaint();
    syLoad(function (ok) { if (ok) SY.audio.src = SY.url; });
  };
  /* رسم إطار الفيديو/الصورة */
  function syCanvas(ctx, W, H, tms) {
    var r = syRec();
    var bg = ctx.createLinearGradient(0, 0, W * 0.35, H);
    bg.addColorStop(0, '#0E5744'); bg.addColorStop(0.55, '#0B4A3A'); bg.addColorStop(1, '#06322A');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    v14pat(ctx, W, H, 'rgba(227,197,117,.10)');
    var gl = ctx.createRadialGradient(W / 2, 40, 40, W / 2, 40, 760);
    gl.addColorStop(0, 'rgba(227,197,117,.20)'); gl.addColorStop(1, 'rgba(227,197,117,0)');
    ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H);
    var pg = ctx.createLinearGradient(0, 0, 0, H);
    pg.addColorStop(0, '#FFFDF7'); pg.addColorStop(0.55, '#FBF4E4'); pg.addColorStop(1, '#F3E6CA');
    ctx.fillStyle = pg; v14rr(ctx, 58, 58, W - 116, H - 116, 24); ctx.fill();
    ctx.strokeStyle = 'rgba(227,197,117,.95)'; ctx.lineWidth = 5; v14rr(ctx, 26, 26, W - 52, H - 52, 28); ctx.stroke();
    ctx.strokeStyle = 'rgba(227,197,117,.40)'; ctx.lineWidth = 1.5; v14rr(ctx, 44, 44, W - 88, H - 88, 20); ctx.stroke();
    ctx.textAlign = 'center'; ctx.direction = 'rtl';
    ctx.fillStyle = '#0B4A3A'; ctx.font = '800 42px "Cairo",sans-serif';
    ctx.fillText(sName(SY.s) + ' · آية ' + ar(SY.a), W / 2, 132);
    ctx.strokeStyle = 'rgba(176,138,46,.55)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(W / 2 - 150, 172); ctx.lineTo(W / 2 - 26, 172); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(W / 2 + 26, 172); ctx.lineTo(W / 2 + 150, 172); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(W / 2, 164); ctx.lineTo(W / 2 + 9, 172); ctx.lineTo(W / 2, 180); ctx.lineTo(W / 2 - 9, 172); ctx.closePath();
    ctx.fillStyle = '#B08A2E'; ctx.fill();
    var idx = -1, i;
    for (i = 0; i < SY.segs.length; i++) if (tms >= SY.segs[i][0] && tms < SY.segs[i][1]) { idx = i; break; }
    if (idx < 0) for (i = 0; i < SY.segs.length; i++) if (tms >= SY.segs[i][1]) idx = i;
    var fs = 68, maxW = W - 180, FQ = '700 ' + fs + 'px "Amiri Quran","Amiri",serif';
    var lines = [], cur = '', cw = 0;
    ctx.font = FQ;
    for (i = 0; i < SY.words.length; i++) {
      var wd = SY.words[i], ww = ctx.measureText(wd + ' ').width;
      if (cw + ww > maxW && cur) { lines.push(cur); cur = wd; cw = ww; }
      else { cur = cur ? cur + ' ' + wd : wd; cw += ww; }
    }
    if (cur) lines.push(cur);
    var lh = 124, totalH = lines.length * lh, y0 = (H - totalH) / 2 + 56;
    ctx.font = FQ; ctx.textAlign = 'center';
    var wi = 0;
    for (var L = 0; L < lines.length; L++) {
      var ws = lines[L].split(' ');
      var lw = ctx.measureText(lines[L]).width;
      var x = W / 2 + lw / 2;
      for (var k = 0; k < ws.length; k++) {
        var word = ws[k], ww2 = ctx.measureText(word + ' ').width;
        var isNow = wi === idx, isPast = wi < idx;
        ctx.fillStyle = isNow ? '#0B4A3A' : (isPast ? 'rgba(30,42,34,.9)' : 'rgba(30,42,34,.16)');
        ctx.fillText(word, x - ww2 / 2, y0 + L * lh);
        if (isNow) {
          ctx.save();
          ctx.fillStyle = 'rgba(233,203,132,.55)';
          v14rr(ctx, x - ww2 + 4, y0 + L * lh - fs * 1.05, ww2 - 8, fs * 1.5, 14);
          ctx.fill();
          ctx.strokeStyle = 'rgba(176,138,46,.9)'; ctx.lineWidth = 2.5;
          v14rr(ctx, x - ww2 + 4, y0 + L * lh - fs * 1.05, ww2 - 8, fs * 1.5, 14);
          ctx.stroke();
          ctx.restore();
        }
        x -= ww2; wi++;
      }
    }
    ctx.strokeStyle = 'rgba(176,138,46,.45)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(W / 2 - 90, H - 128); ctx.lineTo(W / 2 + 90, H - 128); ctx.stroke();
    ctx.fillStyle = 'rgba(138,106,30,.95)'; ctx.font = '700 32px "Cairo",sans-serif';
    ctx.fillText('Sakinah · تلاوة ' + r.n, W / 2, H - 84);
  }
  V15API.syncShare = function () {
    if (!SY.segs.length || !SY.url) { toast('جهّز التلاوة الأول'); return; }
    var n = native();
    var cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1350;
    var ctx = cv.getContext('2d');
    if (!n || !n.shareFileBase64 || !window.MediaRecorder) { syShareStill(cv, ctx, n); return; }
    var mimes = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
    var mime = '';
    for (var i = 0; i < mimes.length; i++) { try { if (MediaRecorder.isTypeSupported(mimes[i])) { mime = mimes[i]; break; } } catch (e) {} }
    if (!mime) { syShareStill(cv, ctx, n); return; }
    var st = null; try { st = cv.captureStream(30); } catch (e) { st = null; }
    if (!st) { syShareStill(cv, ctx, n); return; }
    var stream = st;
    var AC = window.AudioContext || window.webkitAudioContext;
    var actx = null, dest = null;
    try {
      actx = new AC(); dest = actx.createMediaStreamDestination();
      var src = actx.createMediaElementSource(SY.audio);
      src.connect(dest); src.connect(actx.destination);
      dest.stream.getAudioTracks().forEach(function (tr) { stream.addTrack(tr); });
    } catch (e) { actx = null; }
    var chunks = [];
    var rec;
    try { rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 2500000 }); } catch (e) { syShareStill(cv, ctx, n); return; }
    rec.ondataavailable = function (ev) { if (ev.data && ev.data.size) chunks.push(ev.data); };
    rec.onstop = function () {
      try { if (actx) actx.close(); } catch (e) {}
      var blob = new Blob(chunks, { type: mime.split(';')[0] });
      var fr = new FileReader();
      fr.onload = function () {
        var b64 = String(fr.result).split(',')[1] || '';
        var ext = mime.indexOf('mp4') >= 0 ? 'mp4' : 'webm';
        var nm = 'ayah-' + SY.s + '-' + SY.a + '.' + ext;
        try { n.shareFileBase64(nm, b64, blob.type); toast('جاري المشاركة'); } catch (e) { toast('تعذّرت المشاركة'); }
      };
      fr.readAsDataURL(blob);
    };
    var note = document.getElementById('syNote');
    if (note) note.textContent = 'جاري التسجيل… (بطول الآية)';
    try { SY.audio.currentTime = Math.max(0, (SY.from - 120) / 1000); } catch (e) {}
    SY.playing = true;
    var b = document.getElementById('syPI'); if (b) b.textContent = '❚❚';
    rec.start(250);
    var pr = SY.audio.play();
    if (pr && pr.catch) pr.catch(function () {});
    (function draw() {
      var tms = SY.audio.currentTime * 1000;
      syCanvas(ctx, 1080, 1350, tms);
      if (tms < SY.to - 40 && !SY.audio.paused) { requestAnimationFrame(draw); return; }
      try { rec.stop(); } catch (e) {}
      SY.playing = false; if (b) b.textContent = '▶';
      if (note) note.textContent = 'خلص التسجيل وبيتبعت للمشاركة.';
    })();
  };
  function syShareStill(cv, ctx, n) {
    syCanvas(ctx, 1080, 1350, SY.from + 1);
    var url = '';
    try { url = cv.toDataURL('image/png'); } catch (e) {}
    if (!url) { toast('تعذّر تجهيز الصورة'); return; }
    if (n && n.makeAyahVideo) { try { toast('نجهّز الفيديو…'); n.makeAyahVideo(url, 'ayah-' + SY.s + '-' + SY.a, SY.url); return; } catch (e) {} }
    if (n && n.shareImage) { try { n.shareImage(url, 'ayah-' + SY.s + '-' + SY.a); return; } catch (e) {} }
    toast('تعذّرت المشاركة');
  }
  /* ---- 3) صفحة الكتب ---- */
  var BK = { q: '', cat: 'الكل' };
  function bookById(id) { var L = window.BOOKS || []; for (var i = 0; i < L.length; i++) if (L[i].id === id) return L[i]; return null; }
  function bstate(id) {
    var n = native(), o = { dl: 0, pages: 0 };
    if (n && n.bookState) { try { var s = n.bookState(id); if (s) o = JSON.parse(s) || o; } catch (e) {} }
    return o;
  }
  function bsize(b) { return (b / 1048576).toFixed(1); }
  function bkCats() {
    var L = window.BOOKS || [], out = ['الكل'], i;
    for (i = 0; i < L.length; i++) if (out.indexOf(L[i].c) < 0) out.push(L[i].c);
    return out;
  }
  function bkGrid() {
    var L = window.BOOKS || [], q = bkNorm(BK.q || ''), h = '', n = 0;
    for (var i = 0; i < L.length; i++) {
      var b = L[i];
      if (BK.cat !== 'الكل' && b.c !== BK.cat) continue;
      if (q && bkNorm(b.t + ' ' + b.a + ' ' + b.c).indexOf(q) < 0) continue;
      n++;
      var st = bstate(b.id), dl = !!st.dl;
      h += '<div class="bcard">' +
        '<div class="bc-top"><span class="bc-cat">' + esc(b.c) + '</span><span class="bc-sz">' + (b.ext ? 'مطبوعة' : bsize(b.s) + ' م.ب') + '</span></div>' +
        '<div class="bc-t">' + esc(b.t) + '</div>' +
        '<div class="bc-a"><button class="bc-au" onclick="App.bkAuthor(\'' + b.id + '\')">' + esc(b.a) + '</button> <button class="bc-dots" onclick="App.sharhOpen(\'' + b.id + '\')">⋮ الشروح</button></div>' +
        '<button class="bc-btn' + (dl ? ' on' : '') + '" id="bc_' + b.id + '" onclick="App.bookAct(\'' + b.id + '\')">' +
        (dl ? 'فتح الكتاب' : '<i id="bp_' + b.id + '">تحميل</i>') + '</button>' +
        '</div>';
    }
    return n ? h : '<div class="muted" style="grid-column:1/-1;text-align:center;padding:20px">لا يوجد كتاب بهذا الاسم</div>';
  }
  function renderBooks() {
    var cats = bkCats(), h = '';
    h += '<div class="screen"><div class="card bk-head"><div class="card-head"><h2>المكتبة</h2><span class="chip-count">' + ar((window.BOOKS || []).length) + ' كتاب</span></div>' +
      '<div class="muted">كتب إسلامية تُنزَّل مرة واحدة وتُفتح بدون إنترنت.</div>' +
      '<input id="bkq" class="tin bk-q" placeholder="ابحث باسم الكتاب أو المؤلف" value="' + esc(BK.q) + '" oninput="App.bookQ(this.value)">' +
      '<div class="bk-cats">';
    for (var i = 0; i < cats.length; i++) h += '<button class="chip' + (BK.cat === cats[i] ? ' on' : '') + '" onclick="App.bookCat(\'' + esc(cats[i]) + '\')">' + esc(cats[i]) + '</button>';
    h += '</div></div><div class="bk-grid" id="bkgrid">' + bkGrid() + '</div></div>';
    $('#main').innerHTML = h;
  }
  V15API.bookQ = function (v) { BK.q = v; var g = document.getElementById('bkgrid'); if (g) g.innerHTML = bkGrid(); };
  V15API.sharhOpen = sharhOpen; V15API.sharhGo = sharhGo; V15API.bkSheetClose = bkSheetClose;
  V15API.bookCat = function (c) { BK.cat = c; renderBooks(); };
  /* v16.4: الكتب المصوّرة بتقول الحقيقة قبل التنزيل، والتنزيل بيتحكم فيه */
  var BKDL = {}, BKERR = {};
  function bkBusy(id) { return !!BKDL[id]; }
  function bkSheet(html) {
    var e = document.getElementById('bksheet');
    if (!e) { e = document.createElement('div'); e.id = 'bksheet'; e.className = 'bksheet'; document.body.appendChild(e); }
    e.innerHTML = '<div class="bks-card">' + html + '</div>';
    e.classList.add('on');
  }
  function bkSheetClose() { var e = document.getElementById('bksheet'); if (e) e.classList.remove('on'); }
  /* v20.14: الشروح المتاحة لكل كتاب — روابط متحققة فقط، ولا شرح مولَّد */
  function sharhFor(b) {
    var L = window.SHARH || [], t = normAr(b.t || ''), i, k;
    for (i = 0; i < L.length; i++) if (t === normAr(L[i].k)) return L[i];
    for (i = 0; i < L.length; i++) { k = normAr(L[i].k); if (t.indexOf(k) === 0) return L[i]; }
    return null;
  }
  function sharhOpen(id) {
    var b = bookById(id); if (!b) return;
    var w = sharhFor(b), h = '';
    if (!w) {
      h = '<div class="bs-t">لا يوجد شرح متاح لهذا الكتاب</div>' +
        '<div class="bs-d">مفيش عندنا شرح متحقّق لهذا الكتاب دلوقتي.</div>' +
        '<button class="btn btn-ghost btn-wide" onclick="App.bkSheetClose()">تمام</button>';
    } else {
      h = '<div class="bs-t">شروح «' + esc(b.t) + '»</div>' +
        '<div class="bs-d">' + esc(w.items.length === 1 ? 'شرح واحد متاح' : ar(w.items.length) + ' شروح متاحة') + '، وكل رابط اتفتح واتأكد عنوانه.</div>';
      for (var i = 0; i < w.items.length; i++) {
        var it = w.items[i];
        h += '<button class="sh-row" onclick="App.sharhGo(\'' + esc(it.u) + '\')">' +
          '<span class="sh-k">' + esc(it.kind) + '</span>' +
          '<b>' + esc(it.sh) + '</b>' +
          '<span class="sh-t">' + esc(it.t) + '</span>' +
          '<span class="sh-s">' + esc(it.site) + '</span></button>';
      }
      h += '<button class="btn btn-ghost btn-wide" style="margin-top:8px" onclick="App.bkSheetClose()">تمام</button>';
    }
    bkSheet(h);
  }
  function sharhGo(u) {
    if (!u) return;
    try { if (window.Android && Android.openUrl) { Android.openUrl(u); return; } } catch (e) {}
    try { window.open(u, '_blank'); } catch (e) {}
  }
  function bkStart(id) {
    var b = bookById(id); if (!b) return;
    var n = native();
    if (!n || !n.bookDownload) { toast('التنزيل متاح داخل التطبيق فقط'); return; }
    BKDL[id] = 1; BKERR[id] = 0;
    var el = document.getElementById('bp_' + id); if (el) el.textContent = '…0%';
    var g = document.getElementById('bkgrid'); if (g) g.innerHTML = bkGrid();
    try { n.bookDownload(b.u, id); toast('بدأ تنزيل «' + b.t + '»'); } catch (e) { BKDL[id] = 0; toast('تعذّر بدء التنزيل'); }
  }
  V15API.bookAsk = function (id) {
    var b = bookById(id); if (!b) return;
    var st = bstate(id), part = st.part || 0;
    bkSheet('<div class="bks-t">' + esc(b.t) + '</div>' +
      '<div class="bks-n">هذا الكتاب صفحات مصوّرة، فلا يوجد نص داخل الصفحات ولا يمكن البحث فيه. سيُنزَّل ويُقرأ كالمعتاد.</div>' +
      '<div class="bks-s">الحجم ' + bsize(b.s) + ' م.ب' + (part > 20000 ? ' · نزّل ' + bsize(part) + ' م.ب سابقًا' : '') + '</div>' +
      '<div class="bks-b"><button onclick="App.bookStart(\'' + id + '\');App.bookSheetClose()">' + (part > 20000 ? 'استكمال التنزيل' : 'تحميل') + '</button>' +
      '<button class="sec" onclick="App.bookSheetClose()">ليس الآن</button></div>');
  };
  V15API.bookStart = function (id) { bkStart(id); };
  V15API.bookSheetClose = function () { bkSheetClose(); };
  V15API.bookCancel = function (id) {
    var n = native();
    try { if (n && n.bookCancel) n.bookCancel(id); } catch (e) {}
    BKDL[id] = 0;
    var g = document.getElementById('bkgrid'); if (g) g.innerHTML = bkGrid();
    toast('أُلغي التنزيل. يمكنك المتابعة من المكان نفسه لاحقًا');
  };
  V15API.bookAct = function (id) {
    var st = bstate(id);
    if (st.dl) { V15API.bookOpen(id); return; }
    if (bkBusy(id)) return;
    var n = native();
    if (!n || !n.bookDownload) { toast('التنزيل متاح داخل التطبيق فقط'); return; }
    var b = bookById(id); if (!b) return;
    if (b.scan) { V15API.bookAsk(id); return; }
    bkStart(id);
  };
  V15API.bookProg = function (id, pct) {
    var el = document.getElementById('bp_' + id);
    if (el) el.textContent = pct < 0 ? '…' : ('…' + pct + '%');
    var c = document.getElementById('bc_' + id);
    if (c) c.style.setProperty('--p', (pct > 0 ? pct : 0) + '%');
  };
  V15API.bookDone = function (id) {
    BKDL[id] = 0;
    toast('تم تنزيل الكتاب');
    var g = document.getElementById('bkgrid'); if (g) g.innerHTML = bkGrid();
    var st = bstate(id);
    if (st.dl && st.pages) toast('الكتاب جاهز (' + ar(st.pages) + ' صفحة)');
  };
  V15API.bookErr = function (id, why) {
    BKDL[id] = 0; BKERR[id] = 1;
    toast(why === 'dead' ? 'هذا الكتاب غير متاح للتنزيل الآن' : 'فشل التنزيل. حاول مرة أخرى.');
    var g = document.getElementById('bkgrid'); if (g) g.innerHTML = bkGrid();
  };
  V15API.bookCanceled = function (id) {
    BKDL[id] = 0;
    toast('أُلغي التنزيل');
    var g = document.getElementById('bkgrid'); if (g) g.innerHTML = bkGrid();
  };
  V15API.bookDel = function (id) {
    var n = native(); if (n && n.bookDelete) { try { n.bookDelete(id); } catch (e) {} }
    var g = document.getElementById('bkgrid'); if (g) g.innerHTML = bkGrid();
  };

  var BR = { id: '', n: 1, pages: 0, z: 1, tx: 0, ty: 0, dir: 0 };
  var BRT = { x0: 0, y0: 0, d0: 0, z0: 1, tx0: 0, ty0: 0, pinch: 0, tapT: 0, tapX: 0, timer: 0, mx: 0, my: 0 };
  function brDist(t) {
    var dx = t[0].clientX - t[1].clientX, dy = t[0].clientY - t[1].clientY;
    return Math.sqrt(dx * dx + dy * dy);
  }
  function brImg() { return document.getElementById('brimg'); }
  function brApply() {
    var im = brImg(); if (!im) return;
    im.style.transform = 'translate(' + Math.round(BR.tx) + 'px,' + Math.round(BR.ty) + 'px) scale(' + BR.z.toFixed(3) + ')';
  }
  function brClamp() {
    var im = brImg(); if (!im) return;
    var bx = im.parentNode.getBoundingClientRect();
    var w = im.offsetWidth * BR.z, h = im.offsetHeight * BR.z;
    var mx = Math.max(0, (w - bx.width) / 2), my = Math.max(0, (h - bx.height) / 2);
    BR.tx = Math.max(-mx, Math.min(mx, BR.tx));
    BR.ty = Math.max(-my, Math.min(my, BR.ty));
  }
  /* v16.4: قلب الصفحات في اتجاه الكتاب العربي — الشمال للجاية، واليمين للفايتة، وزوم بالإصبعين */
  function brBind(e) {
    e.addEventListener('touchstart', function (ev) {
      if (!ev.touches) return;
      BRT.tgt = (ev.target && ev.target.closest) ? ev.target.closest('button, a, .br-top, .br-bot') : null;
      if (ev.touches.length === 2) {
        BRT.pinch = 1;
        BRT.d0 = brDist(ev.touches); BRT.z0 = BR.z; BRT.tx0 = BR.tx; BRT.ty0 = BR.ty;
        BRT.mx = (ev.touches[0].clientX + ev.touches[1].clientX) / 2;
        BRT.my = (ev.touches[0].clientY + ev.touches[1].clientY) / 2;
        return;
      }
      BRT.pinch = 0;
      BRT.x0 = ev.touches[0].clientX; BRT.y0 = ev.touches[0].clientY;
      BRT.tx0 = BR.tx; BRT.ty0 = BR.ty;
    }, { passive: true });
    e.addEventListener('touchmove', function (ev) {
      if (!ev.touches) return;
      if (ev.touches.length === 2 && BRT.d0 > 12) {
        BR.z = Math.max(1, Math.min(4, BRT.z0 * brDist(ev.touches) / BRT.d0));
        var mx = (ev.touches[0].clientX + ev.touches[1].clientX) / 2;
        var my = (ev.touches[0].clientY + ev.touches[1].clientY) / 2;
        BR.tx = BRT.tx0 + (mx - BRT.mx); BR.ty = BRT.ty0 + (my - BRT.my);
        brClamp(); brApply();
        return;
      }
      if (BR.z > 1 && ev.touches.length === 1) {
        BR.tx = BRT.tx0 + (ev.touches[0].clientX - BRT.x0);
        BR.ty = BRT.ty0 + (ev.touches[0].clientY - BRT.y0);
        brClamp(); brApply();
      }
    }, { passive: true });
    e.addEventListener('touchcancel', function () {
      BRT.pinch = 0; BRT.tgt = null; BRT.tapT = 0;
      try { clearTimeout(BRT.timer); } catch (e5) {}
    }, { passive: true });
    e.addEventListener('touchend', function (ev) {
      var t = ev.changedTouches ? ev.changedTouches[0] : null;
      if (!t) return;
      if (BRT.pinch) {
        BRT.pinch = 0;
        if (BR.z < 1.05) { BR.z = 1; BR.tx = 0; BR.ty = 0; brApply(); }
        return;
      }
      if (BRT.tgt) { BRT.tgt = null; return; }
      var dx = t.clientX - BRT.x0, dy = t.clientY - BRT.y0;
      if (Math.abs(dx) < 12 && Math.abs(dy) < 12) {
        var now = Date.now();
        if (now - BRT.tapT < 250) {   /* v20.5: under the 290ms single-tap delay, so a double tap never turns a page */
          BRT.tapT = 0;
          try { clearTimeout(BRT.timer); } catch (e3) {}
          if (BR.z > 1) { BR.z = 1; BR.tx = 0; BR.ty = 0; }
          else { BR.z = 2.4; BR.tx = 0; BR.ty = 0; }
          brClamp(); brApply(); return;
        }
        BRT.tapT = now; BRT.tapX = t.clientX;
        try { clearTimeout(BRT.timer); } catch (e4) {}
        BRT.timer = setTimeout(function () {
          var w = window.innerWidth;
          if (BRT.tapX < w * 0.32) V15API.bookStep(1);
          else if (BRT.tapX > w * 0.68) V15API.bookStep(-1);
        }, 290);
        return;
      }
      /* v20.6: a zoomed page pans; at the edge of the zoomed image the same
         swipe turns the page and drops the zoom back to fit */
      if (BR.z > 1) {
        var im = brImg();
        if (!im) return;
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)) {
          var bx = im.parentNode.getBoundingClientRect();
          var maxTx = Math.max(0, (im.offsetWidth * BR.z - bx.width) / 2);
          var atEdge = (dx > 0) ? (BR.tx >= maxTx - 2) : (BR.tx <= -maxTx + 2);
          if (atEdge) {
            BR.z = 1; BR.tx = 0; BR.ty = 0;
            V15API.bookStep(dx < 0 ? 1 : -1);
          }
        }
        return;
      }
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)) V15API.bookStep(dx < 0 ? 1 : -1);
    }, { passive: true });
  }
  function brEl() {
    var e = document.getElementById('bread');
    if (!e) {
      e = document.createElement('div'); e.id = 'bread'; e.className = 'bread';
      document.body.appendChild(e);
      brBind(e);
    }
    return e;
  }
  function paintBook() {
    if (!BR.id) return;
    var b = bookById(BR.id), n = native(), src = '';
    if (n && n.bookPage) { try { src = String(n.bookPage(BR.id, BR.n) || ''); } catch (e) {} }
    if (src && !BR.pages) { var st = bstate(BR.id); BR.pages = st.pages || 0; }
    var e = brEl();
    e.innerHTML = '<div class="br-top"><button class="x" onclick="App.bookClose()">إغلاق</button><div class="br-t">' + esc(b ? b.t : '') + '</div>' +
      '<button class="x br-del" onclick="App.bookDel(\'' + BR.id + '\')">حذف</button></div>' +
      '<div class="br-body" id="brbody">' + (src ? '<img id="brimg" class="br-img" src="' + (/^(content|file|data):/.test(src) ? src : 'file://' + src) + '" alt="صفحة ' + BR.n + '">' : '<div class="br-wait">جاري تجهيز الصفحة…</div>') + '</div>' +
      '<div class="br-bot"><button onclick="App.bookStep(-1)">السابقة ›</button>' +
      '<div class="br-p">صفحة ' + ar(BR.n) + (BR.pages ? ' من ' + ar(BR.pages) : '') + '</div>' +
      '<button onclick="App.bookStep(1)">‹ التالية</button></div>';
    e.classList.add('on');
    brApply();
    try { if (n && n.immersive) n.immersive(true); } catch (e2) {}
  }
  V15API.bookOpen = function (id) {
    var st = bstate(id);
    if (!st.dl) { toast('نزّل الكتاب الأول'); return; }
    BR = { id: id, n: 1, pages: st.pages || 0, z: 1, tx: 0, ty: 0, dir: 0 };
    paintBook();
  };
  V15API.bookStep = function (d) {
    if (!BR.id) return;
    var n = BR.n + d;
    if (n < 1) { toast('أول صفحة'); return; }
    if (BR.pages && n > BR.pages) { toast('آخر صفحة'); return; }
    BR.n = n; BR.tx = 0; BR.ty = 0; BR.z = 1; BR.dir = d;
    paintBook();
  };
  V15API.bookClose = function () {
    var e = document.getElementById('bread');
    if (e) { e.classList.remove('on'); e.innerHTML = ''; }
    try { clearTimeout(BRT.timer); } catch (e3) {}
    BRT.timer = 0; BRT.tapT = 0; BRT.tgt = null; BRT.pinch = 0;
    BR.id = ''; BR.dir = 0; BR.z = 1; BR.tx = 0; BR.ty = 0;
    try { var nn = native(); if (nn && nn.immersive) nn.immersive(false); } catch (e2) {}
  };

  /* ---- 4) قائمة سفلية جديدة + تنظيم الشاشات ---- */
  /* v20.5: the old three-bar glyph read as "IIV" at 20px; this is three books on a shelf */
  try { ICONS.lib = '<path d="M3.2 3h4v15.2h-4zM9.2 3h4v15.2h-4zM15.2 3h4v15.2h-4zM2.4 19.4h19.2v1.8H2.4z"/>'; } catch (e) {}
  var NVSEC = {
    khatma: 'mushaf', coach: 'mushaf', wird: 'mushaf', mem: 'mushaf', hifz: 'mushaf',
    names: 'adhkar', duas: 'adhkar', tasbih: 'adhkar', friday: 'adhkar', ramadan: 'adhkar',
    mtimes: 'home', cal: 'home', stats: 'home', qibla: 'home',
    sec: 'settings', audio: 'settings', search: 'sunnah', nawawi: 'sunnah', mawaqif: 'sunnah',
    riyad: 'sunnah', prophets: 'sunnah'
  };
  var NAVKEY = '';
  renderNav = function () {
    var items = [['home', 'الرئيسية', 'home'], ['adhkar', 'الأذكار', 'beads'], ['mushaf', 'المصحف', 'book'], ['books', 'الكتب', 'lib'], ['sunnah', 'السنة', 'mosque'], ['settings', 'الإعدادات', 'gear']];
    var act = NVSEC[S.screen] || S.screen;
    if (act === NAVKEY) return;      /* v20.5: same tab as last time, nothing to rebuild */
    NAVKEY = act;
    var h = '';
    for (var i = 0; i < items.length; i++) {
      h += '<button class="' + (act === items[i][0] ? 'on' : '') + '" onclick="App.go(\'' + items[i][0] + '\')">' +
        icon(items[i][2], 20) + '<span>' + items[i][1] + '</span></button>';
    }
    $('#nav').innerHTML = h;
  };

  var _render0 = render;
  render = function () {
    if (S.screen === 'books') {
      renderNav(); applyTheme(); renderBooks();
      var m0 = $('#main'); if (m0) { m0.scrollTop = 0; m0.className = ''; m0.setAttribute('data-sc', 'books'); }
      afterRender(); return;
    }
    _render0();
  };

  var PH_SUB = {
    khatma: '٦٠٤ صفحة، وورد يومي يتعدّل تلقائيًا إذا تأخرت أو سبقت',
    coach: 'تكرار متباعد يثبّت ما حفظته',
    riyad: 'الأحاديث الصحيحة والحسنة من الكتاب',
    audio: 'التلاوة تنزل على الجهاز وتشتغل من غير إنترنت',
    names: 'أسماء الله الحسنى التسعة والتسعون ومعانيها',
    mtimes: 'محسوبة على الجهاز نفسه، بدون إنترنت',
    sec: 'سجل الفتح ومحاولات القفل',
    stats: 'أرقامك مع الوقت',
    cal: 'التاريخ الهجري والميلادي',
    tasbih: 'عدّاد يحفظ لك كل ما تقوله',
    wird: 'وردك اليومي من المصحف',
    duas: 'أدعية مأثورة بمصادرها',
    nawawi: 'الأربعون النووية بشرحها',
    mawaqif: 'مواقف إيمانية قصيرة',
    prophets: 'قصص الأنبياء',
    friday: 'سنن وآداب يوم الجمعة',
    ramadan: 'أحكام وفضائل شهر رمضان',
    qibla: 'اتجاه القبلة من مكانك'
  };
  function unifyHeader() {
    var sc = document.querySelector('#main > .screen'); if (!sc) return;
    if (sc.querySelector(':scope > .ph')) return;
    if (['home', 'mushaf', 'books', 'search', 'settings', 'adhkar', 'sunnah'].indexOf(S.screen) >= 0) return;
    var head = sc.querySelector('.card .card-head'); if (!head) return;
    var h2 = head.querySelector('h2'); if (!h2) return;
    var t = h2.textContent.trim(); if (!t) return;
    var ph = document.createElement('div'); ph.className = 'ph';
    var sub = PH_SUB[S.screen] || '';
    ph.innerHTML = '<div class="ph-t"><h1>' + esc(t) + '</h1>' + (sub ? '<div class="ph-s">' + esc(sub) + '</div>' : '') + '</div>';
    var chip = head.querySelector('.chip-count'); if (chip) { chip.classList.add('ph-c'); ph.appendChild(chip); }
    var btn = head.querySelector('button'); if (btn) { btn.classList.add('ph-b'); ph.appendChild(btn); }
    sc.insertBefore(ph, sc.firstChild);
    h2.parentNode.removeChild(h2);
    if (!head.children.length) head.parentNode.removeChild(head);
  }
  var ACC = { home: 4, settings: 99, khatma: 2, coach: 3, riyad: 2, names: 3, mtimes: 1, sec: 2, stats: 2, cal: 2, tasbih: 2, duas: 2, nawawi: 2, mawaqif: 2, prophets: 2, friday: 2, ramadan: 2, qibla: 2, audio: 2, wird: 2 };
  function v15decorate() {
    var sc = document.querySelector('#main > .screen');
    if (!sc) return;
    var lim = ACC[S.screen];
    if (lim === undefined) return;
    var cards = sc.querySelectorAll(':scope > .card');
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      if (c.classList.contains('vacc')) continue;
      var head = c.querySelector('.card-head');
      if (!head || !head.querySelector('h2')) continue;
      c.classList.add('vacc');
      if (i >= lim) c.classList.add('collapsed');
      head.classList.add('acc-h');
      var ch = document.createElement('i'); ch.className = 'acc-ch'; ch.textContent = '›';
      head.appendChild(ch);
      (function (cc) {
        head.addEventListener('click', function (ev) {
          if (ev.target.closest('button,input,select,textarea,a')) return;
          cc.classList.toggle('collapsed');
        });
      })(c);
    }
  }
  var _after0 = afterRender;
  afterRender = function () { _after0(); try { unifyHeader(); } catch (e) {} try { v15decorate(); } catch (e) {} };

  V15API.initV15 = function () {
    try { if (document.fonts && document.fonts.load) document.fonts.load('700 58px "Amiri Quran"'); } catch (e) {}
  };

  /* ================= v16 ================= */
  var V16API = {};

  /* ---- 1) عدّاد التكرار: استخراج العدد من count_note ---- */
  var ARDIG = { '٠':0,'١':1,'٢':2,'٣':3,'٤':4,'٥':5,'٦':6,'٧':7,'٨':8,'٩':9 };
  function arNum(s) {
    var t = String(s || '').replace(/[٠-٩]/g, function (d) { return String(ARDIG[d]); });
    var m = t.match(/\d{1,3}/);
    return m ? parseInt(m[0], 10) : 0;
  }
  var NUMW = [[/مائة|مئة/, 100], [/سبعين/, 70], [/ستين/, 60], [/خمسين/, 50], [/أربعين/, 40],
              [/ثلاثين/, 30], [/عشرين/, 20], [/عشر/, 10], [/سبع/, 7], [/ست/, 6], [/خمس/, 5],
              [/أربع/, 4], [/ثلاث/, 3], [/مرّتين|مرتين/, 2]];
  function adhRep(it) {
    var n = parseInt(it && it.count, 10);
    if (n > 1) return n;
    var note = String((it && it.count_note) || '');
    var v = arNum(note);
    if (v >= 2 && v <= 300) return v;
    for (var i = 0; i < NUMW.length; i++) if (NUMW[i][0].test(note)) return NUMW[i][1];
    return 1;
  }
  function v16counts() {
    var A = DATA || [], k = 0;
    for (var i = 0; i < A.length; i++) {
      var items = (A[i] && A[i].items) || [];
      for (var j = 0; j < items.length; j++) {
        var c = adhRep(items[j]);
        if (c > 1 && (parseInt(items[j].count, 10) || 1) !== c) { items[j].count = c; k++; }
      }
    }
    return k;
  }

  /* ---- 2) متابعة القراءة تلقائيًا ---- */
  function v16pos() {
    try {
      if (S.viewer === 'mushaf' || S.viewer === 'wird' || S.viewer === 'mem') {
        var p = curPage(); if (p) store('lastPage', String(p));
      }
    } catch (e) {}
  }
  lastPageCard = function () {
    var lp = parseInt(load('lastPage', '0'), 10) || 0;
    if (!lp) return '';
    return '<div class="card resume"><div class="card-head"><h2>كمّل من حيث وقفت</h2><span class="chip-count">صفحة ' + ar(lp) + '</span></div>' +
      '<div class="muted">تُحفظ آخر صفحة فتحتها تلقائيًا، فلا تحتاج إلى حفظ شيء.</div>' +
      '<button class="btn btn-primary" style="margin-top:10px" onclick="App.resume()">افتح صفحة ' + ar(lp) + '</button></div>';
  };
  V16API.resume = function () {
    var lp = parseInt(load('lastPage', '0'), 10) || 0;
    if (lp > 0) App.openPage(lp); else App.go('mushaf');
  };

  /* ---- 3) شيت المشاركة: صورة / صورة وصوت / حديث ---- */
  var VSH = { kind: 'ayah', p: 0, a: 0, h: 0 };
  function vshEl() {
    var e = document.getElementById('v16sh');
    if (!e) { e = document.createElement('div'); e.id = 'v16sh'; e.className = 'v16sh'; document.body.appendChild(e); }
    return e;
  }
  V16API.shareSheet = function (kind, p, a, h) {
    VSH = { kind: kind || 'ayah', p: p || 0, a: a || 0, h: h || 0 };
    var o = (VSH.kind === 'ayah' && VSH.p && VSH.a) ? ayObj(VSH.p, VSH.a) : null;
    var sub = o ? (sName(o[0]) + ' · آية ' + ar(o[1])) : (VSH.kind === 'hadith' ? 'حديث نبوي' : '');
    var e = vshEl();
    e.innerHTML = '<div class="ash-grab"></div><div class="ash-h"><div class="ash-t"><b>مشاركة</b><span class="ash-w">' + esc(sub) + '</span></div>' +
      '<button class="ash-x" onclick="App.shareClose()">✕</button></div><div class="v16modes">' +
      '<button class="v16m" onclick="App.shareDo(\'img\')"><span class="v16mi">▣</span><span class="v16mt"><b>مشاركة كصورة</b><em>بطاقة أنيقة بخط المصحف</em></span></button>' +
      '<button class="v16m" onclick="App.shareDo(\'audio\')"><span class="v16mi">♪</span><span class="v16mt"><b>فيديو بالتلاوة</b><em>الكلمة تنوّر مع صوت المقرئ</em></span></button>' +
      '<button class="v16m" onclick="App.shareDo(\'snd\')"><span class="v16mi">◉</span><span class="v16mt"><b>مشاركة صوت</b><em>تلاوة الآية لوحدها بدون صورة</em></span></button>' +
      '<button class="v16m" onclick="App.shareDo(\'hadith\')"><span class="v16mi">❝</span><span class="v16mt"><b>مشاركة كحديث</b><em>بطاقة حديث بالمصدر والدرجة</em></span></button>' +
      (VSH.kind === 'ayah' && VSH.a ? '<button class="v16m" onclick="App.shareDo(\'story\')"><span class="v16mi">▤</span><span class="v16mt"><b>ستوري ٩:١٦</b><em>جاهز للواتساب والانستجرام</em></span></button>' : '') +
      '</div><div class="v16note">تأتي الصورة بتصميم البطاقة نفسه: أخضر وذهبي وكريمي.</div>';
    e.classList.add('on');
  };
  V16API.shareClose = function () { var e = document.getElementById('v16sh'); if (e) e.classList.remove('on'); };
  V16API.shareDo = function (mode) {
    V16API.shareClose();
    if (mode === 'img') {
      if (VSH.kind === 'hadith') { v16shareHadith(VSH.h); return; }
      shareAyahImage(VSH.p, VSH.a); return;
    }
    if (mode === 'audio') { V17.shareSync(VSH.p, VSH.a); return; }
    if (mode === 'snd') { V17.shareAudio(VSH.p, VSH.a); return; }
    if (mode === 'story') { V16B.shareStory(VSH.p, VSH.a); return; }
    v16shareHadith(VSH.h);
  };
  function v16audioUrl(p, a) {
    var o = ayObj(p, a); if (!o) return '';
    var r = curRec();
    if (!r || !r.ea) { for (var i = 0; i < RECS.length; i++) if (RECS[i].ea) { r = RECS[i]; break; } }
    return EA + r.ea + '/' + pad3(o[0]) + pad3(o[1]) + '.mp3';
  }
  V16API.shareAyahAudio = function (p, a) {
    var url = ayahImageData(p, a);
    if (!url) { toast('تعذّر تجهيز الصورة'); return; }
    var n = native();
    if (!n || !n.shareImageAudio) { toast('المشاركة بالصوت متاحة داخل التطبيق فقط'); return; }
    toast('نجهّز الصورة والصوت…');
    try { n.shareImageAudio(url, 'ayah-' + p + '-' + a, v16audioUrl(p, a)); } catch (e) { toast('تعذّرت المشاركة'); }
  };
  V16API.shareDone = function (k) {
    if (k === 'fail') toast('تعذّر تجهيز الصوت. تأكد من الإنترنت.');
    else if (k === 'imgonly') toast('تعذّر تنزيل الصوت، وستُرسل الصورة فقط');
  };
  function v16preview(url) {
    var d = document.createElement('div');
    d.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#111;display:flex;align-items:center;justify-content:center';
    d.onclick = function () { d.remove(); };
    d.innerHTML = '<img src="' + url + '" style="max-width:100%;max-height:100%">';
    document.body.appendChild(d);
  }
  function v16shareHadith(no) {
    var x = no ? hadithByNo(no) : null;
    if (!x) { var L = HAD(); x = L[Math.floor(Math.random() * L.length)]; }
    if (!x) { toast('لا يوجد حديث'); return; }
    var url = hadithCardImage(x), n = native();
    if (url && n && n.shareImage) { try { n.shareImage(url, 'hadith-card'); toast('جاري تجهيز البطاقة'); return; } catch (e) {} }
    if (url) v16preview(url);
  }
  function hadithCardImage(h) {
    var W = 1080, H = 1350;
    var cv = document.createElement('canvas'), ctx = cv.getContext('2d');
    cv.width = W; cv.height = H;
    var FQ = '"Amiri Quran","Amiri","Noto Naskh Arabic",serif', FH = '"Cairo","El Messiri",sans-serif';
    var bg = ctx.createLinearGradient(0, 0, W * 0.35, H);
    bg.addColorStop(0, '#0E5744'); bg.addColorStop(0.55, '#0B4A3A'); bg.addColorStop(1, '#06322A');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    v14pat(ctx, W, H, 'rgba(227,197,117,.16)');
    var gl = ctx.createRadialGradient(W / 2, 40, 40, W / 2, 40, 760);
    gl.addColorStop(0, 'rgba(227,197,117,.20)'); gl.addColorStop(1, 'rgba(227,197,117,0)');
    ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H);
    var pg = ctx.createLinearGradient(0, 0, 0, H);
    pg.addColorStop(0, '#FFFDF7'); pg.addColorStop(0.55, '#FBF4E4'); pg.addColorStop(1, '#F3E6CA');
    ctx.fillStyle = pg; v14rr(ctx, 58, 58, W - 116, H - 116, 24); ctx.fill();
    ctx.strokeStyle = 'rgba(227,197,117,.95)'; ctx.lineWidth = 5; v14rr(ctx, 26, 26, W - 52, H - 52, 28); ctx.stroke();
    ctx.strokeStyle = 'rgba(227,197,117,.40)'; ctx.lineWidth = 1.5; v14rr(ctx, 44, 44, W - 88, H - 88, 20); ctx.stroke();
    (function () {
      ctx.save();
      v14rr(ctx, 58, 58, W - 116, H - 116, 24); ctx.clip();
      var wg = ctx.createRadialGradient(W / 2, H * 0.44, 30, W / 2, H * 0.44, H * 0.42);
      wg.addColorStop(0, 'rgba(255,248,222,.85)');
      wg.addColorStop(1, 'rgba(255,248,222,0)');
      ctx.fillStyle = wg; ctx.fillRect(0, 0, W, H);
      ctx.restore();
      var q, pts = [[78, 78, 1, 1], [W - 78, 78, -1, 1], [78, H - 78, 1, -1], [W - 78, H - 78, -1, -1]];
      var cw = 46;
      ctx.save();
      ctx.strokeStyle = 'rgba(176,138,46,.55)'; ctx.lineWidth = 2.4;
      for (q = 0; q < pts.length; q++) {
        var px0 = pts[q][0], py0 = pts[q][1], sx = pts[q][2], sy = pts[q][3];
        ctx.beginPath();
        ctx.moveTo(px0 + sx * cw, py0); ctx.lineTo(px0, py0); ctx.lineTo(px0, py0 + sy * cw);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(px0 + sx * 26, py0 + sy * 26);
        ctx.lineTo(px0 + sx * 14, py0 + sy * 26);
        ctx.lineTo(px0 + sx * 26, py0 + sy * 14);
        ctx.closePath();
        ctx.fillStyle = 'rgba(176,138,46,.55)';
        ctx.fill();
      }
      ctx.restore();
    })();
    ctx.textAlign = 'center'; ctx.direction = 'rtl';
    ctx.fillStyle = '#0B4A3A'; ctx.font = '800 42px ' + FH;
    ctx.fillText('حديث نبوي', W / 2, 152);
    ctx.strokeStyle = 'rgba(176,138,46,.55)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(W / 2 - 150, 192); ctx.lineTo(W / 2 - 26, 192); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(W / 2 + 26, 192); ctx.lineTo(W / 2 + 150, 192); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(W / 2, 184); ctx.lineTo(W / 2 + 9, 192); ctx.lineTo(W / 2, 200); ctx.lineTo(W / 2 - 9, 192); ctx.closePath();
    ctx.fillStyle = '#B08A2E'; ctx.fill();
    var body = String(h.text || ''), maxW = W - 200, fs = 46, lines = [], guard = 0;
    while (guard++ < 30) {
      ctx.font = '700 ' + fs + 'px ' + FQ;
      lines = []; var cur = '', ws = body.split(/\s+/).filter(function (x) { return x; });
      for (var i = 0; i < ws.length; i++) {
        var t = cur ? cur + ' ' + ws[i] : ws[i];
        if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = ws[i]; } else cur = t;
      }
      if (cur) lines.push(cur);
      if (lines.length * Math.round(fs * 1.9) <= 720 || fs <= 26) break;
      fs -= 2;
    }
    var by = H - 300;
    var lh = Math.round(fs * 1.9), totalH = lines.length * lh;
    var top0 = 250, bot0 = by - 40;
    var y0 = top0 + Math.max(0, (bot0 - top0 - totalH) / 2) + Math.round(fs * 0.78);
    ctx.font = '700 ' + fs + 'px ' + FQ; ctx.fillStyle = '#14231D';
    for (var L = 0; L < lines.length; L++) ctx.fillText(lines[L], W / 2, y0 + L * lh);
    ctx.strokeStyle = 'rgba(176,138,46,.45)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(W / 2 - 120, by); ctx.lineTo(W / 2 + 120, by); ctx.stroke();
    var ref = String(h.ref || '').replace(/\s+/g, ' ').trim();
    if (ref) {
      var rfs = 32, maxRW = W - 240;
      ctx.font = '700 ' + rfs + 'px ' + FH;
      while (rfs > 22 && ctx.measureText(ref).width > maxRW) { rfs -= 2; ctx.font = '700 ' + rfs + 'px ' + FH; }
      if (ctx.measureText(ref).width > maxRW) {
        var cut = ref;
        while (cut.length > 12 && ctx.measureText(cut + '…').width > maxRW) cut = cut.slice(0, cut.length - 2);
        ref = cut + '…';
      }
      ctx.fillStyle = '#8A6A1E';
      ctx.fillText(ref, W / 2, by + 60);
    }
    var gr = String(h.grade || '').split(' · ')[0];
    if (gr) {
      /* v20.26: الدرجة الطويلة كانت بتطلع بره الحدود وتلزق في الحرفين.
         بنقصّها بنقط لحد ما تدخل جوه البطاقة. */
      ctx.font = '700 30px ' + FH;
      var gtxt = gr, gmax = W - 240, gfs = 30;
      while (ctx.measureText(gtxt).width > gmax && gfs > 22) { gfs -= 2; ctx.font = '700 ' + gfs + 'px ' + FH; }
      while (ctx.measureText(gtxt).width > gmax && gtxt.length > 10) gtxt = gtxt.slice(0, gtxt.length - 2);
      if (gtxt !== gr) gtxt = gtxt.replace(/[\s·.،]+$/, '') + '…';
      var tw = ctx.measureText(gtxt).width + 56;
      ctx.fillStyle = 'rgba(176,138,46,.14)';
      v14rr(ctx, W / 2 - tw / 2, by + 96, tw, 60, 30); ctx.fill();
      ctx.strokeStyle = 'rgba(176,138,46,.55)'; ctx.lineWidth = 2;
      v14rr(ctx, W / 2 - tw / 2, by + 96, tw, 60, 30); ctx.stroke();
      ctx.fillStyle = '#0B4A3A'; ctx.fillText(gtxt, W / 2, by + 138);
    }
    ctx.fillStyle = 'rgba(30,42,34,.45)'; ctx.font = '600 26px ' + FH;
    ctx.fillText('Sakinah · من هدي النبي ﷺ', W / 2, H - 96);
    try { return cv.toDataURL('image/png'); } catch (e) { return ''; }
  }
  shareHadith = function (no) { V16API.shareSheet('hadith', 0, 0, no || 0); };
  pgShare = function () {
    var p = curPage(), arr = pageAyahs(p);
    var a = (S.sel && S.sel.p === p) ? S.sel.a : (arr.length ? arr[0][1] : 0);
    if (!a) {
      var out = pageText(p) + '\n— المصحف، صفحة ' + p + '\n\nمن تطبيق Sakinah', n = native();
      if (n && n.shareText) { try { n.shareText(out); return; } catch (e) {} }
      copyText(out); return;
    }
    V16API.shareSheet('ayah', p, a);
  };

  /* ---- 4) معاينة صوت الأذان ---- */
  V16API.adhanTry = function () {
    var n = native();
    if (!n || !n.adhanPreview) { toast('المعاينة متاحة داخل التطبيق فقط'); return; }
    var ok = false;
    try { ok = !!n.adhanPreview(); } catch (e) { ok = false; }
    toast(ok ? 'يعمل الآن. اسمع الأذان المختار' : 'تعذّر تشغيل الصوت على الجهاز');
  };
  V16API.adhanStopPreview = function () {
    var n = native(); if (n && n.adhanPreviewStop) { try { n.adhanPreviewStop(); } catch (e) {} }
  };

  /* ---- 5) المكتبة: عدّادات وباجينيشن ---- */
  BK.lim = 24;
  function bkCounts() {
    var o = {}, L = window.BOOKS || [];
    for (var i = 0; i < L.length; i++) o[L[i].c] = (o[L[i].c] || 0) + 1;
    return o;
  }
  function bkFiltered() {
    var L = window.BOOKS || [], q = bkNorm(BK.q || ''), out = [];
    for (var i = 0; i < L.length; i++) {
      var b = L[i];
      if (BK.cat !== 'الكل' && b.c !== BK.cat) continue;
      if (q && bkNorm(b.t + ' ' + b.a + ' ' + b.c).indexOf(q) < 0) continue;
      out.push(b);
    }
    return out;
  }
  bkGrid = function () {
    var L = bkFiltered(), lim = BK.lim || 24, h = '';
    if (!L.length) return '<div class="bk-empty"><div class="bk-emi">❏</div><b>لا يوجد كتاب بهذا الاسم</b><em>جرّب كلمة أخرى أو اختر «الكل»</em></div>';
    for (var i = 0; i < Math.min(L.length, lim); i++) {
      var b = L[i], st = bstate(b.id), dl = !!st.dl, busy = bkBusy(b.id), part = st.part || 0, err = !!BKERR[b.id];
      var lbl = dl ? 'فتح الكتاب' : (busy ? '…' : (err ? 'إعادة المحاولة' : (part > 20000 ? 'استكمال' : 'تحميل')));
      h += '<div class="bcard">' +
        '<div class="bc-top"><span class="bc-cat">' + esc(b.c) + '</span><span class="bc-sz">' + (b.ext ? 'مطبوعة' : bsize(b.s) + ' م.ب') + '</span></div>' +
        '<div class="bc-t">' + esc(b.t) + '</div>' +
        '<div class="bc-a"><button class="bc-au" onclick="App.bkAuthor(\'' + b.id + '\')">' + esc(b.a) + '</button> <button class="bc-dots" onclick="App.sharhOpen(\'' + b.id + '\')">⋮ الشروح</button></div>' +
        (b.scan ? '<div class="bc-scan-row"><span class="bc-scan">مصوّرة · بدون بحث</span></div>' : '') +
        (b.ext
          ? '<button class="bc-btn" onclick="App.bookOpen(\'' + b.id + '\')">صفحة الناشر</button>'
          : '<button class="bc-btn' + (dl ? ' on' : '') + '" id="bc_' + b.id + '" onclick="App.bookAct(\'' + b.id + '\')">' +
            (dl ? 'فتح الكتاب' : '<i id="bp_' + b.id + '">' + lbl + '</i>') + '</button>') +
        (busy ? '<button class="bc-x" onclick="App.bookCancel(\'' + b.id + '\')">إلغاء التنزيل</button>' : '') +
        (err && !busy && !dl ? '<div class="bc-err">تعذّر تنزيل الكتاب. جرّب تاني بالضغط على الزر.</div>' : '') +
        '</div>';
    }
    if (L.length > lim) h += '<button class="bk-more" onclick="App.bookMore()">عرض المزيد · باقي ' + ar(L.length - lim) + ' كتاب</button>';
    return h;
  };
  renderBooks = function () {
    if (lzStatus('books') !== 'ok') { $('#main').innerHTML = lzCard('books'); return; }
    var cats = bkCats(), cnt = bkCounts(), total = 0, h = '', kk;
    for (kk in cnt) if (cnt.hasOwnProperty(kk)) total += cnt[kk];  /* نفس الرقم اللي بيتقسم على الأقسام */
    h += '<div class="screen"><div class="card bk-head"><div class="card-head"><h2>المكتبة</h2><span class="chip-count">' + ar(total) + ' كتاب</span></div>' +
      '<div class="muted">كتب تُنزَّل مرة واحدة وتُفتح بدون إنترنت. الكتب المصوّرة لا يمكن البحث داخل صفحاتها.</div>' +
      '<input id="bkq" class="tin bk-q" placeholder="ابحث باسم الكتاب أو المؤلف" value="' + esc(BK.q) + '" oninput="App.bookQ(this.value)">' +
      '<div class="bk-cats">';
    h += '<button class="chip' + (BK.cat === 'الكل' ? ' on' : '') + '" onclick="App.bookCat(\'الكل\')">الكل <b>' + ar(total) + '</b></button>';
    for (var i = 0; i < cats.length; i++) {
      if (cats[i] === 'الكل') continue;
      h += '<button class="chip' + (BK.cat === cats[i] ? ' on' : '') + '" onclick="App.bookCat(\'' + esc(cats[i]) + '\')">' + esc(cats[i]) + ' <b>' + ar(cnt[cats[i]] || 0) + '</b></button>';
    }
    /* v20.26: أقسام العلماء — كل عالم له رفّ باسمه، مش اسم على كارت وسط ٤٠٩ كتب */
    var sch = bkScholars();
    if (sch.length) {
      h += '<div class="bk-sch"><div class="bk-sch-lbl">أقسام العلماء</div><div class="chips bk-sch-row">';
      for (var si = 0; si < sch.length; si++) {
        var on = (BK.q === sch[si].a && BK.cat === 'الكل');
        h += '<button class="chip' + (on ? ' on' : '') + '" onclick="App.bkScholar(' + si + ')">' + esc(sch[si].a) + ' <b>' + ar(sch[si].n) + '</b></button>';
      }
      h += '</div></div>';
    }
    h += '</div></div><div class="bk-grid" id="bkgrid">' + bkGrid() + '</div></div>';
    $('#main').innerHTML = h;
  };
  V16API.bookMore = function () { BK.lim = (BK.lim || 24) + 36; var g = document.getElementById('bkgrid'); if (g) g.innerHTML = bkGrid(); };
  V16API.bookQ = function (v) { BK.q = v; BK.lim = 24; var g = document.getElementById('bkgrid'); if (g) g.innerHTML = bkGrid(); };
  /* v20.26: الضغط على اسم المؤلف يفلتر على كتبه. قبل كده الاسم كان سطر نص بس،
     ومفيش طريقة تشوف كل كتب عالم واحد غير إنك تكتب اسمه بنفسك. */
  V16API.bkAuthor = function (id) {
    var L = window.BOOKS || [], b = null, i;
    for (i = 0; i < L.length; i++) if (String(L[i].id) === String(id)) { b = L[i]; break; }
    if (!b || !b.a) return;
    BK.q = b.a; BK.cat = 'الكل'; BK.lim = 24;
    renderBooks();
    try { var m = document.getElementById('main'); if (m) m.scrollTop = 0; } catch (e) {}
  };
  V16API.bookCat = function (c) { BK.cat = c; BK.lim = 24; renderBooks(); };
  /* v20.26: كتاب مطبوع — بنفتح صفحة الناشر بدل ما ننزّل ملف مش موجود */
  V16API.bookOpen = function (id) {
    var b = bookById(id);
    if (!b || !b.u) return;
    try { if (window.Android && Android.openUrl) { Android.openUrl(b.u); return; } } catch (e) {}
    try { window.open(b.u, '_blank'); } catch (e) {}
  };
  /* العلماء اللي ليهم ٣ كتب أو أكتر، الأغزر الأول. الترتيب ثابت لأن BOOKS ثابتة. */
  function bkScholars() {
    var L = window.BOOKS || [], cnt = {}, i, out = [], seen = {};
    for (i = 0; i < L.length; i++) { var a = L[i].a; if (a) cnt[a] = (cnt[a] || 0) + 1; }
    /* الأسماء اللي المستخدم طلبها بالاسم بتظهر دايمًا في الأول، حتى لو كتبها قليلة.
       والباقي بالأغزر. ومش بنحط أقسام مش أشخاص (قسم المحتوى، مجموعة من المؤلفين). */
    var PIN = ['علاء حامد', 'محمد بن صالح العثيمين', 'عبد العزيز بن باز', 'صالح بن فوزان الفوزان',
      'عبد الرحمن بن ناصر السعدي', 'ابن القيم', 'محمد بن عبد الوهاب'];
    for (i = 0; i < PIN.length; i++) {
      if (cnt[PIN[i]] && !seen[PIN[i]]) { out.push({ a: PIN[i], n: cnt[PIN[i]] }); seen[PIN[i]] = 1; }
    }
    var rest = [];
    for (var k in cnt) if (cnt.hasOwnProperty(k) && cnt[k] >= 3 && !seen[k]) {
      if (/قسم|مجموعة|الفريق|فريق/.test(k)) continue;
      rest.push({ a: k, n: cnt[k] });
    }
    rest.sort(function (x, y) { return (y.n - x.n) || (x.a < y.a ? -1 : 1); });
    return out.concat(rest).slice(0, 18);
  }
  V16API.bkScholar = function (i) {
    var sch = bkScholars();
    if (!sch[i]) return;
    BK.q = sch[i].a; BK.cat = 'الكل'; BK.lim = 24;
    renderBooks();
    try { var m = document.getElementById('main'); if (m) m.scrollTop = 0; } catch (e) {}
  };

  /* ---- 6) تشغيل ---- */
  V16API.initV16 = function () {
    try { v16counts(); } catch (e) {}
    try {
      document.addEventListener('visibilitychange', function () { if (document.hidden) v16pos(); });
      window.addEventListener('pagehide', v16pos);
    } catch (e) {}
    try { if (document.fonts && document.fonts.load) document.fonts.load('700 46px "Amiri Quran"'); } catch (e) {}
  };


  /* ================= v16b: محاسبة الصلاة ودفتر الأسباب ================= */
  var V16B = {};
  var ADVICE = [
    { t: 'متبعدش عن ربنا', d: 'الصلاة ليست عبئًا. هي خمس دقائق تعيدك إلى من يحبك أكثر من أي أحد.' },
    { t: 'متبعدش عن ربنا', d: 'قول لنفسك: هقوم أصلي بعد خمس دقايق بالظبط — وبس. البداية أهم من الكمال.' },
    { t: 'متبعدش عن ربنا', d: 'ما يشغلك لن يفوتك، أما الصلاة فهي التي تفوت. خمس دقائق وتعود أقوى.' },
    { t: 'متبعدش عن ربنا', d: 'ابدأ بالوضوء. الوضوء وحده يفتح النفس ويعيدك إلى الهدوء.' },
    { t: 'متبعدش عن ربنا', d: 'ركعتين بخشوع أحسن من يوم كامل من غير ذكر. متستصغرش الخطوة الصغيرة.' },
    { t: 'متبعدش عن ربنا', d: 'الله يسمعك قبل أن تتكلم. قم وناجِه ولو بكلمة واحدة.' },
    { t: 'متبعدش عن ربنا', d: 'كل ما تحس إنك بعدت، ارجع من غير ما تلوم نفسك — الرجوع نفسه عبادة.' }
  ];
  var FIXES = [
    { k: ['شغل', 'عمل', 'اجتماع', 'مشروع', 'مذاكرة', 'امتحان', 'دراسة'], f: 'اعتبر وقت الصلاة موعدًا لا يؤجَّل، واترك ١٠ دقائق قبله.' },
    { k: ['نوم', 'نمت', 'صحيت', 'غفوة', 'سهر'], f: 'نم قبل الحادية عشرة، وضع المنبّه بعيدًا عن السرير. سترى الفرق في الفجر.' },
    { k: ['مواصلات', 'طريق', 'سفر', 'مشوار', 'أتوبيس', 'عربية', 'تاكسي'], f: 'صلّي في أي مكان: التطبيق فيه القبلة والمواقيت، واحمل معك سجادة صغيرة.' },
    { k: ['أصحاب', 'صحابي', 'خروج', 'قعدة', 'قهوة', 'مطعم'], f: 'قل لأصحابك: «خمس دقائق وأعود». من يحترمك سينتظرك.' },
    { k: ['تليفون', 'موبايل', 'سوشيال', 'فيس', 'تيك', 'يوتيوب', 'انستجرام', 'لعبة', 'جيم'], f: 'اترك الهاتف في غرفة أخرى وقت الصلاة. هذا أنفع حل جرّبه الناس.' },
    { k: ['كسل', 'تعب', 'ملل', 'مزاج', 'زهقت', 'إحباط', 'ضغط'], f: 'ابدأ بالوضوء فقط. لا تفكّر في الصلاة كلها، فكّر في الخطوة التالية.' },
    { k: ['نسيت', 'نسيان', 'مفتكرتش'], f: 'فعّل تنبيه «استعد للصلاة» قبل الأذان بعشر دقايق، والموبايل هيفكّرك بدالك.' }
  ];
  function missLog() { return loadJSON('missLog', []) || []; }
  function saveMissLog(a) { store('missLog', JSON.stringify((a || []).slice(-400))); }
  function fixFor(reason) {
    var r = String(reason || '');
    for (var i = 0; i < FIXES.length; i++) {
      for (var j = 0; j < FIXES[i].k.length; j++) if (r.indexOf(FIXES[i].k[j]) >= 0) return FIXES[i];
    }
    return { k: [], f: 'اربط الصلاة بعادة ثابتة في يومك، مثل ما بعد القهوة أو قبل فتح الهاتف.' };
  }
  function topReasons(n) {
    var L = missLog(), map = {}, i;
    for (i = 0; i < L.length; i++) {
      var f = fixFor(L[i].r), key = f.f;
      if (!map[key]) map[key] = { f: f, c: 0, sample: L[i].r };
      map[key].c++;
    }
    var arr = [];
    for (var k in map) arr.push(map[k]);
    arr.sort(function (a, b) { return b.c - a.c; });
    return arr.slice(0, n || 3);
  }
  function v16missCount() {
    var L = missLog(), c = 0;
    for (var i = 0; i < L.length; i++) if (!L[i].q) c++;
    return c;
  }
  V16B.askNo = function () {
    var d = document.querySelector('.ask-screen');
    if (!d) return;
    var pi = parseInt(d.getAttribute('data-pi') || '2', 10) || 2;
    var nm = d.getAttribute('data-nm') || NAMES[pi] || 'الصلاة';
    var w = d.querySelector('.ask-wrap');
    if (!w) return;
    w.innerHTML = '<div class="ask-ring soft">♡</div>' +
      '<div class="ask-kicker">ليس عتابًا، بل لنفهم</div>' +
      '<h1 class="ask-q">ما الذي شغلك عن <b>' + esc(nm) + '</b>؟</h1>' +
      '<p class="ask-sub">اكتبه كما هو، وسيُحفظ لتتذكره.</p>' +
      '<textarea id="missWhy" class="ask-ta" rows="3" placeholder="مثال: كنت في الشغل ونسيت الوقت"></textarea>' +
      '<div class="ask-btns"><button class="ask-yes" onclick="App.missSave()">احفظ</button>' +
      '<button class="ask-later" onclick="App.askBack()">رجوع</button></div>' +
      '<button class="ask-x" onclick="App.askClose()">إغلاق</button>';
    try { var t = document.getElementById('missWhy'); if (t) t.focus(); } catch (e) {}
  };
  V16B.askBack = function () {
    var d = document.querySelector('.ask-screen');
    if (d) renderAskScreen({ pi: d.getAttribute('data-pi') || '2', pn: d.getAttribute('data-nm') || '' });
  };
  V16B.missSave = function () {
    var d = document.querySelector('.ask-screen');
    var pi = parseInt((d && d.getAttribute('data-pi')) || '2', 10) || 2;
    var nm = (d && d.getAttribute('data-nm')) || NAMES[pi] || 'الصلاة';
    var el = document.getElementById('missWhy');
    var r = el ? String(el.value || '').trim() : '';
    if (!r) r = 'من غير سبب مكتوب';
    var L = missLog();
    L.push({ d: dayKey(), p: pi, n: nm, r: r, t: Date.now(), q: 0 });
    saveMissLog(L);
    buzz(12);
    var a = ADVICE[L.length % ADVICE.length];
    var w = d && d.querySelector('.ask-wrap');
    if (w) {
      w.innerHTML = '<div class="ask-ring warm">♡</div>' +
        '<h1 class="ask-q">' + esc(a.t) + '</h1>' +
        '<p class="ask-sub">' + esc(a.d) + '</p>' +
        '<div class="ask-btns"><button class="ask-yes" onclick="App.askClose()">هقوم أصلي</button>' +
        '<button class="ask-later" onclick="App.missBook()">دفتر الأسباب</button></div>';
    }
  };
  V16B.missBook = function () {
    var d = document.querySelector('.ask-screen'); if (d) d.remove();
    try { var n = native(); if (n && n.askClose) n.askClose(); } catch (e) {}
    S.screen = 'missbook';
    render();
  };
  V16B.missDone = function (i) {
    var L = missLog();
    if (L[i]) { L[i].q = 1; saveMissLog(L); buzz(10); toast('تقبّل الله. أُزيلت من الفوائت'); render(); }
  };
  V16B.missDel = function (i) {
    var L = missLog();
    if (L[i]) { L.splice(i, 1); saveMissLog(L); render(); }
  };
  function missCard() {
    var c = v16missCount(), L = missLog().length;
    if (!L) return '';
    return '<div class="card missc"><div class="card-head"><h2>دفتر الأسباب</h2><span class="chip-count">' + ar(L) + ' تسجيل</span></div>' +
      '<div class="muted">' + (c ? 'عندك ' + ar(c) + ' صلاة مسجّلة كفائتة. يمكنك قضاؤها أو الرجوع إلى الأسباب.' : 'كل الصلوات المسجّلة اتقضت. الحمد لله.') + '</div>' +
      '<button class="btn btn-primary" style="margin-top:10px" onclick="App.missBook()">افتح الدفتر</button></div>';
  }
  lastPageCard = function () {
    var lp = parseInt(load('lastPage', '0'), 10) || 0;
    var r = '';
    if (lp) {
      r = '<div class="card resume"><div class="card-head"><h2>كمّل من حيث وقفت</h2><span class="chip-count">صفحة ' + ar(lp) + '</span></div>' +
        '<div class="muted">تُحفظ آخر صفحة فتحتها تلقائيًا، فلا تحتاج إلى حفظ شيء.</div>' +
        '<button class="btn btn-primary" style="margin-top:10px" onclick="App.resume()">افتح صفحة ' + ar(lp) + '</button></div>';
    }
    return r + missCard();
  };
  var _renderHomeB = renderHome;
  renderHome = function () {
    _renderHomeB();
    try {
      var m = $('#main .screen'); if (!m) return;
      var c = lastPageCard(); if (!c) return;
      var d = document.createElement('div'); d.innerHTML = c;
      var add = [], i;
      for (i = 0; i < d.children.length; i++) add.push(d.children[i]);
      var ref = m.children[1] || null;
      for (i = 0; i < add.length; i++) m.insertBefore(add[i], ref);
    } catch (e) {}
  };
  function arDate(k) {
    var t = String(k || '');
    if (t === dayKey()) return 'اليوم';
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
    if (!m) return t;
    var mo = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    return ar(parseInt(m[3], 10)) + ' ' + (mo[parseInt(m[2], 10) - 1] || '');
  }
  function renderMissBook() {
    var L = missLog(), top = topReasons(3), h = '';
    var open = 0, i;
    for (i = 0; i < L.length; i++) if (!L[i].q) open++;
    h += '<div class="screen"><div class="card"><div class="card-head"><h2>دفتر الأسباب</h2><span class="chip-count">' + ar(open) + ' فايتة</span></div>' +
      '<div class="muted">تُحفظ هنا كل صلاة سجّلت فيها «لا» مع سببها. لا عتاب، وإنما لنجد الحل معًا.</div></div>';
    if (top.length) {
      h += '<div class="card"><div class="card-head"><h2>أكثر ما شغلك</h2><span class="chip-count">' + ar(L.length) + ' تسجيل</span></div>';
      for (i = 0; i < top.length; i++) {
        h += '<div class="fixrow"><div class="fixn">' + ar(top[i].c) + '×</div><div class="fixt">' +
          '<b>' + esc(String(top[i].sample).slice(0, 70)) + '</b><em>' + esc(top[i].f.f) + '</em></div></div>';
      }
      h += '</div>';
    }
    if (!L.length) {
      h += '<div class="bk-empty"><div class="bk-emi">♡</div><b>الدفتر فارغ</b><em>عند تسجيل «لا» في سؤال الصلاة يظهر السبب هنا.</em></div>';
    } else {
      h += '<div class="card"><div class="card-head"><h2>التسجيلات</h2></div>';
      for (i = L.length - 1; i >= 0 && i >= L.length - 40; i--) {
        var x = L[i];
        h += '<div class="missrow' + (x.q ? ' done' : '') + '">' +
          '<div class="msr-top"><span class="msr-p">' + esc(x.n || NAMES[x.p] || '') + '</span>' +
          '<span class="msr-d">' + esc(arDate(x.d)) + '</span></div>' +
          '<div class="msr-r">' + esc(x.r) + '</div>' +
          '<div class="msr-b">' + (x.q ? '<span class="msr-ok">اتقضت ✓</span>' :
            '<button class="msr-btn" onclick="App.missDone(' + i + ')">قضيتها</button>') +
          '<button class="msr-x" onclick="App.missDel(' + i + ')">حذف</button></div></div>';
      }
      h += '</div>';
    }
    h += '</div>';
    $('#main').innerHTML = h;
  }
  var _render2 = render;
  render = function () {
    if (S.screen === 'missbook') { renderNav(); applyTheme(); renderMissBook(); var m0 = $('#main'); if (m0) m0.scrollTop = 0; afterRender(); return; }
    _render2();
  };
  renderAskScreen = function (qo) {
    var pi = parseInt((qo && qo.pi) || '2', 10); if (isNaN(pi)) pi = 2;
    var nm = (qo && qo.pn) || NAMES[pi] || 'الظهر';
    var old = document.querySelector('.ask-screen'); if (old) old.remove();
    var d = document.createElement('div');
    d.className = 'ask-screen';
    d.setAttribute('data-pi', String(pi));
    d.setAttribute('data-nm', nm);
    d.innerHTML =
      '<div class="ask-wrap">' +
      '<div class="ask-ring">✓</div>' +
      '<div class="ask-kicker">وقت صلاة ' + esc(nm) + '</div>' +
      '<h1 class="ask-q">صلّيت <b>' + esc(nm) + '</b>؟</h1>' +
      '<p class="ask-sub">لو صليت هفتح لك أذكار ما بعد الصلاة على طول.</p>' +
      '<div class="ask-btns">' +
      '<button class="ask-yes" onclick="App.askYes()">صليت ✓</button>' +
      '<button class="ask-no" onclick="App.askNo()">لا</button>' +
      '</div>' +
      '<button class="ask-later" onclick="App.askLater()">لاحقًا</button>' +
      '<button class="ask-x" onclick="App.askClose()">إغلاق</button>' +
      '</div>';
    document.body.appendChild(d);
    setTimeout(function () { d.classList.add('in'); }, 40);
    try { document.body.classList.add('adhan-mode'); } catch (e) {}
  };
  function storyCardImage(p, a) {
    var o = ayObj(p, a); if (!o) return '';
    var W = 1080, H = 1920;
    var cv = document.createElement('canvas'), ctx = cv.getContext('2d');
    cv.width = W; cv.height = H;
    var FQ = '"Amiri Quran","Amiri","Noto Naskh Arabic",serif', FH = '"Cairo","El Messiri",sans-serif';
    var bg = ctx.createLinearGradient(0, 0, W * 0.4, H);
    bg.addColorStop(0, '#0E5744'); bg.addColorStop(0.5, '#0B4A3A'); bg.addColorStop(1, '#06322A');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    v14pat(ctx, W, H, 'rgba(227,197,117,.10)');
    var gl = ctx.createRadialGradient(W / 2, 200, 60, W / 2, 200, 900);
    gl.addColorStop(0, 'rgba(227,197,117,.18)'); gl.addColorStop(1, 'rgba(227,197,117,0)');
    ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H);
    var pg = ctx.createLinearGradient(0, 0, 0, H);
    pg.addColorStop(0, '#FFFDF7'); pg.addColorStop(0.55, '#FBF4E4'); pg.addColorStop(1, '#F3E6CA');
    ctx.fillStyle = pg; v14rr(ctx, 58, 300, W - 116, H - 700, 30); ctx.fill();
    ctx.strokeStyle = 'rgba(227,197,117,.95)'; ctx.lineWidth = 5; v14rr(ctx, 26, 268, W - 52, H - 636, 34); ctx.stroke();
    ctx.textAlign = 'center'; ctx.direction = 'rtl';
    ctx.fillStyle = '#E3C575'; ctx.font = '800 44px ' + FH;
    ctx.fillText(sName(o[0]) + ' · آية ' + ar(o[1]), W / 2, 210);
    var txt = String(o[2] || ''), maxW = W - 220, fs = 56, lines = [], guard = 0;
    while (guard++ < 30) {
      ctx.font = '700 ' + fs + 'px ' + FQ;
      lines = []; var cur = '', ws = txt.split(/\s+/).filter(function (x) { return x; });
      for (var i = 0; i < ws.length; i++) {
        var t = cur ? cur + ' ' + ws[i] : ws[i];
        if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = ws[i]; } else cur = t;
      }
      if (cur) lines.push(cur);
      if (lines.length * Math.round(fs * 1.85) <= 900 || fs <= 28) break;
      fs -= 2;
    }
    var lh = Math.round(fs * 1.85), totalH = lines.length * lh, y0 = 300 + ((H - 700) - totalH) / 2 + lh * 0.7;
    ctx.font = '700 ' + fs + 'px ' + FQ; ctx.fillStyle = '#14231D';
    for (var L = 0; L < lines.length; L++) ctx.fillText(lines[L], W / 2, y0 + L * lh);
    ctx.fillStyle = 'rgba(227,197,117,.92)'; ctx.font = '800 34px ' + FH;
    ctx.fillText('Sakinah', W / 2, H - 150);
    ctx.fillStyle = 'rgba(227,197,117,.5)'; ctx.font = '600 24px ' + FH;
    ctx.fillText('المصحف الشريف', W / 2, H - 106);
    try { return cv.toDataURL('image/png'); } catch (e) { return ''; }
  }
  V16B.shareStory = function (p, a) {
    var url = storyCardImage(p, a), n = native();
    if (!url) { toast('تعذّر تجهيز الستوري'); return; }
    if (n && n.shareImage) { try { n.shareImage(url, 'story-' + p + '-' + a); toast('جاري تجهيز ستوري ٩:١٦'); return; } catch (e) {} }
    v16preview(url);
  };

  /* ================= v16.1 ================= */
  var V161 = {};
  V161.weekShare = function () {
    var w = weekModel(), sp = 0, ad = 0, wdDays = 0, perf = 0, i;
    for (i = 0; i < w.length; i++) {
      sp += w[i].pr; ad += w[i].ad;
      if (w[i].wd > 0) wdDays++;
      if (w[i].pr >= 5) perf++;
    }
    var adSt = streakOf(function (k) {
      for (var ci = 0; ci < DATA.length; ci++) { var g = loadJSON('prog_' + ci, null); if (g && g.d === k && g.i >= DATA[ci].items.length) return true; }
      return false;
    });
    var W = 1080, H = 1350, cv = document.createElement('canvas'), ctx = cv.getContext('2d');
    cv.width = W; cv.height = H;
    var FH = '"Cairo","El Messiri",sans-serif';
    var bg = ctx.createLinearGradient(0, 0, W * 0.4, H);
    bg.addColorStop(0, '#0E5744'); bg.addColorStop(0.55, '#0B4A3A'); bg.addColorStop(1, '#06322A');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    v14pat(ctx, W, H, 'rgba(227,197,117,.10)');
    var gl = ctx.createRadialGradient(W / 2, 60, 40, W / 2, 60, 820);
    gl.addColorStop(0, 'rgba(227,197,117,.18)'); gl.addColorStop(1, 'rgba(227,197,117,0)');
    ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H);
    ctx.textAlign = 'center'; ctx.direction = 'rtl';
    ctx.fillStyle = '#E3C575'; ctx.font = '800 62px ' + FH;
    ctx.fillText('تقرير الأسبوع', W / 2, 140);
    ctx.fillStyle = 'rgba(255,253,247,.62)'; ctx.font = '600 30px ' + FH;
    ctx.fillText('آخر ٧ أيام', W / 2, 196);
    var pg = ctx.createLinearGradient(0, 240, 0, 1000);
    pg.addColorStop(0, '#FFFDF7'); pg.addColorStop(1, '#F6EBD4');
    ctx.fillStyle = pg; v14rr(ctx, 60, 240, W - 120, 760, 34); ctx.fill();
    ctx.strokeStyle = 'rgba(227,197,117,.85)'; ctx.lineWidth = 4; v14rr(ctx, 60, 240, W - 120, 760, 34); ctx.stroke();
    var bx = 60, bw = W - 120, cw = bw / 7, base = 900, maxH = 250;
    for (i = 0; i < w.length; i++) {
      var x = bx + i * cw, hgt = Math.max(10, Math.round(w[i].pr / 5 * maxH));
      var g2 = ctx.createLinearGradient(0, base - hgt, 0, base);
      g2.addColorStop(0, '#E3C575'); g2.addColorStop(1, '#C9A244');
      ctx.fillStyle = g2; v14rr(ctx, x + cw * 0.26, base - hgt, cw * 0.48, hgt, 12); ctx.fill();
      ctx.fillStyle = '#4A5B54'; ctx.font = '700 27px ' + FH;
      ctx.fillText(w[i].n, x + cw / 2, base + 42);
      ctx.fillStyle = '#0B4A3A'; ctx.font = '800 23px ' + FH;
      ctx.fillText(ar(w[i].pr), x + cw / 2, base - hgt - 16);
    }
    ctx.strokeStyle = 'rgba(20,35,29,.14)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(bx + 10, base + 2); ctx.lineTo(bx + bw - 10, base + 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(20,35,29,.10)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(bx + 40, 578); ctx.lineTo(bx + bw - 40, 578); ctx.stroke();
    var rows = [
      ['صلوات سجّلتها', ar(sp) + ' من ٣٥'],
      ['أيام بخمس صلوات', ar(perf) + ' من ٧'],
      ['سلسلة الأذكار', ar(adSt) + ' يوم'],
      ['أيام ورد القرآن', ar(wdDays) + ' من ٧']
    ];
    for (i = 0; i < rows.length; i++) {
      var ry = 330 + i * 66;
      ctx.textAlign = 'right'; ctx.fillStyle = '#14231D'; ctx.font = '700 33px ' + FH;
      ctx.fillText(rows[i][0], W - 130, ry);
      ctx.textAlign = 'left'; ctx.fillStyle = '#0B4A3A'; ctx.font = '800 33px ' + FH;
      ctx.fillText(rows[i][1], 130, ry);
    }
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(255,253,247,.85)'; ctx.font = '700 34px ' + FH;
    ctx.fillText(perf >= 6 ? 'أسبوع ممتاز، ثبّتك الله.' : perf >= 3 ? 'جيد، حاول تزيد يومًا هذا الأسبوع.' : 'كل يوم خطوة، وابدأ من الغد.', W / 2, 1090);
    ctx.fillStyle = 'rgba(227,197,117,.92)'; ctx.font = '800 34px ' + FH;
    ctx.fillText('Sakinah', W / 2, H - 120);
    var url = '';
    try { url = cv.toDataURL('image/png'); } catch (e) { url = ''; }
    if (!url) { toast('تعذّر تجهيز الصورة'); return; }
    var n = native();
    if (n && n.shareImage) { try { n.shareImage(url, 'weekly-report'); toast('جاري تجهيز التقرير'); return; } catch (e) {} }
    v16preview(url);
  };

  /* ================= v17: مشاركة فيديو بتوقيت الكلمات ================= */
  var V17 = {};
  /* خط كارت الآيات مدموج في الملف نفسه عشان يتضمن نفس الشكل على أي جهاز */
  var V17FONT = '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';
  window.__qcard = 0;
  (function () {
    try {
      var bin = atob(V17FONT), u8 = new Uint8Array(bin.length), i;
      for (i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      var ff = new FontFace('QuranCard', u8.buffer, { weight: '400 700' });
      ff.load().then(function (f) { try { document.fonts.add(f); } catch (e) {} window.__qcard = 1; })
        .catch(function () { window.__qcard = -1; });
    } catch (e) { window.__qcard = -1; }
  })();
  var SYV = { W: 1080, H: 1920, font: '"QuranCard","Quran Naskh","Amiri Quran","Amiri",serif', head: '"Cairo","El Messiri",sans-serif' };

  var V17_INK = {};
  function v17ink(word, size) {
    var key = size + '|' + word;
    if (V17_INK[key] !== undefined) return V17_INK[key];
    var out = null;
    try {
      var c = document.createElement('canvas');
      var baseX = Math.ceil(size * 1.2), baseY = Math.ceil(size * 1.8);
      c.width = Math.ceil(size * (word.length + 3) * 1.4); c.height = Math.ceil(size * 3);
      var x = c.getContext('2d');
      x.font = '700 ' + size + 'px ' + SYV.font;
      x.textBaseline = 'alphabetic';
      x.fillStyle = '#000';
      x.fillText(word, baseX, baseY);
      var d = x.getImageData(0, 0, c.width, c.height).data;
      var top = -1, bot = -1, left = -1, right = -1, yy, xx, al;
      for (yy = 0; yy < c.height; yy++) {
        for (xx = 0; xx < c.width; xx++) {
          al = d[(yy * c.width + xx) * 4 + 3];
          if (al > 10) {
            if (top < 0) top = yy;
            bot = yy;
            if (left < 0 || xx < left) left = xx;
            if (xx > right) right = xx;
          }
        }
      }
      if (top >= 0) out = { up: baseY - top, dn: bot - baseY, lf: baseX - left, rt: right - baseX };
    } catch (e) { out = null; }
    V17_INK[key] = out;
    return out;
  }

  var V17_MARK = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u08F0-\u08F2]/g;
  function v17real(t) {
    var q = String(t).replace(V17_MARK, '').replace(/[^\u0621-\u064A\u0671-\u06D3\u0640]/g, '');
    return q.length > 0;
  }
  function v17cap(ctx, x, y, w, h, r) {
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function v17layout(ctx, words, maxW, size, lh) {
    var out = [], line = [], lineW = 0, y = 0, i;
    ctx.font = '700 ' + size + 'px ' + SYV.font;
    var gap = Math.round(size * 0.34);
    for (i = 0; i < words.length; i++) {
      var w = ctx.measureText(words[i]).width;
      var add = line.length ? gap + w : w;
      if (line.length && lineW + add > maxW) { out.push({ line: line, w: lineW, y: y }); line = []; lineW = 0; y += lh; }
      line.push({ i: i, t: words[i], w: w });
      lineW = line.length > 1 ? lineW + gap + w : w;
    }
    if (line.length) out.push({ line: line, w: lineW, y: y });
    return { rows: out, height: y + lh, gap: gap };
  }

  /* توقيتات الكلمات من نفس المقرئ، مربوطة برقم الكلمة (مش بالتخمين) */
  function v17segs(cb) {
    var r = syRec(), key = SY.s + '_' + r.q;
    function build(o) {
      if (!o || !o.verses) return cb(null, '');
      var v = null, i, j;
      for (i = 0; i < o.verses.length; i++) if (String(o.verses[i].verse_key) === SY.s + ':' + SY.a) { v = o.verses[i]; break; }
      if (!v) return cb(null, '');
      var raw = (v.segments || []).filter(function (x) { return x && x.length >= 3; });
      var map = [];
      for (i = 0; i < raw.length; i++) {
        var wi = raw[i][0];
        if (typeof wi !== 'number' || wi < 1) wi = i + 1;
        map[wi - 1] = [raw[i][1], raw[i][2]];
      }
      var segs = [];
      for (i = 0; i < SY.words.length; i++) {
        var sg = map[i];
        if (!sg) {
          var prev = null, nx = null;
          for (j = i - 1; j >= 0; j--) if (map[j]) { prev = map[j]; break; }
          for (j = i + 1; j < SY.words.length; j++) if (map[j]) { nx = map[j]; break; }
          sg = prev ? [prev[1], nx ? nx[0] : prev[1]] : (nx ? [nx[0], nx[0]] : null);
        }
        segs.push(sg);
      }
      var any = false;
      for (i = 0; i < segs.length; i++) if (segs[i] && segs[i][1] > segs[i][0]) any = true;
      if (!any) return cb(null, '');
      cb(segs, o.url || '');
    }
    SY.cache = SY.cache || {};
    if (SY.cache[key]) return build(SY.cache[key]);
    fetch('https://api.qurancdn.com/api/qdc/audio/reciters/' + r.q + '/audio_files?chapter=' + SY.s + '&segments=true')
      .then(function (x) { return x.json(); })
      .then(function (j) {
        var f = (j.audio_files || [])[0] || {};
        var o = { url: f.audio_url || '', verses: f.verse_timings || [] };
        SY.cache[key] = o; build(o);
      })
      .catch(function () { cb(null, ''); });
  }

  V17.drawFrame = function (ctx, p, a, tMs, segs, words, alpha, opts) {
    opts = opts || {};
    var W = opts.w || 1080, H = opts.h || 1920, sq = !!opts.square;
    alpha = (alpha === undefined) ? 1 : Math.max(0, Math.min(1, alpha));
    var o = ayObj(p, a), i, j;
    var bg = ctx.createLinearGradient(0, 0, W * 0.55, H);
    bg.addColorStop(0, '#0C4A3A'); bg.addColorStop(0.45, '#083127'); bg.addColorStop(1, '#04120E');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    var cardX = sq ? 54 : 64, cardW = W - cardX * 2;
    var cardY = sq ? 132 : 300;
    var cardH = sq ? (H - 132 - 180) : (H - 300 - 380);
    var glow = ctx.createRadialGradient(W / 2, cardY + cardH * 0.42, 30, W / 2, cardY + cardH * 0.42, Math.max(W, H) * 0.66);
    glow.addColorStop(0, 'rgba(227,197,117,.17)'); glow.addColorStop(0.55, 'rgba(227,197,117,.05)'); glow.addColorStop(1, 'rgba(227,197,117,0)');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = alpha;
    ctx.textAlign = 'center'; ctx.direction = 'rtl';
    var headY = sq ? 84 : 200;
    ctx.fillStyle = '#E3C575'; ctx.font = '800 ' + (sq ? 42 : 52) + 'px ' + SYV.head;
    ctx.fillText(o ? (sName(o[0]) + ' · آية ' + ar(o[1])) : '', W / 2, headY);
    if (!sq) {
      var dy = headY + 44;
      ctx.strokeStyle = 'rgba(227,197,117,.5)'; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(W / 2 - 168, dy); ctx.lineTo(W / 2 - 30, dy);
      ctx.moveTo(W / 2 + 30, dy); ctx.lineTo(W / 2 + 168, dy);
      ctx.stroke();
      ctx.fillStyle = 'rgba(227,197,117,.9)';
      ctx.beginPath(); ctx.moveTo(W / 2, dy - 10); ctx.lineTo(W / 2 + 10, dy); ctx.lineTo(W / 2, dy + 10); ctx.lineTo(W / 2 - 10, dy); ctx.closePath(); ctx.fill();
    }
    var paper = ctx.createLinearGradient(0, cardY, 0, cardY + cardH);
    paper.addColorStop(0, '#FFFDF7'); paper.addColorStop(0.55, '#FBF3E1'); paper.addColorStop(1, '#F1E3C2');
    ctx.fillStyle = paper; v14rr(ctx, cardX, cardY, cardW, cardH, 38); ctx.fill();
    ctx.save();
    v14rr(ctx, cardX, cardY, cardW, cardH, 38); ctx.clip();
    ctx.fillStyle = 'rgba(201,162,68,.06)';
    for (var yy = cardY + 8; yy < cardY + cardH; yy += 24) {
      var off = (Math.round((yy - cardY) / 24) % 2) ? 12 : 0;
      for (var xx = cardX + 8 + off; xx < cardX + cardW; xx += 24) { ctx.beginPath(); ctx.arc(xx, yy, 1.1, 0, 6.2832); ctx.fill(); }
    }
    ctx.restore();
    ctx.strokeStyle = 'rgba(227,197,117,.95)'; ctx.lineWidth = 3;
    v14rr(ctx, cardX, cardY, cardW, cardH, 38); ctx.stroke();
    ctx.strokeStyle = 'rgba(227,197,117,.45)'; ctx.lineWidth = 1.4;
    v14rr(ctx, cardX + 17, cardY + 17, cardW - 34, cardH - 34, 27); ctx.stroke();
    var padX = sq ? 70 : 88, maxW = cardW - padX * 2;
    var size = sq ? 104 : 132, lay = null, availH = cardH - (sq ? 120 : 170);
    /* v20.3: a row may never be wider than the card, and a long ayah may also need tighter leading */
    function rowsFit(L) {
      for (var q = 0; q < L.rows.length; q++) if (L.rows[q].w > maxW + 0.5) return false;
      return true;
    }
    /* الآية القصيرة تتكتب في سطر واحد بأكبر مقاس ينفع، والباقي بيكبر لحد ما يملأ الكارت */
    var oneMin = sq ? 52 : 62, sz = size, one = null;
    for (; sz >= oneMin; sz -= 2) {
      var L1 = v17layout(ctx, words, maxW, sz, Math.round(sz * 1.95));
      if (L1.rows.length === 1 && L1.height <= availH && rowsFit(L1)) { one = L1; break; }
    }
    if (one) { lay = one; size = sz; }
    else {
      var lead = 1.95, pass;
      for (pass = 0; pass < 2 && !lay; pass++) {
        var s2 = size;
        while (s2 >= 22) {
          var L2 = v17layout(ctx, words, maxW, s2, Math.round(s2 * lead));
          if (rowsFit(L2) && L2.height <= availH) { lay = L2; size = s2; break; }
          s2 -= 2;
        }
        lead = 1.55;
      }
      if (!lay) { size = 22; lay = v17layout(ctx, words, maxW, 22, Math.round(22 * 1.5)); }
    }
    var idx = -1, prevIdx = -1;
    if (segs && segs.length === words.length) {
      for (i = 0; i < segs.length; i++) if (tMs >= segs[i][0] && tMs < segs[i][1]) { idx = i; break; }
      if (idx < 0) for (i = 0; i < segs.length; i++) if (tMs >= segs[i][1]) idx = i;
      if (idx < 0) idx = 0;
      var k2 = idx;
      while (k2 > 0 && !v17real(words[k2])) k2--;
      idx = v17real(words[k2]) ? k2 : -1;
      var k3 = idx - 1;
      while (k3 > 0 && !v17real(words[k3])) k3--;
      prevIdx = (idx > 0 && k3 >= 0 && v17real(words[k3])) ? k3 : -1;
    }
    var baseY = cardY + (cardH - lay.height) / 2 + size;
    baseY += Math.round(size * 0.30); /* centre the ink block, not the leading box */
    ctx.font = '700 ' + size + 'px ' + SYV.font;
    var innerRight = cardX + cardW - padX;
    var POS = {}, WMAP = {};
    for (i = 0; i < lay.rows.length; i++) {
      var row0 = lay.rows[i], n0 = row0.line.length, j0;
      var isLast0 = (i === lay.rows.length - 1);
      var gap0 = lay.gap;
      if (!isLast0 && n0 > 1) gap0 = (maxW - (row0.w - (n0 - 1) * lay.gap)) / (n0 - 1);
      var cx0 = isLast0 ? (W / 2 + row0.w / 2) : innerRight;
      var y0 = baseY + row0.y;
      for (j0 = 0; j0 < n0; j0++) {
        var wd0 = row0.line[j0];
        POS[wd0.i] = { x: cx0 - wd0.w / 2, y: y0, r: i };
        WMAP[wd0.i] = wd0;
        cx0 -= (wd0.w + gap0);
      }
    }
    function v17box(wi) {
      if (wi < 0 || !POS[wi]) return null;
      var wd1 = WMAP[wi], ink1 = v17ink(wd1.t, size);
      if (!ink1) return null;
      var pd1 = Math.round(size * 0.19);
      var pos1 = POS[wi];
      var bw1 = ink1.lf + ink1.rt + pd1 * 2, bh1 = ink1.up + ink1.dn + pd1 * 2;
      /* موضع الكبسولة من نفس عرض الكلمة المرسومة، مش من نص عرضها */
      var bx1 = pos1.x - wd1.w / 2 + ink1.lf - pd1, by1 = pos1.y - ink1.up - pd1;
      var minW1 = bh1 * 0.78;
      if (bw1 < minW1) { bx1 -= (minW1 - bw1) / 2; bw1 = minW1; }
      return { x: bx1, y: by1, w: bw1, h: bh1, r: pos1.r };
    }
    /* v20.3: the word is revealed letter by letter as the reciter reaches it.
       Nothing is redrawn as a whole word: the lit copy is clipped from the start of
       the word (its right edge) leftwards, so the glyphs keep their joined shapes. */
    var LIT = '#16241D', DIMC = 'rgba(96,78,52,.30)';
    var MARKER = /^[\u0660-\u0669\u06F0-\u06F9]+$/;
    function fracOf(wi) {
      if (!segs || wi < 0 || !segs[wi]) return 0;
      var a0 = segs[wi][0], b0 = segs[wi][1];
      if (!(b0 > a0)) return (tMs >= a0) ? 1 : 0;
      return Math.max(0, Math.min(1, (tMs - a0) / (b0 - a0)));
    }
    /* the ayah marker fills in step with the word it sits on, never before or after it */
    var lastReal = -1;
    if (idx > 0) {
      var lr = idx - 1;
      while (lr > 0 && !v17real(words[lr])) lr--;
      lastReal = v17real(words[lr]) ? lr : -1;
    }
    for (i = 0; i < lay.rows.length; i++) {
      var row = lay.rows[i], n = row.line.length, j2;
      for (j2 = 0; j2 < n; j2++) {
        var wd = row.line[j2], pos = POS[wd.i];
        if (!pos) continue;
        var f = (idx >= 0 && wd.i < idx) ? 1 : (wd.i === idx ? fracOf(idx) : 0);
        if (MARKER.test(wd.t) && lastReal >= 0) f = Math.max(f, fracOf(lastReal));
        ctx.fillStyle = DIMC;
        ctx.fillText(wd.t, pos.x, pos.y);
        if (f <= 0) continue;
        if (f >= 1) { ctx.fillStyle = LIT; ctx.fillText(wd.t, pos.x, pos.y); continue; }
        var litW = wd.w * f, xr = pos.x + wd.w / 2;
        ctx.save();
        ctx.beginPath();
        ctx.rect(xr - litW - 1, pos.y - size * 1.45, litW + 2, size * 2.1);
        ctx.clip();
        ctx.fillStyle = LIT;
        ctx.fillText(wd.t, pos.x, pos.y);
        ctx.restore();
      }
    }
    var from = (segs && segs.length) ? segs[0][0] : 0;
    var to = (segs && segs.length) ? segs[segs.length - 1][1] : 1;
    var pr = Math.max(0, Math.min(1, (tMs - from) / Math.max(1, to - from)));
    var lineY = sq ? (H - 132) : (H - 232);
    var lineX = sq ? 96 : 120, lineW = W - lineX * 2;
    ctx.fillStyle = 'rgba(227,197,117,.28)';
    v17cap(ctx, lineX, lineY, lineW, 6, 3); ctx.fill();
    ctx.save();
    ctx.shadowColor = 'rgba(227,197,117,.55)'; ctx.shadowBlur = 12;
    ctx.fillStyle = '#E3C575';
    v17cap(ctx, lineX, lineY, Math.max(6, lineW * pr), 6, 3); ctx.fill();
    ctx.restore();
    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(255,253,247,.72)'; ctx.font = '700 ' + (sq ? 24 : 27) + 'px ' + SYV.head;
    ctx.fillText(syRec().n, W - lineX, lineY - 18);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#E3C575'; ctx.font = '800 ' + (sq ? 27 : 31) + 'px ' + SYV.head;
    ctx.fillText('Sakinah · المصحف الشريف', W / 2, sq ? H - 58 : H - 108);
    ctx.globalAlpha = 1;
  };

  /* يفتح معاينة لإطار واحد (يُستخدم للمعاينة وللتحقق البصري) */
  V17.framePreview = function (p, a, frac, shape) {
    if (!syBuild(p, a)) return;
    var words = SY.words.slice();
    v17segs(function (segs) {
      var sq = shape === 'square';
      var cv = document.createElement('canvas'), ctx = cv.getContext('2d');
      cv.width = 1080; cv.height = sq ? 1080 : 1920;
      var t = 0;
      if (segs) {
        var from = segs[0][0], to = segs[segs.length - 1][1];
        t = from + (to - from) * (frac === undefined ? 0.5 : frac);
      }
      V17.drawFrame(ctx, p, a, t, segs, words, 1, { w: 1080, h: cv.height, square: sq });
      var url = '';
      try { url = cv.toDataURL('image/png'); } catch (e) { url = ''; }
      if (!url) { toast('تعذّر تجهيز الإطار'); return; }
      if (!segs) toast('توقيتات الكلمات غير متاحة مع هذا القارئ');
      v16preview(url);
    });
  };

  /* MediaRecorder بيطلع webm من غير مدة، فالمشغلات بتقول ٠:٠٠ — بنكتب المدة في الهيدر */
  function v17ebmlDur(buf, ms) {
    try {
      var u = new Uint8Array(buf), i, p = -1;
      for (i = 0; i + 4 < u.length; i++) if (u[i] === 0x15 && u[i + 1] === 0x49 && u[i + 2] === 0xA9 && u[i + 3] === 0x66) { p = i; break; }
      if (p < 0) return buf;
      var q = p + 4, len = 1, first = u[q], mask = 0x80;
      while (len < 9 && !(first & mask)) { mask >>= 1; len++; }
      if (len > 8) return buf;
      var val = 0;
      for (i = 0; i < len; i++) val = val * 256 + u[q + i];
      val -= Math.pow(2, 7 * len);
      var ps = q + len, pe = ps + val;
      if (pe > u.length || val <= 0) return buf;
      var scale = 1000000;
      for (i = ps; i + 3 < pe; i++) {
        if (u[i] === 0x2A && u[i + 1] === 0xD7 && u[i + 2] === 0xB1) {
          var sl = u[i + 3] & 0xFF, sv = 0, k;
          if (sl === 0x84) { for (k = 0; k < 4; k++) sv = sv * 256 + u[i + 4 + k]; if (sv > 0) scale = sv; }
          break;
        }
      }
      var durVal = ms * 1000000 / scale;
      var add = new Uint8Array(11), dv = new DataView(add.buffer);
      add[0] = 0x44; add[1] = 0x89; add[2] = 0x88;
      dv.setFloat64(3, durVal, false);
      var newSize = val + 11;
      var sz = new Uint8Array(4);
      sz[0] = 0x10 | ((newSize >> 24) & 0x0F); sz[1] = (newSize >> 16) & 0xFF; sz[2] = (newSize >> 8) & 0xFF; sz[3] = newSize & 0xFF;
      var out = new Uint8Array(u.length - len + 4 + 11), o = 0;
      out.set(u.subarray(0, q), o); o += q;
      out.set(sz, o); o += 4;
      out.set(u.subarray(ps, pe), o); o += val;
      out.set(add, o); o += 11;
      out.set(u.subarray(pe), o);
      return out.buffer;
    } catch (e) { return buf; }
  }

  V17.shareAudio = function (p, a) {
    var u = v16audioUrl(p, a);
    if (!u) { toast('تعذّر تجهيز الصوت'); return; }
    var n = native();
    if (!n || !n.shareAudioUrl) { toast('المشاركة متاحة داخل التطبيق فقط'); return; }
    toast('نجهّز الصوت…');
    try { n.shareAudioUrl(u, 'ayah-' + p + '-' + a + '.mp3'); } catch (e) { toast('تعذّرت المشاركة'); }
  };

  /* ================= v17: ترميز حتمي (WebCodecs) + مكس WebM ================= */

  function wmCat(list) {
    var n = 0, i;
    for (i = 0; i < list.length; i++) n += list[i].length;
    var out = new Uint8Array(n), o = 0;
    for (i = 0; i < list.length; i++) { out.set(list[i], o); o += list[i].length; }
    return out;
  }
  function wmSize(n) {
    var len, max, i;
    for (len = 1; len <= 8; len++) { max = Math.pow(2, 7 * len) - 2; if (n <= max) break; }
    var out = new Uint8Array(len), v = n;
    for (i = len - 1; i >= 0; i--) { out[i] = v & 0xFF; v = Math.floor(v / 256); }
    out[0] |= (1 << (8 - len));
    return out;
  }
  function wmEl(id, payload) { return wmCat([new Uint8Array(id), wmSize(payload.length), payload]); }
  function wmUint(n) {
    var arr = [], v = Math.floor(n);
    do { arr.unshift(v & 0xFF); v = Math.floor(v / 256); } while (v > 0);
    return new Uint8Array(arr);
  }
  function wmF64(f) { var b = new ArrayBuffer(8); new DataView(b).setFloat64(0, f, false); return new Uint8Array(b); }
  function wmStr(s) { var o = new Uint8Array(s.length), i; for (i = 0; i < s.length; i++) o[i] = s.charCodeAt(i) & 0xFF; return o; }

  /* بيكتب ملف WebM كامل بالحجم المضبوط — عدد الإطارات والمدة بيتحسبوا مش بيتقاسوا */
  function wmMux(o) {
    var info = wmEl([0x15, 0x49, 0xA9, 0x66], wmCat([
      wmEl([0x2A, 0xD7, 0xB1], wmUint(1000000)),
      wmEl([0x4D, 0x80], wmStr('Adhkar')),
      wmEl([0x57, 0x41], wmStr('Adhkar')),
      wmEl([0x44, 0x89], wmF64(o.durationMs))
    ]));
    var vt = wmEl([0xAE], wmCat([
      wmEl([0xD7], wmUint(1)),
      wmEl([0x73, 0xC5], wmUint(1)),
      wmEl([0x83], wmUint(1)),
      wmEl([0x9C], wmUint(0)),
      wmEl([0x86], wmStr(o.vcodec)),
      wmEl([0x23, 0xE3, 0x83], wmUint(o.frameDurNs)),
      wmEl([0xE0], wmCat([wmEl([0xB0], wmUint(o.w)), wmEl([0xBA], wmUint(o.h))]))
    ]));
    var at = wmEl([0xAE], wmCat([
      wmEl([0xD7], wmUint(2)),
      wmEl([0x73, 0xC5], wmUint(2)),
      wmEl([0x83], wmUint(2)),
      wmEl([0x9C], wmUint(0)),
      wmEl([0x86], wmStr('A_OPUS')),
      wmEl([0x63, 0xA2], o.opusHead),
      wmEl([0x56, 0xAA], wmUint(o.codecDelayNs || 0)),
      wmEl([0x56, 0xBB], wmUint(80000000)),
      wmEl([0xE1], wmCat([wmEl([0xB5], wmF64(48000)), wmEl([0x9F], wmUint(2))]))
    ]));
    var tracks = wmEl([0x16, 0x54, 0xAE, 0x6B], wmCat([vt, at]));
    var blocks = o.blocks, i = 0, clusters = [];
    while (i < blocks.length) {
      var base = blocks[i].ts, body = [], k, b, hdr, dv;
      while (i < blocks.length && blocks[i].ts - base <= 30000) {
        b = blocks[i]; i++;
        hdr = new Uint8Array(4); dv = new DataView(hdr.buffer);
        hdr[0] = 0x80 | b.track;
        dv.setInt16(1, b.ts - base, false);
        hdr[3] = b.key ? 0x80 : 0x00;
        body.push(wmEl([0xA3], wmCat([hdr, b.data])));
      }
      body.unshift(wmEl([0xE7], wmUint(base)));
      clusters.push(wmEl([0x1F, 0x43, 0xB6, 0x75], wmCat(body)));
    }
    var seg = wmEl([0x18, 0x53, 0x80, 0x67], wmCat([info, tracks].concat(clusters)));
    var hd = wmEl([0x1A, 0x45, 0xDF, 0xA3], wmCat([
      wmEl([0x42, 0x86], wmUint(1)),
      wmEl([0x42, 0xF7], wmUint(1)),
      wmEl([0x42, 0xF2], wmUint(4)),
      wmEl([0x42, 0xF3], wmUint(8)),
      wmEl([0x42, 0x82], wmStr('webm')),
      wmEl([0x42, 0x87], wmUint(2)),
      wmEl([0x42, 0x85], wmUint(2))
    ]));
    return wmCat([hd, seg]);
  }

  function v17opusHead(ch, preSkip) {
    var b = new Uint8Array(19), dv = new DataView(b.buffer), sig = 'OpusHead', i;
    for (i = 0; i < 8; i++) b[i] = sig.charCodeAt(i);
    b[8] = 1; b[9] = ch;
    dv.setUint16(10, preSkip, true);
    dv.setUint32(12, 48000, true);
    dv.setInt16(16, 0, true);
    b[18] = 0;
    return b;
  }

  function v17pickVCodec(W, H) {
    var cands = [
      { codec: 'vp09.00.41.08', cid: 'V_VP9' },
      { codec: 'vp09.00.31.08', cid: 'V_VP9' },
      { codec: 'vp8', cid: 'V_VP8' }
    ];
    return new Promise(function (res) {
      var i = 0;
      function nx() {
        if (i >= cands.length) { res(null); return; }
        var c = cands[i++];
        try {
          VideoEncoder.isConfigSupported({ codec: c.codec, width: W, height: H, bitrate: 5000000, framerate: 60 })
            .then(function (s) { if (s && s.supported) res(c); else nx(); })
            .catch(function () { nx(); });
        } catch (e) { nx(); }
      }
      nx();
    });
  }

  /* بيفكّ صوت الآية ويرجّعه ٤٨ك ستيريو مقطوع على قد الفيديو بالظبط */
  function v17pcm(url, startMs, durMs) {
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error('audio ' + r.status);
      return r.arrayBuffer();
    }).then(function (buf) {
      var AC = window.AudioContext || window.webkitAudioContext;
      var tmp = new AC();
      return tmp.decodeAudioData(buf).then(function (ab) {
        try { tmp.close(); } catch (e) {}
        var SR = 48000, n = Math.max(1, Math.round(durMs / 1000 * SR));
        var OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
        var oc = new OAC(2, n, SR);
        var src = oc.createBufferSource();
        src.buffer = ab;
        src.connect(oc.destination);
        src.start(0, Math.max(0, startMs / 1000), durMs / 1000);
        return oc.startRendering();
      });
    });
  }

  function v17encAudio(ab, aopt) {
    var SR = 48000, FR = (aopt && aopt.delta) || 960;
    var cfg = { codec: (aopt && aopt.codec) || 'opus', sampleRate: SR, numberOfChannels: 2, bitrate: (aopt && aopt.bitrate) || 64000 };
    return AudioEncoder.isConfigSupported(cfg).then(function (s) {
      if (!s || !s.supported) return null;
      return new Promise(function (res, rej) {
        var packets = [], head = null, preSkip = 0, done = false;
        var enc = new AudioEncoder({
          output: function (chunk, meta) {
            if (meta && meta.decoderConfig && meta.decoderConfig.description && !head) {
              var d = meta.decoderConfig.description, u = new Uint8Array(d.byteLength);
              u.set(new Uint8Array(d.buffer || d, d.byteOffset || 0, d.byteLength));
              head = u;
              try { preSkip = new DataView(u.buffer, u.byteOffset).getUint16(10, true); } catch (e) {}
            }
            var o = new Uint8Array(chunk.byteLength);
            chunk.copyTo(o);
            packets.push({ ts: Math.round(chunk.timestamp / 1000), data: o });
          },
          error: function (e) { if (!done) { done = true; rej(e); } }
        });
        enc.configure(cfg);
        var ch0 = ab.getChannelData(0), ch1 = ab.numberOfChannels > 1 ? ab.getChannelData(1) : ch0;
        var total = ab.length, i = 0;
        function feed() {
          /* v20.9: if the encoder rejected or closed, stop feeding it. A phone whose
             AudioEncoder refuses AAC must fail once and cleanly, not throw on every chunk. */
          if (done) return;
          var guard = 0;
          while (i < total && guard++ < 12) {
            var n = Math.min(FR, total - i);
            var data = new Float32Array(n * 2);
            data.set(ch0.subarray(i, i + n), 0);
            data.set(ch1.subarray(i, i + n), n);
            var ad = new AudioData({ format: 'f32-planar', sampleRate: SR, numberOfFrames: n, numberOfChannels: 2, timestamp: Math.round(i / SR * 1e6), data: data });
            try { enc.encode(ad); } catch (e) { try { ad.close(); } catch (e2) {} if (!done) { done = true; rej(e); } return; }
            ad.close();
            i += n;
            if (done) return;
          }
          if (done) return;
          if (i < total) { setTimeout(feed, 0); return; }
          enc.flush().then(function () {
            try { enc.close(); } catch (e) {}
            if (!done) { done = true; res({ packets: packets, head: head, preSkip: preSkip }); }
          }).catch(function (e) { if (!done) { done = true; rej(e); } });
        }
        feed();
      });
    }).catch(function () { return null; });
  }

  /* بيرسم كل إطار من الزمن نفسه: n/60 — مش من ساعة الجهاز */
  function v17encVideo(cv, ctx, p, a, t0, segs, words, N, FPS, vc) {
    var step = 1000 / FPS, endMs = t0 + N * step;
    var cfg = { codec: vc.codec, width: cv.width, height: cv.height, bitrate: 5000000, framerate: FPS };
    return new Promise(function (res, rej) {
      var frames = [], done = false;
      var enc = new VideoEncoder({
        output: function (chunk) {
          var u = new Uint8Array(chunk.byteLength);
          chunk.copyTo(u);
          frames.push({ ts: Math.round(chunk.timestamp / 1000), data: u, key: chunk.type === 'key' });
        },
        error: function (e) { if (!done) { done = true; rej(e); } }
      });
      enc.configure(cfg);
      var n = 0;
      function go() {
        var guard = 0;
        while (n < N && guard++ < 6) {
          var ft = t0 + n * step;
          var a2 = 1;
          if (ft - t0 < 200) a2 = Math.max(0.08, (ft - t0) / 200);
          else if (endMs - ft < 240) a2 = Math.max(0.08, (endMs - ft) / 240);
          V17.drawFrame(ctx, p, a, ft, segs, words, a2);
          var vf = new VideoFrame(cv, { timestamp: Math.round(n * 1e6 / FPS), duration: Math.round(1e6 / FPS) });
          enc.encode(vf, { keyFrame: n === 0 || n % 120 === 0 });
          vf.close();
          n++;
        }
        if (n < N) { setTimeout(go, 0); return; }
        enc.flush().then(function () {
          try { enc.close(); } catch (e) {}
          if (!done) { done = true; res(frames); }
        }).catch(function (e) { if (!done) { done = true; rej(e); } });
      }
      go();
    });
  }

  /* v20.40: الخطوط اللي بيتكتب بيها القرآن. لو واحد منها مش موجود، المتصفح بيرسم
     بخط تاني والفيديو بيطلع بشكل مختلف من غير ما حد يقول. */
  function vpFontFaces() {
    /* الوشين اللي التطبيق نفسه بيشيلهم وبيحمّلهم. مش بنقيس خطوط التيمة هنا لأن
       المتصفح بيرجع بديل لها من غير ما يبقى فيه ملف ناقص. */
    return ['400 132px "Amiri Quran"', '700 132px "QuranCard"'];
  }
  function vpFontProbe() {
    try {
      if (!document.fonts || !document.fonts.check) return '';
      var f = vpFontFaces(), i;
      for (i = 0; i < f.length; i++) { if (!document.fonts.check(f[i])) return f[i]; }
      return '';
    } catch (e) { return ''; }
  }
  /* بيتأكد إن خط الآيات محمّل فعلاً قبل أي قياس أو رسم */
  function v17loadFont() {
    return new Promise(function (res) {
      var done = false;
      function fin() { if (!done) { done = true; res(); } }
      /* v20.3: the layout measures text, so the exact faces must be in before the first frame */
      try {
        if (document.fonts && document.fonts.load) {
          var jobs = ['400 132px "Amiri Quran"', '700 132px "QuranCard"', '700 132px "Quran Naskh"', '800 52px "Cairo"'];
          try { jobs.push('400 40px ' + (vpFamOf(VS.font) || '"Amiri Quran"')); } catch (e) {}
          try { jobs.push('400 40px ' + ((VPR[VS.th] || VPR.night).fam)); } catch (e) {}
          try { jobs.push('400 40px "Noto Naskh"'); } catch (e) {}
          var left = jobs.length;
          function tick() { if (--left <= 0) fin(); }
          jobs.forEach(function (f) {
            try { document.fonts.load(f).then(tick, tick); } catch (e) { tick(); }
          });
          setTimeout(fin, 4000);
          return;
        }
      } catch (e0) {}
      (function chk() {
        if (window.__qcard) { fin(); return; }
        setTimeout(chk, 40);
      })();
      setTimeout(fin, 3000);
    });
  }

  /* v17.1: لو لا يوجد WebCodecs، بنعمل mp4 واحد (صورة + صوت) بالميديا كودك جوه التطبيق */
  /* v17.2: الفريم النهائي 1080x1350 — الكارت في نصه، لا يوجد أي فراغ في الفيديو */
  function v17compose(cardUrl, cb) {
    return v17compose2(cardUrl, 1080, 1350, cb);
  }
  function v17compose2(cardUrl, W, H, cb) {
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var ctx = cv.getContext('2d');
    ctx.fillStyle = '#F6F0E3'; ctx.fillRect(0, 0, W, H);
    try { v14pat(ctx, W, H, 'rgba(176,138,46,.55)'); } catch (e) {}
    var im = new Image();
    im.onload = function () {
      var sc = Math.min((W * 0.94) / im.width, (H * 0.90) / im.height);
      var dw = Math.round(im.width * sc), dh = Math.round(im.height * sc);
      var dx = Math.round((W - dw) / 2), dy = Math.round((H - dh) / 2);
      try { ctx.shadowColor = 'rgba(0,0,0,.18)'; ctx.shadowBlur = 34; ctx.shadowOffsetY = 14; } catch (e) {}
      try { ctx.drawImage(im, dx, dy, dw, dh); } catch (e) {}
      var out = '';
      try { out = cv.toDataURL('image/png'); } catch (e) {}
      cb(out);
    };
    im.onerror = function () { cb(''); };
    im.src = cardUrl;
  }
  var v17wdT = 0;
  function v17nativeVideo(p, a, url) {
    var n = native();
    if (!n || !n.makeAyahVideo) { toast('مشاركة الفيديو غير متاحة على هذا الجهاز'); return; }
    try { if (!SY.words || !SY.words.length) syBuild(p, a); } catch (e) {}
    var au = url || SY.url || v16audioUrl(p, a);
    if (!au) { toast('صوت الآية يحتاج إلى الإنترنت'); return; }
    var cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1350;
    var ctx = cv.getContext('2d');
    var card = '';
    try { card = ayahImageData(p, a) || ''; } catch (e) { card = ''; }
    if (!card) { try { syCanvas(ctx, 1080, 1350, SY.from + 1); card = cv.toDataURL('image/png'); } catch (e) {} }
    if (!card) { toast('تعذّر تجهيز الصورة'); return; }
    v17compose(card, function (png) {
      if (!png) { toast('تعذّر تجهيز الصورة'); return; }
      try { toast('نجهّز الفيديو…'); n.makeAyahVideo(png, 'ayah-' + p + '-' + a, au); }
      catch (e) { toast('تعذّر تجهيز الفيديو'); return; }
      /* v20.7: makeAyahVideo has no callback at all, so a failure inside it was silent.
         If nothing has happened by now, say so in Arabic instead of leaving him looking
         at a still screen. */
      clearTimeout(v17wdT);
      v17wdT = setTimeout(function () {
        toast('الفيديو: التسجيل ما ردّش خلال ١٢ ثانية — جرّب «شارك صورة» أو قلّل عدد الآيات');
      }, 12000);
    });
  }
  V17.shareSync = function (p, a) {
    if (!syBuild(p, a)) { toast('اختَر آية الأول'); return; }
    var words = SY.words.slice(), r = syRec();
    toast('نجهّز الفيديو…');
    /* v20.32: لو التوقيتات ما وصلتش خالص، ما ينفعش الشاشة تفضل ساكتة */
    var _went = 0;
    var _segsT = setTimeout(function () {
      if (_went) return;
      _went = 1;
      toast('الفيديو: التوقيتات ما وصلتش — بجرب طريقة الجهاز');
      v17nativeVideo(p, a, SY.url);
    }, 15000);
    v17segs(function (segs, url) {
      clearTimeout(_segsT);
      if (_went) return;
      if (!segs || !url) {
        toast('توقيتات الكلمات غير متاحة مع ' + r.n + ' — سنُجهّز الفيديو بالصوت');
        v17nativeVideo(p, a, SY.url);
        return;
      }
      if (!window.VideoEncoder || !window.AudioEncoder || !window.VideoFrame || !window.AudioData || !(window.OfflineAudioContext || window.webkitOfflineAudioContext)) {
        /* v20.7: this branch used to hand over in silence, which is what «مفيش حاجة
           بتحصل» looks like from the reader's side */
        toast('جهازك ما بيدعمش التصدير السريع — بنجهّز الفيديو بطريقة أبطأ');
        v17nativeVideo(p, a, url);
        return;
      }
      var FPS = 60, step = 1000 / FPS;
      var t0 = segs[0][0], t1 = segs[segs.length - 1][1];
      var N = Math.max(2, Math.round((t1 - t0) / step));
      var durMs = N * step;
      var cv = document.createElement('canvas');
      cv.width = SYV.W; cv.height = SYV.H;
      var ctx = cv.getContext('2d', { alpha: false });
      var fontReady = v17loadFont().then(function () { for (var kk in V17_INK) delete V17_INK[kk]; });
      fontReady.then(function () {
        var okFace = true;
        try { okFace = !(document.fonts && document.fonts.check) || document.fonts.check('700 132px "QuranCard"'); } catch (e) { okFace = true; }
        if (!okFace) { toast('الفيديو: خط الآيات ما اتحمّلش'); return null; }
        return v17pickVCodec(cv.width, cv.height);
      }).then(function (vc) {
        if (!vc) { v17nativeVideo(p, a, url); return; }
        return v17pcm(url, t0, durMs).then(function (ab) {
          return v17encAudio(ab).then(function (au) {
            if (!au) { toast('الفيديو: ترميز الصوت رجع فاضي — بجرب طريقة الجهاز'); v17nativeVideo(p, a, url); return; }
            return v17encVideo(cv, ctx, p, a, t0, segs, words, N, FPS, vc).then(function (vf) {
              var blocks = [], i;
              for (i = 0; i < vf.length; i++) blocks.push({ track: 1, ts: vf[i].ts, data: vf[i].data, key: vf[i].key });
              for (i = 0; i < au.packets.length; i++) blocks.push({ track: 2, ts: au.packets[i].ts, data: au.packets[i].data, key: true });
              blocks.sort(function (x, y) { return (x.ts - y.ts) || (x.track - y.track); });
              var out = wmMux({
                w: cv.width, h: cv.height, vcodec: vc.cid,
                frameDurNs: Math.round(1e9 / FPS),
                durationMs: durMs,
                opusHead: au.head || v17opusHead(2, au.preSkip || 0),
                codecDelayNs: Math.round((au.preSkip || 0) / 48000 * 1e9),
                blocks: blocks
              });
              if (!out || !out.byteLength) { toast('الفيديو: التجميع رجع فاضي — بجرب طريقة الجهاز'); v17nativeVideo(p, a, url); return; }
              var blob = new Blob([out], { type: 'video/webm' });
              var fr = new FileReader();
              fr.onload = function () {
                if (_fd) return;
                _fd = 1; clearTimeout(_ft);
                var b64 = String(fr.result || ''), nn = native();
                if (nn && nn.shareFileBase64) {
                  try { nn.shareFileBase64('ayah-' + p + '-' + a + '.webm', b64, 'video/webm'); toast('الفيديو جاهز للمشاركة'); return; } catch (e) {}
                }
                toast('الفيديو اتعمل لكن المشاركة مش متاحة على النسخة دي');
              };
              var _fd = 0, _ft = setTimeout(function () {
                if (_fd) return; _fd = 1;
                toast('الفيديو: قراءة الملف ما خلصتش خلال ٣٠ ثانية');
                v17nativeVideo(p, a, url);
              }, 30000);
              var _fBad = function () {
                if (_fd) return; _fd = 1; clearTimeout(_ft);
                toast('الفيديو: قراءة الملف فشلت (' + Math.round(blob.size / 1048576 * 10) / 10 + ' ميجا)');
                v17nativeVideo(p, a, url);
              };
              fr.onerror = _fBad;
              fr.onabort = _fBad;
              fr.readAsDataURL(blob);
            });
          });
        });
      }).catch(function (e) {
        /* v20.7: never swallow the reason */
        var why = (e && e.message) ? String(e.message).slice(0, 60) : 'خطأ غير معروف';
        toast('تعذّر تجهيز الفيديو في المتصفح (' + why + ') — بنجرب طريقة الجهاز');
        v17nativeVideo(p, a, url);
      });
    });
  };

  /* سحب الشيتات: مقبض بيسحب لنص أو كامل، والسحب لتحت بيقفلها */
  (function () {
    var drag = null;
    function sheetOf(el) { while (el && !(el.classList && el.classList.contains('asheet'))) el = el.parentNode; return el; }
    function closeSheet(sh) {
      var x = sh.querySelector('.ash-x');
      if (x) { x.click(); return; }
      sh.classList.remove('on');
    }
    document.addEventListener('pointerdown', function (e) {
      var t = e.target, g = (t && t.closest) ? t.closest('.ash-grab') : null;
      if (!g) return;
      var sh = sheetOf(g);
      if (!sh) return;
      drag = { sh: sh, y0: e.clientY, dy: 0, id: e.pointerId };
      sh.classList.add('dragging');
      try { g.setPointerCapture(e.pointerId); } catch (er) {}
      if (e.cancelable) e.preventDefault();
    }, { passive: false });
    document.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dy = e.clientY - drag.y0;
      drag.dy = dy;
      drag.sh.style.transform = 'translateY(' + (dy > 0 ? dy : dy * 0.4) + 'px)';
      if (e.cancelable) e.preventDefault();
    }, { passive: false });
    function endDrag(e) {
      if (!drag || (e.pointerId !== undefined && e.pointerId !== drag.id)) return;
      var sh = drag.sh, dy = drag.dy;
      sh.classList.remove('dragging');
      sh.style.transform = '';
      if (Math.abs(dy) < 6) {
        if (sh.classList.contains('full')) { sh.classList.remove('full'); sh.classList.add('half'); }
        else { sh.classList.remove('half'); sh.classList.add('full'); }
      } else if (dy > 120 || (dy > 60 && sh.classList.contains('half'))) {
        closeSheet(sh);
        sh.classList.remove('full'); sh.classList.remove('half');
      } else if (dy < -60) {
        sh.classList.add('full'); sh.classList.remove('half');
      } else if (dy > 40) {
        sh.classList.add('half'); sh.classList.remove('full');
      }
      drag = null;
    }
    document.addEventListener('pointerup', endDrag);
    document.addEventListener('pointercancel', endDrag);
  })();


  /* ---- v20.1: one numeral system (Arabic-Indic) and an in-app Arabic time picker ---- */
  function tinFmt(v) {
    var m = /^(\d{1,2}):(\d{2})$/.exec(String(v || ''));
    if (!m) return String(v || '');
    var hh = parseInt(m[1], 10) || 0, mm = parseInt(m[2], 10) || 0;
    var h12 = hh % 12; if (h12 === 0) h12 = 12;
    return ar(h12) + ':' + ar(pad(mm)) + ' ' + (hh < 12 ? 'ص' : 'م');
  }
  function pickTime(id, fn) {
    var el = document.getElementById(id); if (!el) return;
    var cur = String(el.value || el.getAttribute('data-v') || '09:00');
    var m = /^(\d{1,2}):(\d{2})$/.exec(cur);
    var hh = m ? parseInt(m[1], 10) : 9, mm = m ? parseInt(m[2], 10) : 0;
    var old = document.querySelector('.tpw'); if (old && old.parentNode) old.parentNode.removeChild(old);
    var w = document.createElement('div'); w.className = 'tpw';
    function h12() { var h = hh % 12; return h === 0 ? 12 : h; }
    function paint() {
      w.innerHTML = '<div class="tpw-c"><div class="tpw-h">الوقت</div>' +
        '<div class="tpw-row"><button class="tpw-b" data-a="h-">−</button>' +
        '<div class="tpw-n">' + ar(pad(h12())) + ':' + ar(pad(mm)) + '</div>' +
        '<button class="tpw-b" data-a="h+">+</button></div>' +
        '<div class="tpw-row"><button class="tpw-b" data-a="m-">−</button>' +
        '<div class="tpw-l">دقيقة</div><button class="tpw-b" data-a="m+">+</button></div>' +
        '<div class="tpw-row"><button class="dchip' + (hh < 12 ? ' on' : '') + '" data-a="am">ص</button>' +
        '<button class="dchip' + (hh >= 12 ? ' on' : '') + '" data-a="pm">م</button></div>' +
        '<button class="btn btn-primary btn-wide" data-a="ok">تم</button></div>';
      [].forEach.call(w.querySelectorAll('[data-a]'), function (b) {
        b.onclick = function () {
          var a = b.getAttribute('data-a');
          if (a === 'h+') hh = (hh + 1) % 24;
          else if (a === 'h-') hh = (hh + 23) % 24;
          else if (a === 'm+') mm = (mm + 1) % 60;
          else if (a === 'm-') mm = (mm + 59) % 60;
          else if (a === 'am') hh = hh % 12;
          else if (a === 'pm') hh = (hh % 12) + 12;
          else if (a === 'ok') {
            var v = pad(hh) + ':' + pad(mm);
            el.value = v; el.setAttribute('data-v', v); el.textContent = tinFmt(v);
            if (fn && typeof App[fn] === 'function') { try { App[fn](v); } catch (e) {} }
            if (w.parentNode) w.parentNode.removeChild(w);
            return;
          }
          paint();
        };
      });
    }
    paint();
    w.addEventListener('click', function (e) { if (e.target === w) w.remove(); });
    document.body.appendChild(w);
  }

  /* ---- v20.1: odometer digits and mushaf page loading/failure states ---- */
  function odom(scope) {
    var nodes = (scope || document).querySelectorAll('[data-od]');
    [].forEach.call(nodes, function (el) {
      if (el.getAttribute('data-od-done') === '1') return;
      var v = String(el.getAttribute('data-od') || '');
      if (!v) return;
      if (!/^\d+$/.test(v)) { el.setAttribute('data-od-done', '1'); return; }
      var html = '';
      for (var i = 0; i < v.length; i++) {
        var d = parseInt(v.charAt(i), 10);
        if (isNaN(d)) { html += '<span class="od-c"><span class="od-w" style="transform:translateY(0)"><i>' + esc(v.charAt(i)) + '</i></span></span>'; continue; }
        var col = '';
        for (var k = 0; k < 10; k++) col += '<i>' + ar(k) + '</i>';
        html += '<span class="od-c"><span class="od-w" style="transform:translateY(0)">' + col + '</span></span>';
      }
      el.innerHTML = html;
      el.setAttribute('data-od-done', '1');
      var ws = el.querySelectorAll('.od-w');
      function settle() {
        for (var i = 0; i < ws.length; i++) {
          var ch = v.charAt(i), d = parseInt(ch, 10);
          if (!isNaN(d)) ws[i].style.transform = 'translateY(-' + d + 'em)';
        }
      }
      requestAnimationFrame(settle);
      setTimeout(settle, 260);
    });
  }
  function pageStates() {
    var imgs = document.querySelectorAll('img[src*="quran/page"], .pwrap > img, .mpage > img, .pmain > img');
    [].forEach.call(imgs, function (im) {
      var box = im.parentNode; if (!box || box.getAttribute('data-pstate') === '1') return;
      box.setAttribute('data-pstate', '1');
      box.classList.add('pld');
      function ok() { box.classList.add('ok'); }
      function fail() {
        box.classList.add('ok');
        box.classList.add('failed');
        im.style.display = 'none';
        var alt = im.getAttribute('alt') || '';
        var p = (/(\d+)/.exec(alt) || [])[1];
        box.classList.add('failed');
      var stack = (box.closest && box.closest('.ward-stack')) || null;
      if (stack) { stack.innerHTML = ''; box = stack; box.classList.add('failed'); }
      var d = document.createElement('div'); d.className = 'pfail';
        d.innerHTML = '<div class="e-i">۞</div><div class="e-t">تعذّر تحميل الصفحة</div>' +
          '<div class="e-d">الصفحة' + (p ? ' ' + ar(p) : '') + ' محتاجة تكون محمّلة مرة واحدة على الأقل. تأكد من الإنترنت وحاول مرة أخرى.</div>' +
          '<button class="btn btn-primary" type="button">إعادة المحاولة</button>';
        d.querySelector('button').onclick = function () {
          d.parentNode.removeChild(d);
          var src = im.getAttribute('src') || '';
          im.setAttribute('src', src.split('?')[0] + '?r=' + Date.now());
        };
        box.appendChild(d);
      }
      if (im.complete) { if (im.naturalWidth > 0) ok(); else if (im.getAttribute('src')) fail(); }
      else { im.addEventListener('load', ok); im.addEventListener('error', fail); }
    });
  }

  /* ---- v20.1: global page-image watcher (works for every render path, incl. mushaf/wird) ---- */
  function pageWatch() {
    if (window.__pw) return; window.__pw = 1;
    function card(im) {
      var box = im.parentNode; if (!box) return;
      var alt = im.getAttribute('alt') || '';
      var p = (/(\d+)/.exec(alt) || [])[1];
      if (box.querySelector('.pfail')) return;
      var d = document.createElement('div'); d.className = 'pfail';
      d.innerHTML = '<div class="e-i">۞</div><div class="e-t">تعذّر تحميل الصفحة</div>' +
        '<div class="e-d">الصفحة' + (p ? ' ' + ar(p) : '') + ' محتاجة نت أول مرة. اتأكد إنك متصل وحاول مرة أخرى.</div>' +
        '<button class="btn btn-primary" type="button">إعادة المحاولة</button>';
      d.querySelector('button').onclick = function () {
        if (d.parentNode) d.parentNode.removeChild(d);
        box.classList.remove('failed', 'ok');
        im.style.display = '';
        var src = (im.getAttribute('src') || '').split('?')[0];
        im.setAttribute('src', src + '?r=' + Date.now());
      };
      var stack = (box.closest && box.closest('.ward-stack')) || null;
      if (stack) { d.style.position = 'relative'; d.style.inset = 'auto'; d.style.minHeight = '100%'; d.style.background = 'var(--surface,#0C1E19)'; d.style.borderRadius = '16px'; }
      box.appendChild(d);
    }
    function mark(im, ok) {
      if (!im || im.tagName !== 'IMG') return;
      if (!im.getAttribute('data-pg') && !/quran\//.test(im.getAttribute('src') || '')) return;
      im.setAttribute('data-pg', '1');
      im.classList.add('pld');
      if (ok) { im.classList.add('ok'); var b = im.parentNode; if (b) b.classList.remove('failed'); var old = im.parentNode && im.parentNode.querySelector('.pfail'); if (old) old.parentNode.removeChild(old); }
      else { im.classList.add('ok'); im.style.display = 'none'; var h = im.parentNode; if (h) h.classList.add('failed'); card(im); }
    }
    document.addEventListener('load', function (e) { mark(e.target, true); }, true);
    document.addEventListener('error', function (e) { mark(e.target, false); }, true);
    /* v20.3: no body-wide observer — quran page images carry the class in their markup */
  }
  try { pageWatch(); } catch (e) {}
  window.App = {
    imgFail: imgFail,
    audioRemote: function (cmd) {
      try {
        if (cmd === 'toggle') { if (window.App.audToggle) App.audToggle(); }
        else if (cmd === 'next') { if (window.App.audNext) App.audNext(); }
        else if (cmd === 'prev') { if (window.App.audPrev) App.audPrev(); }
        else if (cmd === 'stop') { if (window.App.audStop) App.audStop(); }
      } catch (e) {}
    },
    openDnd: openDnd, dndOn: dndOn, suggest: suggest, vStep: vStep, pickTime: pickTime, tinFmt: tinFmt, odom: odom, pageStates: pageStates, pageWatch: pageWatch,
    go: go, goCat: goCat, tap: tap, next: next, prev: prev, restartCat: restartCat,
    openViewer: openViewer, openMem: openMem, markMem: markMem, togglePref: togglePref,
    openSurah: openSurah, openPage: openPage, jumpPage: jumpPage, amin: amin,
    sunTab: setSunTab, sunCat: setSunCat, moreHadith: moreHadith, search: search,
    moreWird: moreWird, setWird: setWird, setMem: setMem, qsearch: qsearch, toggleTafsir: toggleTafsir,
    setTheme: setTheme, seasonTog: seasonTog, openMonth: openMonth, closeMonth: closeMonth, msIsn: msIsn, monthsList: monthsList, openUrl: openUrl, themeNow: resolveTheme, openHadithFull: openHadithFull, closeHadithFull: closeHadithFull, testNotify: testNotify, openNotifySettings: openNotifySettings, openBattery: openBattery,
    openLoc: openLoc, closeLoc: closeLoc, setCity: setCity, useDevice: useDevice, locFilter: locFilter,
    back: back, openAt: openAt, moreQ: moreQ, shareAyah: shareAyah, shareAyahImage: shareAyahImage, previewAyahImage: previewAyahImage, saveNote: saveNote,
    testMode: testMode, sahabi: sahabi, toggleHC: toggleHC, backupFile: backupFile, restoreFile: restoreFile, restoreFromText: restoreFromText,
    bookmark: bookmark, clearMarks: clearMarks, memReviewed: memReviewed,
    tasbihTap: tasbihTap, tasbihSub: tasbihSub, tasbihReset: tasbihReset, tasbihTarget: tasbihTarget,
    compassOn: compassOn, setHeading: setHeading, fridayToggle: fridayToggle, salawat: salawat,
    khatmaCount: khatmaCount, ramadanDone: ramadanDone, ramadanReset: ramadanReset, taraweeh: taraweeh,
    gsearch: gsearch, setFont: setFont, seerahTo: seerahTo,
    sunTheme: function (i) { S.sunTheme = i; S.sunLim = 20; render(); }, moreSunan: function () { S.sunLim = (S.sunLim || 20) + 20; render(); }, ghazGo: ghazGo, setAskMin: setAskMin,
    backupCopy: backupCopy, backupShare: backupShare, backupPaste: backupPaste, backupRestoreText: backupRestoreText, setMuezzin: setMuezzin, setWirdHour: setWirdHour, setHourFrom: setHourFrom, setHourTo: setHourTo, setPreMin: setPreMin, closeDua: closeDua, askDua: askDua, pickWord: pickWord, copyWord: copyWord, copyAyah: copyAyah, toggleBig: toggleBig,
    adhanStop: adhanStop, adhanPost: adhanPost, lockTap: lockTap, lockDel: lockDel, setLockPin: setLockPin, askSetPin: askSetPin, rawatib: rawatib, setRotaEvery: setRotaEvery, setQuiet: setQuiet, setQuietHour: setQuietHour, quietFrom: function (h) { setQuietHour('from', parseInt(h, 10)); }, quietTo: function (h) { setQuietHour('to', parseInt(h, 10)); }, autoBackupNow: autoBackupNow, tbpGo: tbpGo, tbpClose: tbpClose, calMove: calMove, calDay: calDay, toggleFastRem: toggleFastRem, khStart: khStart, khCustom: khCustom, khLog: khLog, khReset: khReset, coachOpen: coachOpen, coachLvl: coachLvl, coachReveal: coachReveal, coachRevealAll: coachRevealAll, coachAdd: coachAdd, coachRate: coachRate, coachClose: coachClose, recToggle: recToggle, recPlay: recPlay, prOpen: prOpen, shareHadith: shareHadith, shareDua: shareDua, setSecOpt: setSecOpt, clearSec: clearSec, toggleFocus: toggleFocus, setFocusMin: setFocusMin, askFocusAccess: askFocusAccess, setNumerals: setNumerals, toggleAdapt: function () { store('adapt', load('adapt', '1') === '1' ? '0' : '1'); renderSettings(); }, testAdhan: testAdhan, askPerm: askPerm, finishSetup: finishSetup, openSetup: openSetup,
    openHadith: openHadith, browseHadith: browseHadith, jumpHadith: jumpHadith, copyHadith: copyHadith, shareHadith: shareHadith, celebrate: celebrate,
    qSearchOpen: qSearchOpen, vBookmark: vBookmark, vdone: vDone, vpErrClose: vpErrClose, shClose: shClose, shPane: shPane, shCopyWord: shCopyWord, shCopyAyah: shCopyAyah,
    shShareText: shShareText, shShareImg: shShareImg, shDict: shDict, shWbw: shWbw, shBm: shBm, shHl: shHl, shNoteSave: shNoteSave, shPlay: shPlay,
    pgCopy: pgCopy, pgShare: pgShare, pgTafsir: pgTafsir, pgPlay: pgPlay, audPrev: audPrev, audNext: audNext, audToggle: audToggle, audStop: audStop,
    setReciter: setReciter, audSurah: audPlaySurah, ryBook: function (b) { RY.b = b; RY.lim = 25; renderRiyad(); }, ryQuery: function (q) { RY.q = q; RY.lim = 25; ryPaint(); },
    ryMore: function () { RY.lim += 25; ryPaint(); }, ryCopy: ryCopy, ryShare: ryShare,
    ryOpen: ryOpen, ryClose: ryClose, ryStep: ryStep, ryBm: ryBm,
    recQ: recQ, recPreview: recPreview, homeMore: homeMore,
    wirdFajrToggle: wirdFajrToggle, setWirdTime: setWirdTime, setHourlyFrom: setHourlyFrom, setHourlyTo: setHourlyTo, setFastTime: setFastTime, setNumPref: setNumPref,
    setQuietFrom: setQuietFrom, setQuietTo: setQuietTo, crAdd: crAdd, crToggle: crToggle, crDel: crDel, ovGo: ovGo, permResume: permResume
  };
  for (var _k13 in V13API) window.App[_k13] = V13API[_k13];
  for (var _k14 in V14API) window.App[_k14] = V14API[_k14];

  /* v20.17: الموسوعة — نصوص منقولة بنصها، بمصدرها وتاريخها ورابطها */
  var MW = { q: '', cat: 'الكل', lim: 12 };
  /* تاريخ المصدر بأرقام عربية وبشكل ما يلتبسش: ١٢ أغسطس ٢٠٠٢ */
  var MW_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  function mwDate(d) {
    var t = String(d == null ? '' : d).trim(), a = t.split(/[-\/.]/), y, m, dd;
    if (a.length !== 3) return esc(t);
    if (a[0].length === 4) { y = +a[0]; m = +a[1]; dd = +a[2]; } else { dd = +a[0]; m = +a[1]; y = +a[2]; }
    if (!(y > 1300 && y < 2200) || !(m >= 1 && m <= 12) || !(dd >= 1 && dd <= 31)) return esc(t);
    return ar(dd) + ' ' + MW_MONTHS[m - 1] + ' ' + ar(y);
  }
  function mwAll() {
    var L = window.MAWSUAH || [], X = window.MAWSUAH_EXTRA || {}, i, x;
    if (!L._merged) {
      for (i = 0; i < L.length; i++) { x = X[i]; if (!x) continue; if (x.others && !L[i].others) L[i].others = x.others; if (x.mf && !L[i].mf) L[i].mf = x.mf; }
      try { L._merged = 1; } catch (e) {}
    }
    return L;
  }
  function mwCats() {
    var L = mwAll(), out = ['الكل'], i;
    for (i = 0; i < L.length; i++) if (out.indexOf(L[i].k) < 0) out.push(L[i].k);
    return out;
  }
  function mwFiltered() {
    var L = mwAll(), q = normAr(MW.q || ''), out = [], i, b;
    for (i = 0; i < L.length; i++) {
      b = L[i];
      if (MW.cat !== 'الكل' && b.k !== MW.cat) continue;
      if (q && normAr((b.t || '') + ' ' + (b.q || '') + ' ' + (b.a || '') + ' ' + (b.k || '')).indexOf(q) < 0) continue;
      out.push(b);
    }
    return out;
  }
  function mwClip(s, n) { s = String(s == null ? '' : s); if (s.length <= n) return s; s = s.slice(0, n); return s.replace(/\s+\S*$/, '') + '…'; }
  function mwList() {
    var L = mwFiltered(), lim = MW.lim || 12, h = '', i, b;
    if (!L.length) return '<div class="bk-empty"><div class="bk-emi">❏</div><b>لا يوجد شيء بهذا الاسم</b><em>جرّب كلمة أخرى</em></div>';
    for (i = 0; i < Math.min(L.length, lim); i++) {
      b = L[i];
      h += '<div class="card mw-card">' +
        '<div class="mw-k">' + esc(b.k) + '</div>' +
        '<div class="mw-t">' + esc(b.t) + '</div>' +
        (b.who ? '<div class="mw-who">القائل: ' + esc(b.who) + '</div>' : '') +
        (b.mf ? '<div class="mw-mf">متفق عليه</div>' : '') +
        '<div class="mw-meta"><span class="mw-sh">' + esc(b.sh) + '</span>' +
        '<span class="mw-src" data-lat>' + esc(b.src) + '</span>' +
        '<span class="mw-d">' + mwDate(b.d) + '</span></div>' +
        '<div class="mw-foot"><button class="mw-go" onclick="App.mwShow(' + i + ')">عرض</button>' +
        '<button class="mw-go mw-go2" onclick="App.mwOpen(' + i + ')">الأصل</button></div>' +
        (b.q ? '<div class="mw-q">السؤال: ' + esc(b.q) + '</div>' : '') +
        '<div class="mw-a">' + esc(mwClip(b.a, 240)) + '</div>' +
        '</div>';
    }
    if (L.length > lim) h += '<button class="bk-more" onclick="App.mwMore()">عرض المزيد · باقي ' + ar(L.length - lim) + '</button>';
    return h;
  }
  function renderMawsuah() {
    if (!window.MAWSUAH) {
      var failed = !!LZFAIL.mw || !!S._mwSlow;
      $('#main').innerHTML = '<div class="screen"><div class="card"><div class="card-head"><h2>الموسوعة</h2></div>' +
        (failed
          ? '<div class="muted">تعذّر تحميل الموسوعة. المحتوى موجود جوه التطبيق، والمشكلة في قراءته هذه المرة.</div>' +
            '<button class="btn btn-primary" style="margin-top:12px" onclick="App.mwReload()">أعد المحاولة</button>'
          : '<div class="muted">جارٍ التحميل…</div>') +
        '</div></div>';
      if (!S._mw) { S._mw = 1; lazyData('data/mawsuah.js', 'mw'); }
      if (!failed && !S._mwT) {
        S._mwT = setTimeout(function () {
          S._mwT = 0;
          if (!window.MAWSUAH && S.screen === 'mawsuah') { S._mwSlow = 1; render(); }
        }, 7000);
      }
      return;
    }
    var cats = mwCats(), L = mwAll(), h = '', i;
    h += '<div class="screen"><div class="card bk-head"><div class="card-head"><h2>الموسوعة</h2><span class="chip-count">' + ar(L.length) + ' قول</span></div>' +
      '<div class="muted">أقوال وأحكام منقولة بنصها من مصادرها، ومع كل واحد الجهة والمصدر والتاريخ ورابط الأصل. مفيش تلخيص ولا صياغة من عندنا.</div>' +
      mwbCard() +
      '<input id="mwq" class="tin bk-q" placeholder="ابحث في الموسوعة" value="' + esc(MW.q) + '" oninput="App.mwQ(this.value)">' +
      '<div class="bk-cats">';
    for (i = 0; i < cats.length; i++) h += '<button class="chip' + (MW.cat === cats[i] ? ' on' : '') + '" onclick="App.mwCat(\'' + esc(cats[i]) + '\')">' + esc(cats[i]) + '</button>';
    h += '</div></div><div id="mwfull">' + mwbResults() + '</div><div id="mwlist">' + mwList() + '</div></div>';
    $('#main').innerHTML = h;
    mwbAfterRender();
  }
  V16API.mwReload = function () {
    S._mw = 0; S._mwSlow = 0; LZFAIL.mw = 0;
    try { var old = document.querySelectorAll('script[src*="mawsuah.js"]'); for (var i = 0; i < old.length; i++) old[i].parentNode.removeChild(old[i]); } catch (e) {}
    renderMawsuah();
  };
  V16API.mwQ = function (v) { MW.q = v; MW.lim = 12; var g = document.getElementById('mwlist'); if (g) g.innerHTML = mwList();
    var g2 = document.getElementById('mwfull'); if (g2) g2.innerHTML = mwbResults(); };
  V16API.mwCat = function (c) { MW.cat = c; MW.lim = 12; renderMawsuah(); };
  V16API.mwMore = function () { MW.lim = (MW.lim || 12) + 12; var g = document.getElementById('mwlist'); if (g) g.innerHTML = mwList(); };
  V16API.mwShow = function (i) {
    var L = mwFiltered(), b = L[i]; if (!b) return;
    var old = document.getElementById('mwsheet'); if (old) old.parentNode.removeChild(old);
    var others = '';
    if (b.others && b.others.length) {
      others = '<div class="mw-others"><b>أقوال أخرى في المسألة</b>';
      for (var j = 0; j < b.others.length; j++) {
        var x = b.others[j];
        others += '<div class="mw-oth"><div class="mw-who">' + esc(x.who || '') + '</div>' +
          '<div class="mw-ot">' + esc(x.t || '') + '</div>' +
          '<div class="mw-osrc">' + esc(x.src || '') + '</div></div>';
      }
      others += '</div>';
    }
    var h = '<div class="msheet on" id="mwsheet"><div class="ms-panel">' +
      '<div class="ms-head"><h2>عرض</h2><button class="ms-x" onclick="App.mwClose()">إغلاق</button></div>' +
      '<div class="mw-k">' + esc(b.k) + '</div>' +
      '<div class="mw-t">' + esc(b.t) + '</div>' +
      (b.who ? '<div class="mw-who">القائل: ' + esc(b.who) + '</div>' : '') +
      (b.mf ? '<div class="mw-mf">متفق عليه</div>' : '') +
      (b.q ? '<div class="mw-q">السؤال: ' + esc(b.q) + '</div>' : '') +
      '<div class="mw-a">' + esc(b.a) + '</div>' +
      others +
      '<div class="mw-meta"><span class="mw-sh">' + esc(b.sh) + '</span>' +
      '<span class="mw-src" data-lat>' + esc(b.src) + '</span>' +
      '<span class="mw-d">' + mwDate(b.d) + '</span></div>' +
      '<button class="btn btn-primary" style="margin-top:12px" onclick="App.mwOpen(' + i + ')">افتح الأصل</button>' +
      '</div></div>';
    document.body.insertAdjacentHTML('beforeend', h);
    var p = document.querySelector('#mwsheet .ms-panel'); if (p) p.scrollTop = 0;
  };
  V16API.mwClose = function () { var o = document.getElementById('mwsheet'); if (o) o.parentNode.removeChild(o); };
  V16API.mwOpen = function (i) {
    var L = mwFiltered(), b = L[i]; if (!b) return;
    /* v20.45: لو الاتنين فشلوا، نقول له بدل ما الضغط يعدّي من غير أثر */
    var ok = 0;
    try { if (window.Android && Android.openUrl) { Android.openUrl(b.u); ok = 1; } } catch (e) { ok = 0; }
    if (!ok) { try { if (window.open(b.u, '_blank')) ok = 1; } catch (e) { ok = 0; } }
    if (!ok) toast('تعذّر فتح الرابط');
  };


  /* ===== v26: الموسوعة الكاملة — تحميل مرة واحدة، تخزين على الجهاز، قراءة أوفلاين ===== */
  var MWB = {
    TAG: 'v20.26',
    PARTS: [
      { n: 'ch-01.json.gz', b: 3444138, c: 2245 },
      { n: 'ch-02.json.gz', b: 767475, c: 592 },
      { n: 'ch-03.json.gz', b: 560440, c: 509 },
      { n: 'ch-04.json.gz', b: 980240, c: 812 },
      { n: 'ch-05.json.gz', b: 2015253, c: 1308 },
      { n: 'ch-06.json.gz', b: 1052412, c: 708 },
      { n: 'ch-07.json.gz', b: 94002, c: 90 },
      { n: 'ch-08.json.gz', b: 3582720, c: 2222 },
      { n: 'ch-09.json.gz', b: 4611484, c: 3063 },
      { n: 'ch-10.json.gz', b: 2359554, c: 1532 },
      { n: 'ch-11.json.gz', b: 1585196, c: 1106 },
      { n: 'ch-12.json.gz', b: 221107, c: 178 },
      { n: 'ch-13.json.gz', b: 664963, c: 506 },
      { n: 'ch-14.json.gz', b: 821040, c: 571 },
      { n: 'ch-15.json.gz', b: 1848002, c: 1199 },
      { n: 'ch-16.json.gz', b: 150498, c: 100 },
      { n: 'ch-17.json.gz', b: 333834, c: 211 },
      { n: 'ch-18.json.gz', b: 832794, c: 440 },
      { n: 'ch-19.json.gz', b: 602039, c: 322 },
      { n: 'ch-20.json.gz', b: 202007, c: 104 },
      { n: 'ch-21.json.gz', b: 108900, c: 65 },
      { n: 'ch-22.json.gz', b: 531785, c: 365 },
      { n: 'ch-23.json.gz', b: 369154, c: 251 },
      { n: 'ch-24.json.gz', b: 1278377, c: 726 },
      { n: 'ch-25.json.gz', b: 1600313, c: 805 },
      { n: 'ch-26.json.gz', b: 2578038, c: 1175 },
      { n: 'ch-27.json.gz', b: 2349563, c: 1297 },
      { n: 'ch-28.json.gz', b: 771359, c: 382 },
      { n: 'ch-29.json.gz', b: 1183807, c: 661 },
      { n: 'ch-30.json.gz', b: 3927291, c: 2559 }
    ],
    state: 'idle', got: 0, done: 0, err: '', spaceMsg: '', idx: 0, cache: {}, cacheName: ''
  };
  MWB.base = (function () { try { var b = localStorage.getItem('mwbBase'); if (b) return b; } catch (e) {} return 'https://github.com/youssef-adhkar/adhkar-app/releases/download/' + MWB.TAG + '/'; })();
  MWB.total = 0; for (var _mb = 0; _mb < MWB.PARTS.length; _mb++) MWB.total += MWB.PARTS[_mb].b;
  function mwbMB(n) { return ar(Math.round(n / 1000000 * 10) / 10) + ' ميجا'; }
  function mwbDB() {
    return new Promise(function (res, rej) {
      try {
        var r = indexedDB.open('sakinah-mw', 1);
        r.onupgradeneeded = function () { try { if (!r.result.objectStoreNames.contains('parts')) r.result.createObjectStore('parts'); } catch (e) {} };
        r.onsuccess = function () { res(r.result); };
        r.onerror = function () { rej(r.error || new Error('تعذّر فتح التخزين')); };
      } catch (e) { rej(e); }
    });
  }
  function mwbPut(k, v) {
    return mwbDB().then(function (db) {
      return new Promise(function (res, rej) {
        var tx = db.transaction('parts', 'readwrite');
        tx.objectStore('parts').put(v, k);
        tx.oncomplete = function () { res(1); };
        tx.onerror = function () { rej(tx.error || new Error('تعذّر الحفظ')); };
      });
    });
  }
  function mwbGet(k) {
    return mwbDB().then(function (db) {
      return new Promise(function (res, rej) {
        var tx = db.transaction('parts', 'readonly'), rq = tx.objectStore('parts').get(k);
        rq.onsuccess = function () { res(rq.result || null); };
        rq.onerror = function () { rej(rq.error); };
      });
    });
  }
  function mwbDel(k) {
    return mwbDB().then(function (db) {
      return new Promise(function (res) {
        var tx = db.transaction('parts', 'readwrite');
        tx.objectStore('parts').delete(k);
        tx.oncomplete = function () { res(1); };
        tx.onerror = function () { res(0); };
      });
    });
  }
  function mwbGunzip(blob) {
    if (typeof DecompressionStream === 'undefined' || !blob.stream) return Promise.reject(new Error('فك الضغط مش مدعوم على الجهاز'));
    return new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).text();
  }
  function mwbLines(txt) { var a = txt.split('\n'), o = [], i; for (i = 0; i < a.length; i++) if (a[i].length > 2) o.push(a[i]); return o; }
  function mwbVerify(blob, p) {
    return blob.slice(0, 2).arrayBuffer().then(function (h) {
      var b = new Uint8Array(h);
      if (b[0] !== 31 || b[1] !== 139) throw new Error('الملف مش صالح');
      return mwbGunzip(blob);
    }).then(function (txt) {
      var arr;
      try { arr = JSON.parse(txt); } catch (e) { throw new Error('الملف تالف'); }
      if (!arr || arr.length !== p.c) throw new Error('عدد المدخلات مش مطابق');
      return 1;
    });
  }
  function mwbClearAll() {
    var jobs = [];
    for (var i = 0; i < MWB.PARTS.length; i++) jobs.push(mwbDel('tmp:' + MWB.PARTS[i].n));
    jobs.push(mwbDel('meta'));
    return Promise.all(jobs);
  }
  /* v20.34: بقايا التحميل القديم بس — مش الأبواب اللي خلصت */
  function mwbClearTmp() {
    var jobs = [], i;
    for (i = 0; i < MWB.PARTS.length; i++) jobs.push(mwbDel('tmp:' + MWB.PARTS[i].n));
    return Promise.all(jobs);
  }
  function mwbCard() {
    var h = '<div class="card mwb-card" id="mwbcard"><div class="mwb-h"><b>الموسوعة الكاملة</b><span class="mwb-n">' + ar(26104) + ' مدخل</span></div>';
    if (MWB.state === 'ready') {
      h += '<div class="mwb-ok">متاحة على الجهاز — بتفتح من غير نت.</div>' +
        '<button class="btn mwb-btn2" onclick="App.mwbDelete()">حذف النسخة المحفوظة</button>';
    } else if (MWB.state === 'downloading') {
      h += '<div class="mwb-bar"><i id="mwbfill" style="width:' + Math.round(MWB.got / MWB.total * 100) + '%"></i></div>' +
        '<div class="mwb-p" id="mwbp">' + ar(Math.round(mwbShown() / MWB.total * 100)) + '٪ · ' + mwbMB(mwbShown()) + ' من ' + mwbMB(MWB.total) + '</div>' +
        '<div class="mwb-s" id="mwbcur"></div>' +
        '<div class="mwb-s">الـ' + ar(509) + ' المدمجة شغالة عادي أثناء التحميل.</div>';
    } else if (MWB.state === 'failed') {
      h += '<div class="mwb-err">التحميل وقف: ' + esc(MWB.err) + '</div>' +
        '<div class="mwb-s">اللي نزل اتشال، والتحميل هيرجع من الأول.</div>' +
        '<button class="btn btn-primary mwb-btn" onclick="App.mwbRetry()">أعد المحاولة</button>';
    } else if (MWB.state === 'nospace') {
      h += '<div class="mwb-err">' + esc(MWB.spaceMsg) + '</div>' +
        '<div class="mwb-s">فضّي مساحة على الجهاز وبعدين جرّب تاني.</div>' +
        '<button class="btn mwb-btn2" onclick="App.mwbRetry()">أعد المحاولة</button>';
    } else {
      /* v20.28: التحميل بيمشي بالداونلودر الأصلي، والقراءة بدالة في الطبقة الأصلية.
         الزرار بيظهر بس لو الدالة دي موجودة، عشان مايبقاش فيه زرار مش شغال. */
      var _n0 = native();
      if (_n0 && _n0.dlStart && _n0.mwRead) {
        h += '<div class="mwb-s">الـ' + ar(509) + ' المدمجة شغالة من غير نت. نزّل الـ' + ar(MWB.PARTS.length) + ' باب مرة واحدة (' + mwbMB(MWB.total) + ') وتفضل على الجهاز.</div>' +
          '<button class="btn btn-primary mwb-btn" onclick="App.mwbStart()">تحميل الموسوعة</button>';
      } else {
        h += '<div class="mwb-s">الـ' + ar(509) + ' المدمجة شغالة من غير نت. تحميل الـ' + ar(MWB.PARTS.length) + ' باب مش متاح في النسخة دي — التحميل محتاج نسخة جديدة.</div>';
      }
    }
    h += '</div>';
    return h;
  }
  function mwbPatchCard() {
    var c = document.getElementById('mwbcard'); if (!c) return;
    var p = c.parentNode; var tmp = document.createElement('div'); tmp.innerHTML = mwbCard(); p.replaceChild(tmp.firstChild, c);
    if (MWB.state === 'downloading') mwbProgressUI();
  }
  /* v20.39: الشريط كان بيتحرك بس لما باب كامل يخلص، والباب الواحد بياخد دقيقة أو
     أكتر، فالشاشة كانت بتبان واقفة. بقى بيقرا نسبة الملف اللي بينزل من الداونلودر
     نفسه، وبيقول اسم الباب اللي شغال عليه. لو الداونلودر ما بلّغناش بنسبة، بنقول
     الباب بس من غير رقم مخترع. */
  function mwbShown() {
    var g = MWB.got, c = MWB.cur;
    if (c && c.name && c.size) g += Math.round(c.size * (c.pct || 0) / 100);
    if (g > MWB.total) g = MWB.total;
    return g;
  }
  function mwbProgressUI() {
    var f = document.getElementById('mwbfill'), p = document.getElementById('mwbp'), q = document.getElementById('mwbcur');
    var shown = mwbShown(), pc = Math.round(shown / MWB.total * 100);
    if (f) f.style.width = pc + '%';
    if (p) p.textContent = ar(pc) + '٪ · ' + mwbMB(shown) + ' من ' + mwbMB(MWB.total);
    if (q) {
      var c = MWB.cur || {}, at = -1, k;
      for (k = 0; k < MWB.PARTS.length; k++) if (MWB.PARTS[k].n === c.name) at = k;
      q.textContent = at < 0 ? '' : ('باب ' + ar(at + 1) + ' من ' + ar(MWB.PARTS.length) + (c.pct ? ' · ' + ar(c.pct) + '٪' : ''));
    }
  }
  var _mwbT = 0;
  function mwbWatchStop() { if (_mwbT) { clearInterval(_mwbT); _mwbT = 0; } }
  function mwbWatchStart() {
    mwbWatchStop();
    _mwbT = setInterval(function () {
      if (MWB.state !== 'downloading') { mwbWatchStop(); return; }
      var c = MWB.cur;
      if (!c || !c.name) return;
      var st = dlState(), act = (st && st.active) || [], i, pc = -1;
      for (i = 0; i < act.length; i++) if (act[i] && act[i].name === c.name) pc = act[i].pct;
      if (pc >= 0 && pc !== c.pct) { c.pct = pc; mwbProgressUI(); }
    }, 700);
  }
  function mwbResults() {
    if (!window.MWIDX || !MWIDX.t) { mwbIdxLoad(); return ''; }
    var q = normAr(MW.q || ''), out = [], i, row;
    if (!q) {
      return '<div class="mwb-sec"><div class="mwb-sec-h">الموسوعة الكاملة · ' + ar(MWIDX.t.length) + ' مدخل</div>' +
        '<div class="mwb-s">' + (MWB.state === 'ready' ? 'محفوظة على الجهاز — ابحث عادي.' : 'ابحث بالاسم، والنتيجة اللي مش محفوظة هتقولك إنها محتاجة التحميل.') + '</div></div>';
    }
    for (i = 0; i < MWIDX.t.length && out.length < 20; i++) {
      row = MWIDX.t[i];
      if (normAr(row[1]).indexOf(q) >= 0) out.push(row);
    }
    if (!out.length) return '<div class="mwb-sec"><div class="mwb-s">مفيش مدخل بالاسم ده في الكورس الكامل.</div></div>';
    var h = '<div class="mwb-sec"><div class="mwb-sec-h">من الموسوعة الكاملة · ' + ar(out.length) + '</div>';
    for (i = 0; i < out.length; i++) {
      row = out[i];
      var ready = MWB.state === 'ready';
      h += '<div class="card mw-card mwb-row">' +
        '<div class="mw-k">' + esc((MWIDX.ch[row[2]] || {}).k || '') + '</div>' +
        '<div class="mw-t">' + esc(row[1]) + '</div>' +
        '<div class="mwb-tag ' + (ready ? 'on' : '') + '">' + (ready ? 'محفوظ على الجهاز' : 'مش محمّل · يفتح بعد التحميل') + '</div>' +
        '<div class="mw-foot"><button class="mw-go" onclick="App.mwbTap(\'' + esc(String(row[0])) + '\',' + (+row[2]) + ')">' + (ready ? 'عرض' : 'تحميل') + '</button></div>' +
        '</div>';
    }
    return h + '</div>';
  }
  function mwbIdxLoad() {
    if (MWB.idx) return; MWB.idx = 1;
    var s = document.createElement('script');
    s.src = 'data/mw-index.js';
    s.onload = function () { var g = document.getElementById('mwfull'); if (g) g.innerHTML = mwbResults(); };
    s.onerror = function () { MWB.idx = 0; };
    document.body.appendChild(s);
  }
  function mwbAfterRender() { mwbIdxLoad(); mwbRestore(); }
  function mwbRestore() {
    if (MWB.state === 'ready' || MWB.state === 'downloading') return;
    mwbGet('meta').then(function (m) {
      if (m && m.done && m.tag === MWB.TAG) { MWB.state = 'ready'; mwbPatchCard(); var g = document.getElementById('mwfull'); if (g) g.innerHTML = mwbResults(); }
    }).catch(function () {});
  }
  /* v20.34: الفشل مش بيمسح اللي نزل */
  function mwbFail(msg) {
    mwbWatchStop();
    MWB.state = 'failed'; MWB.err = msg;
    return Promise.resolve().then(function () { mwbPatchCard(); var g = document.getElementById('mwfull'); if (g) g.innerHTML = mwbResults(); });
  }
  /* v20.43: navigator.storage.estimate() بيرجّع حصة الصفحة مش مساحة الجهاز، فكان
     ممكن يقول «فيه مساحة» والجهاز مليان والتحميل يفشل بعد شوية. بنسأل الطبقة
     الأصلية عن المساحة الحقيقية على قرص التطبيق. */
  function devFree() {
    var n = native();
    if (n && n.freeSpace) {
      try { var v = parseInt(String(n.freeSpace()), 10); if (v > 0) return v; } catch (e) {}
    }
    return -1;
  }
  function mwbStart() {
    if (MWB.state === 'downloading') return;
    var need = MWB.total + 8 * 1048576;
    var go = function () {
      MWB.state = 'downloading'; MWB.got = 0; MWB.done = 0; MWB.err = '';
      MWB.cur = { name: '', size: 0, pct: 0 };
      mwbPatchCard();
      mwbWatchStart();
      /* v20.34: مفيش مسح. اللي نزل قبل كده بيفضل، والتحميل بيكمّل الناقص بس. */
      mwbClearTmp().then(function () { return mwbRun(0); }).catch(function (e) { mwbFail(String(e && e.message || e)); });
    };
    var df0 = devFree();
    if (df0 >= 0) {
      if (df0 < need) {
        MWB.state = 'nospace';
        MWB.spaceMsg = 'محتاج ' + mwbMB(need) + ' مساحة فاضية، والمتاح ' + mwbMB(df0) + '.';
        mwbPatchCard();
        return;
      }
      go();
      return;
    }
    try {
      if (navigator.storage && navigator.storage.estimate) {
        navigator.storage.estimate().then(function (est) {
          var free = (est && est.quota ? est.quota - (est.usage || 0) : 0);
          if (est && est.quota && free < need) {
            MWB.state = 'nospace';
            MWB.spaceMsg = 'محتاج ' + mwbMB(need) + ' مساحة فاضية، والمتاح ' + mwbMB(free) + '.';
            mwbPatchCard(); return;
          }
          go();
        }).catch(function () { go(); });
        return;
      }
    } catch (e) {}
    go();
  }
  /* v20.28: القراءة من الطبقة الأصلية — الملف بينزل بالداونلودر الأصلي، والـbridge
     بيفك الضغط ويرجّع النص، فالصفحة ما بتحتاجش وصول لملفات التطبيق. */
  function mwbB64(b64) {
    var bin = atob(b64), n = bin.length, out = new Uint8Array(n), i;
    for (i = 0; i < n; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  /* الطبقة الأصلية بتفك الضغط وترجّع JSON كنص، فالصفحة ما بتلمسش الملف نفسه */
  function mwbReadJson(name) {
    var n = native();
    if (!n || !n.mwRead) return Promise.reject(new Error('القراءة مش متاحة في النسخة دي'));
    return new Promise(function (res, rej) {
      var v = '';
      try { v = String(n.mwRead(name) || ''); } catch (e) { rej(new Error('القراءة فشلت: ' + name)); return; }
      /* v20.42: الطبقة الأصلية بقت ترجّع السبب بدل سلسلة فاضية. الفاضي كان معناه
         «الملف مش موجود» و«الملف موجود بس مش مقروء» في نفس الوقت، فالشاشة كانت
         بتقول «مش موجود» والملف موجود فعلًا. */
      if (v.indexOf('ERR|') === 0) {
        var code = v.split('|')[1] || '';
        if (code === 'missing') { rej(new Error('الملف مش موجود على الجهاز: ' + name)); return; }
        if (code === 'read') { rej(new Error('الملف موجود بس مش مقروء: ' + name)); return; }
        if (code === 'badname') { rej(new Error('اسم الملف مش صالح: ' + name)); return; }
        rej(new Error('القراءة فشلت: ' + name)); return;
      }
      if (v.length < 2) { rej(new Error('الملف فاضي على الجهاز: ' + name)); return; }
      res(v);
    });
  }
  function mwbDlOne(p) {
    var n = native();
    if (!n || !n.dlStart) return Promise.reject(new Error('التحميل يعمل داخل التطبيق'));
    var have = '';
    try { have = n.dlHas(p.n) || ''; } catch (e) {}
    var kick = function () { try { n.dlStart(MWB.base + p.n + '?v=' + MWB.TAG, p.n); } catch (e) {} };
    if (!have) kick();
    var t0 = Date.now(), tries = 0;
    return new Promise(function (res, rej) {
      var step = function () {
        var got = '';
        try { got = n.dlHas(p.n) || ''; } catch (e) {}
        if (got) { res(1); return; }
        var el = Date.now() - t0;
        /* v20.31: الباب اللي بيتعلّق كان بيفضل ٣ دقايق (١٨٠ ثانية + محاولة تانية)
           والعدّاد واقف، فالمستخدم بيحس إن التحميل وقف. بقى ٤٥ ثانية. */
        if (el > 45000) { rej(new Error('التحميل طال')); return; }
        if (tries < 2 && el > 5000 * (tries + 1)) { tries++; kick(); }
        setTimeout(step, 400);
      };
      step();
    });
  }
  function mwbRun(i, fails) {
    fails = fails || {};
    if (i >= MWB.PARTS.length) return mwbCommit(fails);
    var p = MWB.PARTS[i], base = 0, k;
    for (k = 0; k < i; k++) base += MWB.PARTS[k].b;
    /* v20.34: الباب اللي خلص بيتحفظ باسمه النهائي على طول، فإعادة المحاولة بتنزّل
       الناقص بس. والملف اللي بينزل بيتقرا ويتحقق منه قبل ما نثق فيه: أي ملف نزل
       ناقص أو بايظ بيتمسح وبيتنزّل من الأول، بدل ما يفضل واقف مكانه ويقفل الباب. */
    var attempt = function (left) {
      return mwbGet(p.n).then(function (have) {
        if (have) return 1;
        MWB.cur = { name: p.n, size: p.b, pct: 0 };
        mwbProgressUI();
        return mwbDlOne(p).then(function () { return mwbReadJson(p.n); }).then(function (txt) {
          var cnt = 0;
          try { var arr = JSON.parse(txt); cnt = arr.length; arr = null; } catch (e) { throw new Error('الملف نزل ناقص أو تالف'); }
          if (!cnt) throw new Error('الباب فاضي');
          if (cnt !== p.c) throw new Error('عدد المداخل (' + cnt + ') مش زي المتوقع (' + p.c + ')');
          var blob = new Blob([txt]);
          txt = null;
          return mwbPut(p.n, blob).then(function () {
            blob = null;
            try { var nn = native(); if (nn && nn.dlDelete) nn.dlDelete(p.n); } catch (x) {}
            return 2;
          });
        });
      }).then(function () {
        MWB.got = base + p.b; MWB.cur = { name: '', size: 0, pct: 0 }; mwbProgressUI();
      }).catch(function (e) {
        var msg = String((e && e.message) || e);
        /* الملف اللي على الجهاز مش سليم: بيتمسح، والمحاولة الجاية بتنزّله من الأول */
        try { var n2 = native(); if (n2 && n2.dlDelete) n2.dlDelete(p.n); } catch (x) {}
        if (left > 0) return attempt(left - 1);
        fails[p.n] = msg;
      });
    };
    return attempt(1).then(function () { return mwbRun(i + 1, fails); });
  }
  function mwbCommit(fails) {
    fails = fails || {};
    var names = Object.keys(fails), k, first = names[0] || '', at = 0;
    if (names.length) {
      for (k = 0; k < MWB.PARTS.length; k++) if (MWB.PARTS[k].n === first) at = k + 1;
      return mwbFail('مش قدرت أنزّل ' + ar(names.length) + ' باب من ' + ar(MWB.PARTS.length) +
        '. أول واحد وقف: ' + first + ' (باب ' + ar(at) + ') — ' + fails[first] +
        '. اللي نزل محفوظ، والزرار بيكمّل من عنده.');
    }
    return mwbPut('meta', { done: 1, tag: MWB.TAG, n: 26104 }).then(function () {
      MWB.state = 'ready'; MWB.got = MWB.total;
      mwbPatchCard();
      var g = document.getElementById('mwfull'); if (g) g.innerHTML = mwbResults();
    });
  }

  function mwbFind(chIdx, id) {
    var p = MWB.PARTS[chIdx];
    if (!p) return Promise.reject(new Error('الباب مش معروف'));
    return mwbGet(p.n).then(function (b) {
      if (!b) throw new Error('الباب مش محفوظ');
      return b.text().then(function (t) { return t.charAt(0) === '[' ? t : mwbGunzip(b); });
    }).then(function (txt) {
      var arr = JSON.parse(txt), j;
      for (j = 0; j < arr.length; j++) if (String(arr[j].i) === String(id)) return arr[j];
      throw new Error('المدخل مش موجود');
    });
  }
  function mwbSheet(o) {
    var old = document.getElementById('mwsheet'); if (old) old.parentNode.removeChild(old);
    var h = '<div class="msheet on" id="mwsheet"><div class="ms-panel">' +
      '<div class="ms-head"><h2>عرض</h2><button class="ms-x" onclick="App.mwClose()">إغلاق</button></div>' +
      (o.__k ? '<div class="mw-k">' + esc(o.__k) + '</div>' : '') +
      '<div class="mw-t">' + esc(o.t || '') + '</div>' +
      (o.q ? '<div class="mw-q">السؤال: ' + esc(o.q) + '</div>' : '') +
      '<div class="mw-a">' + esc(o.a || '') + '</div>' +
      '<div class="mw-meta"><span class="mw-sh">' + esc(o.sh || '') + '</span>' +
      '<span class="mw-src" data-lat>' + esc(o.src || '') + '</span>' +
      '<span class="mw-d">' + mwDate(o.d) + '</span></div>' +
      (o.u ? '<button class="btn btn-primary" style="margin-top:12px" onclick="App.mwbSrc(\'' + esc(o.u) + '\')">افتح الأصل</button>' : '') +
      '</div></div>';
    document.body.insertAdjacentHTML('beforeend', h);
  }
  var V26API = {
    mwbStart: function () { mwbStart(); },
    mwbRetry: function () { MWB.state = 'idle'; mwbPatchCard(); mwbStart(); },
    mwbDelete: function () {
      mwbClearAll().then(function () {
        MWB.state = 'idle'; MWB.got = 0; mwbPatchCard();
        var g = document.getElementById('mwfull'); if (g) g.innerHTML = mwbResults();
      });
    },
    mwbTap: function (id, ch) {
      if (MWB.state !== 'ready') {
        var c = document.getElementById('mwbcard');
        if (c) { c.scrollIntoView({ behavior: 'smooth', block: 'center' }); c.classList.add('mwb-flash'); setTimeout(function () { c.classList.remove('mwb-flash'); }, 1600); }
        return;
      }
      mwbFind(+ch, String(id)).then(function (o) {
        o.__k = ((window.MWIDX && MWIDX.ch && MWIDX.ch[+ch]) || {}).k || '';
        mwbSheet(o);
      }).catch(function (e) {
        toast('تعذّر فتح المدخل: ' + String(e && e.message || e));
      });
    },
    mwbSrc: function (u) {
      try { if (window.Android && Android.openUrl) { Android.openUrl(u); return; } } catch (e) {}
      try { window.open(u, '_blank'); } catch (e) {}
    }
  };

  for (var _k26 in V26API) window.App[_k26] = V26API[_k26];
  /* فتح شيت الآية بالكود (لاختبار التدمير وللروابط المباشرة) */
  window.App.selectAyah = function (p, a, i, whole) { try { selectAt(p, a, (i == null ? -1 : i), !!whole); return 1; } catch (e) { return 0; } };
  for (var _k15 in V15API) window.App[_k15] = V15API[_k15];
  for (var _k16 in V16API) window.App[_k16] = V16API[_k16];
  for (var _k16b in V16B) window.App[_k16b] = V16B[_k16b];
  for (var _k161 in V161) window.App[_k161] = V161[_k161];
  window.App.framePreview = V17.framePreview;
  window.App.shareSync = V17.shareSync;


  /* ================= v18: تحديد آيات + مشاركة فيديو ================= */
  var MS = { on: false, p: 0, list: [] };
  var VS = { rec: '', size: '9:16', dur: 0, th: 'night', font: '' };
  /* v20.28: خط الآية في الفيديو بقى اختيار، وكل الخطوط دي محمّلة من ملفات التطبيق. */
  var VFONTS = [['', 'خط المصحف'], ['naskh', 'نسخ'], ['amiri', 'أميري'], ['ruqaa', 'رقعة']];
  function vpFamOf(id) {
    if (id === 'naskh') return '"Quran Naskh","Amiri Quran",serif';
    if (id === 'amiri') return '"Amiri","Amiri Quran",serif';
    if (id === 'ruqaa') return '"V20 Display","Amiri Quran",serif';
    return '';
  }
  function vsRec() {
    var r = null;
    for (var i = 0; i < RECS.length; i++) if (RECS[i].id === VS.rec && RECS[i].ea) r = RECS[i];
    if (r) return r;
    var d = syRec();
    if (d && d.ea) return d;
    for (var j = 0; j < RECS.length; j++) if (RECS[j].ea) return RECS[j];
    return RECS[0];
  }
  function eaUrlFor(rec, p, a) {
    var o = ayObj(p, a);
    if (!o || !rec || !rec.ea) return '';
    return EA + rec.ea + '/' + pad3(o[0]) + pad3(o[1]) + '.mp3';
  }
  function msHas(a) { return MS.list.indexOf(a) >= 0; }
  function msPaint() {
    var v = document.getElementById('vBody'); if (!v) return;
    var vw = document.getElementById('viewer');
    if (MS.on && ((!vw || !vw.classList.contains('on')) || curPage() !== MS.p)) { MS.on = false; MS.list = []; msBar(); return; }
    var els = v.querySelectorAll('.w, .an');
    for (var i = 0; i < els.length; i++) {
      var a = parseInt(els[i].getAttribute('data-a'), 10);
      if (msHas(a)) els[i].classList.add('msel'); else els[i].classList.remove('msel');
    }
  }
  function msBar() {
    var e = document.getElementById('msbar');
    if (!e) { e = document.createElement('div'); e.id = 'msbar'; e.className = 'msbar'; document.body.appendChild(e); }
    if (!MS.on || !MS.list.length) { e.classList.remove('on'); e.innerHTML = ''; return; }
    e.innerHTML = '<div class="msn">' + ar(MS.list.length) + ' آية</div>' +
      '<button class="msb" onclick="App.msVideo()">فيديو</button>' +
      '<button class="msb ghost" onclick="App.msAudio()">صوت</button>' +
      '<button class="msb ghost" onclick="App.msClear()">إلغاء</button>';
    e.classList.add('on');
  }
  var V18 = {};
  V18.msStart = function (a) {
    MS.on = true; MS.p = curPage();
    if (!msHas(a)) MS.list.push(a);
    msPaint(); msBar(); buzz(20);
    return true;
  };
  V18.msTap = function (e) {
    if (!MS.on) return false;
    var t = e.target && e.target.closest ? e.target.closest('.w, .an') : null;
    if (!t) return false;
    var a = parseInt(t.getAttribute('data-a'), 10);
    if (isNaN(a)) return false;
    var i = MS.list.indexOf(a);
    if (i >= 0) MS.list.splice(i, 1); else MS.list.push(a);
    msPaint(); msBar();
    if (!MS.list.length) { MS.on = false; }
    return true;
  };
  V18.msClear = function () { MS.on = false; MS.list = []; msPaint(); msBar(); };
  V18.msAudio = function () {
    var l = MS.list.slice().sort(function (x, y) { return x - y; });
    if (!l.length) return;
    if (l.length > 1) toast('مشاركة الصوت آية واحدة في المرة');
    try { V17.shareAudio(MS.p, l[0]); } catch (e) { toast('تعذّرت المشاركة'); }
    V18.msClear();
  };
  function vsEl() {
    var e = document.getElementById('vsheet');
    if (!e) { e = document.createElement('div'); e.id = 'vsheet'; e.className = 'vsheet'; document.body.appendChild(e); }
    return e;
  }
  V18.msVideo = function () {
    var l = MS.list.slice().sort(function (x, y) { return x - y; });
    if (!l.length) { toast('اختر آية الأول'); return; }
    var recs = [], i;
    for (i = 0; i < RECS.length; i++) if (RECS[i].ea) recs.push(RECS[i]);
    var cur = vsRec();
    var h = '<div class="vs-grab"></div><div class="vs-h"><b>مشاركة فيديو</b><span>' + ar(l.length) + ' آية · ' + esc(sName((ayObj(MS.p, l[0]) || [0])[0])) + '</span>' +
      '<button class="vs-x" onclick="App.vsClose()">✕</button></div>';
    h += '<div class="vs-lbl">القارئ</div><div class="vs-recs">';
    for (i = 0; i < recs.length; i++) h += '<button class="vs-rec' + (recs[i].id === cur.id ? ' on' : '') + '" onclick="App.vsRec(\'' + recs[i].id + '\')">' + esc(recs[i].n) + '</button>';
    h += '</div>';
    h += '<div class="vs-lbl">المقاس</div><div class="vs-seg">' +
      '<button class="' + (VS.size === '9:16' ? 'on' : '') + '" onclick="App.vsSize(\'9:16\')">٩:١٦</button>' +
      '<button class="' + (VS.size === '1:1' ? 'on' : '') + '" onclick="App.vsSize(\'1:1\')">١:١</button></div>';
    h += '<div class="vs-lbl">مدة عرض كل آية</div><div class="vs-seg">' +
      '<button class="' + (VS.dur === 0 ? 'on' : '') + '" onclick="App.vsDur(0)">بطول الصوت</button>' +
      '<button class="' + (VS.dur === 3 ? 'on' : '') + '" onclick="App.vsDur(3)">٣ ث</button>' +
      '<button class="' + (VS.dur === 5 ? 'on' : '') + '" onclick="App.vsDur(5)">٥ ث</button>' +
      '<button class="' + (VS.dur === 8 ? 'on' : '') + '" onclick="App.vsDur(8)">٨ ث</button></div>';
    /* v20.31: سبع تخصصات، كل واحد شكل مش لون */
    var THS = [['night', 'ليلي'], ['day', 'نهاري'], ['navy', 'كحلي'], ['ink', 'فحمي'],
      ['mushaf', 'مصحفي'], ['stone', 'حجري'], ['dusk', 'شفق']];
    h += '<div class="vs-lbl">خط الآية</div><div class="vs-seg vs-fn">';
    for (var fz = 0; fz < VFONTS.length; fz++) {
      h += '<button class="' + (VS.font === VFONTS[fz][0] ? 'on' : '') + '" onclick="App.vsFont(\'' + VFONTS[fz][0] + '\')">' + VFONTS[fz][1] + '</button>';
    }
    h += '</div>';
    h += '<div class="vs-lbl">خلفية الفيديو</div><div class="vs-seg vs-th">';
    for (var ti = 0; ti < THS.length; ti++) {
      h += '<button class="' + (VS.th === THS[ti][0] ? 'on' : '') + '" onclick="App.vsTheme(\'' + THS[ti][0] + '\')">' + THS[ti][1] + '</button>';
    }
    h += '</div>';
    h += '<button class="vs-go" onclick="App.vsMake()">معاينة واعمل الفيديو</button>';
    var e = vsEl(); e.innerHTML = h; e.classList.add('on');
    var b = document.getElementById('msbar'); if (b) b.classList.remove('on');
  };
  V18.vsClose = function () {
    var e = document.getElementById('vsheet'); if (e) e.classList.remove('on');
    if (MS.on && MS.list.length) msBar();
  };
  V18.vsRec = function (id) { VS.rec = id; V18.msVideo(); };
  V18.vsSize = function (sz) { VS.size = sz; V18.msVideo(); };
  V18.vsDur = function (d) { VS.dur = d; V18.msVideo(); };
  V18.vsTheme = function (t) { VS.th = t; V18.msVideo(); };
  V18.vsFont = function (f) { VS.font = f || ''; V18.msVideo(); };
  V18.vsMake = function () {
    var l = MS.list.slice().sort(function (x, y) { return x - y; });
    if (!l.length) { toast('اختر آية الأول'); return; }
    var p = MS.p, rec = vsRec();
    V18.vsClose();
    var b = document.getElementById('msbar'); if (b) b.classList.remove('on');
    V19.vpOpen(p, l, rec);
  };
  V18.shVideo = function () {
    if (!S.sel) return;
    var p = S.sel.p, a = S.sel.a;
    shClose();
    MS.on = true; MS.p = p; MS.list = [a];
    msPaint(); msBar(); V18.msVideo();
  };
  V18.shMulti = function () {
    if (!S.sel) return;
    var p = S.sel.p, a = S.sel.a;
    shClose();
    MS.on = true; MS.p = p; MS.list = [a];
    msPaint(); msBar();
  };
  window.App = window.App || {};
  App.gsGo = gsGo; App.gsMore = gsMore; App.openGSearch = openGSearch;
  App.shVideo = V18.shVideo; App.shMulti = V18.shMulti;
  App.msStart = V18.msStart; App.msTap = V18.msTap; App.msClear = V18.msClear;
  App.msVideo = V18.msVideo; App.msAudio = V18.msAudio;
  App.vsClose = V18.vsClose; App.vsRec = V18.vsRec; App.vsSize = V18.vsSize;
  App.vsDur = V18.vsDur; App.vsTheme = V18.vsTheme; App.vsMake = V18.vsMake;
  /* v20.28: منتقي الخط لازم يكون متصدّر على App، وإلا الزر بيبان ومش بيعمل حاجة. */
  App.vsFont = V18.vsFont;

  document.addEventListener('DOMContentLoaded', function () {
    try {
      var q = (location.search || '').replace('?', '').split('&'), qo = {};
      for (var i = 0; i < q.length; i++) { var kv = q[i].split('='); if (kv[0]) { var vv = kv.slice(1).join('='); try { vv = decodeURIComponent(vv.replace(/\+/g, ' ')); } catch (e) {} qo[kv[0]] = vv; } }
      try { window.addEventListener('pagehide', mirrorAll); window.addEventListener('beforeunload', mirrorAll); document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') mirrorAll(); }); } catch (e) {}
      setInterval(function () {
        try {
          var tt = resolveTheme(), sk = seasonNow(), de = document.documentElement;
          if (de.getAttribute('data-theme') !== tt || (de.getAttribute('data-skin') || '') !== sk) applyTheme();
        } catch (e) {}
      }, 60000);
      lzIdle(function () { try { pushRotaPool(); autoBackupNow(false); pushWidgetData(); pushFastPlan(); adaptReminders(); syncFocus(); var nn = native(); if (nn && nn.logOpen) nn.logOpen(); if (nn && nn.setSecOpts) nn.setSecOpts(load('notifyOpen', '0') === '1', load('intruder', '0') === '1'); } catch (e) {} });
      try { if (lockOn()) showLock(); } catch (e) {}
      try { App.initV13(); } catch (e) {}
      try { App.initV14(); } catch (e) {}
      try { App.initV15(); } catch (e) {}
      try { App.initV16(); } catch (e) {}
      setTimeout(function () { lzIdle(function () { QUR(); }); }, 2200);
      loadLoc();
      applyFont();
      applyHC();
      if (qo.t === 'day' || qo.t === 'night' || qo.t === 'amoled') store('theme', qo.t);
      if (!load('ob', '') && !qo.s && !qo.adhan && qo.nosplash !== '1') S.screen = 'setup';
      if (qo.s === 'setup') S.screen = 'setup';
      if (qo.hbrowse) setTimeout(function () { App.browseHadith(parseInt(qo.hbrowse, 10) || 1); }, 500);
      if (qo.hno) setTimeout(function () { App.openHadith(parseInt(qo.hno, 10)); }, 600);
      if (qo.noanim === '1') { var st = document.createElement('style'); st.textContent = '*{animation:none!important;transition:none!important}'; document.head.appendChild(st); }
      if (qo.hf === '1') { setTimeout(function () { openHadithFull(parseInt(qo.hi || '0', 10) || 0); }, 160); }
      if (qo.adhan === '1') { setTimeout(function () { renderAdhanScreen(qo); }, 120); }
      if (qo.ask === '1') { setTimeout(function () { renderAskScreen(qo); }, 90); }
      if (qo.coachp) { CO.p = parseInt(qo.coachp, 10) || 0; CO.lvl = parseInt(qo.lvl || '2', 10); }
      if (qo.pr) PR.i = parseInt(qo.pr, 10);
      if (qo.s === 'adhkar' || qo.s === 'wird' || qo.s === 'mushaf' || qo.s === 'sunnah' || qo.s === 'settings' || qo.s === 'tasbih' || qo.s === 'qibla' || qo.s === 'friday' || qo.s === 'ramadan' || qo.s === 'search' || qo.s === 'stats' || qo.s === 'names' || qo.s === 'nawawi' || qo.s === 'mawaqif' || qo.s === 'duas' || qo.s === 'cal' || qo.s === 'mtimes' || qo.s === 'khatma' || qo.s === 'coach' || qo.s === 'prophets' || qo.s === 'sec' || qo.s === 'riyad' || qo.s === 'audio') S.screen = qo.s;
      if (qo.tab) S.sunTab = parseInt(qo.tab, 10) || 0;
      if (qo.page) setTimeout(function () { openPage(qo.page); }, 80);
      if (qo.q) S.qQ = qo.q;
      if (qo.taf) setTimeout(function () { if ($('#viewer').classList.contains('on')) toggleTafsir(); }, 240);
      if (qo.loc) setTimeout(function () { openLoc(); }, 220);
      if (qo.dua) setTimeout(function () { var m = $('#duaModal'); if (m) m.classList.add('on'); }, 300);
      if (qo.tap) setTimeout(function () { var n = parseInt(qo.tap, 10) || 0; for (var i = 0; i < n; i++) App.tap(); }, 500);
      if (qo.scroll) setTimeout(function () { var m = $('#main'); if (m) { m.style.scrollBehavior = 'auto'; m.scrollTop = parseInt(qo.scroll, 10) || 0; } smapUpdate(); }, 400);
      if (qo.selw) setTimeout(function () { var q = qo.selw.split(','); S.selW = { p: S.viewerList[S.viewerIdx], a: parseInt(q[0], 10), i: parseInt(q[1], 10) }; paintTafsir(); }, 600);
      if (qo.pp !== undefined) {
        var pi = parseInt(qo.pp, 10) || 2;
        var ci = 3;
        for (var z = 0; z < DATA.length; z++) if (DATA[z].id === 'afterprayer') ci = z;
        S.screen = 'adhkar'; S.cat = ci;
        S.ppName = qo.pn || '';
        try { store('prayed_' + dayKey() + '_' + pi, '1'); } catch (e) {}
        saveProgress(ci, { d: dayKey(), i: 0, c: DATA[ci] && DATA[ci].items[0] ? DATA[ci].items[0].count : 0 });
      }
      if (qo.ghdet !== undefined) setTimeout(function () { App.go('sunnah'); App.sunTab(3); setTimeout(function () { App.ghazGo(parseInt(qo.ghdet, 10) || 0); }, 700); }, 300);
      if (qo.shareimg === '1') setTimeout(function () { App.previewAyahImage(parseInt(qo.page||2,10)||2, parseInt(qo.ayah||1,10)||1); }, 700);
      if (qo.lp) store('lastPage', String(parseInt(qo.lp,10)||1));
      if (qo.vp) setTimeout(function () { S.screen = 'mushaf'; render(); openPage(parseInt(qo.vp, 10) || 1); if (qo.sel) setTimeout(function () { var q2 = qo.sel.split(':'); S.noScrollSel = true; selectAt(parseInt(qo.vp, 10) || 1, parseInt(q2[0], 10), parseInt(q2[1], 10), parseInt(q2[1], 10) < 0); if (qo.pane) { SH.pane = qo.pane; sheetPaint(); } }, 200); if (qo.vm) { store('vmode', qo.vm); repaintPage(false); } }, 400);
      if (qo.test === '1') setTimeout(function(){ App.go('mushaf'); setTimeout(function(){ App.openPage(parseInt(qo.lp||2,10)||2); setTimeout(function(){ App.testMode(); }, 300); }, 300); }, 250);
      if (qo.sah !== undefined) setTimeout(function () { App.go('sunnah'); App.sunTab(4); setTimeout(function () { App.sahabi(parseInt(qo.sah,10)||0); }, 500); }, 250);
      if (qo.cat) S.cat = parseInt(qo.cat, 10) || 0;
      if (qo.i && DATA[S.cat]) {
        var ii = Math.min(parseInt(qo.i, 10) || 0, DATA[S.cat].items.length);
        saveProgress(S.cat, { d: dayKey(), i: ii, c: ii < DATA[S.cat].items.length ? DATA[S.cat].items[ii].count : 0 });
      }
    } catch (e) {}
    var sp = $('#splash');
    if (sp) { if (/[?&]nosplash/.test(location.search || '')) sp.classList.add('off'); else setTimeout(function () { sp.classList.add('off'); setTimeout(function () { if (sp.parentNode) sp.parentNode.removeChild(sp); }, 400); }, 350); }
    var h = $('#hijri');
    if (h) h.textContent = hijri();
    var lc = $('#lClose');
    if (lc) lc.addEventListener('click', closeLoc);
    var tb = $('#themeBtn');
    if (tb) tb.addEventListener('click', function () {
      var cur = resolveTheme();
      setTheme(cur === 'day' ? 'night' : 'day');
      render();
    });
    var vb = $('#vBody'), tx = 0, ty = 0, pinchD = 0, zoom = 1;
    vb.addEventListener('touchstart', function (e) {
      if (e.touches && e.touches.length === 2) {
        var dx = e.touches[0].clientX - e.touches[1].clientX;
        var dy = e.touches[0].clientY - e.touches[1].clientY;
        pinchD = Math.sqrt(dx * dx + dy * dy);
      }
    }, { passive: true });
    vb.addEventListener('touchmove', function (e) {
      if (e.touches && e.touches.length === 2 && pinchD > 0) {
        var dx = e.touches[0].clientX - e.touches[1].clientX;
        var dy = e.touches[0].clientY - e.touches[1].clientY;
        var d = Math.sqrt(dx * dx + dy * dy);
        var z = Math.max(1, Math.min(4, zoom * (d / pinchD)));
        var pg = vb.querySelector('.mpage');
        if (pg) pg.style.transform = 'scale(' + z.toFixed(2) + ')';
        if (e.cancelable) e.preventDefault();
      }
    }, { passive: false });
    vb.addEventListener('touchend', function (e) {
      if (e.touches && e.touches.length === 2) return;
      var pg = vb.querySelector('.mpage');
      if (pg) {
        var m = /scale\(([\d.]+)\)/.exec(pg.style.transform || '');
        if (m) zoom = parseFloat(m[1]) || 1;
        if (e.touches && e.touches.length === 0 && zoom < 1.05) { zoom = 1; pg.style.transform = ''; }
      }
      pinchD = 0;
    }, { passive: true });
    var tClose = $('#tClose');
    if (tClose) tClose.addEventListener('click', function () { $('#tpanel').classList.remove('on'); });
    vb.addEventListener('click', function () {
      var v = $('#viewer');
      if (v && v.classList.contains('testing')) v.classList.toggle('peek');
    });
    vb.addEventListener('touchstart', function (e) {
      if (!e.touches || !e.touches.length) return;
      tx = e.touches[0].clientX; ty = e.touches[0].clientY;
    }, { passive: true });
    vb.addEventListener('touchend', function (e) {
      if (!e.changedTouches || !e.changedTouches.length) return;
      var ex = e.changedTouches[0].clientX, ey = e.changedTouches[0].clientY;
      var dx = ex - tx, dy = ey - ty;
      if (Math.abs(dx) < 40 && Math.abs(dy) < 40) {
        if (S.vtext) return;
        var w = vb.clientWidth || 390;
        if (ex < w * 0.32) { vStep(1); return; }
        if (ex > w * 0.68) { vStep(-1); return; }
        return;
      }
      if (Math.abs(dx) < Math.abs(dy) * 1.2) return;
      /* v20.31: مسار السحب بيقلّب الصفحة بنفسه وبيخلّيها تتبع الإصبع. لو اشتغل
         في نفس الليلة، ما ينفعش التقليب القديم (٤٠ بكسل) يقلّب كمان، وإلا الصفحة
         تقلب مرتين أو تقلب قبل ما الإصبع يوصل. */
      var lastDrag = Number((document.documentElement.dataset || {}).mpdrag || 0);
      if (Date.now() - lastDrag < 500) return;
      /* v20.50: اتجاه واحد مع مناطق اللمس — السحب لليسار يجيب الصفحة اللي بعدها
         (الثلث الشمال بيعمل vStep(1) باللمس)، والسحب لليمين بيرجّع */
      if (dx < 0) vStep(1); else vStep(-1);
    }, { passive: true });
    var vPrev = $('#vPrev'), vNext = $('#vNext');
    if (vPrev) vPrev.addEventListener('click', function () { vStep(-1); });
    if (vNext) vNext.addEventListener('click', function () { vStep(1); });
    var vmb = $('#vMenuBtn');
    if (vmb) vmb.addEventListener('click', function (e) {
      e.stopPropagation();
      if (V15API.vOpts) V15API.vOpts();
    });
    initV12();
    applyTheme();
    render();
    remMaybe();
    lzIdle(function () {
      lazyData('data/ghazawat.js', 'ghaz');
      lazyData('data/nawawi40.js', 'naw');
      lazyData('books.js', 'books');
    });
    var mEl = $('#main');
    if (mEl) {
      var _scPending = false;
      mEl.addEventListener('scroll', function () {
        if (_scPending) return;
        _scPending = true;
        requestAnimationFrame(function () { _scPending = false; smapUpdate(); gmapUpdate(); seerahUpdate(); revealSweep(); });
      }, { passive: true });
    }
    smapUpdate();
    window.addEventListener('resize', positionSeg);
    window.addEventListener('orientationchange', positionSeg);
    setInterval(function () {
      if (themePref() === 'auto') applyTheme();
      var hh = $('#hijri');
      if (hh) hh.textContent = hijri();
    }, 60000);
  });
  /* ================= v19: فيديو أنيميشن ٦٠ فريم + مزامنة كلمات ================= */

  var WT = null, WTL = false;
  /* بيانات توقيت الكلمات: من quran-align (CC BY 4.0) — تُحمَّل مرة واحدة عند أول فيديو */
  function wtLoad() {
    if (WTL) return WT || {};
    WTL = true;
    var txt = null;
    try { var x = new XMLHttpRequest(); x.open('GET', 'data/wt.js', false); x.send(); txt = x.responseText; } catch (e) {}
    if (!txt) { try { if (typeof Android !== 'undefined' && Android && Android.asset) txt = Android.asset('wt.js'); } catch (e) {} }
    if (txt) { try { (new Function(txt))(); } catch (e) {} }
    WT = window.WT || {};
    return WT;
  }
  function wtHas(ea) { var w = wtLoad(); return !!(w && w[ea]); }
  /* "n.s0.d1…d(n-1).end" -> [[startMs,endMs],…] */
  function wtDecode(pack) {
    if (!pack) return null;
    var p = pack.split('.');
    var n = parseInt(p[0], 36);
    if (!n || n < 1 || p.length < n + 2) return null;
    var st = [], i, t = parseInt(p[1], 36);
    st.push(t);
    for (i = 1; i < n; i++) { t += parseInt(p[i + 1], 36); st.push(t); }
    var end = parseInt(p[n + 1], 36);
    var out = [];
    for (i = 0; i < n; i++) out.push([st[i], i < n - 1 ? st[i + 1] : end]);
    return out;
  }
  function wtAyah(ea, s, a) {
    var w = wtLoad()[ea];
    if (!w) return null;
    var surah = w[String(s)];
    if (!surah) return null;
    var arr = surah.split(';');
    if (a - 1 < 0 || a - 1 >= arr.length) return null;
    return wtDecode(arr[a - 1]);
  }
  function wtLetters(w) {
    return String(w).replace(/[\u064B-\u0652\u0670\u06D6-\u06ED\u0640\u06DD\u061C]/g, '').replace(/\s/g, '').length || 1;
  }
  function wtHasLetters(w) { return /[\u0621-\u063A\u0641-\u064A\u0671-\u06D3]/.test(String(w)); }
  /* تقدير: توزيع مدة الآية على الكلمات بحسب عدد حروف كل كلمة (مش مزامنة حقيقية) */
  function wtEstimate(ws, durMs) {
    var sum = 0, i, out = [], t = 0;
    for (i = 0; i < ws.length; i++) sum += wtLetters(ws[i]);
    var usable = Math.max(500, durMs - 140);
    for (i = 0; i < ws.length; i++) {
      var d = usable * wtLetters(ws[i]) / sum;
      out.push([Math.round(t), Math.round(t + d)]);
      t += d;
    }
    return out;
  }

  /* يبني شرائح الفيديو: نص الآية + الكلمات بإزاحات الحروف + توقيت كل كلمة */
  function v19Segs(p, list, rec) {
    var out = [], real = wtHas(rec.ea), i;
    for (i = 0; i < list.length; i++) {
      var a = list[i], o = ayObj(p, a);
      if (!o) continue;
      var text = o[2] || '', ws = ayWords(o).ws, s = o[0];
      var starts = [], cur = 0, j;
      for (j = 0; j < ws.length; j++) {
        var at = text.indexOf(ws[j], cur);
        if (at < 0) at = cur;
        starts.push(at);
        cur = at + ws[j].length;
      }
      var realIdx = [], k;
      for (k = 0; k < ws.length; k++) if (wtHasLetters(ws[k])) realIdx.push(k);
      var tm = real ? wtAyah(rec.ea, s, a) : null;
      var map = null;
      if (tm) {
        if (tm.length === realIdx.length) map = tm;
        else if (a === 1 && s !== 1 && realIdx.length === tm.length + 4) {
          var cut = realIdx.slice(4), mt = [];
          for (k = 0; k < cut.length; k++) mt.push(tm[k]);
          map = mt; realIdx = cut;
        }
      }
      var words = [], est = 1, wi = 0;
      for (k = 0; k < ws.length; k++) {
        var cs = starts[k], ce = cs + ws[k].length;
        if (map && realIdx[wi] === k) {
          words.push([cs, ce, map[wi][0], map[wi][1]]); wi++; est = 0;
        } else if (wtHasLetters(ws[k])) {
          words.push([cs, ce, -1, -1]);
        } else {
          words.push([cs, ce, -2, -2]); /* علامة وقف: مش كلمة */
        }
      }
      out.push({
        text: text, label: ar(a), audio: eaUrlFor(rec, p, a),
        words: words, est: est
      });
    }
    return { reciter: rec.n, surah: sName((ayObj(p, list[0]) || [0])[0]), theme: (VS.th || 'night'), segs: out };
  }

  /* --------------------------- المشغّل/المعاينة --------------------------- */
  var VP = { data: null, i: 0, on: false, playing: false, audio: null, est: false, dur: 0, raf: 0, busy: false, els: null, tm: null, tmk: '' };

  function vpEl() {
    var e = document.getElementById('vplay');
    if (!e) { e = document.createElement('div'); e.id = 'vplay'; e.className = 'vplay'; document.body.appendChild(e); }
    return e;
  }
  function vpClose() {
    VP.on = false; VP.playing = false;
    try { if (VP.audio) { VP.audio.pause(); VP.audio.src = ''; } } catch (e) {}
    VP.audio = null;
    if (VP.raf) { cancelAnimationFrame(VP.raf); VP.raf = 0; }
    var e = document.getElementById('vplay'); if (e) e.classList.remove('on');
  }
  function vpOpen(data) {
    VP.data = data; VP.i = 0; VP.on = true; VP.busy = false; VP.els = null; VP.tm = null; VP.tmk = ''; VP.cur = -2;
    var e = vpEl();
    var seg = data.segs[0] || {};
    var h = '<div class="vp-bg"></div><div class="vp-glow"></div><div class="vp-frame"></div>' +
      '<div class="vp-head"><div class="vp-sura">' + esc(data.surah) + '</div>' +
      '<div class="vp-rec">تلاوة ' + esc(data.reciter) + '</div></div>' +
      '<div class="vp-mid"><div class="vp-ayah" id="vpAyah"></div><div class="vp-lbl" id="vpLbl"></div></div>' +
      '<div class="vp-sync" id="vpSync"></div>' +
      '<div class="vp-prog"><i id="vpBar"></i></div>' +
      '<div class="vp-ctl">' +
      '<button class="vp-b" id="vpPlay">▮▮</button>' +
      '<button class="vp-b vp-prev" id="vpPrev">السابقة</button>' +
      '<button class="vp-b vp-next" id="vpNext">التالية</button>' +
      '<button class="vp-b vp-sh" id="vpShare">احفظ الفيديو</button>' +
      '<button class="vp-b vp-x" id="vpX">إغلاق</button></div>' +
      '<div id="vpNote" style="position:absolute;left:12px;right:12px;top:64px;z-index:9;text-align:center;font-size:12px;line-height:1.7;color:#e8d9a8;opacity:.85">التصدير بيسجّل بطول الآية، فسيب التطبيق مفتوح والشاشة شغالة.</div>' +
      '<div id="vpDone" style="position:absolute;left:12px;right:12px;bottom:120px;z-index:9;text-align:center;font-size:12px;line-height:1.8;color:#e8d9a8;word-break:break-all"></div>' +
      '<div class="vp-err" id="vpErr"></div>' +
      '<div class="vp-busy" id="vpBusy"><div class="vp-busy-in"><div class="vp-spin"></div><div class="vp-bt" id="vpBt">نجهّز الفيديو…</div><div class="vp-bbar"><i id="vpBbar"></i></div></div></div>';
    e.innerHTML = h;
    /* v20.28: المعاينة بتاخد تخصص الفيديو نفسه، مش ليلي/نهاري بس. */
    e.className = 'vplay th-' + (data.theme || 'night') + ' ' + (data.theme === 'day' ? 'day' : 'night');
    e.classList.add('on');
    document.getElementById('vpX').onclick = vpClose;
    document.getElementById('vpPlay').onclick = vpToggle;
    document.getElementById('vpPrev').onclick = function () { vpGo(VP.i - 1); };
    document.getElementById('vpNext').onclick = function () { vpGo(VP.i + 1); };
    /* v20.9: the button asks this phone what it can do, once, and takes the path that
       works there. An mp4 with real AAC when the page can make one; otherwise the
       native encoder as before, and we say plainly why. */
    document.getElementById('vpShare').onclick = vpRecTap;
    vpPaint();
    vpPlay(0);
  }
  function vpPaint() {
    var d = VP.data; if (!d) return;
    var seg = d.segs[VP.i]; if (!seg) return;
    var ws = seg.words, i, h = '';
    for (i = 0; i < ws.length; i++) {
      var cs = ws[i][0], ce = ws[i][1];
      h += '<span class="vpw" data-i="' + i + '">' + esc(seg.text.slice(cs, ce)) + '</span> ';
    }
    var ay = document.getElementById('vpAyah');
    if (ay) {
      /* v20.28: المعاينة تلبس نفس خط الفيديو، وإلا اللي بيشوفه مش اللي هيتصدّر. */
      ay.style.fontFamily = vpFamOf(VS.font) || ((VPR[VS.th] || VPR.night).fam) || '';
      ay.innerHTML = h; ay.classList.remove('in');
      /* v20.28: الرقعة وأميري أعرض من المصحفي، بمقاس ثابت بتطلع بره الكادر. نتصغّر لحد ما تدخل. */
      ay.style.fontSize = '';
      var fsz = 34;
      while (fsz > 18 && ay.clientWidth > 0 && ay.scrollWidth > ay.clientWidth + 1) {
        fsz -= 2; ay.style.fontSize = fsz + 'px';
      }
      VP.els = ay.querySelectorAll('.vpw');
      VP.tmk = '';
      try { vpPrevSetup(); } catch (e) { VP.pvCv = null; }
    }
    var lb = document.getElementById('vpLbl');
    if (lb) lb.innerHTML = seg.label ? '<span class="vpnum">' + esc(seg.label) + '</span>' : '';
    var sy = document.getElementById('vpSync');
    if (sy) {
      sy.innerHTML = seg.est ? 'توقيت الكلمات: <b>تقدير</b> (لا يتوفر لهذا القارئ توقيت موثّق)' : 'توقيت الكلمات: <b>حقيقي</b> (quran-align)';
      sy.className = 'vp-sync' + (seg.est ? ' est' : '');
    }
    var bt = document.getElementById('vpPlay');
    if (bt) bt.textContent = VP.playing ? '▮▮' : '▶';
    var bar = document.getElementById('vpBar');
    if (bar) bar.style.transform = 'scaleX(' + ((VP.i + 1) / d.segs.length) + ')';
  }
  function vpPlay(i) {
    var d = VP.data; if (!d || !d.segs[i]) return;
    VP.i = i;
    try { if (VP.audio) { VP.audio.pause(); VP.audio.onended = null; VP.audio.onerror = null; VP.audio.onloadedmetadata = null; VP.audio.ontimeupdate = null; } } catch (e) {}
    var au = new Audio();
    VP.audio = au;
    VP.dur = 0; VP.est = !!d.segs[i].est;
    au.src = d.segs[i].audio;
    au.onloadedmetadata = function () {
      VP.dur = (au.duration || 0) * 1000;
      VP.tmk = '';
      vpTick();
    };
    au.onerror = function () { toast('تعذّر تحميل صوت الآية. تأكد من الإنترنت.'); VP.playing = false; vpPaint(); };
    au.onended = function () { if (VP.i + 1 < d.segs.length) vpPlay(VP.i + 1); else { VP.playing = false; vpPaint(); } };
    vpPaint();
    var pr = au.play();
    if (pr && pr.then) pr.then(function () { VP.playing = true; vpPaint(); }).catch(function () { VP.playing = false; vpPaint(); });
    else { VP.playing = true; vpPaint(); }
    setTimeout(function () { var ay = document.getElementById('vpAyah'); if (ay) ay.classList.add('in'); }, 40);
    if (!VP.raf) vpLoop();
  }
  function vpToggle() {
    if (!VP.audio) { vpPlay(VP.i); return; }
    if (VP.playing) { VP.audio.pause(); VP.playing = false; }
    else { VP.audio.play(); VP.playing = true; }
    vpPaint();
  }
  function vpGo(i) {
    var d = VP.data; if (!d) return;
    if (i < 0) i = 0;
    if (i >= d.segs.length) { vpClose(); return; }
    vpPlay(i);
  }
  function vpTimes(seg, durMs) {
    /* لو التوقيت حقيقي نستخدمه؛ لو تقدير نوزّع المدة على الكلمات */
    var ws = seg.words, i, out = [], idx = [];
    for (i = 0; i < ws.length; i++) if (ws[i][2] >= 0) idx.push(i);
    if (!seg.est) {
      for (i = 0; i < ws.length; i++) out.push(ws[i][2] >= 0 ? [ws[i][2], ws[i][3]] : null);
      return out;
    }
    var sum = 0;
    for (i = 0; i < idx.length; i++) sum += wtLetters(seg.text.slice(ws[idx[i]][0], ws[idx[i]][1]));
    var t = 0, usable = Math.max(500, durMs - 140);
    for (i = 0; i < ws.length; i++) out.push(null);
    for (i = 0; i < idx.length; i++) {
      var w = wtLetters(seg.text.slice(ws[idx[i]][0], ws[idx[i]][1]));
      var d2 = usable * w / sum;
      out[idx[i]] = [Math.round(t), Math.round(t + d2)];
      t += d2;
    }
    return out;
  }
  /* v20.28: المعاينة بقت هي الفريم نفسه. نفس vpBase و vpFrame اللي المرمّز بيرسم بيهم،
     بمقاس الكارت، فمفيش شكلين لنفس الحالة. */
  function vpPrevSetup() {
    var d = VP.data; if (!d || !d.segs) return;
    var seg = d.segs[VP.i]; if (!seg) return;
    var mid = document.querySelector('#vplay .vp-mid'); if (!mid) return;
    var cv = document.getElementById('vpCv');
    if (!cv) {
      cv = document.createElement('canvas'); cv.id = 'vpCv';
      cv.style.cssText = 'display:block;width:100%;height:auto;border-radius:16px';
      mid.insertBefore(cv, mid.firstChild);
    }
    var W = 540, H = (VS.size === '1:1' ? 540 : 960);
    if (cv.width !== W) { cv.width = W; cv.height = H; }
    var words = [], j;
    for (j = 0; j < seg.words.length; j++) words.push(seg.text.slice(seg.words[j][0], seg.words[j][1]));
    var base = document.createElement('canvas'); base.width = W; base.height = H;
    VP.pvBase = base;
    VP.pvGeom = vpBase(base, W, H, d, seg, words, d.theme || 'night');
    VP.pvWords = words; VP.pvSeg = seg; VP.pvCv = cv;
    VP.pvCtx = cv.getContext('2d', { alpha: false });
    var v = document.getElementById('vplay'); if (v) v.classList.add('vp-canvas');
  }
  function vpPrevDraw(t) {
    if (!VP.pvCtx || !VP.pvGeom) return;
    var seg = VP.pvSeg, times = VP.tm || [], i, active = -1;
    for (i = 0; i < times.length; i++) if (times[i] && t >= times[i][0] && t < times[i][1]) { active = i; break; }
    vpFrame(VP.pvCtx, VP.pvBase, VP.pvGeom, VP.pvWords, active, t, seg.dur, times, t, 1);
  }
  function vpTick() {
    var d = VP.data; if (!d || !VP.on) return;
    var seg = d.segs[VP.i]; if (!seg) return;
    var au = VP.audio;
    var t = au ? (au.currentTime || 0) * 1000 : 0;
    var dur = VP.dur || 3000;
    var key = VP.i + ':' + Math.round(dur);
    if (VP.tmk !== key) { VP.tm = vpTimes(seg, dur); VP.tmk = key; VP.cur = -1; }
    var tm = VP.tm || [];
    var cur = -1, i;
    for (i = 0; i < tm.length; i++) if (tm[i] && t >= tm[i][0] && t < tm[i][1]) { cur = i; break; }
    if (cur !== VP.cur) {
      VP.cur = cur;
      var els = VP.els;
      if (!els) { var ay0 = document.getElementById('vpAyah'); els = ay0 ? ay0.querySelectorAll('.vpw') : []; VP.els = els; }
      for (i = 0; i < els.length; i++) {
        if (i === cur) els[i].classList.add('on'); else els[i].classList.remove('on');
      }
    }
    if (VP.pvCv) { try { vpPrevDraw(t); } catch (e) {} }
    var ay = document.getElementById('vpAyah');
    if (ay) {
      if (t > dur - 380) ay.classList.remove('in');
      else if (t < dur - 380 && !ay.classList.contains('in') && t > 60) ay.classList.add('in');
    }
  }
  function vpLoop() {
    if (!VP.on) { VP.raf = 0; return; }
    vpTick();
    VP.raf = requestAnimationFrame(vpLoop);
  }

  /* ------------------------------ التصدير ------------------------------ */
  function v19Export() {
    var n = native();
    var d = VP.data; if (!d) return;
    if (!n || !n.makeAyahVideoAnim) { toast('تصدير الفيديو محتاج نسخة التطبيق الجديدة'); return; }
    if (VP.busy) return;
    VP.busy = true;
    var W = 1080, H = (VS.size === '1:1' ? 1080 : 1920);
    var bs = document.getElementById('vpBusy'), bt = document.getElementById('vpBt'), bb = document.getElementById('vpBbar');
    if (bs) bs.classList.add('on');
    if (bt) bt.textContent = 'نجهّز الفيديو… (٦٠ فريم/ثانية)';
    if (bb) bb.style.transform = 'scaleX(0.02)';
    try { if (VP.audio) VP.audio.pause(); } catch (e) {}
    VP.playing = false;
    var l = MS.list.slice().sort(function (x, y) { return x - y; });
    var nm = 'ayahvideo-' + (MS.p || 0) + '-' + (l.length ? l[0] : 1) + (l.length > 1 ? '-' + l[l.length - 1] : '') + '-' + d.segs.length;
    try { n.makeAyahVideoAnim(JSON.stringify(d), nm, W, H, VS.dur ? VS.dur * 1000 : 0); }
    catch (e) { VP.busy = false; if (bs) bs.classList.remove('on'); toast('تعذّر تجهيز الفيديو'); }
  }

  /* ================= v20.8: the frame that leaves the phone ================= */
  /* The preview screen is not the product. What he shares is a poster: the ayah large
     and centred and sized to the frame, the surah name above it, the reciter under it
     small and quiet, the wordmark small at the top edge, and the word highlight walking
     through as it plays. Nothing that belongs to the app's chrome goes in the frame.
     1080x1920, 60fps, encoded here in the page.
     The background, the frame, the logo, the surah, the reciter and the progress track
     never change during a clip, so they are drawn once into a second canvas and every
     frame starts as a blit of that. Only the words and the progress fill are redrawn. */
  var VPST = { pad: 64 };

  function vpStar(ctx, cx, cy, size, color) {
    var pth = new Path2D('M24 3l6.2 12.6L44 18l-9.6 9.4 2.3 13.6L24 34.6 11.3 41l2.3-13.6L4 18l13.8-2.4z');
    ctx.save();
    ctx.translate(cx - size / 2, cy - size / 2);
    ctx.scale(size / 48, size / 48);
    ctx.strokeStyle = color; ctx.lineWidth = 2.6; ctx.lineJoin = 'round';
    ctx.stroke(pth);
    ctx.beginPath(); ctx.arc(24, 24, 6.2, 0, 7); ctx.fillStyle = color; ctx.fill();
    ctx.restore();
  }

  /* Words that only carry meaning with the word after them. A line must never end on
     one of these: a bare «لَا» at the end of a line reads as a word on its own, and in
     a Quran frame that is simply wrong. Diacritics are stripped before the test. */
  var VPPART = { 'لا': 1, 'ما': 1, 'من': 1, 'في': 1, 'و': 1, 'ب': 1, 'ل': 1, 'عن': 1,
    'أن': 1, 'ان': 1, 'إن': 1, 'قد': 1, 'لم': 1, 'لن': 1, 'بل': 1, 'أو': 1, 'او': 1,
    'ثم': 1, 'هل': 1, 'ولا': 1, 'وما': 1, 'ومن': 1, 'وفي': 1 };
  function vpIsPart(w) {
    var t = String(w || '').replace(/[\u064B-\u0652\u0670\u06D6-\u06ED\u0640]/g, '').trim();
    return !!VPPART[t];
  }

  /* wraps words into lines for the current font.
     Greedy fill chose breaks by width alone and put «لَا» at the end of a line. So:
     fill by width, but when the break would leave a particle at the end of the line,
     pull that particle down to start the next one. Fewer, wider lines fall out of it. */
  function vpWrap(ctx, words, maxW) {
    var lines = [], cur = [], curW = 0, sp = ctx.measureText(' ').width, i, q;
    function sum(items) {
      var s = 0;
      for (var m = 0; m < items.length; m++) s += (m ? sp : 0) + items[m].w;
      return s;
    }
    function flush() { if (cur.length) { lines.push({ items: cur, w: curW }); cur = []; curW = 0; } }
    for (i = 0; i < words.length; i++) {
      var w = ctx.measureText(words[i]).width;
      if (cur.length && curW + sp + w > maxW) {
        if (cur.length > 1 && vpIsPart(words[cur[cur.length - 1].i])) {
          var last = cur.pop();
          curW = sum(cur);
          flush();
          cur.push({ i: last.i, w: last.w, x: 0 });
          curW = last.w;
        } else {
          flush();
        }
      }
      cur.push({ i: i, w: w, x: curW });
      curW += (cur.length > 1 ? sp : 0) + w;
    }
    flush();
    var widest = 0;
    for (q = 0; q < lines.length; q++) if (lines[q].w > widest) widest = lines[q].w;
    return { lines: lines, widest: widest, sp: sp };
  }

  /* Same number of lines as the fill chose, but the breaks placed so the lines are as
     even as they can be (least sum of squared slack). Fill alone left «لِّلْمُتَّقِينَ»
     alone on the last line; this pulls the block back into balance without ever
     breaking the particle rule or going wider than the box. */
  function vpBalance(ctx, words, maxW, L) {
    var n = words.length, w = [], i, j, k, q, sp = ctx.measureText(' ').width;
    for (i = 0; i < n; i++) w[i] = ctx.measureText(words[i]).width;
    function lw(a, b) { var s = 0; for (q = a; q <= b; q++) s += w[q] + (q > a ? sp : 0); return s; }
    var INF = 1e9, cost = [], prev = [];
    for (k = 0; k <= L; k++) {
      cost[k] = []; prev[k] = [];
      for (j = 0; j <= n; j++) { cost[k][j] = INF; prev[k][j] = -1; }
    }
    cost[0][0] = 0;
    for (k = 1; k <= L; k++) for (j = 1; j <= n; j++) for (i = 0; i < j; i++) {
      if (cost[k - 1][i] >= INF) continue;
      if (j < n && vpIsPart(words[j - 1])) continue;
      var W2 = lw(i, j - 1);
      if (W2 > maxW) continue;
      var c = cost[k - 1][i] + (maxW - W2) * (maxW - W2);
      if (c < cost[k][j]) { cost[k][j] = c; prev[k][j] = i; }
    }
    var bk = -1, bc = INF;
    for (k = 1; k <= L; k++) if (cost[k][n] < bc) { bc = cost[k][n]; bk = k; }
    if (bk < 0) return null;
    var segs = [], e = n;
    while (bk > 0) { var st = prev[bk][e]; segs.unshift([st, e - 1]); e = st; bk--; }
    return segs;
  }
  function vpLines(words, segs, ctx) {
    var lines = [], widest = 0, sp = ctx.measureText(' ').width, q, i;
    for (q = 0; q < segs.length; q++) {
      var a = segs[q][0], b = segs[q][1], items = [], x = 0, lw2 = 0;
      for (i = a; i <= b; i++) {
        var ww = ctx.measureText(words[i]).width;
        items.push({ i: i, w: ww, x: lw2 }); lw2 += (i > a ? sp : 0) + ww;
      }
      lines.push({ items: items, w: lw2 });
      if (lw2 > widest) widest = lw2;
    }
    return { lines: lines, widest: widest, sp: sp };
  }

  /* v20.28: جدول التخصصات على مستوى الموديول، عشان المعاينة تلبس نفس خط الفيديو. */
var VPR = {
      night:  { bg: ['#0b1713', '#1d3d33'], night: 1, pat: 'squares',  frame: 'corners',  fam: '"Amiri Quran","Quran Naskh",serif', lhm: 2.00, badge: 'circle', glow: 1 },
      day:    { bg: ['#f6efdd', '#e8dcc0'], night: 0, pat: 'squares',  frame: 'corners',  fam: '"Amiri Quran","Quran Naskh",serif', lhm: 2.10, badge: 'circle', glow: 1 },
      navy:   { bg: ['#08131f', '#16304d'], night: 1, pat: 'squares',  frame: 'corners',  fam: '"Quran Naskh",serif',               lhm: 2.20, badge: 'circle', glow: 1 },
      ink:    { bg: ['#080807', '#221b12'], night: 1, pat: 'none',     frame: 'double',   fam: '"Noto Naskh",serif',                lhm: 2.05, badge: 'circle', glow: 1 },
      mushaf: { bg: ['#faf5e6', '#efe4c8'], night: 0, pat: 'none',     frame: 'hairline', fam: '"Amiri Quran","Quran Naskh",serif', lhm: 2.16, badge: 'circle', glow: 0 },
      stone:  { bg: ['#24211d', '#3a352d'], night: 1, pat: 'dots',     frame: 'double',   fam: '"Quran Naskh",serif',               lhm: 2.10, badge: 'square', glow: 1 },
      dusk:   { bg: ['#0d2b2e', '#3a1f3d'], night: 1, pat: 'none',     frame: 'hairline', fam: '"Noto Naskh",serif',                lhm: 2.12, badge: 'circle', glow: 1 }
};

  /* draws everything that never moves, and returns the geometry the frames need */
  function vpBase(bc, W, H, d, seg, words, theme) {
    var ctx = bc.getContext('2d', { alpha: false });
    /* v20.31: التخصصات بقت أشكال مختلفة فعلاً، مش ألوان على نفس التصميم.
       كل تخصص بيغيّر الخلفية والنقش والكادر والخط ومسافة السطر وشكل رقم الآية. */
    var PR = VPR;
    var pre = PR[theme] || PR.night;
    var night = !!pre.night, pat = pre.pat, frame = pre.frame, famP = pre.fam, lhm = pre.lhm, badge = pre.badge;
    var bg1 = pre.bg[0], bg2 = pre.bg[1];
    var ink = night ? '#F2E9D2' : '#1b1a14', gold = '#D8B463', gold2 = night ? '#C9A24A' : '#8A6D24';
    var quiet = night ? 'rgba(242,233,210,.62)' : 'rgba(27,26,20,.58)';
    var U = H / 1920;
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, bg1); g.addColorStop(1, bg2);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (pre.glow) {
      var rg = ctx.createRadialGradient(W / 2, H * 0.42, 40, W / 2, H * 0.42, H * 0.55);
      rg.addColorStop(0, night ? 'rgba(216,180,99,.11)' : 'rgba(176,138,46,.10)');
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
    }

    /* v20.25: نقش إسلامي خفيف جداً في الخلفية + تعتيم على الأطراف.
       الاتنين بيتعملوا مرة واحدة على الكانفس الثابت، مش على كل فريم. */
    (function () {
      var step = Math.round(132 * U), cx0, cy0;
      ctx.save();
      ctx.strokeStyle = night ? 'rgba(216,180,99,.055)' : 'rgba(150,116,38,.075)';
      ctx.lineWidth = Math.max(1, 1.6 * U);
      if (pat === 'dots') {
        /* نقط دقيقة بدل الزخرفة: أهدى بكتير وبيخلي النص هو البطل */
        ctx.fillStyle = night ? 'rgba(216,180,99,.10)' : 'rgba(150,116,38,.12)';
        var ds = Math.round(54 * U);
        for (cy0 = ds; cy0 < H; cy0 += ds) for (cx0 = ds; cx0 < W; cx0 += ds) { ctx.beginPath(); ctx.arc(cx0, cy0, Math.max(1, 1.5 * U), 0, 7); ctx.fill(); }
        step = 0;
      }
      for (cy0 = step * 0.5; pat === 'squares' && cy0 < H + step; cy0 += step) {
        for (cx0 = step * 0.5; cx0 < W + step; cx0 += step) {
          var r0 = step * 0.30;
          ctx.strokeRect(cx0 - r0, cy0 - r0, r0 * 2, r0 * 2);
          ctx.save();
          ctx.translate(cx0, cy0); ctx.rotate(Math.PI / 4);
          ctx.strokeRect(-r0, -r0, r0 * 2, r0 * 2);
          ctx.restore();
          ctx.beginPath();
          ctx.arc(cx0, cy0, r0 * 1.34, 0, 7);
          ctx.stroke();
        }
      }
      ctx.restore();
      /* نور دافي ورا كتلة الآية: بيدي عمق للخلفية بدل ما تبقى مسطّحة */
      if (pre.glow) {
        var ag = ctx.createRadialGradient(W / 2, H * 0.46, 10, W / 2, H * 0.46, H * 0.30);
        ag.addColorStop(0, night ? 'rgba(216,180,99,.11)' : 'rgba(255,250,228,.62)');
        ag.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = ag; ctx.fillRect(0, 0, W, H);
      }
      var vg = ctx.createRadialGradient(W / 2, H * 0.46, H * 0.18, W / 2, H * 0.46, H * 0.78);
      vg.addColorStop(0, 'rgba(0,0,0,0)');
      vg.addColorStop(1, night ? 'rgba(0,0,0,.42)' : 'rgba(70,52,20,.20)');
      ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
    })();

    var ins = Math.round(46 * U);
    ctx.strokeStyle = night ? 'rgba(216,180,99,.34)' : 'rgba(160,124,40,.40)';
    ctx.lineWidth = Math.max(1.2, 2.4 * U);
    if (frame !== 'none') ctx.strokeRect(ins, ins, W - ins * 2, H - ins * 2);
    ctx.strokeStyle = night ? 'rgba(216,180,99,.14)' : 'rgba(160,124,40,.18)';
    ctx.lineWidth = Math.max(0.8, 1.2 * U);
    var ins2 = ins + Math.round(12 * U);
    if (frame === 'double' || frame === 'corners') ctx.strokeRect(ins2, ins2, W - ins2 * 2, H - ins2 * 2);

    /* زخرفة الأركان: معيّن صغير وخطين قصيرين، بدل الإطار المستطيل الجاف */
    (function () {
      if (frame !== 'corners') return;
      var cw = Math.round(34 * U), cw2 = Math.round(26 * U), pad = ins2 + Math.round(18 * U);
      var pts = [[pad, pad, 1, 1], [W - pad, pad, -1, 1], [pad, H - pad, 1, -1], [W - pad, H - pad, -1, -1]], q;
      ctx.save();
      ctx.strokeStyle = night ? 'rgba(216,180,99,.55)' : 'rgba(160,124,40,.62)';
      ctx.lineWidth = Math.max(1.2, 2.2 * U);
      for (q = 0; q < pts.length; q++) {
        var px0 = pts[q][0], py0 = pts[q][1], sx = pts[q][2], sy = pts[q][3];
        ctx.beginPath();
        ctx.moveTo(px0 + sx * cw, py0); ctx.lineTo(px0, py0); ctx.lineTo(px0, py0 + sy * cw);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(px0 + sx * cw2, py0 + sy * cw2);
        ctx.lineTo(px0 + sx * (cw2 - 8 * U), py0 + sy * cw2);
        ctx.lineTo(px0 + sx * cw2, py0 + sy * (cw2 - 8 * U));
        ctx.closePath();
        ctx.fillStyle = night ? 'rgba(216,180,99,.55)' : 'rgba(160,124,40,.62)';
        ctx.fill();
      }
      ctx.restore();
    })();

    /* the wordmark: small, at the top edge, never competing with the ayah */
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    var markY = ins + Math.round(86 * U);
    vpStar(ctx, W / 2, markY, Math.round(42 * U), gold);
    ctx.font = '600 ' + Math.round(28 * U) + 'px Georgia, "Times New Roman", serif';
    ctx.fillStyle = gold2;
    ctx.fillText('S A K I N A H', W / 2, markY + Math.round(46 * U));

    ctx.font = '700 ' + Math.round(50 * U) + 'px Cairo, sans-serif';
    ctx.fillStyle = ink;
    ctx.fillText(d.surah || '', W / 2, ins + Math.round(250 * U));

    /* the ayah, sized to the frame */
    var boxW = W - VPST.pad * 2 - 40, boxH = H * 0.44, top = H * 0.26;
    /* v20.26: خط المصحف نفسه (أميري قرآن) للفيديو. ووزنه ٤٠٠ لأن الخط مالوش وزن عريض،
       والتخانة الصناعية بتشوّه الآية. */
    var fam = vpFamOf(VS.font) || famP;
    var lo = 24, hi = 150 * U + 40, best = lo, k, mid, lay = null, lh = 1;
    for (k = 0; k < 13; k++) {
      mid = (lo + hi) / 2;
      ctx.font = '400 ' + mid.toFixed(1) + 'px ' + fam;
      lay = vpWrap(ctx, words, boxW);
      lh = mid * lhm;
      if (lay.widest <= boxW && lay.lines.length * lh <= boxH) { best = mid; lo = mid; } else { hi = mid; }
    }
    ctx.font = '400 ' + best.toFixed(1) + 'px ' + fam;
    lay = vpWrap(ctx, words, boxW);
    var bal = vpBalance(ctx, words, boxW, lay.lines.length);
    if (bal && bal.length) lay = vpLines(words, bal, ctx);
    lh = best * lhm;
    var blockH = lay.lines.length * lh;
    /* optically centred: equal air above the first line and below the last one,
       measured from the surah name down to the ring, not from a fixed box */
    /* v20.25: الكتلة بتتوسّط المساحة بين اسم السورة وسطر القارئ فعلاً.
       قبل كده كانت بتتحسب على صندوق ثابت فكانت بتطلع فوق وتسيب فراغ كبير تحت. */
    var areaTop = ins + Math.round(250 * U) + Math.round(78 * U);
    var areaBot = H - Math.round(232 * U) - Math.round(26 * U);
    var y0 = areaTop + Math.max(0, (areaBot - areaTop - blockH) / 2) + lh * 0.5;

    /* the ayah number in a thin ring, under the text */
    /* الرقم يلزق في آخر سطر بدل ما يبعد لتحت ويسيب فراغ كبير */
    var ny = Math.min(areaBot - Math.round(46 * U),
      y0 + (lay.lines.length - 1) * lh + lh * 0.5 + Math.round(62 * U));
    ctx.beginPath();
    if (badge === 'square') { var bs = Math.round(34 * U); ctx.rect(W / 2 - bs, ny - bs, bs * 2, bs * 2); }
    else ctx.arc(W / 2, ny, Math.round(38 * U), 0, 7);
    ctx.strokeStyle = night ? 'rgba(216,180,99,.55)' : 'rgba(160,124,40,.55)';
    ctx.lineWidth = Math.max(1.2, 2.2 * U); ctx.stroke();
    ctx.font = '700 ' + Math.round(28 * U) + 'px Cairo, sans-serif'; ctx.fillStyle = gold2;
    ctx.fillText(seg.label || '', W / 2, ny + Math.round(2 * U));

    /* the reciter, one quiet line */
    ctx.font = '500 ' + Math.round(30 * U) + 'px Cairo, sans-serif'; ctx.fillStyle = quiet;
    ctx.fillText('تلاوة ' + (d.reciter || ''), W / 2, H - Math.round(232 * U));

    /* the progress track */
    var px = W / 2 - 320 * U, pw = 640 * U, py = H - Math.round(168 * U);
    ctx.strokeStyle = night ? 'rgba(216,180,99,.18)' : 'rgba(160,124,40,.20)';
    ctx.lineWidth = Math.max(1.5, 3 * U);
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + pw, py); ctx.stroke();

    /* v20.25: لون الكلمة المضاءة في النهاري أغمق، عشان تبان على الورق الفاتح */
    return { lay: lay, fs: best, lh: lh, y0: y0, px: px, pw: pw, py: py,
      gold: night ? gold : '#A0741A', ink: ink, night: night, fam: fam, U: U, bg1: bg1 };
  }

  /* one frame: the base, then the words, then the progress fill */
  /* v20.26: الكلام باهت في الأول. أول ما القارئ يقرأ الكلمة بتنوّر ذهبي وتفضل
     منوّرة لحد آخر آية. الكلمة اللي بتتقرا دلوقتي بس بتكبر شوية وتلمع، عشان
     العين تلحق مكان الصوت. التوقيت جاي من quran-align لكل كلمة، مش توزيع متساوي. */
  function vpFrame(ctx, base, geom, words, active, t, dur, times, lt, fade) {
    ctx.drawImage(base, 0, 0);
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    ctx.font = '400 ' + geom.fs.toFixed(1) + 'px ' + geom.fam;
    var i, j;
    for (i = 0; i < geom.lay.lines.length; i++) {
      var ln = geom.lay.lines[i], rx = ctx.canvas.width / 2 + ln.w / 2, y = geom.y0 + i * geom.lh;
      for (j = 0; j < ln.items.length; j++) {
        var it = ln.items[j], x = rx - it.x, idx = it.i;
        var lit = (idx <= active);
        if (lit) {
          var st = (times && times[idx]) ? times[idx][0] : 0;
          var en = (times && times[idx] && times[idx][1] > st) ? times[idx][1] : st;
          var age = Math.max(0, lt - st);
          var a = Math.min(1, age / 240);
          var cur = (idx === active);
          /* v20.28: الكلمة الحالية تتكشف حرف بحرف من أولها (يمينها) لآخرها، مش بتنوّر
             مرة واحدة. القص من حافة الكلمة اليمين ناحية الشمال عشان الحروف المتصلة
             تفضل متصلة. الحرف مش بينفصل، اللي بيتغيّر هو مدى الظهور. */
          var frac = 1;
          if (cur && en > st) frac = Math.max(0, Math.min(1, (lt - st) / (en - st)));
          if (cur && frac < 1) {
            ctx.save();
            ctx.globalAlpha = 0.26;
            ctx.fillStyle = geom.ink;
            ctx.fillText(words[idx], x, y);
            ctx.restore();
          }
          ctx.save();
          ctx.fillStyle = geom.gold;
          if (cur) {
            ctx.shadowColor = geom.night ? 'rgba(216,180,99,.62)' : 'rgba(160,124,40,.42)';
            ctx.shadowBlur = (14 + 14 * a) * geom.U;
            var sc = 1 + 0.06 * (1 - a);
            ctx.translate(x, y); ctx.scale(sc, sc); ctx.translate(-x, -y);
            if (frac < 1) {
              var ww = ctx.measureText(words[idx]).width;
              ctx.beginPath();
              ctx.rect(x - ww * frac - 8, y - geom.fs * 1.25, ww * frac + 10, geom.fs * 2.4);
              ctx.clip();
            }
          }
          ctx.globalAlpha = 0.35 + 0.65 * a;
          ctx.fillText(words[idx], x, y);
          ctx.restore();
          ctx.globalAlpha = 1;
        } else {
          ctx.globalAlpha = 0.26;
          ctx.fillStyle = geom.ink;
          ctx.fillText(words[idx], x, y);
          ctx.globalAlpha = 1;
        }
      }
    }
    var pr = Math.max(0, Math.min(1, dur ? t / dur : 0));
    if (pr > 0) {
      ctx.strokeStyle = geom.gold;
      ctx.lineWidth = Math.max(1.5, 3 * geom.U);
      ctx.beginPath(); ctx.moveTo(geom.px + geom.pw, geom.py);
      ctx.lineTo(geom.px + geom.pw - geom.pw * pr, geom.py); ctx.stroke();
    }
    /* فيد إن في أول الفيديو وفيد أوت في آخره */
    if (fade !== undefined && fade < 1) {
      ctx.globalAlpha = 1 - Math.max(0, fade);
      ctx.fillStyle = geom.bg1;
      ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
      ctx.globalAlpha = 1;
    }
  }

  function vpEncode(cv, ctx, N, FPS, draw, vc) {
    var cfg = { codec: vc.codec, width: cv.width, height: cv.height, bitrate: 6000000, framerate: FPS };
    if (/^avc1/.test(vc.codec)) cfg.avc = { format: 'avc' };
    /* mp4 needs length-prefixed samples with the avcC in the sample description */
    return new Promise(function (res, rej) {
      var frames = [], done = false, n = 0, desc = null;
      /* v20.34: لو المُرمِّز سكت، لازم نعرف ونقول. قبل كده flush() كان ممكن يفضل
         معلّق للأبد: مفيش resolve، ومفيش reject، ومفيش رسالة، والشريط واقف عند ٩٥٪
         لأن آخر تحديث ليه بيحصل عند ٩٥٪. */
      var lastBeat = Date.now(), watch = null, flushT = null;
      function finish(err, val) {
        if (done) return;
        done = true;
        if (watch) { clearInterval(watch); watch = null; }
        if (flushT) { clearTimeout(flushT); flushT = null; }
        if (err) rej(err); else res(val);
      }
      function beat() { lastBeat = Date.now(); }
      watch = setInterval(function () {
        if (done) return;
        if (Date.now() - lastBeat > 10000) finish(new Error('المُرمِّز وقف عند إطار ' + n + ' من ' + N));
      }, 1000);
      var enc = new VideoEncoder({
        output: function (chunk, meta) {
          beat();
          /* v20.34: أي خطأ جوه الـoutput بيوقف تسليم الإطارات ويسيب flush معلّق */
          try {
            var u = new Uint8Array(chunk.byteLength); chunk.copyTo(u);
            if (frames.length < 2) window.__vpMeta = (window.__vpMeta || '') + JSON.stringify({ t: chunk.type, m: !!meta, dc: !!(meta && meta.decoderConfig), d: !!(meta && meta.decoderConfig && meta.decoderConfig.description), h: Array.prototype.slice.call(u.subarray(0, 8)) });
            if (!desc && meta && meta.decoderConfig && meta.decoderConfig.description) {
              var d = meta.decoderConfig.description;
              window.__vpDT = Object.prototype.toString.call(d) + ' len=' + d.byteLength;
              desc = (d instanceof ArrayBuffer) ? new Uint8Array(d.slice(0)) : new Uint8Array(d.buffer.slice(d.byteOffset, d.byteOffset + d.byteLength));
            }
            frames.push({ ts: Math.round(chunk.timestamp / 1000), data: u, key: chunk.type === 'key' });
          } catch (e) { finish(e); }
        },
        error: function (e) { finish(e); }
      });
      enc.configure(cfg);
      var qSpin = 0;
      function go() {
        if (done) return;
        try {
          /* the encoder has a queue and it is small. Pushing a whole clip at it stalls
             the encoder and the export never finishes, so wait for room first. */
          if (enc.encodeQueueSize > 6) {
            /* v20.34: طابور مليان ما يفضلش يعيد المحاولة للأبد من غير رسالة */
            if (!qSpin) qSpin = Date.now();
            else if (Date.now() - qSpin > 10000) { finish(new Error('طابور المُرمِّز وقف عند إطار ' + n + ' من ' + N)); return; }
            setTimeout(go, 4); return;
          }
          qSpin = 0;
          var guard = 0;
          while (n < N && guard++ < 4 && enc.encodeQueueSize <= 6) {
            draw(n);
            window.__vpN = n;
            var vf = new VideoFrame(cv, { timestamp: Math.round(n * 1e6 / FPS), duration: Math.round(1e6 / FPS) });
            enc.encode(vf, { keyFrame: n === 0 || n % 120 === 0 });
            vf.close(); n++;
          }
          if (n < N) { setTimeout(go, 0); return; }
        } catch (e) { finish(e); return; }
        /* v20.34: flush بيفضل معلّق لو المُرمِّز ما ردّش على آخر إطار */
        flushT = setTimeout(function () {
          if (done) return;
          finish(new Error('انتظار آخر إطار وقف ١٢ ثانية (إطار ' + n + ' من ' + N + ')'));
        }, 12000);
        enc.flush().then(function () {
          try { enc.close(); } catch (e) {}
          frames.desc = desc;
          finish(null, frames);
        }).catch(function (e) { finish(e); });
      }
      go();
    });
  }

  /* ================= v20.8: the MP4 container, written here in the page =================
     A webm share lands in WhatsApp as a document or gets refused outright, which is a
     silent failure wearing a success message. So the same frames are encoded as H.264 and
     written into an MP4 here. moov goes before mdat (faststart), every sample carries its
     own duration, and the avcC (SPS/PPS) lives in the sample description so the first
     frame decodes in a player that seeks. */
  function vpB4(n) { return new Uint8Array([(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255]); }
  function vpB2(n) { return new Uint8Array([(n >>> 8) & 255, n & 255]); }
  function vpB1(n) { return new Uint8Array([n & 255]); }
  function vpCat(a) {
    var t = 0, i, o, p = 0;
    for (i = 0; i < a.length; i++) t += a[i].length;
    o = new Uint8Array(t);
    for (i = 0; i < a.length; i++) { o.set(a[i], p); p += a[i].length; }
    return o;
  }
  function vpTag(s) { var o = new Uint8Array(4), i; for (i = 0; i < 4; i++) o[i] = s.charCodeAt(i) & 255; return o; }
  function vpBox(type, parts) { var b = vpCat(parts || []); return vpCat([vpB4(b.length + 8), vpTag(type), b]); }
  function vpFull(type, ver, flags, parts) {
    return vpBox(type, [new Uint8Array([ver, (flags >>> 16) & 255, (flags >>> 8) & 255, flags & 255])].concat(parts || []));
  }
  function vpStr0(s) { var o = new Uint8Array(s.length + 1), i; for (i = 0; i < s.length; i++) o[i] = s.charCodeAt(i) & 255; return o; }
  function vpMat() {
    return vpCat([vpB4(0x00010000), vpB4(0), vpB4(0), vpB4(0), vpB4(0x00010000), vpB4(0),
      vpB4(0), vpB4(0), vpB4(0x40000000)]);
  }
  /* MPEG-4 descriptor: tag + expandable length + payload */
  function vpDesc(tag, payload) {
    var n = payload.length, head;
    if (n < 128) head = vpB1(n);
    else head = new Uint8Array([0x80 | ((n >>> 21) & 0x7f), 0x80 | ((n >>> 14) & 0x7f), 0x80 | ((n >>> 7) & 0x7f), n & 0x7f]);
    return vpCat([vpB1(tag), head, payload]);
  }

  /* o = { w,h, vTimescale, vDelta, vSamples:[{data,key}], vDesc, aTimescale, aSamples:[{data,delta}],
           aKind:'aac'|'opus', aDesc, aChannels, aSampleRate, aBitrate, durationMs } */
  function vpMp4(o) {
    var i, vs = o.vSamples || [], as = o.aSamples || [];
    var vt = o.vTimescale || 60000, at = o.aTimescale || 48000;
    var vDur = 0, aDur = 0;
    for (i = 0; i < vs.length; i++) vDur += (vs[i].delta || o.vDelta || 1000);
    for (i = 0; i < as.length; i++) aDur += (as[i].delta || 1024);
    var ms = Math.max(1, Math.round(Math.max(vDur / vt, aDur / at) * 1000));

    function stts(list, def) {
      var ent = [], p, d;
      for (i = 0; i < list.length; i++) {
        d = list[i].delta || def;
        if (ent.length && ent[ent.length - 1].d === d) ent[ent.length - 1].c++;
        else ent.push({ d: d, c: 1 });
      }
      p = [vpB4(ent.length)];
      for (i = 0; i < ent.length; i++) p.push(vpB4(ent[i].c), vpB4(ent[i].d));
      return vpFull('stts', 0, 0, p);
    }
    function stsz(list) {
      var p = [vpB4(0), vpB4(list.length)];
      for (i = 0; i < list.length; i++) p.push(vpB4(list[i].data.length));
      return vpFull('stsz', 0, 0, p);
    }
    function stco(list, base) {
      var p = [vpB4(list.length)], run = base;
      for (i = 0; i < list.length; i++) { p.push(vpB4(run)); run += list[i].data.length; }
      return vpFull('stco', 0, 0, p);
    }
    function stsc() { return vpFull('stsc', 0, 0, [vpB4(1), vpB4(1), vpB4(1), vpB4(1)]); }
    function stss(list) {
      var keys = [], p;
      for (i = 0; i < list.length; i++) if (list[i].key) keys.push(i + 1);
      if (!keys.length || keys.length === list.length) return null;
      p = [vpB4(keys.length)];
      for (i = 0; i < keys.length; i++) p.push(vpB4(keys[i]));
      return vpFull('stss', 0, 0, p);
    }
    function dinf() { return vpBox('dinf', [vpFull('dref', 0, 0, [vpB4(1), vpFull('url ', 0, 1, [])])]); }

    function moovOf(vBase, aBase) {
      var avc1 = vpBox('avc1', [
        new Uint8Array(6), vpB2(1),
        vpB2(0), vpB2(0), vpB4(0), vpB4(0), vpB4(0),
        vpB2(o.w), vpB2(o.h),
        vpB4(0x00480000), vpB4(0x00480000),
        vpB4(0), vpB2(1), new Uint8Array(32), vpB2(0x0018), vpB2(0xFFFF),
        vpBox('avcC', [o.vDesc])
      ]);
      var stblV = [vpFull('stsd', 0, 0, [vpB4(1), avc1]), stts(vs, o.vDelta), stsc(), stsz(vs), stco(vs, vBase)];
      var ssv = stss(vs);
      if (ssv) stblV.splice(2, 0, ssv);
      var trakV = vpBox('trak', [
        vpFull('tkhd', 0, 7, [vpB4(0), vpB4(0), vpB4(1), vpB4(0), vpB4(ms), vpB4(0), vpB4(0),
          vpB2(0), vpB2(0), vpB2(0), vpB2(0), vpMat(), vpB4(o.w << 16), vpB4(o.h << 16)]),
        vpBox('mdia', [
          vpFull('mdhd', 0, 0, [vpB4(0), vpB4(0), vpB4(vt), vpB4(vDur), vpB2(0x55C4), vpB2(0)]),
          vpFull('hdlr', 0, 0, [vpB4(0), vpTag('vide'), vpB4(0), vpB4(0), vpB4(0), vpStr0('VideoHandler')]),
          vpBox('minf', [
            vpFull('vmhd', 0, 1, [vpB2(0), vpB2(0), vpB2(0), vpB2(0)]),
            dinf(),
            vpBox('stbl', stblV)
          ])
        ])
      ]);
      var traks = [trakV];
      if (as.length) {
        var entry;
        if (o.aKind === 'mp3') {
          /* mp4a بصوت MP3: objectTypeIndication 0x6B، ومن غير decoder specific info */
          var mes = vpDesc(0x03, vpCat([vpB2(0), vpB1(0),
            vpDesc(0x04, vpCat([vpB1(0x6B), vpB1(0x15), vpB1(0), vpB1(0), vpB1(0), vpB4(0), vpB4(0)])),
            vpDesc(0x06, vpB1(0x02))]));
          entry = vpBox('mp4a', [
            new Uint8Array(6), vpB2(1), vpB2(0), vpB2(0), vpB4(0),
            vpB2(o.aChannels || 2), vpB2(16), vpB2(0), vpB2(0),
            vpB4((o.aSampleRate || 44100) << 16),
            vpFull('esds', 0, 0, [mes])
          ]);
        } else if (o.aKind === 'aac') {
          var dsi = vpDesc(0x05, o.aDesc || new Uint8Array([0x11, 0x90]));
          var dcd = vpDesc(0x04, vpCat([vpB1(0x40), vpB1(0x15), vpB1(0), vpB1(0), vpB1(0),
            vpB4(o.aBitrate || 96000), vpB4(o.aBitrate || 96000), dsi]));
          var es = vpDesc(0x03, vpCat([vpB2(0), vpB1(0), dcd, vpDesc(0x06, vpB1(0x02))]));
          entry = vpBox('mp4a', [
            new Uint8Array(6), vpB2(1), vpB2(0), vpB2(0), vpB4(0),
            vpB2(o.aChannels || 2), vpB2(16), vpB2(0), vpB2(0),
            vpB4((o.aSampleRate || 48000) << 16),
            vpFull('esds', 0, 0, [es])
          ]);
        } else {
          var pre = 0;
          try { pre = (o.aDesc && o.aDesc.length >= 12) ? (o.aDesc[10] | (o.aDesc[11] << 8)) : 0; } catch (e) {}
          entry = vpBox('Opus', [
            new Uint8Array(6), vpB2(1), vpB2(0), vpB2(0), vpB4(0),
            vpB2(o.aChannels || 2), vpB2(16), vpB2(0), vpB2(0),
            vpB4((o.aSampleRate || 48000) << 16),
            vpBox('dOps', [vpB1(0), vpB1(o.aChannels || 2), vpB2(pre), vpB4(o.aSampleRate || 48000), vpB2(0), vpB1(0)])
          ]);
        }
        traks.push(vpBox('trak', [
          vpFull('tkhd', 0, 7, [vpB4(0), vpB4(0), vpB4(2), vpB4(0), vpB4(ms), vpB4(0), vpB4(0),
            vpB2(0), vpB2(0), vpB2(0x0100), vpB2(0), vpMat(), vpB4(0), vpB4(0)]),
          vpBox('mdia', [
            vpFull('mdhd', 0, 0, [vpB4(0), vpB4(0), vpB4(at), vpB4(aDur), vpB2(0x55C4), vpB2(0)]),
            vpFull('hdlr', 0, 0, [vpB4(0), vpTag('soun'), vpB4(0), vpB4(0), vpB4(0), vpStr0('SoundHandler')]),
            vpBox('minf', [
              vpFull('smhd', 0, 0, [vpB2(0), vpB2(0)]),
              dinf(),
              vpBox('stbl', [vpFull('stsd', 0, 0, [vpB4(1), entry]), stts(as, 1024), stsc(), stsz(as), stco(as, aBase)])
            ])
          ])
        ]));
      }
      return vpBox('moov', [
        vpFull('mvhd', 0, 0, [vpB4(0), vpB4(0), vpB4(1000), vpB4(ms), vpB4(0x00010000),
          vpB2(0x0100), vpB2(0), vpB4(0), vpB4(0), vpMat(), vpB4(0), vpB4(0), vpB4(0), vpB4(traks.length + 1)]),
        traks[0], traks[1] || vpBox('free', [])
      ]);
    }

    var ftyp = vpBox('ftyp', [vpTag('isom'), vpB4(512), vpTag('isom'), vpTag('iso2'), vpTag('avc1'), vpTag('mp41')]);
    var probe = moovOf(0, 0);
    var dataStart = ftyp.length + probe.length + 8;
    var vBase = dataStart, aBase = dataStart;
    for (i = 0; i < vs.length; i++) aBase += vs[i].data.length;
    var moov = moovOf(vBase, aBase);
    if (moov.length !== probe.length) throw new Error('moov-size');
    var payload = vpCat(vs.map(function (s) { return s.data; }).concat(as.map(function (s) { return s.data; })));
    var mdat = vpCat([vpB4(payload.length + 8), vpTag('mdat'), payload]);
    return vpCat([ftyp, moov, mdat]);
  }

  /* what this webview can actually encode: H.264 for mp4 if it has it, otherwise the old
     vp9/webm path stays as the last resort. */
  function vpPickVideo(W, H, allowAvc) {
    /* v20.27: H.264 is only usable when the audio is AAC, because the mp4 muxer needs
       both. Picking avc1 while the audio fell back to opus produced a webm whose video
       track carried a CodecID no player recognises: the file had sound and no picture.
       No AAC means a webm video codec from the start. */
    var cands = allowAvc === false ? [] : ['avc1.640028', 'avc1.4D4028', 'avc1.42E01E'];
    return new Promise(function (res) {
      var i = 0;
      function next() {
        if (i >= cands.length) { v17pickVCodec(W, H).then(function (vc) { res(vc ? { codec: vc.codec, cid: vc.cid, mp4: false } : null); }); return; }
        var c = cands[i++];
        VideoEncoder.isConfigSupported({ codec: c, width: W, height: H, bitrate: 6000000, framerate: 60 }).then(function (s) {
          if (s && s.supported) { res({ codec: c, cid: c, mp4: true }); return; }
          next();
        }).catch(next);
      }
      next();
    });
  }
  /* v20.27: the audio is chosen knowing which container we are heading for. AAC only
     exists for mp4, so a webview that cannot encode H.264 must not be handed AAC either:
     the webm muxer would write an opus track full of AAC samples. */
  function vpCanAvc(W, H) {
    if (!window.VideoEncoder) return Promise.resolve(false);
    return VideoEncoder.isConfigSupported({ codec: 'avc1.640028', width: W, height: H, bitrate: 6000000, framerate: 60 })
      .then(function (s) { return !!(s && s.supported); })
      .catch(function () { return false; });
  }
  /* v20.28: صوت MP3 زي ما هو جوه mp4، من غير أي إعادة تشفير.
     السبب: الصفحة مفيهاش مشفّر AAC، وmp4 بصوت Opus بيرفضه واتساب (131053). */
  var VP_MP3_BR = { 1: [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320],
                    2: [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160] };
  var VP_MP3_SR = { 1: [44100, 48000, 32000], 2: [22050, 24000, 16000], 25: [11025, 12000, 8000] };
  function vpMp3Parse(u) {
    var i = 0, n = u.length, out = [], sr = 0, spf = 0;
    while (i + 4 <= n) {
      if (u[i] !== 0xFF || (u[i + 1] & 0xE0) !== 0xE0) { i++; continue; }
      var b1 = u[i + 1], b2 = u[i + 2];
      var vb = (b1 >> 3) & 3, lay = (b1 >> 1) & 3;
      if (vb === 1 || lay !== 1) { i++; continue; }
      var bri = (b2 >> 4) & 15, sri = (b2 >> 2) & 3, pad = (b2 >> 1) & 1;
      if (bri === 0 || bri === 15 || sri === 3) { i++; continue; }
      var tbl = (vb === 3) ? VP_MP3_BR[1] : VP_MP3_BR[2];
      var srTab = VP_MP3_SR[vb === 3 ? 1 : (vb === 2 ? 2 : 25)];
      var br = tbl[bri] * 1000, srate = srTab[sri];
      var len = Math.floor((vb === 3 ? 144 : 72) * br / srate) + pad;
      if (len < 24 || i + len > n) { i++; continue; }
      if (!sr) { sr = srate; spf = (vb === 3) ? 1152 : 576; }
      out.push(u.subarray(i, i + len));
      i += len;
    }
    return out.length ? { sr: sr, spf: spf, frames: out } : null;
  }
  function v17raw(url) {
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error('audio ' + r.status);
      return r.arrayBuffer();
    }).then(function (b) { return new Uint8Array(b); });
  }
  function vpPickAudio(forceOpus) {
    if (!window.AudioEncoder) return Promise.resolve(null);
    function opus() {
      return AudioEncoder.isConfigSupported({ codec: 'opus', sampleRate: 48000, numberOfChannels: 2, bitrate: 64000 })
        .then(function (s) { return (s && s.supported) ? { codec: 'opus', kind: 'opus', delta: 960 } : null; })
        .catch(function () { return null; });
    }
    if (forceOpus) return opus();
    return AudioEncoder.isConfigSupported({ codec: 'mp4a.40.2', sampleRate: 48000, numberOfChannels: 2, bitrate: 96000 })
      .then(function (s) { return (s && s.supported) ? { codec: 'mp4a.40.2', kind: 'aac', delta: 1024 } : null; })
      .catch(function () { return null; })
      .then(function (r) {
        /* v20.28: مفيش AAC؟ نمرّر MP3 زي ما هو. مش بنستخدم Opus هنا لأن mp4 بصوت Opus
           بيتشغّل بس مش بيتشحن في واتساب، والملف اللي مش بيتشحن مش تصدير نافع. */
        return r || { codec: 'mp3', kind: 'mp3', delta: 1152, passthru: 1 };
      });
  }

  /* Annex B (00 00 01 start codes) to length-prefixed samples, collecting SPS/PPS into an avcC */
  function vpAnnexB(u) {
    var nals = [], i = 0, n = u.length, st = -1;
    while (i + 2 < n) {
      if (u[i] === 0 && u[i + 1] === 0 && (u[i + 2] === 1 || (u[i + 2] === 0 && i + 3 < n && u[i + 3] === 1))) {
        var sc = u[i + 2] === 1 ? 3 : 4;
        if (st >= 0) nals.push(u.subarray(st, i));
        st = i + sc; i += sc;
      } else i++;
    }
    if (st >= 0) nals.push(u.subarray(st, n));
    return nals;
  }
  function vpAvcFix(frames) {
    var sps = null, pps = null, k, j, out;
    for (k = 0; k < frames.length; k++) {
      var nals = vpAnnexB(frames[k].data), keep = [], tot = 0;
      for (j = 0; j < nals.length; j++) {
        var t = nals[j][0] & 31;
        if (t === 7) { if (!sps) sps = nals[j].slice(); continue; }
        if (t === 8) { if (!pps) pps = nals[j].slice(); continue; }
        if (t === 9) continue;
        keep.push(nals[j]); tot += 4 + nals[j].length;
      }
      out = new Uint8Array(tot);
      var p = 0;
      for (j = 0; j < keep.length; j++) {
        var L = keep[j].length;
        out[p++] = (L >>> 24) & 255; out[p++] = (L >>> 16) & 255; out[p++] = (L >>> 8) & 255; out[p++] = L & 255;
        out.set(keep[j], p); p += L;
      }
      frames[k].data = out;
    }
    if (!sps || !pps) return null;
    return vpCat([new Uint8Array([1, sps[1], sps[2], sps[3], 0xFF, 0xE1]), vpB2(sps.length), sps,
      new Uint8Array([1]), vpB2(pps.length), pps]);
  }

  /* the export the share button calls */
  /* v20.9: what this phone can actually do, asked once and remembered for the session.
     The share button and the probe both lean on this. Never throws. */
  var VPCAP = null;
  function vpCap() {
    if (VPCAP) return VPCAP;
    var n = native();
    var hand = !!(n && n.shareFileBase64);
    var pv = null, pa = null;
    try {
      if (window.VideoEncoder && VideoEncoder.isConfigSupported) {
        pv = VideoEncoder.isConfigSupported({ codec: 'avc1.640028', width: 1080, height: 1920, bitrate: 6000000, framerate: 60 })
          .then(function (r) { return !!(r && r.supported); }).catch(function () { return false; });
      }
    } catch (e) {}
    try {
      if (window.AudioEncoder && AudioEncoder.isConfigSupported) {
        pa = AudioEncoder.isConfigSupported({ codec: 'mp4a.40.2', sampleRate: 48000, numberOfChannels: 2, bitrate: 96000 })
          .then(function (r) { return !!(r && r.supported); }).catch(function () { return false; });
      }
    } catch (e) {}
    VPCAP = Promise.all([pv || Promise.resolve(false), pa || Promise.resolve(false)]).then(function (r) {
      /* v20.28: الصوت بقى MP3 زي ما هو، فمش شرط وجود مشفّر AAC عشان نعمل mp4. */
      return { avc: !!r[0], aac: !!r[1], hand: hand, mp4: !!(r[0] && hand) };
    });
    return VPCAP;
  }
  /* v20.28: التوقيت الحقيقي لكل كلمة لسه مش متاح لكل القرّاء. القارئ اللي مالوش
     توقيت متحقق بيتقفل له تصدير الفيديو برسالة واضحة، بدل ما يتعمل ملف صورة
     ساكنة وصوت (المسار القديم كان بيعمل كده). القائمة بتكبر قارئ قارئ لما
     التوقيت يتأكد. */
  /* v20.28: التصدير مفتوح للتمانينة اللي عندهم توقيت كلمات موثّق في data/wt.js، ومقفول
     للباقي برسالة واضحة. (الحصري مرتّل وعبد الباسط مرتّل عندهم توقيت برضه بس مش في
     التمانينة اللي اتقررت، فمفتوحين لو القرار اتوسّع.) */
  /* v20.53: بقت قائمة أسماء قديمة (basitM / shaatree / shuraym) مالهاش علاقة
     بالقُرّاء اللي التطبيق بيعرضهم، فكانت بترفض ٢٢ قارئ من ٣٠ — منهم الدوسري
     الافتراضي — قبل ما التصدير يبدأ أي خطوة. السؤال الحقيقي: القارئ ده ليه
     توقيت كلمات نجيبه من المصدر؟ */
  /* نفس القارئ بيتكتب باسمين في القايمتين (shuraym/shuraim، shaatree/shatri)،
     فالمطابقة بالاسم القديم كانت بتسيب الشريم والشاطري برضه مرفوضين. */
  var VP_QALIAS = { shuraym: 'shuraim', shaatree: 'shatri' };
  function vpTimingRec() {
    var r = vsRec();
    if (!r) return null;
    var alt = VP_QALIAS[r.id] || '';
    for (var i = 0; i < QDCR.length; i++) if (QDCR[i].id === r.id || (alt && QDCR[i].id === alt)) return QDCR[i];
    return null;
  }
  window.__vpDiag = function () {
    var r = vsRec() || {};
    return { rec: r.id || '', name: r.n || '', timing: !!vpTimingRec() };
  };
  function vpGate() {
    var r = vsRec(), q = vpTimingRec();
    if (q) return true;
    var nm = (r && r.n) ? r.n : 'القارئ ده';
    vpFailReport('توقيت الكلمات مش متاح مع ' + nm + '. القُرّاء اللي معاهم توقيت: المنشاوي، الحصري، عبد الباسط، الدوسري، العفاسي، السديس، الشريم، الشاطري. اختار واحد منهم، أو اسمع التلاوة من غير فيديو.');
    toast('توقيت الكلمات مش متاح مع ' + nm);
    return false;
  }
  /* v20.53: لما التصدير يفشل، الشاشة اللي هو واقف عليها بتقول القارئ ونوع
     الملف والخطوة اللي وقفت — بدل ما نسأله يفتح تشخيص. */
  function vpFailReport(what) {
    var r = vsRec(), el = document.getElementById('vpErr'), nt = document.getElementById('vpNote');
    var plain = what || 'التصدير وقف';
    var tech = ['القارئ: ' + ((r && r.n) || 'غير معروف'),
      'الملف: ' + (VP_REC.mime ? vpMimeTag() : 'لسه ما اتحددش'),
      'الخطوة: ' + vpStageName()];
    window.__vpLastFail = plain + ' · ' + tech.join(' · ');
    /* v20.54: اللي قدامه سطر واحد مفهوم. التفاصيل التقنية تحتيه بخط أصغر،
       والكارت اللي كان متصمم للغرض ده هو اللي بيظهر — قبل كده كان النص الطويل
       بيتكتب مرتين، مرة على الشاشة كلها مقصوص من فوق ومرة فوق الكارت. */
    if (nt) nt.textContent = el ? '' : plain;
    if (el) {
      el.innerHTML = '<div class="vp-err-in"><b>التصدير وقف</b>' +
        '<span class="vp-hint">' + esc(plain) + '</span>' +
        '<span class="vp-hint vp-tech">' + tech.map(function (l) { return esc(l); }).join('<br>') + '</span>' +
        '<div class="vp-err-b"><button class="btn btn-primary" onclick="App.vpErrClose()">حسنًا</button></div></div>';
      el.classList.add('on');
    }
    return window.__vpLastFail;
  }
  function vpErrClose() { var e = document.getElementById('vpErr'); if (e) e.classList.remove('on'); }
  /* v20.34: اسم آخر خطوة وصلها التصدير، بالعربي، من غير كلام مطوّرين */
  function vpStageName() {
    var s = String(window.__vpStage || ''), n = window.__vpN, N = window.__vpFrames;
    var m = { 'audio-pick': 'تجهيز الصوت', 'font': 'تحميل خط الآيات', 'codec': 'تجهيز طريقة التسجيل',
      'audio': 'تجهيز الصوت', 'mux': 'تجميع الملف', 'encode': 'كتابة الفيديو',
      'rec': 'التسجيل', 'save': 'حفظ الملف' };
    var k = s.split(':')[0], nm = m[k] || 'بداية التصدير';
    if (k === 'encode' && typeof n === 'number' && N) return nm + ' — إطار ' + ar(n + 1) + ' من ' + ar(N);
    return nm;
  }
  /* v20.42: مسار تصدير واحد. التسجيل بمُرمِّز الجهاز نفسه (MediaRecorder) من نفس
     عنصر الصوت اللي المشغّل بيستخدمه، وبعدين الملف بيروح لمكان الحفظ على الجهاز.
     المسار القديم (WebCodecs + muxer مكتوب بالإيد) سايبه في الملف تحت لكن مش مربوط
     بأي زرار: بنرجع له لو webm طلع مشكلة في المشاركة عند حد. */
  var VP_REC = { on: 0, el: null, rec: null, raf: 0, mime: '' };
  /* v20.46: نوع الترميز اللي الجهاز اختاره بيظهر في رسالة الفشل وفي التشخيص،
     عشان لو جهاز اختار mp4 والحفظ فشل نعرف على طول بدل التخمين. */
  function vpMimeTag() {
    var m = String(VP_REC.mime || '');
    if (m.indexOf('mp4') >= 0) return 'mp4';
    if (m.indexOf('webm') >= 0) return 'webm';
    return 'غير معروف';
  }
  function vpRecMime() {
    if (!window.MediaRecorder || !window.MediaRecorder.isTypeSupported) return '';
    var m = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
    for (var i = 0; i < m.length; i++) { try { if (MediaRecorder.isTypeSupported(m[i])) return m[i]; } catch (e) {} }
    return '';
  }
  function vpRecStop(note) {
    if (!VP_REC.on) return;
    VP_REC.on = 0;
    if (VP_REC.raf) { try { cancelAnimationFrame(VP_REC.raf); } catch (e) {} VP_REC.raf = 0; }
    try { if (VP_REC.el) VP_REC.el.pause(); } catch (e) {}
    try { var n = native(); if (n && n.keepOn) n.keepOn(false); } catch (e) {}
    try { if (VP_REC.rec && VP_REC.rec.state !== 'inactive') VP_REC.rec.stop(); } catch (e) {}
    if (note) toast(note);
  }
  function vpRecTap() {
    if (VP.busy) return;
    if (!vpGate()) return;
    var n = native();
    if (!n || !n.saveVideo) { toast('الحفظ على الجهاز مش متاح في النسخة دي'); return; }
    var mime = vpRecMime();
    if (!mime) { toast('الجهاز ده ما بيسجّلش فيديو من التطبيق'); return; }
    VP_REC.mime = mime;
    var d = VP.data;
    if (!d || !d.segs || !d.segs.length) { toast('جهّز الآيات الأول'); return; }
    var W = 720, H = (VS.size === '1:1' ? 720 : 1280);
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var ctx = cv.getContext('2d', { alpha: false });
    var st = null;
    try { st = cv.captureStream(30); } catch (e) { st = null; }
    if (!st) { toast('الشاشة دي ما تقدرش تسجّل فيديو'); return; }
    var AC = window.AudioContext || window.webkitAudioContext;
    var actx = null, dest = null, el = null;
    try {
      actx = new AC();
      el = new Audio(); el.preload = 'auto'; el.crossOrigin = 'anonymous';
      var src = actx.createMediaElementSource(el);
      dest = actx.createMediaStreamDestination();
      src.connect(dest); src.connect(actx.destination);
      var tr = dest.stream.getAudioTracks();
      for (var i2 = 0; i2 < tr.length; i2++) st.addTrack(tr[i2]);
    } catch (e) { actx = null; dest = null; }
    if (!actx || !dest || !el) { toast('ما قدرتش أوصّل صوت التلاوة بالتسجيل، فمفيش فيديو اتبعت.'); return; }
    var rec;
    try { rec = new MediaRecorder(st, { mimeType: mime, videoBitsPerSecond: 3000000 }); }
    catch (e) { try { actx.close(); } catch (x) {} toast('التسجيل ما بدأش. جرّب تاني.'); return; }
    var geoms = [], segStart = [], tot = 0, k;
    try {
      /* v20.42: نفس حساب مدة الآية اللي المسار القديم كان بيستخدمه، عشان الصورة
         والصوت يقفوا في نفس اللحظة. */
      /* v20.53: الصفحات بتترسم لـ١٠ آيات (كل واحدة كانفس)، فالتسجيل لازم يقف
         عندهم. قبل كده كان بيلف على كل الآيات فالآية ١١ كانت بتوقّع التصدير. */
      var segsR = d.segs.slice(0, 10);
      window.__vpCapped = d.segs.length > segsR.length ? segsR.length : 0;
      for (k = 0; k < segsR.length; k++) {
        var sg = segsR[k], bc = document.createElement('canvas'); bc.width = W; bc.height = H;
        var w0 = [], j;
        for (j = 0; j < sg.words.length; j++) w0.push(sg.text.slice(sg.words[j][0], sg.words[j][1]));
        var ad = sg.est ? 0 : (sg.words.length ? (sg.words[sg.words.length - 1][3] || 0) : 0);
        var dm = VS.dur ? VS.dur * 1000 : (ad || 6000);
        geoms.push({ base: bc, geom: vpBase(bc, W, H, d, sg, w0, d.theme || 'night'), w: w0, dur: dm, times: vpTimes(sg, dm) });
        segStart.push(tot); tot += dm;
      }
    } catch (e) { try { actx.close(); } catch (x) {} toast('ما قدرتش أجهّز الصفحات للتسجيل'); return; }
    /* v20.42: لو المدة مش معروفة، التسجيل ما يقفش أبدًا. بنقف قبل ما نبدأ ونقول السبب. */
    if (!(tot > 0)) { try { actx.close(); } catch (x) {} toast('مدة المقطع مش معروفة، فمفيش تسجيل. جرّب تجهّز الآيات تاني.'); return; }
    var chunks = [], idx = 0, start = 0, finishing = 0, aborted = 0;
    /* v20.46: معاينة الفيديو كانت بتفضل شغالة وقت التسجيل، والتسجيل بيعزف نفس التلاوة
       على السماعة كمان، فالصوت كان بيتسمع مرتين. بنوقف المعاينة الأول، ويفضل صوت
       واحد بس: صوت التسجيل نفسه. */
    try { if (VP.audio && !VP.audio.paused) VP.audio.pause(); } catch (eP) {}
    VP.busy = true; VP_REC.on = 1; VP_REC.el = el; VP_REC.rec = rec;
    var lab = document.getElementById('vpBt');
    if (window.__vpCapped) { var nt0 = document.getElementById('vpNote'); if (nt0) nt0.textContent = 'الفيديو بياخد أول ' + ar(window.__vpCapped) + ' آيات. عشان تاخد الباقي، اعمله في مقطع تاني.'; }
    /* v20.43: لو التسجيل وقف بخطأ، ما ينفعش نحفظ النص اللي اتسجل ونقول له «اتحفظ».
       كنا بنعمل كده: الرسالة تقول وقف، وبعدها يظهر ملف ناقص. */
    function fail(msg) { VP.busy = false; aborted = 1; vpFailReport(msg || 'التسجيل وقف'); vpRecStop(''); }
    function playSeg(i) {
      if (!VP_REC.on) return;
      if (i >= geoms.length) { finish(); return; }
      idx = i;
      var sg = d.segs[i];
      if (!sg.audio) { setTimeout(function () { playSeg(i + 1); }, Math.max(200, sg.dur)); return; }
      try { el.src = sg.audio; el.currentTime = 0; } catch (e) {}
      var pr = el.play();
      if (pr && pr.catch) pr.catch(function () { fail('صوت التلاوة ما اشتغلش، فمفيش فيديو اتبعت.'); });
    }
    function draw() {
      if (!VP_REC.on) return;
      var t = Date.now() - start, i = 0;
      while (i < geoms.length - 1 && t >= segStart[i] + geoms[i].dur) i++;
      var g = geoms[i], sg = d.segs[i], lt = t - segStart[i], active = -1, w;
      if (!g || !sg) { fail('التسجيل خرج عن الوقت المتوقع.'); return; }
      for (w = 0; w < sg.words.length; w++) if (g.times[w] && g.times[w][0] <= lt && g.times[w][1] > lt) { active = w; break; }
      if (active < 0) active = Math.min(2, sg.words.length - 1);
      try { vpFrame(ctx, g.base, g.geom, g.w, active, lt, g.dur, g.times, lt, 1); } catch (e) {}
      if (lab) lab.textContent = 'بنسجّل… ' + ar(Math.min(100, Math.round(t / tot * 100))) + '٪';
      if (t >= tot) { finish(); return; }
      VP_REC.raf = requestAnimationFrame(draw);
    }
    function finish() {
      if (finishing) return;
      finishing = 1;
      VP.busy = false;
      vpRecStop('');
    }
    rec.ondataavailable = function (ev) { if (ev.data && ev.data.size) chunks.push(ev.data); };
    rec.onerror = function () { VP.busy = false; fail('التسجيل وقف في النص. مفيش فيديو اتبعت.'); };
    rec.onstop = function () {
      try { if (actx) actx.close(); } catch (e) {}
      VP.busy = false;
      if (aborted) return;
      var blob = new Blob(chunks, { type: mime.split(';')[0] });
      if (!blob.size) { toast('التسجيل طلع فاضي (' + vpMimeTag() + ')، جرّب تاني'); return; }
      var fr = new FileReader();
      fr.onerror = function () { toast('ما قدرتش أقرا الملف اللي اتسجل'); };
      fr.onload = function () {
        var b64 = String(fr.result || '').split(',')[1] || '';
        var ext = mime.indexOf('mp4') >= 0 ? 'mp4' : 'webm';
        var nm = 'sakinah-' + Date.now() + '.' + ext;
        window.__vpStage = 'save';
        var r = '';
        try { r = String(n.saveVideo(nm, b64, mime.split(';')[0]) || ''); } catch (e) { r = 'ERR|call|' + e; }
        window.__vpSave = String(r || '');
        /* v20.48: لو التطبيق فتح نافذة اختيار مكان الحفظ، بنستنى نتيجتها ونكمّل في vpSavedResult */
        if (r === 'PENDING') {
          window.__vpPendB64 = b64;
          window.__vpPendName = nm;
          window.__vpPendMime = mime;
          var nt = document.getElementById('vpNote');
          if (nt) nt.textContent = 'اختار مكان حفظ الفيديو من النافذة اللي فتحت.';
          toast('اختار مكان حفظ الفيديو');
          return;
        }
        vpSaveDone(r, b64, nm, mime);
      };
      /* v20.53: webm من MediaRecorder بيطلع من غير مدة، فالمشغّل بيقول ٠:٠٠.
         بنكتب المدة في الهيدر قبل ما الملف يتحفظ. */
      if (mime.indexOf('webm') >= 0) {
        var frb = new FileReader();
        frb.onerror = function () { toast('ما قدرتش أقرا الملف اللي اتسجل'); };
        frb.onload = function () { try { fr.readAsDataURL(new Blob([v17ebmlDur(frb.result, tot)], { type: 'video/webm' })); } catch (e) { fr.readAsDataURL(blob); } };
        frb.readAsArrayBuffer(blob);
      } else fr.readAsDataURL(blob);
    };
    document.addEventListener('visibilitychange', function () {
      if (VP_REC.on && document.hidden) fail('وقف التسجيل لأن التطبيق خرج من الشاشة. سيبه مفتوح وجرّب تاني.');
    });
    try { if (n.keepOn) n.keepOn(true); } catch (e) {}
    start = Date.now();
    window.__vpStage = 'rec';
    rec.start(250);
    if (lab) lab.textContent = 'بنسجّل…';
    playSeg(0);
    VP_REC.raf = requestAnimationFrame(draw);
  }
  /* v20.48: نتيجة الحفظ — من التنزيلات أو من المكان اللي المستخدم اختاره — بتتعالج في مكان واحد */
  function vpSaveDone(r, b64, nm, mime) {
    var p = String(r || '').split('|'), box = document.getElementById('vpDone');
    var note = document.getElementById('vpNote');
    window.__vpSave = String(r || '');
    window.__vpLastB64 = b64 || '';
    if (p[0] === 'OK') {
      toast('الفيديو اتحفظ');
      if (note) note.textContent = 'الفيديو اتحفظ. تقدر تفتحه أو تشاركه من هنا.';
      if (box) box.innerHTML = '<div class="muted" style="direction:ltr;text-align:left;-webkit-user-select:text;user-select:text">' + esc(p[2] || nm) +
        '</div><div class="btn-row" style="margin-top:8px">' +
        '<button class="btn btn-ghost" onclick="App.vpOpenSaved(\'' + esc(p[1] || '') + '\',\'' + esc(String(mime || '').split(';')[0]) + '\')">افتح الفيديو</button>' +
        '<button class="btn btn-ghost" onclick="App.vpShareSaved(\'' + esc(nm) + '\')">شارك</button></div>';
      return;
    }
    /* v20.47: الكلام بالعربي في سطر شاشة التصدير، والنص التقني في التشخيص بس. */
    var cancelled = (p[1] === 'saf');
    var why = cancelled ? 'ما اتحفظش الفيديو. جرّب تاني واختار مكان الحفظ.' : 'تعذّر حفظ الفيديو على الجهاز ده.';
    toast(cancelled ? 'ما اتحفظش الفيديو' : 'تعذّر حفظ الفيديو (' + vpMimeTag() + ')');
    if (note) note.textContent = why + ' تقدر تشارك الفيديو أو تحفظه من المشاركة.';
    if (box) box.innerHTML = '<div class="btn-row" style="margin-top:8px">' +
      '<button class="btn btn-primary" onclick="App.vpShareSaved(\'' + esc(nm) + '\')">شارك الفيديو</button></div>';
  }
  /* بينداها التطبيق بعد ما المستخدم يختار مكان الحفظ */
  App.vpSavedResult = function (r) {
    var b64 = window.__vpPendB64 || '', nm = window.__vpPendName || 'sakinah.webm', mm = window.__vpPendMime || '';
    window.__vpPendB64 = ''; window.__vpPendName = ''; window.__vpPendMime = '';
    vpSaveDone(String(r || ''), b64, nm, mm);
  };
  App.vpOpenSaved = function (uri, mime) {
    var n = native(), r = '';
    try { r = String(n.openVideo(uri, mime) || ''); } catch (e) { r = 'ERR|call|' + e; }
    if (!r) return;
    if (r.split('|')[1] === 'no-player') toast('مفيش مشغّل فيديو على الجهاز');
    else toast('مش قدرت أفتح الفيديو');
  };
  App.vpShareSaved = function (nm) {
    var n = native(), b64 = window.__vpLastB64 || '';
    if (!n || !n.shareFileBase64 || !b64) { toast('المشاركة مش متاحة'); return; }
    try { n.shareFileBase64(nm, b64, nm.indexOf('.mp4') > 0 ? 'video/mp4' : 'video/webm'); toast('جاري المشاركة'); }
    catch (e) { toast('تعذّرت المشاركة'); }
  };
  /* المسار القديم: WebCodecs + muxer مكتوب بالإيد. مش مربوط بأي زرار من 20.42. */
  function vpShareTap() {
    if (VP.busy) return;
    if (!vpGate()) return;
    vpCap().then(function (c) {
      /* v20.28: مفيش رجوع للمسار القديم. المسار القديم بيرسم صورة ساكنة + صوت، وده
         معناه إن التخصص والخط والمقاس اللي اختارهم ما بيتنفذوش، والفيديو يطلع واحد
         كل مرة. لو الصفحة مش قادرة، بنقول الحقيقة بدل ما نطلّع فيديو غلط. */
      if (!c.mp4) {
        toast('تجهيز الفيديو جوه التطبيق مش متاح على الجهاز ده دلوقتي. اللي اخترته محفوظ، ومش هطلع فيديو غير اللي شوفته.');
        return;
      }
      /* v20.34: حارس على التصدير كله. أي تعليق، مهما كان سببه، بينتهي برسالة
         بتقول آخر خطوة وصلها بدل شاشة ساكتة. بيتشال وقت تسليم الملف للمشاركة. */
      var handed = 0;
      var wd = setTimeout(function () {
        if (handed) return;
        toast('التصدير وقف عند: ' + vpStageName() + '. مفيش ملف اتبعت.');
      }, 45000);
      vpExportClip(false, true).then(function (r) {
        handed = 1; clearTimeout(wd);
        if (r && r.ok) return;
        if (r && r.code === 'font-missing') {
          toast('خط الآيات ما اتحمّلش، فمفيش فيديو اتبعت. اقفل التطبيق وافتحه وجرّب تاني.');
          return;
        }
        if (r && r.code === 'audio-missing') {
          toast('الصوت ما نزلش كامل، فمفيش فيديو اتبعت. جرّب تاني والنت شغال.');
          return;
        }
        if (r && r.err === 'no-aac') {
          /* v20.37: مفيش AAC على الجهاز، فمفيش mp4 من الصفحة. بنجهّزه بمُرمِّز الجهاز
             بدل ما نسيب الوعد من غير تنفيذ. */
          toast('الفيديو: بجهّزه على الجهاز');
          var first = (MS.list && MS.list.length) ? MS.list[0] : 1;
          v17nativeVideo(MS.p, first, SY.url);
          return;
        }
        toast('التصدير وقف قبل الآخر. مفيش ملف اتبعت.');
      }).catch(function () { handed = 1; clearTimeout(wd); toast('التصدير وقف قبل الآخر. مفيش ملف اتبعت.'); });
    });
  }

  function vpExportClip(onlyBase64, requireMp4) {
    var d = VP.data;
    if (!d || !d.segs || !d.segs.length) { toast('افتح المعاينة الأول'); return Promise.reject(new Error('no-data')); }
    if (VP.busy) return Promise.reject(new Error('busy'));
    VP.busy = true;
    var W = 1080, H = (VS.size === '1:1' ? 1080 : 1920), FPS = 60;
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var ctx = cv.getContext('2d', { alpha: false });
    /* v20.24: كل الآيات المختارة في فيديو واحد. قبل كده كان بياخد أول آية بس
       والباقي يضيع، وده اللي المستخدم شافه. الخطة: مدة لكل آية، وبداية كل واحدة
       في الخط الزمني الكلي، وبعدين فريمات مرة واحدة على الطول الكلي. */
    var segs = d.segs.slice(0, 10);
    var plan = [], i, totalMs = 0;
    for (i = 0; i < segs.length; i++) {
      var sg0 = segs[i], w0 = [], j0;
      for (j0 = 0; j0 < sg0.words.length; j0++) w0.push(sg0.text.slice(sg0.words[j0][0], sg0.words[j0][1]));
      var ad0 = sg0.est ? 0 : (sg0.words.length ? (sg0.words[sg0.words.length - 1][3] || 0) : 0);
      var dm0 = VS.dur ? VS.dur * 1000 : (ad0 || 6000);
      plan.push({ seg: sg0, words: w0, dur: dm0, off: totalMs });
      totalMs += dm0;
    }
    if (!plan.length) return Promise.reject(new Error('no-seg'));
    if (d.segs.length > plan.length) toast('أقصى عدد آيات في الفيديو ' + ar(plan.length));
    var seg = plan[0].seg, words = plan[0].words;
    var durMs = totalMs;
    var N = Math.max(2, Math.round(durMs / 1000 * FPS));
    var bs = document.getElementById('vpBusy'), bt = document.getElementById('vpBt'), bb = document.getElementById('vpBbar');
    if (bs) bs.classList.add('on');
    if (bt) bt.textContent = 'نجهّز الفيديو…';
    var AOPT = null;
    function vpSilence(ms) {
      var SR = 48000, OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      if (!OAC) return Promise.resolve(null);
      var oc = new OAC(2, Math.max(1, Math.round(ms / 1000 * SR)), SR);
      return oc.startRendering().then(function (ab) { return v17encAudio(ab, AOPT); }).catch(function () { return null; });
    }
    var audioP;
    window.__vpStage = 'audio-pick';
    /* v20.24: صوت كل آية في مكانه على الخط الزمني، مش صوت الآية الأولى مكرر */
    function vpSilBuf(ms) {
      var SR0 = 48000, OAC0 = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      if (!OAC0) return Promise.resolve(null);
      var oc0 = new OAC0(2, Math.max(1, Math.round(ms / 1000 * SR0)), SR0);
      return oc0.startRendering().catch(function () { return null; });
    }
    var audioReady = vpCanAvc(W, H).then(function (avcOk) {
      window.__vpAvc = !!avcOk;
      return vpPickAudio(!avcOk);
    }).then(function (a) {
      AOPT = a;
      window.__vpAudio = a ? a.kind : 'none';
      /* v20.40: الجزء اللي صوته ما نزلش كان بيرجع null، وnull معناها سكوت، فالفيديو
         كان بيطلع بالآيات ومن غير تلاوة وما حدش بيقول له. بقى بيتجرّب مرة تانية، ولو
         فشل كمان التصدير بيوقف ويقول إن الصوت ما نزلش، بدل ما يطلع ملف ساكت. */
      var audioFails = 0;
      var jobs = plan.map(function (pp) {
        if (!pp.seg.est && pp.seg.audio) {
          var grab = function () {
            return (a && a.kind === 'mp3') ? v17raw(pp.seg.audio) : v17pcm(pp.seg.audio, 0, pp.dur);
          };
          return grab().catch(function () { return grab(); }).catch(function () { audioFails++; return null; });
        }
        return vpSilBuf(pp.dur);
      });
      return Promise.all(jobs).then(function (bufs) {
        if (audioFails) { var eA = new Error('الصوت ما نزلش كامل'); eA.code = 'audio-missing'; throw eA; }
        /* v20.28: مسار MP3 مش بيفكّ ولا بيشفّر: بياخد إطارات الملف زي ما هي وبس
           يحسب مكان كل آية على الخط الزمني. */
        if (a && a.kind === 'mp3') {
          var packets = [], mpsr = 0, mpspf = 1152, pk, fr;
          for (pk = 0; pk < bufs.length; pk++) {
            if (!bufs[pk]) continue;
            var parsed = vpMp3Parse(bufs[pk]);
            if (!parsed) continue;
            mpsr = mpsr || parsed.sr;
            mpspf = parsed.spf || mpspf;
            var tAcc = 0;
            for (fr = 0; fr < parsed.frames.length; fr++) {
              packets.push({ data: parsed.frames[fr], ts: plan[pk].off + (tAcc * 1000 / parsed.sr) });
              tAcc += parsed.spf;
            }
          }
          if (!packets.length) return null;
          return { kind: 'mp3', packets: packets, sr: mpsr || 44100, spf: mpspf, head: null };
        }
        var SR1 = 48000, OAC1 = window.OfflineAudioContext || window.webkitOfflineAudioContext;
        if (!OAC1) return null;
        var oc1 = new OAC1(2, Math.max(1, Math.round(durMs / 1000 * SR1)), SR1);
        var k1;
        for (k1 = 0; k1 < bufs.length; k1++) {
          if (!bufs[k1]) continue;
          var s1 = oc1.createBufferSource();
          s1.buffer = bufs[k1];
          s1.connect(oc1.destination);
          s1.start(plan[k1].off / 1000);
        }
        return oc1.startRendering();
      }).then(function (ab1) { return (ab1 && ab1.packets) ? ab1 : (ab1 ? v17encAudio(ab1, AOPT) : null); })
        .catch(function (e) { if (e && e.code === 'audio-missing') throw e; return vpSilence(durMs); });
    });
    audioP = audioReady;
    window.__vpStage = 'font';
    return v17loadFont().then(function () {
      var miss = vpFontProbe();
      if (miss) { var ef = new Error('خط الآيات ما اتحمّلش'); ef.code = 'font-missing'; throw ef; }
      window.__vpStage = 'codec'; return audioP;
    }).then(function (auPre) {
      /* v20.28: mp4 مسموح لو الصوت AAC أو MP3 ممرّر زي ما هو — الاتنين بيتشحنوا في واتساب. */
      var mp4Audio = !!(auPre && (auPre.kind === 'aac' || auPre.kind === 'mp3'));
      window.__vpAudioKind = (auPre && auPre.kind) || 'none';
      window.__vpAuMs = (auPre && auPre.packets && auPre.packets.length) ? Math.round(auPre.packets[auPre.packets.length - 1].ts + (auPre.spf * 1000 / auPre.sr)) : 0;
      return vpPickVideo(W, H, mp4Audio);
    }).then(function (vc) {
      window.__vpStage = 'encode:' + (vc && vc.codec);
      if (!vc) throw new Error('no-codec');
      window.__vpContainer = vc.mp4 ? 'mp4' : 'webm';
      /* v20.36: المسار البرمجي (مفيش H.264 هاردوير على الجهاز) ما يقدرش على
         ١٠٨٠×١٩٢٠ بـ٦٠ إطار: الطابور بيفضل مليان والتصدير ما بيخلصش. بننزّل
         المقاس والإطارات على المسار البرمجي بس، والهاردوير بيفضل زي ما هو. */
      if (!vc.mp4) {
        W = (VS.size === '1:1') ? 720 : 720;
        H = (VS.size === '1:1') ? 720 : 1280;
        FPS = 30;
        N = Math.max(2, Math.round(durMs / 1000 * FPS));
        cv.width = W; cv.height = H;
        ctx = cv.getContext('2d', { alpha: false });
        window.__vpScaled = W + 'x' + H + '@' + FPS;
      }
      /* v20.24: خلفية وكادر لكل آية، لأن الكارت بيحمل نص الآية نفسها */
      var bases = [], geoms = [], timesArr = [], k2;
      for (k2 = 0; k2 < plan.length; k2++) {
        var bc2 = document.createElement('canvas'); bc2.width = W; bc2.height = H;
        bases.push(bc2);
        geoms.push(vpBase(bc2, W, H, d, plan[k2].seg, plan[k2].words, d.theme));
        timesArr.push(vpTimes(plan[k2].seg, plan[k2].dur));
      }
      var base = bases[0], geom = geoms[0];
      /* when quran-align has no timings for this reciter the words carry -1, and the
         poster would sit still. Spread the duration across the words instead, the same
         way the preview player does, so the highlight always walks. */
      var times = timesArr[0];
      var prog = 0;
      /* v20.28: الصورة لازم تغطي الصوت كله. لو ملف الصوت أطول من التوقيتات،
         نمدّ آخر آية لحد آخر إطار صوت. */
      if (window.__vpAuMs && window.__vpAuMs > durMs + 40) {
        plan[plan.length - 1].dur += (window.__vpAuMs - durMs);
        durMs = window.__vpAuMs;
        N = Math.max(2, Math.round(durMs / 1000 * FPS));
      }
      window.__vpFrames = N;
      return vpEncode(cv, ctx, N, FPS, function (n) {
        var t = n * 1000 / FPS, active = -1, k, kk = -1;
        for (k = 0; k < plan.length; k++) {
          if (t >= plan[k].off && t < plan[k].off + plan[k].dur) { kk = k; break; }
        }
        if (kk < 0) kk = t < 0 ? 0 : plan.length - 1;
        var pl = plan[kk], lt = Math.max(0, Math.min(pl.dur, t - pl.off)), tt = timesArr[kk];
        for (k = 0; k < tt.length; k++) {
          if (tt[k] && lt >= tt[k][0] && lt < tt[k][1]) { active = k; break; }
        }
        /* v20.28: بعد آخر كلمة الكارت كان بيرجع رمادي والصوت لسه شغال. نخلّي آخر
           كلمة مضوّية لحد آخر إطار. */
        if (active < 0 && tt.length && tt[tt.length - 1] && lt >= tt[tt.length - 1][1]) active = tt.length - 1;
        /* شريط التقدم بيقيس الفيديو كله، مش الآية الواحدة */
        var fade = 1;
        if (t < 420) fade = t / 420;
        else if (t > durMs - 560) fade = Math.max(0, (durMs - t) / 560);
        vpFrame(ctx, bases[kk], geoms[kk], pl.words, active, t, durMs, timesArr[kk], lt, fade);
        var p2 = n / N;
        if (p2 - prog > 0.05) { prog = p2; if (bb) bb.style.transform = 'scaleX(' + Math.max(0.02, p2).toFixed(2) + ')'; }
      }, vc).then(function (vf) {
        window.__vpStage = 'audio';
        return audioP.then(function (au) {
          window.__vpStage = 'mux';
          var k, out, mime, ext;
          /* mp4 only when the audio is AAC. Opus-in-MP4 plays in a browser but WhatsApp and
             Instagram refuse it, and a file that will not open in the place it is sent is
             the failure we are trying to end. No AAC means the proven webm path instead.
             __vpForceMp4 is a harness hook and is never set by the app. */
          var aacOk = !!(AOPT && AOPT.kind === 'aac');
          var mp3Ok = !!(AOPT && AOPT.kind === 'mp3' && au && au.packets && au.packets.length);
          window.__vpDesc = vf.desc ? Array.prototype.slice.call(vf.desc.subarray(0, 24)).join(',') : 'none';
          window.__vpS0 = Array.prototype.slice.call(vf[0].data.subarray(0, 16)).join(',') + ' key=' + vf[0].key + ' n=' + vf.length;
          var useMp4 = vc.mp4 && vf.desc && au && au.packets && au.packets.length && (aacOk || mp3Ok || window.__vpForceMp4 === true);
          /* the share button asked for mp4 and this phone promised it can make one. If the
             encoder turned out not to deliver AAC, do not quietly ship a webm: hand it back
             so the native encoder does the job. */
          if (requireMp4 && !useMp4) throw new Error('no-aac');
          if (useMp4) {
            var vsamp = [], asamp = [];
            for (k = 0; k < vf.length; k++) vsamp.push({ data: vf[k].data, key: vf[k].key, delta: 1000 });
            for (k = 0; k < au.packets.length; k++) asamp.push({ data: au.packets[k].data, delta: AOPT.delta });
            out = vpMp4({
              w: W, h: H, vTimescale: 60000, vDelta: 1000, vSamples: vsamp, vDesc: vf.desc,
              aTimescale: (au.sr || 48000), aSamples: asamp, aKind: AOPT.kind, aDesc: au.head,
              aChannels: 2, aSampleRate: (au.sr || 48000), aBitrate: 96000,
              durationMs: Math.round(N * 1000 / FPS)
            });
            mime = 'video/mp4'; ext = 'mp4';
          } else {
            var blocks = [];
            for (k = 0; k < vf.length; k++) blocks.push({ track: 1, ts: vf[k].ts, data: vf[k].data, key: vf[k].key });
            if (au && au.packets) for (k = 0; k < au.packets.length; k++) blocks.push({ track: 2, ts: au.packets[k].ts, data: au.packets[k].data, key: true });
            blocks.sort(function (x, y) { return (x.ts - y.ts) || (x.track - y.track); });
            out = wmMux({
              w: W, h: H, vcodec: vc.cid, frameDurNs: Math.round(1e9 / FPS), durationMs: Math.round(N * 1000 / FPS),
              opusHead: (au && au.head) || v17opusHead(2, 0),
              codecDelayNs: Math.round(((au && au.preSkip) || 0) / 48000 * 1e9),
              blocks: blocks
            });
            mime = 'video/webm'; ext = 'webm';
          }
          window.__vpContainer = ext;
          window.__vpWhy = { mp4: !!vc.mp4, desc: !!(vf.desc && vf.desc.length), audio: !!(au && au.packets && au.packets.length), aac: !!(AOPT && AOPT.kind === 'aac'), forced: window.__vpForceMp4 === true };
          var blob = new Blob([out], { type: mime });
          var fr = new FileReader();
          return new Promise(function (res2, rej2) {
            /* v20.33: مفيش onerror هنا كان معناه إن فشل قراءة الملف = صمت كامل:
               الـPromise ما بتحلّش، ولا رسالة ولا مشاركة. دلوقتي أي طريق مسدود
               بيرجع برسالة، وفيه مؤقّت لو القارئ ما بعتش ولا حدث خالص. */
            var _done = 0, _t = setTimeout(function () {
              if (_done) return; _done = 1;
              rej2(new Error('قراءة الملف ما خلصتش خلال ٣٠ ثانية'));
            }, 30000);
            function _bad(why) {
              if (_done) return; _done = 1; clearTimeout(_t);
              toast('الفيديو: قراءة الملف فشلت (' + Math.round(blob.size / 1048576 * 10) / 10 + ' ميجا)');
              rej2(new Error(why));
            }
            fr.onerror = function () { _bad('read'); };
            fr.onabort = function () { _bad('abort'); };
            fr.onload = function () {
              if (_done) return;
              _done = 1; clearTimeout(_t);
              var b64 = String(fr.result || '');
              var lst = MS.list.slice().sort(function (x, y) { return x - y; });
              var nm = 'ayah-' + (MS.p || 0) + '-' + (lst[0] || 1) + (lst.length > 1 ? '-' + lst[lst.length - 1] : '') + '.' + ext;
              if (onlyBase64) { res2({ b64: b64, name: nm, bytes: blob.size, mime: mime }); return; }
              var nn = native();
              if (nn && nn.shareFileBase64) { try { nn.shareFileBase64(nm, b64, mime); toast('الفيديو جاهز للمشاركة'); res2({ ok: 1 }); return; } catch (e) {} }
              toast('أُنشئ الفيديو لكن المشاركة غير متاحة');
              res2({ ok: 0 });
            };
            fr.readAsDataURL(blob);
          });
        });
      });
    }).catch(function (e) {
      var why = (e && e.message) ? String(e.message).slice(0, 60) : 'خطأ';
      /* v20.37: الرسالة القديمة كانت بتوعد بتجهيز بالطريقة القديمة وما بتنفّذش حاجة.
         الفرع بقى يسيب القرار للمستدعي اللي عنده الآية والرابط. */
      if (why !== 'no-aac' && !(e && e.code === 'audio-missing')) toast('تعذّر تجهيز الفيديو (' + why + ')');
      return { err: why, code: (e && e.code) || '' };
    }).then(function (r) {
      VP.busy = false;
      if (bs) bs.classList.remove('on');
      if (bb) bb.style.transform = 'scaleX(0)';
      return r;
    });
  }
  window.__vpExport = vpExportClip;
  window.__vpEnc = vpEncode;
  /* DEBUG HOOK (remove before release): render one still of a preset for design review */
  window.__vpStill = function (theme, k, tms) {
    var d = VP.data; if (!d || !d.segs || !d.segs.length) return null;
    var W = 1080, H = (VS.size === '1:1' ? 1080 : 1920);
    var kk = k || 0, seg = d.segs[kk], t = tms || 900;
    var base = document.createElement('canvas'); base.width = W; base.height = H;
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var ctx = cv.getContext('2d', { alpha: false });
    var w0 = [], j0;
    for (j0 = 0; j0 < seg.words.length; j0++) w0.push(seg.text.slice(seg.words[j0][0], seg.words[j0][1]));
    var geom = vpBase(base, W, H, d, seg, w0, theme || d.theme || 'night');
    var times = vpTimes(seg, seg.dur), active = -1, i;
    for (i = 0; i < seg.words.length; i++) if (times[i] && times[i][0] <= t && times[i][1] > t) { active = i; break; }
    if (active < 0) active = Math.min(2, seg.words.length - 1);
    vpFrame(ctx, base, geom, w0, active, t, seg.dur, times, t, 1);
    return cv.toDataURL('image/png');
  };
  /* v20.8: one tap tells us what this phone's WebView can encode. Never throws, and says
     so when it cannot tell. */
  window.App = window.App || {};
  window.__vpOpen = vpOpen;   /* للفحص الآلي: بيفتح شاشة التصدير ببيانات جاهزة */
  App.vpProbe = function () {
    var out = document.getElementById('vpProbeOut');
    function L(t) { return '<bdi data-lat dir="ltr">' + esc(t) + '</bdi>'; }
    function show(t) { if (out) out.innerHTML = String(t).split('\n').join('<br>'); }
    try {
      var ver = (/Chrome\/([\d.]+)/.exec(navigator.userAgent || '') || [])[1];
      var verTxt = ver ? 'إصدار متصفح النظام: ' + L(ver) : 'إصدار متصفح النظام: غير معروف';
      if (!window.VideoEncoder || !window.AudioEncoder || !VideoEncoder.isConfigSupported || !AudioEncoder.isConfigSupported) {
        show('لا يمكن تحديد دعم الفيديو على هذا الجهاز لأن واجهة الترميز غير متوفرة.\nالنتيجة: غير مدعوم\n' + verTxt);
        return;
      }
      show('جارٍ الفحص…');
      var tv = VideoEncoder.isConfigSupported({ codec: 'avc1.640028', width: 1080, height: 1920, bitrate: 6000000, framerate: 60 })
        .then(function (r) { return !!(r && r.supported); }).catch(function () { return null; });
      var ta = AudioEncoder.isConfigSupported({ codec: 'mp4a.40.2', sampleRate: 48000, numberOfChannels: 2, bitrate: 96000 })
        .then(function (r) { return !!(r && r.supported); }).catch(function () { return null; });
      Promise.all([tv, ta]).then(function (r) {
        function w(x) { return x === null ? 'غير معروف' : (x ? 'مدعوم' : 'غير مدعوم'); }
        var ok = r[0] === true && r[1] === true;
        var head = ok ? 'هذا الجهاز يدعم تجهيز الفيديو داخل التطبيق.' :
          (r[0] === null || r[1] === null ? 'تعذّر تحديد الدعم بالكامل.' : 'هذا الجهاز لا يدعم تجهيز الفيديو داخل التطبيق.');
        show(head + '\nالفيديو (' + L('avc1') + '): ' + w(r[0]) + '\nالصوت (' + L('mp4a.40.2') + '): ' + w(r[1]) + '\n' + verTxt);
      }).catch(function () { show('تعذّر إجراء الفحص.\n' + verTxt); });
    } catch (e) { show('تعذّر إجراء الفحص.'); }
  };

  /* harness hooks: read the built preview data and the last container decision */
  window.__vpSegs = function () { return VP.data; };

  var V19 = {
    vsProgress: function (v) {
      var bb = document.getElementById('vpBbar'), bt = document.getElementById('vpBt');
      if (bb) bb.style.transform = 'scaleX(' + Math.max(0.02, Math.min(1, v)) + ')';
      if (bt) bt.textContent = 'نجهّز الفيديو… ' + ar(Math.round(Math.max(0, Math.min(1, v)) * 100)) + '٪';
    },
    vsDone: function (err) {
      VP.busy = false;
      var bs = document.getElementById('vpBusy');
      if (bs) bs.classList.remove('on');
      if (!err) { toast('الفيديو جاهز للمشاركة'); vpClose(); try { V18.msClear(); } catch (e) {} return; }
      var why = String(err);
      var hint = 'محتاج إنترنت لتحميل التلاوة، وذاكرة فاضية على الجهاز.';
      if (/too-long/.test(why)) hint = 'اختارت آيات أكتر من الحد — قلّل عدد الآيات.';
      else if (/http|bad-url|short-audio|no-audio/.test(why)) hint = 'انقطع الإنترنت أثناء تحميل التلاوة. اتأكد من الاتصال وحاول مرة أخرى.';
      else if (/codec|omx|configure|empty-file/.test(why)) hint = 'هذا الجهاز لم يستطع تشغيل الفيديو بهذا الحجم. حاول مرة أخرى، وإن تكرر ذلك فشارك صورة بدل الفيديو.';
      var e2 = document.getElementById('vpErr');
      if (e2) {
        e2.innerHTML = '<div class="vp-err-in"><b>تعذّر تجهيز الفيديو</b>' +
          '<span class="vp-why">' + esc(why) + '</span>' +
          '<span class="vp-hint">' + esc(hint) + '</span>' +
          '<div class="vp-err-b">' +
          '<button class="btn btn-primary" onclick="App.vsRetry()">حاول مرة أخرى</button>' +
          '<button class="btn btn-ghost" onclick="App.vsStill()">شارك صورة بدل الفيديو</button>' +
          '</div></div>';
        e2.classList.add('on');
      }
      toast('تعذّر تجهيز الفيديو (' + why + ')');
    },
    vsRetry: function () {
      var e2 = document.getElementById('vpErr'); if (e2) e2.classList.remove('on');
      v19Export();
    },
    vsStill: function () {
      var n = native();
      var l = MS.list.slice().sort(function (x, y) { return x - y; });
      var p = MS.p, a = l.length ? l[0] : 1;
      var card = '';
      try { card = ayahImageData(p, a) || ''; } catch (e) { card = ''; }
      if (!card || !n || !n.shareFileBase64) { toast('تعذّر تجهيز الصورة'); return; }
      var W = 1080, H = (VS.size === '1:1' ? 1080 : 1920);
      toast('نجهّز صورة الآية…');
      v17compose2(card, W, H, function (png) {
        if (!png) { toast('تعذّر تجهيز الصورة'); return; }
        var b64 = png.indexOf(',') >= 0 ? png.split(',')[1] : png;
        try { n.shareFileBase64('ayah-' + p + '-' + a + '.png', b64, 'image/png'); }
        catch (e) { toast('تعذّرت المشاركة'); }
      });
    },
    vpClose: vpClose,
    vpOpen: function (p, list, rec) {
      var r = rec;
      if (typeof r === 'string') {
        r = null;
        for (var _i = 0; _i < RECS.length; _i++) {
          if (RECS[_i].ea === rec || RECS[_i].id === rec) { r = RECS[_i]; break; }
        }
      }
      if (!r || !r.ea) r = vsRec();
      var d = v19Segs(p, list, r);
      if (!d.segs.length) { toast('تعذّر تجهيز الآيات'); return; }
      vpOpen(d);
    },
    wtHas: wtHas
  };
  for (var _k19 in V19) window.App[_k19] = V19[_k19];


  /* ================= v19: تذكير متحرك ================= */
  var RM_LAST = '';
  var RM_POOL = null;
  function remAyat() {
    var R = window.REM, out = [];
    if (!R || !R.A) return out;
    var q = null;
    try { q = QUR(); } catch (e) { q = null; }
    if (!q) return out;
    for (var i = 0; i < R.A.length; i++) {
      var s = R.A[i][0], a = R.A[i][1], t = '';
      for (var pk in q) {
        if (!q.hasOwnProperty(pk)) continue;
        var arr = q[pk];
        for (var j = 0; j < arr.length; j++) {
          if (arr[j][0] === s && arr[j][1] === a) { t = arr[j][2]; break; }
        }
        if (t) break;
      }
      if (!t) continue;
      out.push({ k: 'A', t: t, s: 'سورة ' + surahName(s).replace('سورة ', '') + ' — الآية ' + ar(a),
                 go: 'mushaf', gl: 'افتح في المصحف' });
    }
    return out;
  }
  function remPool() {
    if (RM_POOL && RM_POOL.length) return RM_POOL;
    var R = window.REM, out = remAyat();
    if (!R) return out;
    var i, x;
    for (i = 0; i < (R.H || []).length; i++) {
      x = R.H[i];
      out.push({ k: 'H', t: x.t, s: x.s, go: 'sunnah', gl: 'افتح في السنّة' });
    }
    for (i = 0; i < (R.S || []).length; i++) {
      x = R.S[i];
      out.push({ k: 'S', t: x.x, s: x.s, go: 'sunnah', gl: 'افتح في السنّة', h: x.t });
    }
    for (i = 0; i < (R.T || []).length; i++) {
      x = R.T[i];
      out.push({ k: 'T', t: x.x, s: x.s, go: 'prophets', gl: 'افتح قصص القرآن', h: x.t });
    }
    if (out.length) RM_POOL = out;
    return out;
  }
  var RM_K = { A: 'آية', H: 'حديث', S: 'سنة', T: 'قصة' };
  function remPick() {
    var pool = remPool();
    if (!pool.length) return null;
    var hr = new Date().getHours();
    var i = Math.abs(dayNo() * 31 + hr * 7) % pool.length;
    var o = pool[i];
    if (pool.length > 3 && RM_LAST && (o.t === RM_LAST)) {
      i = (i + 1) % pool.length; o = pool[i];
    }
    RM_LAST = o.t;
    return o;
  }
  function remWords(t) {
    var ws = String(t).split(/\s+/), h = '';
    for (var i = 0; i < ws.length; i++) {
      h += '<span class="rw" style="animation-delay:' + Math.min(1400, i * 55) + 'ms">' + esc(ws[i]) + '</span> ';
    }
    return h;
  }
  var RMO = null;
  function remBlocked() {
    try {
      var vp = document.getElementById('vplay');
      if (vp && vp.classList.contains('on')) return true;
      var bs = document.getElementById('vpBusy');
      if (bs && bs.classList.contains('on')) return true;
    } catch (e) {}
    return false;
  }
  function remOpen(force) {
    if (!force && load('remOff', '0') === '1') return;
    if (!force && remBlocked()) return;
    var o = remPick();
    if (!o) return;
    RMO = o;
    var e = document.getElementById('rem');
    if (!e) { e = document.createElement('div'); e.id = 'rem'; e.className = 'rem'; document.body.appendChild(e); }
    e.innerHTML = '<div class="rem-card">' +
      '<div class="rem-orn"><i></i><b>✦</b><i></i></div>' +
      '<div class="rem-k k' + o.k + '">' + esc(RM_K[o.k] || 'تذكير') + (o.h ? ' — ' + esc(o.h) : '') + '</div>' +
      '<div class="rem-t">' + remWords(o.t) + '</div>' +
      '<div class="rem-s">' + esc(o.s) + '</div>' +
      '<div class="rem-b">' +
      '<button class="btn btn-primary" onclick="App.remGo()">' + esc(o.gl) + '</button>' +
      '<button class="btn btn-ghost" onclick="App.remNext()">تذكير آخر</button>' +
      '<button class="btn btn-ghost rem-skip" onclick="App.remClose()">بعدين</button>' +
      '</div>' +
      '<button class="rem-off" onclick="App.remNever()">إيقاف التذكير</button></div>';
    e.classList.add('on');
    buzz(14);
    store('remAt', String(Date.now()));
  }
  function remClose() {
    var e = document.getElementById('rem');
    if (e) e.classList.remove('on');
  }
  function remMaybe() {
    try {
      if (load('remOff', '0') === '1') return;
      var last = parseInt(load('remAt', '0'), 10) || 0;
      if (Date.now() - last < 3 * 3600 * 1000) return;
      setTimeout(function () { if (!remBlocked() && S.screen === 'home') remOpen(false); }, 1400);
    } catch (e) {}
  }
  var V19R = {
    remOpen: function () { remOpen(true); },
    remClose: remClose,
    remSabah: function () { remClose(); go('tasbih'); },
    remGo: function () { var o = RMO; remClose(); if (o && o.go) go(o.go); },
    remNext: function () { remOpen(true); },
    remNever: function () { store('remOff', '1'); remClose(); toast('التذكير اتوقف خالص'); render(); },
    lzRetry: lzRetry,
    remOff: function () {
      var off = load('remOff', '0') === '1';
      store('remOff', off ? '0' : '1');
      toast(off ? 'التذكير رجع' : 'التذكير اتوقف');
      render();
    }
  };
  for (var _k19r in V19R) window.App[_k19r] = V19R[_k19r];

  /* ================= v20: نظام أيقونات جديد (خط ١.٧، شبكة ٢٤) ================= */
  var V20I = {
    home: 'M4 11.6 12 4.2l8 7.4M6.6 10.2V19a1 1 0 001 1h8.8a1 1 0 001-1v-8.8M9.6 20v-3.9a2.4 2.4 0 014.8 0V20',
    beads: 'M12 4.6a7.4 7.4 0 107.4 7.4M12 4.6V2.8M9.4 5.2 8.2 3.6',
    book: 'M12 7.1C10.1 5.4 7.3 4.7 4.4 5v12.4c2.9-.3 5.7.4 7.6 2.1 1.9-1.7 4.7-2.4 7.6-2.1V5c-2.9-.3-5.7.4-7.6 2.1zM12 7.1v12.4',
    mosque: 'M6.2 20v-5.4a5.8 5.8 0 0111.6 0V20M3.6 20h16.8M9.6 20v-2.6a2.4 2.4 0 014.8 0V20M3.2 20v-4.6M20.8 20v-4.6M12 4.2v2.6',
    gear: 'M12 8.6a3.4 3.4 0 100 6.8 3.4 3.4 0 000-6.8zM12 3.4l1.5 2.1 2.5-.6.6 2.5 2.1 1.5-1.2 2.3 1.2 2.3-2.1 1.5-.6 2.5-2.5-.6L12 20.6l-1.5-2.1-2.5.6-.6-2.5L5.3 15l1.2-2.3L5.3 10.4l2.1-1.5.6-2.5 2.5.6z',
    compass: 'M12 3.4a8.6 8.6 0 100 17.2 8.6 8.6 0 000-17.2zM15.6 8.4l-2.1 5.1-5.1 2.1 2.1-5.1z',
    star: 'M12 3.2l2.7 6.1 6.1 2.7-6.1 2.7L12 20.8l-2.7-6.1L3.2 12l6.1-2.7z',
    moon: 'M20 14.4A8.6 8.6 0 019.6 4 8.6 8.6 0 1020 14.4z',
    clock: 'M12 3.6a8.4 8.4 0 100 16.8 8.4 8.4 0 000-16.8zM12 7.4V12l3.2 2',
    check: 'M4.8 12.6l4.4 4.4L19.2 7',
    share: 'M8.4 12.8l7.2 3.6M15.6 7.6L8.4 11.2M9.6 12a1.8 1.8 0 11-3.6 0 1.8 1.8 0 013.6 0zM18 6.4a1.8 1.8 0 11-3.6 0 1.8 1.8 0 013.6 0zM18 17.6a1.8 1.8 0 11-3.6 0 1.8 1.8 0 013.6 0z',
    search: 'M11 4.2a6.8 6.8 0 100 13.6 6.8 6.8 0 000-13.6zM16 16l4 4',
    flame: 'M12 20.4c3.2 0 5.4-2.1 5.4-5 0-3.6-3.6-5.2-4.2-9.4-1.8 1.2-3 3-3 4.8 0 1-.6 1.8-1.4 1.8-.9 0-1.5-.8-1.6-1.9-.8 1.1-1.4 2.6-1.4 4.2 0 3.2 2.6 5.5 6.2 5.5z',
    arrow: 'M14.5 5.5L8 12l6.5 6.5',
    plus: 'M12 5v14M5 12h14',
    bell: 'M12 4.2a5.4 5.4 0 00-5.4 5.4c0 4-1.6 5.4-1.6 5.4h14s-1.6-1.4-1.6-5.4A5.4 5.4 0 0012 4.2zM10.4 18.4a1.9 1.9 0 003.2 0'
  };
  for (var _v20k in V20I) ICONS[_v20k] = V20I[_v20k];
  icon = function (name, size) {
    var z = size || 22, p = ICONS[name] || '';
    if (V20I.hasOwnProperty(name)) {
      return '<svg viewBox="0 0 24 24" width="' + z + '" height="' + z + '" fill="none" stroke="currentColor" ' +
        'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="' + p + '"/></svg>';
    }
    return '<svg viewBox="0 0 24 24" width="' + z + '" height="' + z + '" fill="currentColor" aria-hidden="true">' + p + '</svg>';
  };


  /* ---------- v20 celebration (gold burst on completion) ---------- */
  function v20celebrate(text) {
    try {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      var box = document.createElement('div');
      box.className = 'v20-burst';
      var n = 26, frag = '';
      for (var i = 0; i < n; i++) {
        var a = (360 / n) * i + (Math.random() * 8 - 4);
        var d = 90 + Math.random() * 130;
        frag += '<i style="--a:' + a.toFixed(1) + 'deg;--d:' + d.toFixed(0) + 'px;animation-delay:' + (Math.random() * 90).toFixed(0) + 'ms"></i>';
      }
      if (text) frag += '<b>' + text + '</b>';
      box.innerHTML = frag;
      document.body.appendChild(box);
      setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 1500);
    } catch (e) {}
  }

  /* ================= v20 motion engine ================= */
  var V20 = window.V20 = window.V20 || {};
  V20.reduce = false;
  try { V20.reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  var HAP = {
    bead: [7], tap: [11], press: [9], nav: [15], turn: [6],
    success: [10, 46, 14], warn: [16, 60, 16], done: [12, 34, 12]
  };
  V20.hap = function (kind) {
    if (V20.reduce) return;
    try { if (navigator.vibrate) navigator.vibrate(HAP[kind] || 11); } catch (e) {}
  };

  /* graduated haptics on every interactive element */
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('#nav button,.btn,.chip,.ab,.thumb,.ward-pg,.dua-row,.wd') : null;
    if (!t) return;
    V20.hap(t.closest('#nav') ? 'nav' : (t.classList.contains('ab') || t.classList.contains('wd')) ? 'bead' : 'tap');
  }, true);

  /* rolling numeric counters */
  function toInt(t) {
    var ar = '٠١٢٣٤٥٦٧٨٩', v = 0, any = false;
    for (var i = 0; i < t.length; i++) {
      var c = t.charAt(i), d = '0123456789'.indexOf(c);
      if (d < 0) d = ar.indexOf(c);
      if (d < 0) { if (c === ',' || c === ' ' || c === '٬') continue; return null; }
      v = v * 10 + d; any = true;
    }
    return any ? v : null;
  }
  function fmtLike(n, sample) {
    var arabic = /[٠-٩]/.test(sample);
    var out = String(n);
    if (!arabic) return out;
    return out.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.charAt(+d); });
  }
  var _rollPrev = new WeakMap();
  function rollNode(node) {
    if (V20.reduce) return;
    var el = node.parentNode;
    if (!el || el.nodeType !== 1) return;
    if (el.closest && el.closest('#cd,[data-noroll]')) return;
    var txt = (node.nodeValue || '').trim();
    if (!txt || txt.length > 6) return;
    var now = toInt(txt);
    if (now === null) return;
    var before = _rollPrev.get(el);
    _rollPrev.set(el, now);
    if (before === undefined || before === now) return;
    el.classList.remove('v20-roll', 'up', 'dn');
    void el.offsetWidth;
    el.classList.add('v20-roll', now > before ? 'up' : 'dn');
  }
  try {
    /* v20.3: number-roll effect removed — it forced a layout on every text change */
  } catch (e) {}

  /* keep dynamic content in Arabic-Indic digits too (sheets, toasts, counters) */
  try {
    var _ao = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.type === 'childList') {
          for (var k = 0; k < m.addedNodes.length; k++) {
            var nd = m.addedNodes[k];
            if (nd.nodeType === 1) arabize(nd);
            else if (nd.nodeType === 3 && nd.parentNode) arabize(nd.parentNode);
          }
        } else if (m.type === 'characterData' && m.target.parentNode) {
          arabize(m.target.parentNode);
        }
      }
    });
    _ao.observe(document.body, { subtree: true, childList: true, characterData: true });
  } catch (e) {}

  /* v20.5: route transitions are gone.
     startViewTransition snapshots the whole page and swaps the DOM inside an async callback,
     so a tab tap cost a full-page capture and, when taps came quickly, showed the PREVIOUS
     screen. The user asked for speed over motion: App.go now switches immediately. */

  /* page-turn haptic inside the mushaf viewer */
  document.addEventListener('click', function (e) {
    if (e.target && e.target.closest && e.target.closest('#vPrev,#vNext,.vnav')) V20.hap('turn');
  }, true);
  V20.celebrate = v20celebrate;

  /* ---------- v20 achievement overlay (eight-point star medallion) ---------- */
  function v20star(size, id) {
    function star(rot, outer, inner) {
      var pts = [];
      for (var i = 0; i < 16; i++) {
        var r = (i % 2 === 0) ? outer : inner;
        var a = (Math.PI / 8) * i - Math.PI / 2 + rot;
        pts.push((50 + r * Math.cos(a)).toFixed(2) + ',' + (50 + r * Math.sin(a)).toFixed(2));
      }
      return pts.join(' ');
    }
    var rays = '';
    for (var k = 0; k < 16; k++) {
      var a2 = (Math.PI * 2 / 16) * k;
      rays += '<line x1="' + (50 + 49 * Math.cos(a2)).toFixed(1) + '" y1="' + (50 + 49 * Math.sin(a2)).toFixed(1) +
              '" x2="' + (50 + 44 * Math.cos(a2)).toFixed(1) + '" y2="' + (50 + 44 * Math.sin(a2)).toFixed(1) +
              '" stroke="url(#' + id + ')" stroke-width="1.4" stroke-linecap="round"/>';
    }
    var rosette = '';
    for (var q = 0; q < 8; q++) {
      var a3 = (Math.PI / 4) * q;
      rosette += '<circle cx="' + (50 + 9.5 * Math.cos(a3)).toFixed(1) + '" cy="' + (50 + 9.5 * Math.sin(a3)).toFixed(1) + '" r="4.6" fill="none" stroke="url(#' + id + ')" stroke-width=".9"/>';
    }
    return '<svg viewBox="0 0 100 100" width="' + size + '" height="' + size + '" aria-hidden="true">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#F6E7B4"/><stop offset=".5" stop-color="#D8B65F"/><stop offset="1" stop-color="#8E6F26"/></linearGradient></defs>' +
      '<g class="rays" opacity=".55">' + rays + '</g>' +
      '<polygon class="draw" style="--len:300" points="' + star(0, 45, 24) + '" fill="url(#' + id + ')" opacity=".14" stroke="url(#' + id + ')" stroke-width="1.6"/>' +
      '<polygon class="draw draw2" style="--len:200" points="' + star(Math.PI / 8, 34, 17) + '" fill="none" stroke="url(#' + id + ')" stroke-width="1.1" opacity=".85"/>' +
      '<circle class="draw draw2" style="--len:126" cx="50" cy="50" r="20" fill="none" stroke="url(#' + id + ')" stroke-width="1.2" opacity=".9"/>' +
      '<g class="dot" opacity=".95">' + rosette + '</g>' +
      '<circle class="dot" cx="50" cy="50" r="3.2" fill="url(#' + id + ')"/>' +
      '</svg>';
  }

  V20.ach = function (title, sub, onClose) {
    try {
      var old = document.querySelector('.v20-ach');
      if (old && old.parentNode) old.parentNode.removeChild(old);
      var d = document.createElement('div');
      d.className = 'v20-ach';
      d.innerHTML = '<div class="v20-ach-card">' +
        '<button class="v20-ach-x" aria-label="إغلاق">✕</button>' +
        '<div class="v20-medal">' + v20star(132, 'vg' + Date.now()) + '</div>' +
        '<div class="v20-ach-t">' + title + '</div>' +
        '<div class="v20-ach-s">' + (sub || '') + '</div>' +
        '<button class="btn btn-gold v20-ach-b">الحمد لله</button></div>';
      document.body.appendChild(d);
      V20.hap('success');
      setTimeout(function () { v20celebrate(null); }, V20.reduce ? 0 : 1050);
      function close() {
        d.classList.add('out');
        setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); if (onClose) onClose(); }, 260);
      }
      d.querySelector('.v20-ach-b').onclick = close;
      d.querySelector('.v20-ach-x').onclick = close;
    } catch (e) {}
  };

  /* milestones: first wird, 7 days, 30, 100, khatma */
  V20.milestones = function () {
    try {
      var seen = JSON.parse(load('v20ms', '[]') || '[]');
      var days = JSON.parse(load('v20days', '[]') || '[]');
      var today = dayKey();
      if (days.indexOf(today) < 0) { days.push(today); if (days.length > 400) days = days.slice(-400); store('v20days', JSON.stringify(days)); }
      var streak = 0;
      var probe = new Date();
      for (var i = 0; i < 400; i++) {
        var k = probe.getFullYear() + '-' + pad(probe.getMonth() + 1) + '-' + pad(probe.getDate());
        if (days.indexOf(k) >= 0) { streak++; probe.setDate(probe.getDate() - 1); } else break;
      }
      var hits = [];
      if (days.length >= 1 && seen.indexOf('first') < 0) hits.push(['first', 'أول خطوة', 'سجّلت أول ورد لك. استمر، والقليل الدائم خير من الكثير المنقطع.']);
      if (streak >= 7 && seen.indexOf('d7') < 0) hits.push(['d7', 'سبعة أيام متتابعة', 'سبعة أيام ما انقطعش الورد. ثبّتك الله.']);
      if (streak >= 30 && seen.indexOf('d30') < 0) hits.push(['d30', 'ثلاثون يوماً', 'شهر كامل بلا انقطاع. هذا إنجاز حقيقي.']);
      if (streak >= 100 && seen.indexOf('d100') < 0) hits.push(['d100', 'مئة يوم', 'مئة يوم متتابعة. ما شاء الله.']);
      if (typeof memDone === 'function' && memDone() && seen.indexOf('hifz') < 0) {
        hits.push(['hifz', 'صفحة الحفظ خلصت', 'حفظت صفحتك اليوم. ثبّتها بمراجعتها غدًا.']);
      }
      try {
        if (typeof khLog === 'function' && typeof khPlan === 'function') {
          var lg = khLog(), pl = khPlan();
          if (pl && pl.pages && lg && lg.length >= pl.pages && seen.indexOf('khatma') < 0) {
            hits.push(['khatma', 'ختمة كاملة', 'أتممت الختمة. تقبّل الله منك، وابدأ ختمة أخرى بنية جديدة.']);
          }
        }
      } catch (e) {}
      if (hits.length) {
        for (var j = 0; j < hits.length; j++) if (seen.indexOf(hits[j][0]) < 0) seen.push(hits[j][0]);
        store('v20ms', JSON.stringify(seen));
        var h = hits[hits.length - 1];
        setTimeout(function () { V20.ach(h[1], h[2]); }, 380);
      }
    } catch (e) {}
  };

  /* keep entrance animations off the scroll path */
  (function () {
    var main = document.getElementById('main');
    if (!main) return;
    var t = 0, on = false;
    main.addEventListener('scroll', function () {
      if (!on) { on = true; document.body.classList.add('scrolling'); }
      clearTimeout(t);
      t = setTimeout(function () { on = false; document.body.classList.remove('scrolling'); }, 140);
    }, { passive: true });
  })();

  /* ================= v20 motion layer runtime ================= */
  (function () {
    if (V20.reduce) return;
    var main = document.getElementById('main');
    if (!main) return;
    var heroTicking = false;
    function heroTick() {
      heroTicking = false;
      var hero = document.querySelector('.v20-hero');
      if (!hero) return;
      var py = Math.min(1, Math.max(0, main.scrollTop / 240));
      hero.style.setProperty('--py', py.toFixed(3));
    }
    main.addEventListener('scroll', function () {
      if (heroTicking) return;
      heroTicking = true;
      requestAnimationFrame(heroTick);
    }, { passive: true });
    function navIndex() {
      var nav = document.getElementById('nav');
      if (!nav) return;
      var bs = nav.querySelectorAll('button');
      for (var i = 0; i < bs.length; i++) {
        if (bs[i].classList.contains('on')) { nav.style.setProperty('--i', i); nav.style.setProperty('--nl', (bs[i].offsetLeft + 3) + 'px'); nav.style.setProperty('--nw', (bs[i].offsetWidth - 6) + 'px'); return; }
      }
    }
    try {
      var mo = new MutationObserver(navIndex);
      var navEl = document.getElementById('nav');
      if (navEl) mo.observe(navEl, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
      navIndex();
    } catch (e) {}
    function wrapWords(el, maxWords) {
      if (!el || el.dataset.wrevDone) return;
      var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
      var nodes = [], n;
      while ((n = walker.nextNode())) { if (n.nodeValue && n.nodeValue.trim()) nodes.push(n); }
      var count = 0;
      for (var i = 0; i < nodes.length; i++) {
        var words = nodes[i].nodeValue.split(/(\s+)/);
        var frag = document.createDocumentFragment();
        for (var w = 0; w < words.length; w++) {
          var part = words[w];
          if (!part.trim()) { frag.appendChild(document.createTextNode(part)); continue; }
          if (count >= maxWords) { frag.appendChild(document.createTextNode(part)); continue; }
          var sp = document.createElement('span');
          sp.textContent = part;
          sp.style.setProperty('--d', count);
          frag.appendChild(sp);
          count++;
        }
        if (nodes[i].parentNode) nodes[i].parentNode.replaceChild(frag, nodes[i]);
      }
      el.dataset.wrevDone = '1';
      el.classList.add('wrev');
    }
    V20.revealWords = function () {
      var sel = ['.dua-text', '.htext'], used = 0;
      for (var s2 = 0; s2 < sel.length && used < 3; s2++) {
        var els = document.querySelectorAll(sel[s2]);
        for (var k = 0; k < els.length && used < 3; k++) { wrapWords(els[k], 70); used++; }
      }
    };
    var _after = window.afterRender;
    if (typeof _after === 'function') {
      window.afterRender = function () { _after.apply(null, arguments); try { V20.revealWords(); } catch (e) {} };
    }
  })();

  /* pull-to-refresh crescent (touch, transform only) */
  (function () {
    if (V20.reduce) return;
    var main = document.getElementById('main');
    if (!main) return;
    var ptr = document.createElement('div');
    ptr.className = 'v20-ptr';
    ptr.innerHTML = '<svg viewBox="0 0 40 40" aria-hidden="true">' +
      '<circle cx="20" cy="20" r="15" fill="none" stroke="rgba(216,182,99,.25)" stroke-width="2.4"/>' +
      '<circle class="fill" cx="20" cy="20" r="15" fill="none" stroke="#D8B65F" stroke-width="2.4" stroke-linecap="round" ' +
      'stroke-dasharray="94.2" stroke-dashoffset="94.2" transform="rotate(-90 20 20)"/></svg>';
    var host = document.querySelector('#app') || document.body;
    host.appendChild(ptr);
    var startY = 0, pulling = false, dy = 0;
    var fill = ptr.querySelector('.fill');

    main.addEventListener('touchstart', function (e) {
      if (main.scrollTop > 0 || !e.touches || !e.touches.length) { pulling = false; return; }
      startY = e.touches[0].clientY; pulling = true; dy = 0;
    }, { passive: true });

    main.addEventListener('touchmove', function (e) {
      if (!pulling || !e.touches || !e.touches.length) return;
      dy = Math.max(0, e.touches[0].clientY - startY);
      var p = Math.min(1, dy / 120);
      ptr.classList.toggle('on', dy > 6);
      ptr.style.transform = 'translate3d(0,' + (Math.min(28, dy * 0.35) - 18).toFixed(1) + 'px,0) scale(' + (0.8 + p * 0.35).toFixed(2) + ')';
      fill.setAttribute('stroke-dashoffset', (94.2 * (1 - p)).toFixed(1));
    }, { passive: true });

    function endPull() {
      if (!pulling) return;
      pulling = false;
      var fire = dy >= 110;
      ptr.classList.remove('on');
      ptr.style.transform = 'translate3d(0,-18px,0) scale(.8)';
      fill.setAttribute('stroke-dashoffset', '94.2');
      if (fire) {
        V20.hap('success');
        var sc = document.querySelector('#main > .screen');
        var m = document.getElementById('main');
        var top = m ? m.scrollTop : 0;
        try { if (window.App && App.refresh) App.refresh(); } catch (e) {}
        if (m) m.scrollTop = top;
      }
      dy = 0;
    }
    main.addEventListener('touchend', endPull, { passive: true });
    main.addEventListener('touchcancel', endPull, { passive: true });
  })();

  /* qibla needle: overshoot and settle, with a haptic tick every 10° crossed */
  (function () {
    var last = null;
    function ease(t) { return 1 - Math.pow(1 - t, 3) * Math.cos(t * 4.2); }
    function animate(el, from, to) {
      var d = to - from;
      if (Math.abs(d) < 0.5) { el.style.transform = 'rotate(' + to.toFixed(1) + 'deg)'; return; }
      var t0 = performance.now(), dur = 620, lastTick = from;
      function step(t) {
        var k = Math.min(1, (t - t0) / dur);
        var v = from + d * ease(k);
        el.style.transform = 'rotate(' + v.toFixed(1) + 'deg)';
        if (Math.abs(v - lastTick) >= 10) { V20.hap('bead'); lastTick = v; }
        if (k < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    function tick() {
      var el = document.getElementById('qbNeedle');
      if (!el) { last = null; return; }
      var m = /rotate\(([-\d.]+)deg\)/.exec(el.style.transform || '');
      var to = m ? parseFloat(m[1]) : 0;
      if (last !== null && !V20.reduce) animate(el, last, to);
      last = to;
    }
    var _a = window.afterRender;
    if (typeof _a === 'function') {
      window.afterRender = function () { _a.apply(null, arguments); try { tick(); } catch (e) {} };
    }
  })();

  /* every switch: aria state + a readable word next to it */
  (function () {
    function label(rowEl, on) {
      var t = rowEl.querySelector('.sw-t');
      if (!t) {
        t = document.createElement('span');
        t.className = 'sw-t';
        rowEl.insertBefore(t, rowEl.querySelector('.sw'));
      }
      t.textContent = on ? 'مفعّل' : 'متوقف';
      t.classList.toggle('on', on);
      t.classList.toggle('off', !on);
      rowEl.classList.toggle('off', !on);
    }
    function paint() {
      var sws = document.querySelectorAll('button.sw');
      for (var i = 0; i < sws.length; i++) {
        var b = sws[i], on = b.classList.contains('on');
        b.setAttribute('role', 'switch');
        b.setAttribute('aria-checked', on ? 'true' : 'false');
        b.setAttribute('aria-label', on ? 'مفعّل' : 'متوقف');
        var row = b.closest ? b.closest('.set-row') : null;
        if (row) label(row, on);
      }
    }
    V20.paintSwitches = paint;
    var _a = window.afterRender;
    if (typeof _a === 'function') {
      window.afterRender = function () { _a.apply(null, arguments); try { paint(); } catch (e) {} try { V20.milestones(); } catch (e) {} try { pageWatch(); odom(); pageStates(); } catch (e) {} };
    }
    document.addEventListener('click', function (e) {
      if (e.target && e.target.closest && e.target.closest('button.sw')) setTimeout(paint, 30);
    }, true);
  })();

  /* magnetic buttons: the surface leans toward the finger while it is held and springs back with a little overshoot */
  (function () {
    if (V20.reduce) return;
    var SEL = '.btn, .v20-q, #nav button, .kh-opt, .chip';
    var active = null, r = null, px = 0, py = 0, raf = 0, MAXP = 9;
    function apply() {
      raf = 0;
      if (!active || !r) return;
      var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      var dx = Math.max(-MAXP, Math.min(MAXP, (px - cx) * 0.20));
      var dy = Math.max(-MAXP, Math.min(MAXP, (py - cy) * 0.20));
      active.style.transform = 'translate3d(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px,0) scale(.955)';
    }
    function down(e) {
      var t = e.target && e.target.closest ? e.target.closest(SEL) : null;
      if (!t) return;
      active = t; px = e.clientX; py = e.clientY;
      r = t.getBoundingClientRect();          /* one layout read per press, never during the move */
      t.classList.add('mag', 'press');
      apply();
    }
    function move(e) {
      if (!active) return;
      px = e.clientX; py = e.clientY;
      if (!raf) raf = requestAnimationFrame(apply);
    }
    function up() {
      if (!active) return;
      var t = active; active = null; r = null;
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      t.classList.remove('press');
      t.style.transform = '';
      setTimeout(function () { t.classList.remove('mag'); }, 380);
    }
    document.addEventListener('pointerdown', down, { passive: true });
    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerup', up, { passive: true });
    document.addEventListener('pointercancel', up, { passive: true });
  })();

  /* ================= v20.1: in-app update check (GitHub-hosted JSON) ================= */
  /* swap this one line when the repo exists; the file shape is documented in the readiness note */
  var UPDATE_JSON_URL = 'https://github.com/youssef-adhkar/adhkar-app/releases/latest/download/latest.json';
  var UPDATE_CHECK_DELAY = 4000;

  /* version names are Latin in the JSON; the app shows Arabic-Indic everywhere */
  function updAr(v) {
    var d = '٠١٢٣٤٥٦٧٨٩';
    return String(v == null ? '' : v).replace(/[0-9]/g, function (c) { return d.charAt(+c); }).replace(/\./g, '٫');
  }
  function updInfo() {
    var n = native();
    if (n && n.versionInfo) { try { return JSON.parse(n.versionInfo()); } catch (e) {} }
    return { code: 0, name: '' };
  }
  function updClose() {
    var d = document.getElementById('updSheet');
    if (d && d.parentNode) d.parentNode.removeChild(d);
  }
  function updSheet(j, ready) {
    /* يقبل شكل الرد من السيرفر وشكل السجل المحفوظ، عشان إعادة الفتح من السجل تفضل شغالة */
    j = { versionCode: parseInt(j.versionCode != null ? j.versionCode : j.code, 10) || 0,
      versionName: j.versionName != null ? j.versionName : (j.name || ''),
      apkUrl: j.apkUrl != null ? j.apkUrl : (j.url || ''),
      sha256: j.sha256 != null ? j.sha256 : (j.sha || ''),
      notes: j.notes };
    updClose();
    var box = document.createElement('div');
    box.className = 'upd'; box.id = 'updSheet';
    var notes = String(j.notes == null ? '' : j.notes).replace(/[<>]/g, '');
    var p = updPending();
    var tries = (p && p.code === (parseInt(j.versionCode, 10) || 0)) ? (p.tries || 0) : 0;
    var n0 = native();
    var can = true;
    try { can = n0 && n0.canInstallApk ? !!n0.canInstallApk() : true; } catch (e) {}
    /* v20.10: لو حاول قبل كده، قول له إن المحاولة ما كمّلتش وافتح له الطريق تاني */
    var retry = '';
    if (tries > 0) {
      retry = '<div class="upd-p" style="color:#e0b45e">المحاولة اللي فاتت ما كمّلتش. لو النظام رفض التثبيت، فعّل «تثبيت التطبيقات» وارجع، وهنكمّل من هنا.</div>';
    }
    box.innerHTML =
      '<div class="upd-c">' +
      '<div class="upd-h">' + (ready ? 'التحديث لسه مستني' : 'تحديث جديد') + '</div>' +
      '<div class="upd-v">النسخة ' + esc(updAr(j.versionName)) + '</div>' +
      (notes ? '<div class="upd-n">' + notes.replace(/\n/g, '<br>') + '</div>' : '') +
      retry +
      '<div class="upd-bar"><i id="updBar"></i></div>' +
      '<div class="upd-p" id="updP"></div>' +
      (can && tries > 0 ? '<button class="btn btn-primary btn-wide" id="updInst">افتح المثبّت</button>' : '') +
      '<button class="btn ' + (can && tries > 0 ? 'btn-ghost' : 'btn-primary') + ' btn-wide" id="updGo"' + (can && tries > 0 ? ' style="margin-top:8px"' : '') + '>' + (tries > 0 ? 'نزّله تاني' : 'نزّل التحديث') + '</button>' +
      (can ? '' : '<button class="btn btn-ghost btn-wide" id="updPerm" style="margin-top:8px">السماح بالتثبيت</button>') +
      '<button class="btn btn-ghost btn-wide" id="updLater" style="margin-top:8px">لاحقًا</button>' +
      '</div>';
    document.body.appendChild(box);
    var go = document.getElementById('updGo'), later = document.getElementById('updLater');
    var inst = document.getElementById('updInst'), perm = document.getElementById('updPerm');
    var bar = document.getElementById('updBar'), lab = document.getElementById('updP');
    if (later) later.onclick = function () { UPD_DISMISSED = true; updClose(); };
    if (perm) perm.onclick = function () {
      var n = native();
      if (lab) lab.textContent = 'فعّل «تثبيت التطبيقات» للتطبيق ده، وبعدين ارجع هنا.';
      try { n.openInstallSettings(); } catch (e) {}
    };
    if (inst) inst.onclick = function () {
      var n = native();
      if (lab) lab.textContent = 'بنفتح المثبّت…';
      try { n.installUpdate(); } catch (e) { toast('تعذّر فتح المثبّت'); }
    };
    box.addEventListener('click', function (e) { if (e.target === box) updClose(); });
    if (go) go.onclick = function () {
      var n = native();
      go.disabled = true; go.textContent = 'بنزّل…';
      if (bar) bar.style.width = '2%';
      if (lab) lab.textContent = 'بنزّل النسخة الجديدة…';
      try { updSetPending(j, tries + 1); } catch (e) {}
      if (n && n.downloadUpdate) { try { n.downloadUpdate(String(j.apkUrl || ''), String(j.sha256 || '')); } catch (e) {} }
    };
  }

  /* ================= v20.10: التحديث المعلّق مايسكتش =================
     كان العيب إن التطبيق بيسجّل إنه عرض التحديث قبل ما يتثبّت فعلاً، فلو رجع من
     شاشة إذن التثبيت مابيلاقيش التحديث تاني. دلوقتي بنسجّل «تحديث معلّق» بالنسخة
     والرابط والبصمة، وبنعرضه كل مرة يفتح التطبيق أو يرجع من الخلفية لحد ما النسخة
     المثبتة تبقى هي نفسها. */
  var UPD_KEY = 'updPending';
  var UPD_DISMISSED = false;   /* «لاحقًا» = سكوت للجلسة دي بس، مش ٢٤ ساعة */
  function updPending() {
    try { var o = JSON.parse(load(UPD_KEY, '')); return (o && o.code) ? o : null; } catch (e) { return null; }
  }
  function updSetPending(j, tries) {
    var old = updPending(), code = parseInt(j.versionCode, 10) || 0;
    var o = { code: code, name: String(j.versionName || ''), url: String(j.apkUrl || ''),
      sha: String(j.sha256 || '').toLowerCase(), at: Date.now(),
      tries: (tries != null ? tries : (old && old.code === code ? (old.tries || 0) : 0)) };
    store(UPD_KEY, JSON.stringify(o));
    updRepaint();
    return o;
  }
  function updClearPending() { store(UPD_KEY, ''); updRepaint(); }
  function updRepaint() { try { if (S.screen === 'settings') renderSettings(); } catch (e) {} }
  function updRowHTML() {
    var cur = updAr(updInfo().name) || '—', p = updPending();
    if (p && p.code > (updInfo().code || 0)) {
      return '<div class="set-row"><div><div class="t">تحديث متاح</div><div class="d">النسخة الحالية ' + cur +
        ' · الجديدة ' + esc(updAr(p.name)) + '</div></div>' +
        '<button class="btn btn-primary" style="width:auto;padding:0 14px;height:36px;flex:0 0 auto" onclick="App.updOpen()">حدّث الآن</button></div>';
    }
    return '<div class="set-row"><div><div class="t">التحديثات</div><div class="d">النسخة الحالية ' + cur + '</div></div>' +
      '<button class="btn btn-ghost" style="width:auto;padding:0 14px;height:36px;flex:0 0 auto" onclick="App.checkUpdatesNow()">تحقّق الآن</button></div>';
  }
  App.updOpen = function () {
    var p = updPending();
    if (!p) { App.checkUpdatesNow(); return; }
    updSheet(p, true);
  };
  /* بعد ما النظام يرفض التثبيت: لو الإذن بقى موجود افتح المثبّت، وإلا افتح الإعدادات */
  App.updRetry = function () {
    var n = native(), p = updPending();
    if (!p) { App.checkUpdatesNow(); return; }
    var can = true;
    try { can = n && n.canInstallApk ? !!n.canInstallApk() : true; } catch (e) {}
    if (!can) {
      toast('التطبيق مش مسموح له بالتثبيت. فعّل «تثبيت التطبيقات» في الإعدادات اللي هتفتح، وبعدين ارجع للتطبيق.');
      try { n.openInstallSettings(); } catch (e) {}
      return;
    }
    updSheet(p, true);
  };
  function updResume() {
    var p = updPending();
    if (!p) return;
    if (p.code <= (updInfo().code || 0)) { updClearPending(); updClose(); return; }
    if (UPD_DISMISSED) return;          /* سابه بنفسه دلوقتي: الكارت فوق في الإعدادات موجود */
    if (document.getElementById('updSheet')) return;
    updSheet(p, true);
  }
  try {
    document.addEventListener('visibilitychange', function () { if (!document.hidden) setTimeout(updResume, 500); });
    window.addEventListener('focus', function () { setTimeout(updResume, 500); });
    window.addEventListener('pageshow', function () { setTimeout(updResume, 500); });
  } catch (e) {}

  App.updatePayload = function (raw) {
    window.__updAnswered = true;
    try {
      var j = JSON.parse(raw || '{}');
      var code = parseInt(j.versionCode, 10) || 0;
      if (!code) return;
      var sha = String(j.sha256 || '').toLowerCase();
      if (!/^[0-9a-f]{64}$/.test(sha)) return;          /* no valid hash: never offer it */
      var cur = updInfo().code || 0;
      if (code <= cur) { updClearPending(); updClose(); return; }   /* already installed: nothing is pending */
      window.__updForce = false;
      /* v20.10: no "already offered" flag and no once-a-day throttle. The offer is kept
         until the installed version actually catches up, so a trip to the install-permission
         screen and back cannot lose it. */
      updSetPending(j);
      updSheet(j);
    } catch (e) {}
  };

  App.updateProgress = function (p) {
    var bar = document.getElementById('updBar'), lab = document.getElementById('updP');
    p = parseInt(p, 10);
    if (bar && p >= 0) bar.style.width = Math.max(2, Math.min(100, p)) + '%';
    if (lab && p >= 0) lab.textContent = 'بنزّل… ' + ar(p) + '٪';
  };

  App.updateDone = function (r) {
    var go = document.getElementById('updGo'), lab = document.getElementById('updP'), bar = document.getElementById('updBar');
    var n = native();
    if (bar && r === 1) bar.style.width = '100%';
    if (r === 1) {
      var can = true;
      try { can = n && n.canInstallApk ? !!n.canInstallApk() : true; } catch (e) {}
      if (!can) {
        /* الإذن مش موجود: مانبعتش طلب تثبيت هيرتد، بنقولها له صريح ونسيبه يسمح ويرجع */
        if (lab) lab.textContent = 'نزّلنا الملف، بس التطبيق مش مسموح له بالتثبيت. دوس «السماح بالتثبيت» وفعّلها، وبعدين ارجع.';
        if (go) { go.disabled = false; go.textContent = 'حاول مرة أخرى'; go.onclick = function () { App.updRetry(); }; }
        return;
      }
      if (lab) lab.textContent = 'خلص التحميل، افتح المثبّت وكمّل.';
      /* v20.50: لو المثبّت رفض، الزر يقول كده بدل ما يفضل ساكت (F12) */
      var openInst = function () { try { n.installUpdate(); } catch (e) { toast('تعذّر فتح المثبّت — نزّل التحديث تاني'); } };
      if (go) { go.disabled = false; go.textContent = 'افتح المثبّت'; go.onclick = openInst; }
      openInst();
    } else if (r === -2) {
      if (lab) lab.textContent = 'الملف اللي نزّلناه مش مطابق لبصمة التحقق، فمش هيتثبّت. جرّب تنزّله تاني.';
      if (go) { go.disabled = false; go.textContent = 'حاول مرة أخرى'; go.onclick = function () { App.updRetry(); }; }
    } else {
      if (lab) lab.textContent = 'التحميل ما كمّلش. جرّب تاني، ولو النت ضعيف استنى شوية وارجع.';
      if (go) { go.disabled = false; go.textContent = 'حاول مرة أخرى'; go.onclick = function () { App.updRetry(); }; }
    }
  };

  App.checkUpdatesNow = function () {
    var n = native();
    if (!n || !n.checkUpdate) { toast('التحديث غير متاح في هذا الإصدار'); return; }
    window.__updForce = true;
    window.__updAnswered = false;
    toast('نبحث عن تحديث…');
    try { n.checkUpdate(UPDATE_JSON_URL); } catch (e) { window.__updForce = false; toast('تعذّر التحقق. حاول مرة أخرى'); return; }
    setTimeout(function () {
      if (window.__updForce === true) {
        window.__updForce = false;
        /* v20.5: silence here used to be reported as "you are on the latest version",
           which is a lie when the request never came back. Say what actually happened. */
        toast(window.__updAnswered ? 'أنت على آخر إصدار' : 'تعذّر الاتصال. تأكد من الإنترنت وحاول مرة أخرى');
      }
    }, 9000);
  };

  /* native calls this when the manifest request never produced a body */
  App.updateCheckFailed = function () {
    window.__updAnswered = true;      /* an answer came back: the failure itself */
    if (window.__updForce === true) {
      window.__updForce = false;
      toast('تعذّر الاتصال. تأكد من الإنترنت وحاول مرة أخرى');
    }
  };

  /* the system refused to open the installer: say so instead of doing nothing */
  App.updateInstallBlocked = function (why) {
    var lab = document.getElementById('updP'), go = document.getElementById('updGo');
    var msg = why === 'perm'
      ? 'التطبيق مش مسموح له بالتثبيت. هنفتح لك الإعدادات، فعّل «تثبيت التطبيقات» للتطبيق ده وارجع.'
      : (why === 'nofile' ? 'ملف التحديث غير موجود. نزّله مرة أخرى.' : 'تعذّر فتح المثبّت. افتح الملف من مجلد التنزيلات.');
    if (lab) lab.textContent = msg;
    if (go) { go.disabled = false; go.textContent = 'حاول مرة أخرى'; go.onclick = function () { App.updRetry(); }; }
    toast(msg);
    if (why === 'perm') { try { native().openInstallSettings(); } catch (e) {} }
  };

  /* v20.10: أول ما التطبيق يفتح، لو فيه تحديث معلّق اظهره قبل أي شبكة */
  setTimeout(function () { try { updResume(); } catch (e) {} }, 2200);

  /* deferred: never on the startup path */
  setTimeout(function () {
    try {
      var n = native();
      if (n && n.checkUpdate) n.checkUpdate(UPDATE_JSON_URL);
    } catch (e) {}
  }, UPDATE_CHECK_DELAY);

  /* ================= v20.12: قلب الصفحة بالسحب =================
     الصفحتان ملتصقتان: اللي عندك بتتحرك مع صبعك، واللي بعدها لازقة فيها وبتيجي
     معاها. الحركة كلها transform على عنصرين، من غير ٣د ولا ظلال ولا إعادة رسم،
     عشان تبقى خفيفة. ولو سبت قبل ربع عرض الصفحة بترجع مكانها. */
  (function () {
    var body = document.getElementById('vBody');
    if (!body) return;
    var page = null, nei = null, dragging = false, lock = null, dir = 1;
    var startX = 0, startY = 0, W = 1, H = 1, dx = 0, raf = 0, moved = 0;
    var lastT = 0, lastX = 0, vel = 0;
    var NGEOM = { r: null, br: null };
    var COMMIT = 0.22;      /* نسبة العرض اللي تكفي للتقليب */
    var MAXV = 1.6;         /* أقصى سرعة تقليب */

    function nextPage(d) {
      var l = S.viewerList || [], i = (S.viewerIdx || 0) + d;
      return (i < 0 || i >= l.length) ? null : l[i];
    }
    function buildNei(p) {
      var txt = pageAyahs(p).length > 0;
      var el = document.createElement('div');
      el.className = 'mpage mp-nei mp-drag' + (txt ? ' txt' : ' imode');
      /* v20.56: the neighbour is built exactly the way the page will be shown,
         line rows included, so a turn can adopt it as-is instead of rebuilding. */
      el.innerHTML = txt
        ? (linePageHTML(p) || textPageHTML(p)) + '<div class="pnum">' + ar(p) + '</div>'
        : '<div class="pwrap"><img src="' + imgPath(p) + '" alt=""></div><div class="pnum">' + ar(p) + '</div>';
      /* v20.28: القياس بياخد مكانه من لحظة لمس الإصبع، مش بعد ما نبني HTML الصفحة
         الجديدة — القراءة بعد البناء بتجبر المتصفح يعمل layout لكل الصفحة تاني. */
      var r = NGEOM.r, br = NGEOM.br;
      el.style.position = 'absolute';
      el.style.left = (r.left - br.left + body.scrollLeft) + 'px';
      el.style.top = (r.top - br.top + body.scrollTop) + 'px';
      el.style.width = r.width + 'px';
      el.style.height = r.height + 'px';
      el.style.margin = '0';
      el.style.zIndex = '0';
      el.style.pointerEvents = 'none';
      el.style.willChange = 'transform';
      el.style.transition = 'none';
      body.appendChild(el);
      return el;
    }
    /* v20.25: الصفحة اللي جاية بتتقدّم أسرع من الصبع شوية، فالصفحة اللي في إيدك
       بتعدّي فوقها ومعاها ظل خفيف على حرفها. النتيجة إحساس عمق بدل ما الاتنين
       يتحركوا كتلة واحدة ملزوقة. الاثنين بيتقابلوا بالظبط عند لحظة الإفلات. */
    function paint() {
      var p = Math.min(1, Math.abs(dx) / W);
      var k = 1 - Math.pow(1 - p, 1.25);
      page.style.transform = 'translate3d(' + dx.toFixed(2) + 'px,0,0)';
      if (nei) nei.style.transform = 'translate3d(' + (dir * W * (1 - k)).toFixed(2) + 'px,0,0)';
    }
    function settle(to, done) {
      stopRaf();
      var from = dx, t0 = performance.now(), dur = Math.min(280, Math.max(120, Math.abs(to - from) * 0.55));
      function step(t) {
        var k = Math.min(1, (t - t0) / dur);
        var e = 1 - Math.pow(1 - k, 3);       /* ease-out cubic: خفيف وما بيتردّدش */
        dx = from + (to - from) * e;
        paint();
        if (k < 1) { raf = requestAnimationFrame(step); return; }
        raf = 0;
        done && done();
      }
      raf = requestAnimationFrame(step);
    }
    function stopRaf() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }
    function clear() {
      page.style.transform = '';
      page.style.willChange = '';
      page.style.zIndex = '';
      page.style.transition = '';
      if (nei && nei.parentNode) nei.parentNode.removeChild(nei);
      nei = null;
      body.classList.remove('mp-dragging');
      dragging = false; lock = null; dx = 0;
      /* الصفحة اتغيّرت أو رجعت: صفحتي الجنب القدام بيشيلوا، والجديد بيتحضّر في وقت الفراغ */
      dropPre();
      prefetchLater();
      if (_fitPend) { _fitPend = 0; requestAnimationFrame(function () { if (S.viewer) fitMushaf(); }); }
    }
    /* ---- v20.32: تحضير صفحتي الجنب قبل اللمس ----
       الصفحة اللي بعدها واللي قبلها بيتعملوا ويتقاسوا في وقت الفراغ بعد ما الصفحة
       الحالية تستقر. وقت السحب نفسه مفيش بناء HTML ولا قياس ولا layout: الحركة
       كلها transform على طبقتين جاهزتين. */
    var pres = {}, preTimer = 0, _selfApp = 0;
    function dropPre(keep) {
      for (var k in pres) if (pres.hasOwnProperty(k) && !(keep && keep[k])) {
        if (pres[k] && pres[k].el && pres[k].el.parentNode) pres[k].el.parentNode.removeChild(pres[k].el);
        delete pres[k];
      }
    }
    try { window.__mpPrefetch = function () { prefetchLater(); }; } catch (e5) {}

    try { window.__mpPres = function () { var o = []; for (var kk in pres) if (pres.hasOwnProperty(kk)) o.push(kk + ':' + pres[kk].p); return o.join(','); }; } catch (e10) {}
    /* v20.56: a turn that is not a drag (the next/previous buttons, a keyboard
       turn, anything that calls vStep) adopts the page that is already prepared
       and laid out, instead of throwing the page away and building it again. */
    try {
      window.__mpAdoptCount = 0;
      window.__mpAdopt = function (p) {
        for (var d in pres) if (pres.hasOwnProperty(d) && pres[d] && pres[d].p === p && pres[d].el && pres[d].el.parentNode) {
          var o = pres[d]; delete pres[d]; window.__mpAdoptCount++;
          var el = o.el;
          el.className = 'mpage' + (el.querySelector('.mtext') ? ' txt' : ' imode');
          el.style.position = ''; el.style.left = ''; el.style.top = '';
          el.style.width = ''; el.style.height = ''; el.style.margin = '';
          el.style.zIndex = ''; el.style.pointerEvents = ''; el.style.willChange = '';
          el.style.transition = ''; el.style.transform = '';
          return el;
        }
        return null;
      };
    } catch (e6) {}
    function prefetchLater() {
      if (preTimer) clearTimeout(preTimer);
      preTimer = setTimeout(function () { preTimer = 0; try { prefetchNow(); } catch (e1) {} }, 160);
    }
    function prefetchNow() {
      if (dragging || raf || document.querySelector('.mp-dragging')) return;
      var pg = body.querySelector('.mpage');
      if (!S.viewer || !pg) { dropPre(); return; }
      var r = pg.getBoundingClientRect(), br = body.getBoundingClientRect();
      var g = br.left + ':' + br.top + ':' + br.width + ':' + r.width;
      NGEOM.r = r; NGEOM.br = br;
      /* v20.56: الصفحة اللي جاية بتتحضّر أول ما الصفحة تستقر. اللي فاتت بتستنى
         وقت فراغ تاني، عشان تحضير صفحتين ورا بعض كان بيعمل وقفة محسوسة. */
      /* v20.57: الصفحة اللي سيبناها بترجع جارة ورا زي ما هي — التحويل بيحصل هنا
         في وقت الفراغ، مش على لحظة القلب. */
      if (window.__mpKeepOld) {
        var _ko = window.__mpKeepOld; window.__mpKeepOld = null;
        var _knp = nextPage(-1);
        if (_knp !== null && _knp === S.__lastPage && _ko && _ko.parentNode === null) {
          try {
            _ko.className = 'mpage mp-nei mp-drag' + (_ko.querySelector('.mtext') ? ' txt' : ' imode');
            _ko.style.position = 'absolute';
            _ko.style.left = (r.left - br.left + body.scrollLeft) + 'px';
            _ko.style.top = (r.top - br.top + body.scrollTop) + 'px';
            _ko.style.width = r.width + 'px'; _ko.style.height = r.height + 'px';
            _ko.style.margin = '0'; _ko.style.zIndex = '0'; _ko.style.pointerEvents = 'none';
            _ko.style.willChange = 'transform'; _ko.style.transition = 'none';
            _ko.style.transform = 'translate3d(0,0,0)';
            body.appendChild(_ko);
            pres[-1] = { p: _knp, el: _ko, d: -1, w: r.width, g: g };
            window.__mpStashed = (window.__mpStashed || 0) + 1;
          } catch (e13) {}
        }
      }
      var want = {}, dirs = window.__mpBack ? [1, -1] : [1], k;
      for (k = 0; k < 2; k++) {
        var d = dirs[k], np = nextPage(d);
        if (np === null) continue;
        if (pres[d] && pres[d].p === np && pres[d].el && pres[d].el.parentNode && pres[d].g === g) { want[d] = pres[d]; continue; }
        _selfApp = 1;
        var el = buildNei(np);
        _selfApp = 0;
        el.style.transform = 'translate3d(0,0,0)';   /* يستنى تحت الصفحة الحالية، مش جنبها */
        /* v20.56: المقاس بيتظبط وهو مستخبي، عشان الصفحة ما تظهرش بمقاس
           وبعدين تنط لمقاسها الصح في أول إطار. */
        try {
          var pmt = el.querySelector('.mtext.mlines'), pmb = el.querySelector('.mpbody');
          if (pmt && pmb && mlMode() === 'p90') {
            el.classList.add('mlp90'); pmt.classList.add('mlp90');
            var pbx = pmb.clientHeight;
            if (pbx > 120) fitLines(pmt, pmb, pbx);
          }
        } catch (e3) {}
        want[d] = { p: np, el: el, d: d, w: r.width, g: g };
      }
      /* v20.57: اللي في الاتجاه التاني بيفضل لو لسه صالح — مش بنعيد بناءه كل قلب */
      for (var _kd in pres) if (pres.hasOwnProperty(_kd) && !want[_kd]) {
        var _q = pres[_kd];
        if (_q && typeof _q.p === 'number' && _q.el && _q.el.parentNode && _q.g === g) want[_kd] = _q;
      }
      dropPre(want);
      pres = want;
      /* شبكة أمان: أي صفحة جنب قديمة اتسابت في الـDOM بتتشال */
      var _all = body.querySelectorAll('.mp-nei'), _keep = [];
      for (var _d in want) if (want.hasOwnProperty(_d)) _keep.push(want[_d].el);
      for (var _i = 0; _i < _all.length; _i++) if (_keep.indexOf(_all[_i]) < 0) _all[_i].parentNode.removeChild(_all[_i]);
      try { pg.style.zIndex = '2'; pg.style.willChange = 'transform'; } catch (e2) {}
      clearTimeout(_backT);
      if (!window.__mpBack && nextPage(-1) !== null) {
        var _idx = S.viewerIdx;
        _backT = setTimeout(function () {
          if (dragging || raf || document.querySelector('.mp-dragging')) return;
          if (!S.viewer || S.viewerIdx !== _idx) return;
          window.__mpBack = 1;
          try { prefetchNow(); } catch (e8) {} finally { window.__mpBack = 0; }
        }, 450);
      }
    }
    var _backT = 0;
    function takePre(np, d) {
      var el = null;
      var g = NGEOM.br ? (NGEOM.br.left + ':' + NGEOM.br.top + ':' + NGEOM.br.width + ':' + (NGEOM.r ? NGEOM.r.width : 0)) : '';
      var hit = pres[d];
      if (hit && hit.p === np && hit.el && hit.el.parentNode && hit.g === g) { el = hit.el; delete pres[d]; }
      else { el = buildNei(np); }
      el.style.transform = 'translate3d(' + (d * W).toFixed(2) + 'px,0,0)';
      return el;
    }
    function go(d) {
      var btn = document.getElementById(d > 0 ? 'vNext' : 'vPrev');
      if (btn) { btn.click(); return; }
      if (window.App && App.vStep) { try { App.vStep(d); } catch (e) {} }
    }
    body.addEventListener('pointerdown', function (e) {
      if (V20.reduce) return;
      if (raf || dragging) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      var pg = e.target && e.target.closest ? e.target.closest('.mpage') : null;
      if (!pg) return;
      page = pg; lock = null; dx = 0; moved = 0; vel = 0;
      startX = e.clientX; startY = e.clientY;
      lastX = e.clientX; lastT = performance.now();
      var r = page.getBoundingClientRect(); W = r.width || 1; H = r.height || 1;
      NGEOM.r = r; NGEOM.br = body.getBoundingClientRect();
      dragging = true;
      /* الإصبع ممكن يخرج بره العنصر أو الشاشة وقت السحب: نمسك المؤشر عشان ما نضيّعش الإفلات */
      try { body.setPointerCapture(e.pointerId); } catch (_e) {}
    }, { passive: true });

    body.addEventListener('pointermove', function (e) {
      if (!dragging || !page) return;
      var mx = e.clientX - startX, my = e.clientY - startY;
      if (lock === null) {
        if (Math.abs(mx) < 8 && Math.abs(my) < 8) return;
        if (Math.abs(my) > Math.abs(mx) * 1.2) { dragging = false; page = null; return; }  /* تمرير راسي: سيبها */
        lock = 'x';
        dir = mx < 0 ? 1 : -1;
        var np = nextPage(dir);
        if (np === null) { dragging = false; page = null; return; }   /* مفيش صفحة بعدها */
        body.classList.add('mp-dragging');
        /* v20.32: صفحة الجنب جاهزة قبل اللمس، فمفيش بناء ولا قياس في أول السحب */
        nei = takePre(np, dir);
        page.style.willChange = 'transform';
        page.style.zIndex = '2';
        page.style.transition = 'none';   /* v20.32: الحركة تتبع الصبع بالظبط من غير تنعيم */
      }
      /* سرعة الصبع، عشان الرعشة السريعة تقلّب من غير ما تحتاج تقطع ربع الصفحة */
      var nowT = performance.now(), dT = nowT - lastT;
      if (dT > 0 && dT < 120) vel = (e.clientX - lastX) / dT;
      lastX = e.clientX; lastT = nowT;
      dx = mx;
      var lim = W * 1.02;
      if (dx > lim) dx = lim;
      if (dx < -lim) dx = -lim;
      moved = Math.abs(dx);
      paint();
    }, { passive: true });

    function end() {
      if (!dragging || !page) return;
      try { document.documentElement.dataset.mpdrag = String(Date.now()); } catch (e0) {}
      /* v20.31: كان أي رعشة سريعة ٢٤ بكسل بتقلّب الصفحة، وده اللي المستخدم حسّه
         «بيقلب من أول سحب». الرعشة لازم تكون مسافة محسوسة وسرعة أعلى، وغير كده
         الصفحة ترجع مكانها زي ما الإصبع سابها. */
      var fling = Math.abs(vel) > 0.60 && Math.abs(dx) > W * 0.14;
      var ok = lock === 'x' && (Math.abs(dx) > W * COMMIT || fling);
      if (!ok) {
        var back = page;
        settle(0, function () { clear(); });
        return;
      }
      var d = dir;
      settle(-d * W, function () {
        try { V20.hap('tap'); } catch (e) {}
        clear();
        /* الصفحة الجديدة تظهر في مكانها على طول: الحركة خلصت بالفعل بالسحب،
           فما ينفعش تتحرك تاني بحركة التقليب العادية (كانت دي اللي بتعمل رعشة) */
        S.vkeep = 1;
        go(d);
        S.vkeep = false;
      });
    }
    try {
      var _pmo = new MutationObserver(function () { if (!_selfApp) prefetchLater(); });
      _pmo.observe(body, { childList: true });
    } catch (e3) {}
    prefetchLater();
    body.addEventListener('pointerup', end, { passive: true });
    body.addEventListener('pointercancel', end, { passive: true });
    body.addEventListener('lostpointercapture', end, { passive: true });
    /* شبكة أمان: لو الإفلات اتسلّم بره العنصر */
    document.addEventListener('pointerup', function () { if (dragging) end(); }, true);
    /* مفيش تصفح باللمس على عناصر التحكم */
    body.addEventListener('dragstart', function (e) { e.preventDefault(); });
  })();

  /* ================= v20.11: فهرس بحث واحد =================
     قبل كده كل حرف في خانة البحث كان بيعيد تطبيع نص المكتبة كله (أكتر من ١١ ألف
     حديث و٦٢٣٦ آية) ويقارن من الأول. دلوقتي الفهرس بيتعمل مرة واحدة في الخلفية
     على دفعات صغيرة، والبحث بيسأل الفهرس: كلمة ← أرقام السجلات ← تأكيد العبارة.
     كمان البحث بقى يتجاهل التشكيل، فالحديث المشكول بيتلاقى بالكلمة العادية. */
  var SX = (function () {
    var SC = {}, DEF = null, QF = null, AF = null;
    function nz(s) { return normAr(String(s == null ? '' : s)); }
    function tok(n) {
      var out = [], cur = '', i, c;
      for (i = 0; i < n.length; i++) {
        c = n.charCodeAt(i);
        if ((c >= 0x0621 && c <= 0x064A) || (c >= 0x0660 && c <= 0x0669) || (c >= 0x30 && c <= 0x39)) cur += n.charAt(i);
        else if (cur) { out.push(cur); cur = ''; }
      }
      if (cur) out.push(cur);
      return out;
    }
    function QFLAT() {
      if (QF) return QF;
      var q = QUR(), ks = [], k;
      for (k in q) if (q.hasOwnProperty(k)) ks.push(k);
      ks.sort(function (a, b) { return parseInt(a, 10) - parseInt(b, 10); });
      QF = [];
      for (var ki = 0; ki < ks.length; ki++) {
        var arr = q[ks[ki]], pg = parseInt(ks[ki], 10);
        for (var i = 0; i < arr.length; i++) {
          var a = arr[i];
          QF.push({ s: a[0], a: a[1], t: a[2], f: a[3] || '', page: pg, n: nz((a[2] || '') + ' ' + (a[3] || '')) });
        }
      }
      return QF;
    }
    function AFLAT() {
      if (AF) return AF;
      AF = [];
      for (var ci = 0; ci < DATA.length; ci++) {
        var it = DATA[ci].items || [];
        for (var i = 0; i < it.length; i++) AF.push({ ci: ci, i: i, text: it[i].text });
      }
      return AF;
    }
    function defs() {
      if (DEF) return DEF;
      DEF = {
        had: { src: function () { return HAD(); }, norm: function (x) { return nz((x.text || '') + ' ' + (x.sharh || '') + ' ' + (x.ref || '') + ' ' + (x.cat || '')); }, d: function (x, i) { return { i: i }; } },
        qur: { src: QFLAT, norm: function (x) { return x.n; }, d: function (x) { return x; } },
        adh: { src: AFLAT, norm: function (x) { return nz(x.text); }, d: function (x) { return x; } },
        naw: { src: function () { return NAWAWI; }, norm: function (x) { return nz((x.text || '') + ' ' + (x.sharh || '')); }, d: function (x, i) { return { i: i }; } },
        riy: { src: function () { return RIY().h; }, norm: function (x) { return nz((x[2] || '') + ' ' + (x[3] || '')); }, d: function (x, i) { return { i: i }; } },
        se: { src: function () { return SEERAH2.length ? SEERAH2 : SEERAH; }, norm: function (x) { return nz((x.t || '') + ' ' + (x.x || '')); }, d: function (x, i) { return { i: i }; } },
        nm: { src: function () { return NAMES99; }, norm: function (x) { return nz((x.ar || '') + ' ' + (x.mean || '')); }, d: function (x, i) { return { i: i }; } },
        du: { src: function () { try { return qDuas(); } catch (e) { return []; } }, norm: function (x) { return nz(x.t || ''); }, d: function (x, i) { return { i: i }; } },
        bk: { src: function () { return window.BOOKS || []; }, norm: function (x) { return nz((x.t || '') + ' ' + (x.a || '') + ' ' + (x.c || '')); }, d: function (x, i) { return { i: i }; } }
      };
      return DEF;
    }
    function tick(name) {
      var s = SC[name], t0 = Date.now(), x;
      if (!s || !s.src) return; /* guard: a late batch must not run after the index closed */
      while (s.at < s.src.length && Date.now() - t0 < 6) {
        x = s.src[s.at];
        var n = s.norm(x), tk = tok(n), seen = tk.length ? Object.create(null) : null;
        s.recs.push({ n: n, d: s.dd(x, s.at) });
        for (var j = 0; j < tk.length; j++) {
          var w = tk[j];
          if (w.length < 2 || seen[w]) continue;
          seen[w] = 1;
          var a = s.post[w];
          if (!a) { a = s.post[w] = []; s.words.push(w); }
          a.push(s.at);
        }
        s.at++;
      }
      if (s.at < s.src.length) schedTick(name);
      else { s.words.sort(); s.ready = true; s.src = null; }
    }
    /* v20.28: بناء الفهرس كان بيمشي دفعات ١٠ مللي ورا بعضها من غير فاصل، فبيقطع
       سحب المصحف. بقى يشتغل في وقت الفراغ وبيقف خالص طول ما الإصبع على الشاشة. */
    function schedTick(name) {
      var busy = document.querySelector('.mp-dragging');
      if (busy) { setTimeout(function () { schedTick(name); }, 200); return; }
      if (window.requestIdleCallback) requestIdleCallback(function () { tick(name); }, { timeout: 800 });
      else setTimeout(function () { tick(name); }, 16);
    }
    function sc(name) {
      var s = SC[name];
      if (s) return s;
      var d = defs()[name], src = d.src();
      s = SC[name] = { recs: [], post: Object.create(null), words: [], ready: false, at: 0, src: src, norm: d.norm, dd: d.d };
      if (src.length) tick(name); else s.ready = true;
      return s;
    }
    function range(s, t) {
      var w = s.words, lo = 0, hi = w.length, m;
      while (lo < hi) { m = (lo + hi) >> 1; if (w[m] < t) lo = m + 1; else hi = m; }
      var from = lo, to = from, n = 0;
      while (to < w.length && w[to].lastIndexOf(t, 0) === 0) { n += s.post[w[to]].length; to++; }
      return { from: from, to: to, n: n };
    }
    function linear(s, nq, limit) {
      var out = [], i, n;
      if (s.ready) {
        for (i = 0; i < s.recs.length; i++) if (s.recs[i].n.indexOf(nq) >= 0) { out.push(s.recs[i]); if (out.length >= limit) break; }
        return out;
      }
      for (i = 0; i < s.src.length; i++) {
        n = s.norm(s.src[i]);
        if (n.indexOf(nq) >= 0) { out.push({ n: n, d: s.dd(s.src[i], i) }); if (out.length >= limit) break; }
      }
      return out;
    }
    function find(name, q, limit) {
      var s = sc(name), nq = nz(q), i, j, r;
      limit = limit || 60;
      if (nq.length < 2) return [];
      var toks = tok(nq), use = [];
      for (i = 0; i < toks.length; i++) if (toks[i].length >= 2) use.push(toks[i]);
      if (!use.length) return [];
      if (!s.ready || nq.length < 3) return linear(s, nq, limit);
      var best = null;
      for (i = 0; i < use.length; i++) {
        r = range(s, use[i]);
        if (!r.n) return [];
        if (!best || r.n < best.n) best = r;
      }
      if (!best || best.n > 120000) return linear(s, nq, limit);
      var ids = [], a;
      for (i = best.from; i < best.to; i++) { a = s.post[s.words[i]]; for (j = 0; j < a.length; j++) ids.push(a[j]); }
      ids.sort(function (x, y) { return x - y; });
      var out = [], last = -1, id;
      for (i = 0; i < ids.length; i++) {
        id = ids[i];
        if (id === last) continue;
        last = id;
        if (s.recs[id].n.indexOf(nq) >= 0) { out.push(s.recs[id]); if (out.length >= limit) break; }
      }
      return out;
    }
    function warm() {
      var order = ['had', 'qur', 'adh', 'riy', 'naw', 'se', 'nm', 'du', 'bk'], k = 0;
      function step() {
        if (k >= order.length) return;
        try { sc(order[k]); } catch (e) {}
        k++;
        setTimeout(step, 150);
      }
      setTimeout(step, 900);
    }
    try { warm(); } catch (e) {}
    function rebuild(name) {
      try {
        var d = defs()[name], src = d.src();
        SC[name] = { recs: [], post: Object.create(null), words: [], ready: false, at: 0, src: src, norm: d.norm, dd: d.d };
        if (src.length) tick(name); else SC[name].ready = true;
      } catch (e) {}
    }
    return { find: find, rebuild: rebuild, ready: function (n) { return !!(SC[n] && SC[n].ready); }, count: function (n) { return (SC[n] && SC[n].recs.length) || 0; } };
  })();

})();

/* v20.3 — hidden diagnostics: 7 quick taps on the version label in About.
   Costs nothing while hidden: no timers, no rAF, no observers until it opens. */
(function () {
  var taps = [], ov = null, raf = 0, po = null, frames = 0, t0 = 0, worst = 0, fps = 0;
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('#verTaps') : null;
    if (!t) return;
    var now = Date.now();
    taps = taps.filter(function (x) { return now - x < 3000; });
    taps.push(now);
    if (taps.length >= 7) { taps = []; toggle(); }
  }, true);
  function paint() {
    if (!ov) return;
    ov.textContent = 'FPS ' + fps + '  |  longest task ' + (worst ? Math.round(worst) : 0) + 'ms';
  }
  function start() {
    worst = 0; frames = 0; fps = 0; t0 = performance.now();
    if (window.PerformanceObserver && PerformanceObserver.supportedEntryTypes &&
        PerformanceObserver.supportedEntryTypes.indexOf('longtask') >= 0) {
      try {
        po = new PerformanceObserver(function (l) {
          l.getEntries().forEach(function (en) { if (en.duration > worst) worst = en.duration; });
          paint();
        });
        po.observe({ entryTypes: ['longtask'] });
      } catch (err) { po = null; }
    }
    function loop(ts) {
      frames++;
      if (ts - t0 >= 500) { fps = Math.round(frames * 1000 / (ts - t0)); frames = 0; t0 = ts; paint(); }
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
  }
  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    if (po) { try { po.disconnect(); } catch (e) {} po = null; }
  }
  function toggle() {
    if (ov) { stop(); if (ov.parentNode) ov.parentNode.removeChild(ov); ov = null; return; }
    ov = document.createElement('div');
    ov.id = 'diag';
    document.body.appendChild(ov);
    paint(); start();
  }
})();

/* v20.3 — live-search inputs ran a full scan of the library on every keystroke.
   Trailing 160ms debounce so typing stays smooth. */
(function () {
  if (typeof App === 'undefined') return;
  var timers = {};
  function dbfy(k) {
    var fn = App[k];
    if (typeof fn !== 'function' || fn.__db) return;
    var w = function () {
      var args = arguments, self = this;
      clearTimeout(timers[k]);
      timers[k] = setTimeout(function () { fn.apply(self, args); }, 160);
    };
    w.__db = 1;
    App[k] = w;
  }
  ['search', 'qsearch', 'gsearch', 'qsInput', 'ryQuery', 'bookQ', 'locFilter', 'recQ'].forEach(dbfy);
})();
