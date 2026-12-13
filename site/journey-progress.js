/* تتبّع تقدّم صفحات المواد — بيستخدمه شريط «كمّل من حيث وقفت».
   بيسجّل عدد الأسئلة اللي اتجاوبت في الصفحة وموقع التلميذ، على الجهاز بس (localStorage).
   مفيش أي تعديل على الأسئلة ولا الإجابات ولا شكل الصفحة.
   الاستخدام: <script src="/site/journey-progress.js" defer></script>
*/
(function () {
  'use strict';
  var K = 'mbl:v1';                       // سجل «آخر حاجة» المشترك مع الشريط
  var PK = 'mbjp:v1:' + location.pathname; // تقدّم الصفحة دي
  var MAXH = 900;

  function lsGet(k) { try { var r = window.localStorage.getItem(k); return r ? JSON.parse(r) : null; } catch (e) { return null; } }
  function lsSet(k, v) { try { window.localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }

  function hash(s) {
    var h = 5381, i;
    for (i = 0; i < s.length; i++) { h = ((h << 5) + h + s.charCodeAt(i)) | 0; }
    return (h >>> 0).toString(36);
  }

  function total() {
    try {
      if (typeof DATA === 'undefined' || !DATA || !DATA.levels) return 0;
      var t = 0, i;
      for (i = 0; i < DATA.levels.length; i++) t += ((DATA.levels[i].q || []).length);
      return t;
    } catch (e) { return 0; }
  }

  function levelIndex() { try { return (typeof li === 'number') ? li : -1; } catch (e) { return -1; } }
  function qIndex() { try { return (typeof idx === 'number') ? idx : -1; } catch (e) { return -1; } }

  function niceTitle() {
    try {
      var el = document.querySelector('h1');
      var t = el ? el.textContent.replace(/\s+/g, ' ').trim() : '';
      if (!t) t = (document.title || '').replace(/^[^|]*\|\s*/, '').trim();
      var i = t.indexOf('الصف');
      if (i > 0) t = t.slice(0, i);
      t = t.replace(/\s*[—–-]\s*الترم\s.*$/, '').replace(/\s*[—–-]\s*٢٠٢٦.*$/, '');
      t = t.replace(/[\s،,—–\-|:·]+$/, '').trim();
      return t || document.title || '';
    } catch (e) { return document.title || ''; }
  }

  function rec() { return lsGet(PK) || { n: 0, h: [], l: -1, i: -1, ts: 0 }; }

  function save(patch) {
    var s = rec(), k;
    if (patch) { for (k in patch) { if (Object.prototype.hasOwnProperty.call(patch, k)) s[k] = patch[k]; } }
    s.n = total() || s.n || 0;
    s.ts = Date.now();
    lsSet(PK, s);
    lsSet(K, { u: location.pathname, t: niceTitle(), k: 's', ts: Date.now() });
    return s;
  }

  function inMixed() { try { return (typeof mixed !== 'undefined') && !!mixed; } catch (e) { return false; } }
  function qCount() { try { return (typeof qs !== 'undefined' && qs) ? qs.length : 0; } catch (e) { return 0; } }

  // بعد الإجابة: الموقع اللي يترجع له هو السؤال اللي بعده، مش اللي اتجاوب
  function onAnswer() {
    try {
      var q = document.getElementById('qtxt');
      var s = rec();
      var h = hash((q ? q.textContent : '') + '|' + levelIndex());
      if (s.h.indexOf(h) < 0) {
        s.h.push(h);
        if (s.h.length > MAXH) s.h = s.h.slice(-MAXH);
      }
      var patch = { h: s.h };
      if (!inMixed()) {
        var i = qIndex(), n = qCount();
        patch.l = levelIndex();
        patch.i = (i >= 0 && n && i + 1 < n) ? (i + 1) : i;
      }
      save(patch);
    } catch (e) {}
  }

  // أي انتقال (زر التالي أو تغيير المستوى): سجّل المكان الجديد
  function onMove() {
    try { if (inMixed()) return; save({ l: levelIndex(), i: qIndex() }); } catch (e) {}
  }

  // أي دوسة على اختيار في أي صفحة مادة
  document.addEventListener('click', function (e) {
    var t = e.target;
    while (t && t !== document) {
      if (t.classList && t.classList.contains('opt')) { setTimeout(onAnswer, 0); return; }
      t = t.parentNode;
    }
  }, true);

  // زر «التالي» وتابات المستويات
  document.addEventListener('click', function (e) {
    var t = e.target;
    while (t && t !== document) {
      if (t.id === 'next' || (t.classList && t.classList.contains('tab'))) { setTimeout(onMove, 0); return; }
      t = t.parentNode;
    }
  }, true);

  // الرجوع من الشريط: #mbjp يفتح نفس المستوى ونفس السؤال
  function resume() {
    if (location.hash !== '#mbjp') return;
    var s = lsGet(PK);
    try { if (history.replaceState) history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    if (!s) return;
    var l = (s.l | 0), i = (s.i | 0);
    try {
      var tabs = document.querySelectorAll('#tabs .tab');
      if (l >= 0 && tabs && tabs[l]) tabs[l].click();
      if (i > 0) { try { idx = i; renderQuestion(); } catch (e2) {} }
      try { var box = document.getElementById('qtxt'); if (box) box.scrollIntoView({ block: 'center' }); } catch (e3) {}
    } catch (e) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', resume);
  else resume();
})();
