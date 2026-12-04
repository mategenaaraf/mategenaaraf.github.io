/* ماتيجي نعرف — شريط تثبيت الموقع على الموبايل + تسجيل الـservice worker
   نسخة 2: الشريط فوق الصفحة أول ما تفتح، وبيوضح الخطوات لو المتصفح مش بيدعم التثبيت
   (متصفحات التطبيقات زي فيسبوك وواتساب، أو آيفون). ملف مستقل بدون أي مكتبات. */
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
  if (standalone) return; // متثبت خلاص

  var ua = navigator.userAgent || '';
  var isIOS = /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var inApp = /FBAN|FBAV|FB_IAB|Instagram|Line\/|Twitter|WhatsApp|TikTok|Snapchat|Pinterest/i.test(ua);
  var isAndroid = /Android/i.test(ua);

  var DISMISS_KEY = 'mn-install-dismissed-v2';
  var dismissedAt = 0;
  try { dismissedAt = parseInt(localStorage.getItem(DISMISS_KEY) || '0', 10) || 0; } catch (e) {}
  var recentlyDismissed = Date.now() - dismissedAt < 3 * 24 * 3600 * 1000;

  var deferred = null;
  var bar = null;
  var sheet = null;

  var CSS = '' +
    '#mn-bar{display:flex;align-items:center;gap:10px;direction:rtl;margin:10px 12px 4px;' +
    'padding:10px 12px;background:#fff;border:2px solid #0d4a3a;border-radius:16px;' +
    'box-shadow:0 4px 14px rgba(13,74,58,.12);' +
    'font-family:"Segoe UI",Tahoma,"Noto Kufi Arabic",Arial,sans-serif;position:relative;z-index:60}' +
    '#mn-bar img{width:44px;height:44px;border-radius:12px;flex:0 0 auto}' +
    '#mn-bar .mn-t{flex:1 1 auto;min-width:0;text-align:right}' +
    '#mn-bar .mn-t b{display:block;font-size:15px;color:#0d4a3a;line-height:1.35}' +
    '#mn-bar .mn-t span{display:block;font-size:12.5px;color:#6b7a72;line-height:1.4;margin-top:2px}' +
    '#mn-bar .mn-go{flex:0 0 auto;border:0;background:#0d4a3a;color:#fff;font:700 14.5px/1 inherit;' +
    'padding:12px 18px;border-radius:999px;cursor:pointer;font-family:inherit}' +
    '#mn-bar .mn-go:active{transform:scale(.97)}' +
    '#mn-bar .mn-x{flex:0 0 auto;border:0;background:#f0ead9;color:#0d4a3a;width:30px;height:30px;' +
    'border-radius:50%;font-size:15px;font-weight:800;cursor:pointer;line-height:1}' +
    '@media(max-width:360px){#mn-bar .mn-t span{display:none}#mn-bar .mn-go{padding:11px 14px;font-size:14px}}' +
    '#mn-wrap{position:fixed;inset:0;z-index:9999;display:none;align-items:flex-end;justify-content:center;' +
    'background:rgba(6,26,21,.55);direction:rtl}' +
    '#mn-wrap.on{display:flex}' +
    '#mn-card{background:#f7f0e4;color:#16302a;width:100%;max-width:430px;border-radius:22px 22px 0 0;' +
    'padding:20px 20px 26px;font-family:"Segoe UI",Tahoma,"Noto Kufi Arabic",Arial,sans-serif;' +
    'box-shadow:0 -10px 40px rgba(0,0,0,.25);max-height:86vh;overflow:auto;position:relative}' +
    '#mn-card h3{margin:0 0 6px;font-size:19px;color:#0d4a3a}' +
    '#mn-card p{margin:0 0 14px;font-size:14px;line-height:1.8;color:#4a5a53}' +
    '#mn-card ol{margin:0 0 14px;padding-inline-start:22px;font-size:15px;line-height:2}' +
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

  function stepsHtml() {
    if (inApp) {
      return '<p><b>انت فاتح الصفحة من جوه تطبيق تاني، والتثبيت مش بيشتغل من جوه التطبيقات دي.</b></p>' +
        '<ol>' +
        '<li>اضغط زرار <b>⋯</b> أو زرار المشاركة فوق.</li>' +
        '<li>اختار <b>فتح في المتصفح</b> أو <b>فتح في كروم</b> (أو سفاري).</li>' +
        '<li>من المتصفح اضغط <b>تثبيت</b> تاني، وهتلاقي الزر فوق الصفحة.</li>' +
        '</ol>';
    }
    if (isIOS) {
      return '<ol>' +
        '<li>افتح الموقع من <b>سفاري</b>.</li>' +
        '<li>اضغط زرار المشاركة <b>المربع اللي فوقه سهم</b> تحت.</li>' +
        '<li>اختار <b>إضافة إلى الشاشة الرئيسية</b>.</li>' +
        '<li>اضغط <b>إضافة</b> فوق.</li>' +
        '</ol>';
    }
    if (isAndroid) {
      return '<ol>' +
        '<li>افتح الموقع من <b>كروم</b>.</li>' +
        '<li>اضغط <b>النقط الثلاث</b> فوق على اليمين.</li>' +
        '<li>اختار <b>تثبيت التطبيق</b> أو <b>إضافة إلى الشاشة الرئيسية</b>.</li>' +
        '<li>اضغط <b>تثبيت</b>.</li>' +
        '</ol>';
    }
    return '<ol>' +
      '<li>افتح الموقع من <b>كروم</b> أو <b>إيدج</b>.</li>' +
      '<li>اضغط أيقونة التثبيت <b>⊕</b> في شريط العنوان.</li>' +
      '<li>اضغط <b>تثبيت</b>.</li>' +
      '</ol>';
  }

  function openSheet() {
    style();
    if (!sheet) {
      sheet = document.createElement('div');
      sheet.id = 'mn-wrap';
      sheet.innerHTML =
        '<div id="mn-card">' +
        '<button class="mn-x" type="button" aria-label="إغلاق">✕</button>' +
        '<img class="mn-ico" src="/site/icons/icon-192.png" alt="">' +
        '<h3>ثبّت ماتيجي نعرف على موبايلك</h3>' +
        '<p>أيقونة على الشاشة الرئيسية تفتح الموقع بلمسة واحدة وبشكل تطبيق كامل، من غير متجر ومن غير تحميل.</p>' +
        stepsHtml() +
        '<p class="mn-note">مجانًا · بدون تسجيل · الصفحات اللي فتحتها بتشتغل حتى لو النت ضعف</p>' +
        '</div>';
      document.body.appendChild(sheet);
      sheet.addEventListener('click', function (e) {
        if (e.target === sheet || (e.target.classList && e.target.classList.contains('mn-x'))) {
          sheet.classList.remove('on');
        }
      });
    }
    sheet.classList.add('on');
  }

  function install() {
    if (deferred) {
      var p = deferred;
      deferred = null;
      try { p.prompt(); } catch (e) { openSheet(); }
      if (p.userChoice && p.userChoice.then) {
        p.userChoice.then(function (r) {
          if (r && r.outcome === 'accepted') hideBar();
        });
      }
      return;
    }
    openSheet();
  }

  function hideBar() {
    if (bar && bar.parentNode) bar.parentNode.removeChild(bar);
  }

  function buildBar() {
    style();
    bar = document.createElement('div');
    bar.id = 'mn-bar';
    bar.innerHTML =
      '<img src="/site/icons/icon-192.png" alt="ماتيجي نعرف">' +
      '<div class="mn-t"><b>ثبّت ماتيجي نعرف على موبايلك</b>' +
      '<span>أيقونة على الشاشة الرئيسية، تفتح بلمسة، وبدون متجر</span></div>' +
      '<button class="mn-go" type="button">تثبيت</button>' +
      '<button class="mn-x" type="button" aria-label="إغلاق">✕</button>';

    var nav = document.querySelector('.topnav') || document.querySelector('header');
    if (nav && nav.parentNode) {
      nav.parentNode.insertBefore(bar, nav.nextSibling);
    } else {
      document.body.insertBefore(bar, document.body.firstChild);
    }

    bar.querySelector('.mn-go').addEventListener('click', install);
    bar.querySelector('.mn-x').addEventListener('click', function () {
      hideBar();
      try { localStorage.setItem(DISMISS_KEY, String(Date.now())); } catch (e) {}
    });
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
  });
  window.addEventListener('appinstalled', hideBar);

  function init() {
    if (recentlyDismissed) return;
    buildBar();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
