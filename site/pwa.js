/* ماتيجي نعرف — زر التثبيت على الموبايل + تسجيل الـservice worker
   ملف واحد مستقل، مالوش أي مكتبات. بيتحمّل في كل صفحات الموقع. */
(function () {
  'use strict';

  // 1) تسجيل الـservice worker (تثبيت + فتح بدون نت)
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/site/sw.js').catch(function () {});
    });
  }

  var standalone =
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
    window.navigator.standalone === true;
  if (standalone) return; // الموقع متثبت خلاص، مفيش داعي للزر

  var ua = navigator.userAgent || '';
  var isIOS = /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var DISMISS_KEY = 'mn-install-dismissed';
  var dismissedAt = 0;
  try { dismissedAt = parseInt(localStorage.getItem(DISMISS_KEY) || '0', 10) || 0; } catch (e) {}
  var recentlyDismissed = Date.now() - dismissedAt < 7 * 24 * 3600 * 1000;

  var deferred = null;
  var btn = null;
  var sheet = null;

  var CSS = '' +
    '#mn-install{position:fixed;right:12px;bottom:calc(62px + env(safe-area-inset-bottom,0px));z-index:9998;' +
    'display:none;align-items:center;gap:8px;' +
    'background:#0d4a3a;color:#fff;border:2px solid #f2c14e;border-radius:999px;padding:10px 16px;' +
    'font:700 14.5px/1.2 "Segoe UI",Tahoma,"Noto Kufi Arabic",Arial,sans-serif;cursor:pointer;' +
    'box-shadow:0 8px 24px rgba(13,74,58,.28);direction:rtl}' +
    '#mn-install svg{width:20px;height:20px;flex:0 0 auto}' +
    '#mn-install:active{transform:scale(.97)}' +
    '#mn-wrap{position:fixed;inset:0;z-index:9999;display:none;align-items:flex-end;justify-content:center;' +
    'background:rgba(6,26,21,.55);direction:rtl}' +
    '#mn-wrap.on{display:flex}' +
    '#mn-card{background:#f7f0e4;color:#16302a;width:100%;max-width:430px;border-radius:22px 22px 0 0;' +
    'padding:20px 20px 26px;font-family:"Segoe UI",Tahoma,"Noto Kufi Arabic",Arial,sans-serif;' +
    'box-shadow:0 -10px 40px rgba(0,0,0,.25);max-height:86vh;overflow:auto}' +
    '#mn-card h3{margin:0 0 6px;font-size:19px;color:#0d4a3a}' +
    '#mn-card p{margin:0 0 14px;font-size:14px;line-height:1.8;color:#4a5a53}' +
    '#mn-card ol{margin:0 0 14px;padding-inline-start:22px;font-size:15px;line-height:2}' +
    '#mn-card li{margin-bottom:2px}' +
    '#mn-card .mn-x{position:absolute;top:14px;left:16px;border:0;background:#e6ddc9;color:#0d4a3a;' +
    'width:32px;height:32px;border-radius:50%;font-size:18px;font-weight:800;cursor:pointer}' +
    '#mn-card .mn-note{font-size:12.5px;color:#7a6a45;border-top:1px solid #e6ddc9;padding-top:10px}' +
    '#mn-card .mn-ico{width:64px;height:64px;border-radius:16px;display:block;margin:0 auto 10px}' +
    '@media(min-width:520px){#mn-card{border-radius:22px;margin-bottom:24px}}';

  function style() {
    if (document.getElementById('mn-style')) return;
    var s = document.createElement('style');
    s.id = 'mn-style';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function showBtn() {
    if (!btn) return;
    btn.style.display = 'inline-flex';
  }
  function hideBtn() {
    if (btn) btn.style.display = 'none';
  }

  function steps() {
    if (isIOS) {
      return '<ol>' +
        '<li>افتح الموقع من <b>سفاري</b>.</li>' +
        '<li>اضغط زرار المشاركة <b>المربع اللي فوقه سهم</b> تحت.</li>' +
        '<li>اختار <b>إضافة إلى الشاشة الرئيسية</b>.</li>' +
        '<li>اضغط <b>إضافة</b> فوق.</li>' +
        '</ol>';
    }
    return '<ol>' +
      '<li>افتح الموقع من <b>كروم</b>.</li>' +
      '<li>اضغط <b>النقط الثلاث</b> فوق على اليمين.</li>' +
      '<li>اختار <b>تثبيت التطبيق</b> أو <b>إضافة إلى الشاشة الرئيسية</b>.</li>' +
      '<li>اضغط <b>تثبيت</b>.</li>' +
      '</ol>';
  }

  function openSheet() {
    style();
    if (!sheet) {
      sheet = document.createElement('div');
      sheet.id = 'mn-wrap';
      sheet.innerHTML =
        '<div id="mn-card" style="position:relative">' +
        '<button class="mn-x" type="button" aria-label="إغلاق">✕</button>' +
        '<img class="mn-ico" src="/site/icons/icon-192.png" alt="">' +
        '<h3>ثبّت ماتيجي نعرف على موبايلك</h3>' +
        '<p>أيقونة على الشاشة الرئيسية تفتح الموقع بلمسة واحدة وبشكل تطبيق كامل، من غير متجر ومن غير تحميل.</p>' +
        steps() +
        '<p class="mn-note">مجانًا · بدون تسجيل · الصفحات اللي فتحتها بتشتغل حتى لو النت ضعف</p>' +
        '</div>';
      document.body.appendChild(sheet);
      sheet.addEventListener('click', function (e) {
        if (e.target === sheet || (e.target.classList && e.target.classList.contains('mn-x'))) {
          sheet.classList.remove('on');
          try { localStorage.setItem(DISMISS_KEY, String(Date.now())); } catch (er) {}
        }
      });
    }
    sheet.classList.add('on');
  }

  function makeBtn() {
    style();
    btn = document.createElement('button');
    btn.id = 'mn-install';
    btn.type = 'button';
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="#f2c14e" stroke-width="2.2" ' +
      'stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v11"/><path d="M8 10l4 4 4-4"/>' +
      '<path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg><span>ثبّت على موبايلك</span>';
    btn.addEventListener('click', function () {
      if (deferred) {
        var p = deferred;
        deferred = null;
        hideBtn();
        p.prompt();
        if (p.userChoice && p.userChoice.then) p.userChoice.then(function () {});
        return;
      }
      openSheet();
    });
    document.body.appendChild(btn);
  }

  function init() {
    makeBtn();
    if (isIOS) showBtn();
    if (!recentlyDismissed && !isIOS) {
      // على أندرويد بنستنى إشارة كروم، ولو مجتش بعد شوية بنعرض الزر بالخطوات
      setTimeout(function () { if (!deferred) showBtn(); }, 6000);
    }
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    showBtn();
  });
  window.addEventListener('appinstalled', function () {
    deferred = null;
    hideBtn();
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
