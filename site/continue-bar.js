/* شريط «كمّل من حيث وقفت» — مشترك بين الرئيسية وصفحات الصفوف.
   بيقرا آخر حاجة التلميذ فتحها (بتتسجّل من صفحات الصفوف وصفحة مراجعة يناير)،
   وبيحسب نسبة الإنجاز من التخزين المحلي بتاع كل صفحة. مفيش حساب ومفيش سيرفر.
   الاستخدام: <div id="mbContinue"></div> + <script src="/site/continue-bar.js" defer></script>
*/
(function () {
  'use strict';
  var K = 'mbl:v1';
  var MAXAGE = 30 * 86400000;
  var AR = '٠١٢٣٤٥٦٧٨٩';
  var PAGES = {
    '/mozakra-belaaba/azhar/sec1/adab/term1/index.html':['mb-sec1-adab-t1',193],
    '/mozakra-belaaba/azhar/sec1/balagha/term1/index.html':['mb-sec1-balagha-t1',215],
    '/mozakra-belaaba/azhar/sec1/english/term1/index.html':['mb-sec1-english-t1',60],
    '/mozakra-belaaba/azhar/sec1/fiqh/term1/index.html':['mb-sec1-fiqh-t1',400],
    '/mozakra-belaaba/azhar/sec1/french/term1/index.html':['mb-sec1-french-t1',80],
    '/mozakra-belaaba/azhar/sec1/history/term1/index.html':['mb-sec1-history-t1',90],
    '/mozakra-belaaba/azhar/sec1/ict/term1/index.html':['mb-sec1-ict-t1',130],
    '/mozakra-belaaba/azhar/sec1/math/term1/index.html':['mb-sec1-math-t1',120],
    '/mozakra-belaaba/azhar/sec1/mutalaa/term1/index.html':['mb-sec1-mutalaa-t1',70],
    '/mozakra-belaaba/azhar/sec1/quran/term1/index.html':['mb-sec1-quran-t1',75],
    '/mozakra-belaaba/azhar/sec1/sarf/term1/index.html':['mb-sec1-sarf-t1',201],
    '/mozakra-belaaba/azhar/sec1/science/term1/index.html':['mb-sec1-science-t1',140],
    '/mozakra-belaaba/azhar/sec1/thaqafa/term1/index.html':['mb-sec1-thaqafa-t1',130],
    '/mozakra-belaaba/azhar-prep/prep1/quran/term1/index.html':['mb-prep1-quran-t1',132],
    '/mozakra-belaaba/azhar-prep/prep1/fiqh/term1/index.html':['mb-prep1-fiqh-t1',648],
    '/mozakra-belaaba/azhar-prep/prep1/ict/term1/index.html':['mb-prep1-ict-t1',151],
    '/mozakra-belaaba/azhar-prep/prep2/math/term1/index.html':['mb-prep2-math-t1',677],
    '/mozakra-belaaba/azhar-prep/prep2/science/term1/index.html':['mb-prep2-sci-t1',440],
    '/mozakra-belaaba/azhar-prep/prep2/social/term1/index.html':['mb-prep2-soc-t1',444],
    '/mozakra-belaaba/azhar-prep/prep3/math/term1/index.html':['mb-prep3-math-t1',603],
    '/mozakra-belaaba/azhar-prep/prep3/science/term1/index.html':['mb-prep3-sci-t1',398],
    '/mozakra-belaaba/azhar-prep/prep3/social/term1/index.html':['mb-prep3-soc-t1',441],
    '/mozakra-belaaba/azhar-prep/prep1/math/term1/index.html':['mb-prep1-math-t1',483],
    '/mozakra-belaaba/azhar-prep/prep1/science/term1/index.html':['mb-prep1-sci-t1',480],
    '/mozakra-belaaba/azhar-prep/prep1/social/term1/index.html':['mb-prep1-soc-t1',440],
    '/mozakra-belaaba/azhar-prep/prep1/english/term1/index.html':['mb-prep1-eng-t1',362],
    '/mozakra-belaaba/azhar/grade6/math/term1/index.html':['mb-ministry-math-g6-t1',33],
    '/mozakra-belaaba/azhar/grade6/arabic/term1/index.html':['mb-ministry-ar-g6-t1',37],
    '/mozakra-belaaba/azhar/grade6/english/term1/index.html':['mb-ministry-en-g6-t1',38],
    '/mozakra-belaaba/azhar/grade6/science/december/index.html':['mb-ministry-sci6-g6-dec',17],
    '/mozakra-belaaba/azhar/grade6/science/november/index.html':['mb-ministry-sci6-g6-nov',8],
    '/mozakra-belaaba/azhar/grade6/social/december/index.html':['mb-ministry-soc6-g6-dec',21],
    '/mozakra-belaaba/azhar/grade6/social/november/index.html':['mb-ministry-soc6-g6-nov',18],
    '/mozakra-belaaba/azhar/grade4/math/december/index.html':['mb-ministry-math-g4-dec',50],
    '/mozakra-belaaba/azhar/grade4/arabic/term1/index.html':['mb-ministry-ar-g4-oct',39],
    '/mozakra-belaaba/azhar/grade4/english/term1/index.html':['mb-ministry-en-g4-t1',22],
    '/mozakra-belaaba/azhar/grade4/science/october/index.html':['mb-ministry-sci-g4-oct',8],
    '/mozakra-belaaba/azhar/grade4/science/december/index.html':['mb-ministry-sci-g4-dec',10],
    '/mozakra-belaaba/azhar/grade4/science/november/index.html':['mb-ministry-sci-g4-nov',10],
    '/mozakra-belaaba/azhar/grade4/social/october/index.html':['mb-ministry-soc-g4-oct',10],
    '/mozakra-belaaba/azhar/grade4/social/december/index.html':['mb-ministry-soc-g4-dec',16],
    '/mozakra-belaaba/azhar/grade4/social/november/index.html':['mb-ministry-soc-g4-nov',22],
    '/mozakra-belaaba/azhar/grade5/math/december/index.html':['mb-ministry-math-g5-t1',46],
    '/mozakra-belaaba/azhar/grade5/arabic/term1/index.html':['mb-ministry-ar-g5-t1',36],
    '/mozakra-belaaba/azhar/grade5/english/term1/index.html':['mb-ministry-en-g5-t1',34],
    '/mozakra-belaaba/azhar/grade5/science/december/index.html':['mb-ministry-sci5-g5-dec',16],
    '/mozakra-belaaba/azhar/grade5/science/november/index.html':['mb-ministry-sci5-g5-nov',11],
    '/mozakra-belaaba/azhar/grade5/social/december/index.html':['mb-ministry-soc5-g5-dec',17],
    '/mozakra-belaaba/azhar/grade5/social/november/index.html':['mb-ministry-soc5-g5-nov',14],
    '/mozakra-belaaba/ministry/grade6/math/term1/index.html':['mb-ministry-math-g6-t1',33],
    '/mozakra-belaaba/ministry/grade6/arabic/term1/index.html':['mb-ministry-ar-g6-t1',37],
    '/mozakra-belaaba/ministry/grade6/english/term1/index.html':['mb-ministry-en-g6-t1',38],
    '/mozakra-belaaba/ministry/grade6/science/december/index.html':['mb-ministry-sci6-g6-dec',17],
    '/mozakra-belaaba/ministry/grade6/science/november/index.html':['mb-ministry-sci6-g6-nov',8],
    '/mozakra-belaaba/ministry/grade6/social/december/index.html':['mb-ministry-soc6-g6-dec',21],
    '/mozakra-belaaba/ministry/grade6/social/november/index.html':['mb-ministry-soc6-g6-nov',18],
    '/mozakra-belaaba/ministry/grade4/math/december/index.html':['mb-ministry-math-g4-oct',50],
    '/mozakra-belaaba/ministry/grade4/arabic/term1/index.html':['mb-ministry-ar-g4-oct',39],
    '/mozakra-belaaba/ministry/grade4/english/term1/index.html':['mb-ministry-en-g4-t1',22],
    '/mozakra-belaaba/ministry/grade4/science/december/index.html':['mb-ministry-sci-g4-dec',10],
    '/mozakra-belaaba/ministry/grade4/science/november/index.html':['mb-ministry-sci-g4-nov',10],
    '/mozakra-belaaba/ministry/grade4/social/december/index.html':['mb-ministry-soc-g4-dec',16],
    '/mozakra-belaaba/ministry/grade4/social/november/index.html':['mb-ministry-soc-g4-nov',22],
    '/mozakra-belaaba/ministry/grade5/math/december/index.html':['mb-ministry-math-g5-t1',46],
    '/mozakra-belaaba/ministry/grade5/arabic/term1/index.html':['mb-ministry-ar-g5-t1',36],
    '/mozakra-belaaba/ministry/grade5/english/term1/index.html':['mb-ministry-en-g5-t1',34],
    '/mozakra-belaaba/ministry/grade5/science/december/index.html':['mb-ministry-sci5-g5-dec',16],
    '/mozakra-belaaba/ministry/grade5/science/november/index.html':['mb-ministry-sci5-g5-nov',11],
    '/mozakra-belaaba/ministry/grade5/social/december/index.html':['mb-ministry-soc5-g5-dec',17],
    '/mozakra-belaaba/ministry/grade5/social/november/index.html':['mb-ministry-soc5-g5-nov',14]
  };

  function ar(n) { return String(n).replace(/[0-9]/g, function (c) { return AR[+c]; }); }
  function lsGet(k) { try { var r = window.localStorage.getItem(k); return r ? JSON.parse(r) : null; } catch (e) { return null; } }
  function lsSet(k, v) { try { window.localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function lsDel(k) { try { window.localStorage.removeItem(k); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function pathOf(u) { try { return new URL(u, location.href).pathname; } catch (e) { return String(u || ''); } }

  var CSS = '.mbc{display:flex;align-items:center;gap:10px;background:#fffbeb;border:2px solid #f59e0b;'
    + 'border-radius:18px;padding:10px 12px;margin:12px 0;box-shadow:0 4px 0 #b4530922;font-size:.92rem;color:#7c2d12;position:relative}'
    + '.mbc .mbc-i{font-size:1.35rem;line-height:1}'
    + '.mbc .mbc-b2{flex:1;min-width:0}'
    + '.mbc .mbc-h{font-weight:900;font-size:.8rem;color:#b45309;margin:0 0 1px}'
    + '.mbc .mbc-t{font-weight:800;color:#7c2d12;margin:0;line-height:1.45;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'
    + '.mbc .mbc-p{height:7px;background:#fde68a;border-radius:99px;overflow:hidden;margin:6px 0 3px}'
    + '.mbc .mbc-p i{display:block;height:100%;background:linear-gradient(90deg,#10b981,#f59e0b)}'
    + '.mbc .mbc-s{font-size:.78rem;color:#92400e;font-weight:700}'
    + '.mbc .mbc-go{background:#f59e0b;color:#3b2a00;border:0;border-radius:12px;font:inherit;font-weight:900;'
    + 'padding:9px 14px;text-decoration:none;white-space:nowrap;box-shadow:0 3px 0 #b45309;cursor:pointer}'
    + '.mbc .mbc-x{position:absolute;top:4px;inset-inline-start:6px;border:0;background:transparent;color:#b45309;'
    + 'font:inherit;font-size:.8rem;cursor:pointer;padding:2px 4px;line-height:1}'
    + '@media(max-width:380px){.mbc{flex-wrap:wrap}.mbc .mbc-go{width:100%;text-align:center}}';

  function inject() {
    if (document.getElementById('mbc-css')) return;
    var st = document.createElement('style');
    st.id = 'mbc-css';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function progress(rec) {
    if (!rec) return null;
    if (rec.k === 'j') {
      var s = lsGet('mbj:v1:' + rec.bk);
      if (!s || !s.a || !s.a.length) return null;
      var d = 0;
      for (var i = 0; i < s.a.length; i++) if (s.a[i] != null) d++;
      return { d: d, n: (s.n || rec.n || s.a.length), word: 'سؤال' };
    }
    if (rec.k === 'e') {
      var e = lsGet('mbx-exam-v1:g' + rec.g);
      if (!e || !e.order) return null;
      var done = (e.i | 0) + (e.phase === 'cards' ? 1 : 0);
      return { d: Math.min(done, e.order.length), n: e.order.length, word: 'سؤال' };
    }
    if (rec.k === 's') {
      var js = lsGet('mbjp:v1:' + pathOf(rec.u));
      if (!js || !js.h || !js.h.length || !js.n) return null;
      return { d: js.h.length, n: js.n, word: 'سؤال' };
    }
    var pg = PAGES[pathOf(rec.u)];
    if (!pg) return null;
    var st = lsGet(pg[0]);
    if (!st || !st.done) return null;
    var c = 0;
    for (var k in st.done) { if (Object.prototype.hasOwnProperty.call(st.done, k) && k !== 'boss') c++; }
    return { d: Math.min(c, pg[1]), n: pg[1], word: 'مستوى' };
  }

  function render() {
    var host = document.getElementById('mbContinue');
    if (!host) return;
    var rec = lsGet(K);
    if (!rec || !rec.u || !rec.ts || (Date.now() - rec.ts) > MAXAGE) { host.innerHTML = ''; return; }
    var p = progress(rec);
    if (!p || p.d <= 0 || p.d >= p.n) { host.innerHTML = ''; return; }
    inject();
    var pct = Math.round(p.d / p.n * 100);
    if (pct < 1) pct = 1;
    var href = rec.u + (rec.k === 'j' ? (rec.u.indexOf('#') < 0 ? '#mbj' : '') : (rec.k === 's' ? (rec.u.indexOf('#') < 0 ? '#mbjp' : '') : ''));
    var label = rec.k === 'j' ? 'كمّل المراجعة' : (rec.k === 'e' ? 'كمّل الامتحان' : 'كمّل');
    var box = document.createElement('div');
    box.className = 'mbc';
    box.innerHTML = '<span class="mbc-i">📚</span>'
      + '<div class="mbc-b2"><p class="mbc-h">كمّل من حيث وقفت</p>'
      + '<p class="mbc-t">' + esc(rec.t || '') + '</p>'
      + '<div class="mbc-p"><i style="width:' + pct + '%"></i></div>'
      + '<span class="mbc-s">' + ar(p.d) + ' من ' + ar(p.n) + ' ' + p.word + ' · ' + ar(pct) + '٪</span></div>'
      + '<a class="mbc-go" href="' + esc(href) + '">' + label + '</a>'
      + '<button type="button" class="mbc-x" aria-label="إخفاء">✕</button>';
    host.innerHTML = '';
    host.appendChild(box);
    box.querySelector('.mbc-x').addEventListener('click', function () { lsDel(K); host.innerHTML = ''; });
  }

  window.MBContinue = {
    record: function (o) {
      if (!o || !o.u) return;
      lsSet(K, { u: o.u, t: o.t || '', k: o.k || 'p', bk: o.bk || '', n: o.n || 0, g: o.g || '', ts: o.ts || Date.now() });
    },
    forget: function (url) {
      var rec = lsGet(K);
      if (rec && url && pathOf(rec.u) === pathOf(url)) lsDel(K);
      render();
    },
    render: render
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
