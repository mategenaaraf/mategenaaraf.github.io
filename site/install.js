/* ترحيل قسري v70: فحص تحديث فوري + إعادة تحميل مرة واحدة عند تغيّر المتحكم */
(function(){try{
  if(!('serviceWorker' in navigator))return;
  var hadController=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange',function(){
    if(!hadController)return;
    try{
      if(sessionStorage.getItem('mgn-sw-v70'))return;
      sessionStorage.setItem('mgn-sw-v70','1');
    }catch(e){}
    location.reload();
  });
  navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).then(function(r){
    try{r.update()}catch(e){}
    document.addEventListener('visibilitychange',function(){
      if(document.visibilityState==='visible'){try{r.update()}catch(e){}}
    });
  }).catch(function(){});
}catch(e){}})();
/* ماتيجي نعرف — زر تثبيت واضح على الموبايل (ملف مستقل، من غير أي مكتبات)
   الاستخدام في أي صفحة، سطر واحد قبل </body>:
     <script src="/site/install.js" defer data-app="ماتيجي نعرف"></script>
   ومكان الزر اختياري: <div data-mn-install></div>
   اللي بيعمله:
   1) بيضمن إن فيه manifest وservice worker — دول شرط إن كروم يعرض التثبيت.
      لو الصفحة فيها manifest خاص بيها (زي صلة الرحم والسيرة الذاتية) بيسيبه، وإلا بيضيف manifest الموقع.
   2) بيمسك beforeinstallprompt ويستخدمه في الزر.
   3) بيحط زر ظاهر في مسار الصفحة نفسه (مش عايم فوق المحتوى ومش بيغطي حاجة).
   4) آيفون ومتصفحات التطبيقات (واتساب/فيسبوك): بيشرح الخطوات — مشاركة ← إضافة إلى الشاشة الرئيسية.
   5) بيختفي بعد التثبيت، ولو التطبيق مفتوح standalone مش بيظهر أصلاً.
   نسخة 1 — 2026-12-07 */
