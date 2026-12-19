/* ترحيل قسري v70: فحص تحديث فوري + إعادة تحميل مرة واحدة عند تغيّر المتحكم */
(function(){try{
  if(!('serviceWorker' in navigator))return;
  var hadController=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange',function(){
    if(!hadController)return;
    try{
      if(sessionStorage.getItem('mgn-sw-v80'))return;
      sessionStorage.setItem('mgn-sw-v80','1');
    }catch(e){}
    location.reload();
  });
  navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).then(function(r){
    function kick(){try{r.update()}catch(e){}
      try{if(r.waiting)r.waiting.postMessage({type:'SKIP_WAITING'})}catch(e){}}
    kick();
    try{r.addEventListener('updatefound',function(){
      var w=r.installing;if(!w)return;
      w.addEventListener('statechange',function(){
        if(w.state==='installed'&&navigator.serviceWorker.controller){
          try{w.postMessage({type:'SKIP_WAITING'})}catch(e){}
        }});
    })}catch(e){}
    document.addEventListener('visibilitychange',function(){
      if(document.visibilityState==='visible')kick();
    });
    window.addEventListener('pageshow',kick);
    setInterval(function(){if(document.visibilityState==='visible')kick()},60000);
  }).catch(function(){});
}catch(e){}})();
/* ماتيجي نعرف — شريط تثبيت الموقع على الموبايل + تسجيل الـservice worker
   نسخة 2: الشريط فوق الصفحة أول ما تفتح، وبيوضح الخطوات لو المتصفح مش بيدعم التثبيت
   (متصفحات التطبيقات زي فيسبوك وواتساب، أو آيفون). ملف مستقل بدون أي مكتبات. */
(function () {
  'use strict';

  // 1) تسجيل الـservice worker (تثبيت + فتح بدون نت)
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).then(function(r){try{r.update()}catch(e){}}).catch(function () {});
    });
  }

  var standalone =
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
    window.navigator.standalone === true;
  if(navigator.storage&&navigator.storage.persist){navigator.storage.persist().catch(function(){});} if(standalone)return;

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
    '#mn-bar{position:fixed;left:10px;bottom:calc(62px + env(safe-area-inset-bottom,0px));z-index:9997;' +
    'display:flex;align-items:center;gap:2px;background:#065f46;color:#fff;border-radius:999px;' +
    'box-shadow:0 4px 14px #0004;font-family:inherit;direction:rtl;' +
    'max-width:calc(100vw - 28px);box-sizing:border-box}' +
    '#mn-bar .mn-go{background:transparent;border:0;color:#fff;font-weight:800;font-size:.88rem;' +
    'min-height:44px;line-height:44px;padding:0 4px 0 14px;white-space:nowrap;cursor:pointer;' +
    'font-family:inherit;display:flex;align-items:center;gap:6px}' +
    '#mn-bar .mn-go svg{width:18px;height:18px;flex:0 0 auto}' +
    '#mn-bar .mn-x{background:transparent;border:0;color:#d1fae5;font-size:1.3rem;min-width:44px;' +
    'min-height:44px;cursor:pointer;border-radius:999px;padding:0;line-height:1;font-family:inherit}' +
    '#mn-bar .mn-go:active,#mn-bar .mn-x:active{transform:scale(.97)}' +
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
    '#mn-card .mn-open{display:block;text-align:center;background:#0d4a3a;color:#fff;text-decoration:none;' +
    'font-weight:800;font-size:16px;padding:15px 18px;border-radius:999px;margin:4px 0 12px}' +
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
        '<li>من المتصفح اضغط <b>تثبيت</b> تاني، وهتلاقي كبسولة «ثبّت ماتيجي نعرف» تحت على الشمال.</li>' +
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


  function openInBrowserHref() {
    var u = 'https://mategenaaraf.github.io/site/';
    if (isAndroid) {
      return 'intent://mategenaaraf.github.io/site/#Intent;scheme=https;package=com.android.chrome;' +
        'S.browser_fallback_url=' + encodeURIComponent(u) + ';end';
    }
    return 'x-safari-' + u;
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
        (inApp ? '<a class="mn-open" href="' + openInBrowserHref() + '">افتح في المتصفح وثبّت</a>' : '') +
        '<p class="mn-note">مجانًا · بدون تسجيل · <a href="/site/offline.html">حمّل حزم المذاكرة والألعاب والأدوات للعمل دون إنترنت</a></p>' +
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
      '<button class="mn-go" type="button">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="#d1fae5" stroke-width="2.4" stroke-linecap="round" ' +
      'stroke-linejoin="round"><path d="M12 3v11"/><path d="M8 10l4 4 4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>' +
      '<span>ثبّت ماتيجي نعرف</span></button>' +
      '<button class="mn-x" type="button" aria-label="إغلاق">✕</button>';

    document.body.appendChild(bar);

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