(function () {
  'use strict';
  if (window.MNInstall) return;

  var cs = document.currentScript;
  if (!cs) {
    var tags = document.getElementsByTagName('script');
    for (var i = tags.length - 1; i >= 0; i--) {
      if (/install\.js/.test(tags[i].src || '')) { cs = tags[i]; break; }
    }
  }
  var APP = (cs && cs.getAttribute('data-app')) || 'ماتيجي نعرف';
  var TOOL_ONLY = !!(cs && cs.getAttribute('data-standalone') === 'tool');

  var INSTALLED_KEY = 'mn-installed-at';
  var INSTALLED_TTL = 30 * 24 * 3600 * 1000;

  var deferred = null;
  var card = null;
  var sheet = null;

  function isStandalone() {
    try {
      var mq = window.matchMedia;
      if (mq && (mq('(display-mode: standalone)').matches ||
                 mq('(display-mode: fullscreen)').matches ||
                 mq('(display-mode: minimal-ui)').matches)) return true;
    } catch (e) {}
    return window.navigator.standalone === true;
  }

  function installedBefore() {
    try {
      var t = parseInt(localStorage.getItem(INSTALLED_KEY) || '0', 10) || 0;
      return t > 0 && (Date.now() - t) < INSTALLED_TTL;
    } catch (e) { return false; }
  }

  function markInstalled() {
    try { localStorage.setItem(INSTALLED_KEY, String(Date.now())); } catch (e) {}
    /* يفضل ظاهرًا حتى بعد التثبيت بطلب مستر أحمد */
    if (sheet) sheet.classList.remove('on');
  }

  var UA = navigator.userAgent || '';
  function isIOS() {
    return /iPad|iPhone|iPod/.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }
  function isInApp() {
    return /FBAN|FBAV|FB_IAB|Instagram|WhatsApp|Twitter|Line\/|TikTok|Snapchat|Pinterest/i.test(UA);
  }
  function isAndroid() { return /Android/i.test(UA); }

  /* ---------- 1) شروط التثبيت ---------- */
  function ensureManifest() {
    if (document.querySelector('link[rel="manifest"]')) return;
    var l = document.createElement('link');
    l.rel = 'manifest';
    l.href = '/site/manifest.webmanifest?v=70';
    document.head.appendChild(l);
  }
  function ensureAppleIcon() {
    if (document.querySelector('link[rel="apple-touch-icon"]')) return;
    var l = document.createElement('link');
    l.rel = 'apple-touch-icon';
    l.href = '/site/icons/apple-touch-icon.png';
    document.head.appendChild(l);
  }
  function ensureSW() {
    if (!('serviceWorker' in navigator)) return;
    try { navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).then(function (r) { try { r.update(); } catch (e) {} }).catch(function () {}); } catch (e) {}
  }

  /* ---------- 2) الشكل ---------- */
  var CSS = '' +
    '#mnib{margin:12px 0 4px;direction:rtl;font-family:Cairo,"Noto Sans Arabic",system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif}' +
    '#mnib button{display:flex;align-items:center;gap:11px;width:100%;text-align:right;cursor:pointer;box-sizing:border-box;' +
    'background:linear-gradient(180deg,#f7d478,#efb93f);color:#0b3d2e;border:1px solid #c9962e;border-radius:16px;' +
    'padding:10px 13px;min-height:58px;box-shadow:0 8px 20px rgba(8,45,36,.16);font-family:inherit}' +
    '#mnib button:active{transform:scale(.995)}' +
    '#mnib .mnib-ic{width:38px;height:38px;border-radius:12px;background:#0b3d2e;color:#f2c14e;display:flex;align-items:center;justify-content:center;flex:none}' +
    '#mnib .mnib-tx{flex:1;min-width:0}' +
    '#mnib b{display:block;font-size:14.5px;font-weight:800;line-height:1.45;color:#0b3d2e}' +
    '#mnib small{display:block;font-size:11.5px;font-weight:700;line-height:1.5;color:#2c5138;margin-top:1px}' +
    '#mnib .mnib-arw{flex:none;width:26px;height:26px;border-radius:50%;background:rgba(11,61,46,.12);display:flex;align-items:center;justify-content:center;color:#0b3d2e}' +
    '#mnib-wrap{position:fixed;inset:0;z-index:99998;display:none;align-items:flex-end;justify-content:center;background:rgba(6,26,21,.55);direction:rtl}' +
    '#mnib-wrap.on{display:flex}' +
    '#mnib-card{background:#f7f0e4;color:#16302a;width:100%;max-width:430px;border-radius:22px 22px 0 0;padding:20px 20px 26px;' +
    'font-family:Cairo,"Noto Sans Arabic",system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;box-shadow:0 -10px 40px rgba(0,0,0,.25);' +
    'max-height:86vh;overflow:auto;position:relative;box-sizing:border-box}' +
    '#mnib-card h3{margin:0 0 6px;font-size:19px;color:#0d4a3a}' +
    '#mnib-card p{margin:0 0 12px;font-size:14px;line-height:1.85;color:#4a5a53}' +
    '#mnib-card ol{margin:0 0 12px;padding-inline-start:22px;font-size:15px;line-height:2}' +
    '#mnib-card .mnib-x{position:absolute;top:14px;left:16px;border:0;background:#e6ddc9;color:#0d4a3a;width:32px;height:32px;border-radius:50%;font-size:18px;font-weight:800;cursor:pointer;line-height:1}' +
    '#mnib-card .mnib-open{display:block;text-align:center;background:#0d4a3a;color:#fff;text-decoration:none;font-weight:800;font-size:16px;padding:14px 18px;border-radius:999px;margin:6px 0 10px}' +
    '#mnib-card .mnib-note{font-size:12.5px;color:#7a6a45;border-top:1px solid #e6ddc9;padding-top:10px;margin:0}' +
    '@media(min-width:520px){#mnib-card{border-radius:22px;margin-bottom:24px}}' +
    '@media print{#mnib,#mnib-wrap{display:none!important}}';

  function style() {
    if (document.getElementById('mnib-style')) return;
    var s = document.createElement('style');
    s.id = 'mnib-style';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  var ICON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v11"/><path d="M8 10l4 4 4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>';
  var ARROW = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';

  function subText() {
    if (deferred) return 'بلمسة واحدة من الشاشة الرئيسية — من غير متجر';
    if (isIOS()) return 'مشاركة ← إضافة إلى الشاشة الرئيسية';
    if (isInApp()) return 'افتحها في كروم الأول وخطوة واحدة وتتثبت';
    if (isAndroid()) return 'من قائمة كروم: تثبيت التطبيق';
    return 'من شريط العنوان: أيقونة التثبيت';
  }

  function paint() {
    if (!card) return;
    var sub = card.querySelector('#mnib-sub');
    if (sub) sub.textContent = subText();
  }

  function place(el) {
    var slot = document.querySelector('[data-mn-install]');
    if (slot) { slot.appendChild(el); return; }
    var main = document.querySelector('main');
    if (main) { main.insertBefore(el, main.firstChild); return; }
    var head = document.querySelector('header');
    if (head && head.parentNode) { head.parentNode.insertBefore(el, head.nextSibling); return; }
    document.body.insertBefore(el, document.body.firstChild);
  }

  function build() {
    if (card) return;
    var existing=document.getElementById('mnib');
    if(existing){card=existing;style();var eb=card.querySelector('#mnib-btn');if(eb)eb.addEventListener('click',act);paint();return;}
    style();
    card = document.createElement('div');
    card.id = 'mnib';
    card.innerHTML =
      '<button type="button" id="mnib-btn">' +
        '<span class="mnib-ic">' + ICON + '</span>' +
        '<span class="mnib-tx"><b>ثبّت ' + APP + ' على موبايلك</b><small id="mnib-sub">' + subText() + '</small></span>' +
        '<span class="mnib-arw">' + ARROW + '</span>' +
      '</button>';
    place(card);
    var btn = card.querySelector('#mnib-btn');
    if (btn) btn.addEventListener('click', act);
  }

  /* ---------- 3) خطوات التثبيت ---------- */
  function stepsHtml() {
    if (isInApp()) {
      return '<p><b>انت فاتح الصفحة من جوّه تطبيق تاني، والتثبيت مش بيشتغل من جوه التطبيقات دي.</b></p>' +
        '<ol><li>اضغط زرار <b>⋯</b> أو زرار المشاركة فوق.</li>' +
        '<li>اختار <b>فتح في المتصفح</b> أو <b>فتح في كروم</b>.</li>' +
        '<li>من المتصفح اضغط الزر ده تاني، أو من قائمة كروم اختار <b>تثبيت التطبيق</b>.</li></ol>';
    }
    if (isIOS()) {
      return '<p>على الآيفون التثبيت بيتعمل من سفاري في خطوتين:</p>' +
        '<ol><li>اضغط زرار المشاركة <b>المربع اللي فوقه سهم</b> تحت في سفاري.</li>' +
        '<li>اختار <b>إضافة إلى الشاشة الرئيسية</b>.</li>' +
        '<li>اضغط <b>إضافة</b> فوق.</li></ol>';
    }
    if (isAndroid()) {
      return '<p>على أندرويد من متصفح كروم:</p>' +
        '<ol><li>اضغط <b>النقط الثلاث</b> فوق على اليمين.</li>' +
        '<li>اختار <b>تثبيت التطبيق</b> أو <b>إضافة إلى الشاشة الرئيسية</b>.</li>' +
        '<li>اضغط <b>تثبيت</b>.</li></ol>';
    }
    return '<p>من المتصفح على الكمبيوتر:</p>' +
      '<ol><li>دوس على أيقونة التثبيت <b>⊕</b> في شريط العنوان.</li>' +
      '<li>اضغط <b>تثبيت</b>.</li></ol>';
  }

  function openBrowserHref() {
    var u = location.href;
    if (isAndroid()) {
      return 'intent://' + u.replace(/^https?:\/\//, '') +
        '#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=' +
        encodeURIComponent(u) + ';end';
    }
    return u;
  }

  function openSheet() {
    style();
    if (!sheet) {
      sheet = document.createElement('div');
      sheet.id = 'mnib-wrap';
      sheet.innerHTML =
        '<div id="mnib-card">' +
          '<button class="mnib-x" type="button" id="mnib-x" aria-label="إغلاق">✕</button>' +
          '<h3 id="mnib-title"></h3>' +
          '<div id="mnib-steps"></div>' +
          (isInApp() ? '<a class="mnib-open" id="mnib-open" href="#">افتح في المتصفح وثبّت</a>' : '') +
          '<p class="mnib-note">مجانًا · من غير تسجيل · بياناتك على جهازك</p>' +
        '</div>';
      document.body.appendChild(sheet);
      sheet.addEventListener('click', function (e) {
        if (e.target === sheet || (e.target && e.target.id === 'mnib-x')) sheet.classList.remove('on');
      });
      var op = sheet.querySelector('#mnib-open');
      if (op) op.setAttribute('href', openBrowserHref());
    }
    sheet.querySelector('#mnib-title').textContent = 'ثبّت ' + APP + ' على موبايلك';
    sheet.querySelector('#mnib-steps').innerHTML = stepsHtml();
    sheet.classList.add('on');
  }

  /* ---------- 4) التثبيت ---------- */
  function act() {
    if (deferred) {
      var p = deferred;
      deferred = null;
      try { p.prompt(); } catch (e) { paint(); openSheet(); return; }
      if (p.userChoice && p.userChoice.then) {
        p.userChoice.then(function (r) {
          if (r && r.outcome === 'accepted') markInstalled();
          else paint();
        }).catch(function () {});
      }
      paint();
      return;
    }
    openSheet();
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    paint();
  });
  window.addEventListener('appinstalled', function () { markInstalled(); });

  /* ---------- 5) جوه التطبيق المثبت: الأداة تفتح لوحدها من غير شريط الموقع ---------- */
  function tidyTool() {
    if (!TOOL_ONLY || !isStandalone()) return;
    var st = document.createElement('style');
    st.textContent = '.mgn-bar{display:none!important}';
    document.head.appendChild(st);
    var fix = function () {
      var b = document.querySelector('.mgn-bar');
      if (b) b.style.display = 'none';
      if (document.body && document.body.style.paddingTop) document.body.style.paddingTop = '0px';
    };
    fix();
    try {
      var mo = new MutationObserver(fix);
      mo.observe(document.documentElement, { childList: true, subtree: true });
      setTimeout(function () { try { mo.disconnect(); } catch (e) {} }, 5000);
    } catch (e) {}
  }

  window.MNInstall = {
    prompt: act,
    showSteps: openSheet,
    isStandalone: isStandalone,
    appName: APP,
    hide: function () { /* يفضل ظاهرًا حتى بعد التثبيت بطلب مستر أحمد */ }
  };

  ensureManifest();
  ensureAppleIcon();
  ensureSW();

  function start() {
    tidyTool();
    /* يظهر دائمًا حتى داخل التطبيق المثبت بطلب مستر أحمد */
    build();
  }
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
})();
