/* ترحيل قسري v70: فحص تحديث فوري + إعادة تحميل مرة واحدة عند تغيّر المتحكم */
(function(){try{
  if(!('serviceWorker' in navigator))return;
  var hadController=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange',function(){
    if(!hadController)return;
    try{
      if(sessionStorage.getItem('mgn-sw-v71'))return;
      sessionStorage.setItem('mgn-sw-v71','1');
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
/* إصلاح وميض الشكل القديم: الثيم المحفوظ وv7.css قبل أول رسم */
(function(){try{var t=localStorage.getItem('mgn-theme-v7');document.documentElement.setAttribute('data-mgn-theme',(t==='ivory'||t==='bronze')?t:'emerald')}catch(e){document.documentElement.setAttribute('data-mgn-theme','emerald')}
if(!document.querySelector('link[href*="v7.css"]')){var l=document.createElement('link');l.rel='stylesheet';l.href='/site/v7.css?v=8';(document.head||document.documentElement).appendChild(l)}})();
/* Cloudflare Web Analytics — عدّاد زيارات الموقع (توكن قياس عام) */
(function(){try{if(/^\/site\/(meds|pregnancy|kanz|doc-scanner|privacy-shield|pdf-sign|arabic-dictation|arabic-text-cleaner|certificate-maker|video-trimmer|image-enhancer|barcode-labels|csv-cleaner|timetable-maker|finance-calculator|pdf-tools|id-photo|ocr|image-tools|remove-bg|cv-checker|debt|invoice|salary|qr)\.html$/.test(location.pathname)||/^\/site\/cv\//.test(location.pathname))return;if(document.querySelector('script[src*="cloudflareinsights.com/beacon"]'))return;var s=document.createElement('script');s.type='module';s.src='https://static.cloudflareinsights.com/beacon.min.js';s.setAttribute('data-cf-beacon','{"token": "77d28fb727dd4c6aaf0447bdf8125d7d"}');(document.head||document.documentElement).appendChild(s);}catch(e){}})();
/* ماتيجي نعرف — تبديل الوضع المظلم/النهاري.
   بيتحفظ في المتصفح، وأول زيارة بتمشي على إعداد الجهاز.
   الزر بيتحط في الشريط العلوي (صفحات الكروت) أو جنب زر المشاركة (الرئيسية)،
   مش عائم فوق المحتوى. */
(function () {
  var KEY = 'mbtheme:v1';
  var MOON = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.8 6.8 0 0 0 9.8 9.8z"/></svg>';
  var SUN = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4.1"/><path d="M12 2.6v2.1M12 19.3v2.1M2.6 12h2.1M19.3 12h2.1M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M18.7 5.3l-1.5 1.5M6.8 17.2l-1.5 1.5"/></svg>';

  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function initial() {
    var s = stored();
    if (s === 'dark' || s === 'light') return s;
    return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  }
  function apply(t) {
    document.documentElement.setAttribute('data-theme', t);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', t === 'dark' ? '#041f18' : '#082d24');
    var b = document.getElementById('mbThemeBtn');
    if (b) {
      b.innerHTML = t === 'dark' ? SUN : MOON;
      b.setAttribute('aria-label', t === 'dark' ? 'الوضع النهاري' : 'الوضع المظلم');
      b.setAttribute('title', t === 'dark' ? 'الوضع النهاري' : 'الوضع المظلم');
      b.setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
    }
  }
  /* ستايل حرج مضمّن: صفحات داخلية كتير ما بتحمّلش theme.css، فالزر كان بيقع
     في تدفق الصفحة تحت زر المشاركة. الستايل ده بيضمن مكانه في أي صفحة. */
  function criticalStyle() {
    if (document.getElementById('mbThemeCritical')) return;
    var st = document.createElement('style');
    st.id = 'mbThemeCritical';
    st.textContent =
      '#mbThemeBtn{width:36px;height:36px;flex:none;border-radius:50%;border:1px solid #d9c48f;background:#0b4a3acc;color:#f2c14e;display:grid;place-items:center;cursor:pointer;padding:0;z-index:9}' +
      '.hero{padding-top:58px!important}.hero .brand{padding-left:0!important}' +
      '.hero .share{position:absolute!important;top:-42px!important;left:0!important;width:36px!important;height:36px!important;z-index:9!important;background:#0b4a3acc!important}' +
      '#mbThemeBtn.mb-hero{position:absolute!important;top:-42px!important;left:44px!important}' +
      '.chead.mgn-has-theme{padding-top:62px!important}' +
      '#mbThemeBtn.mb-chead{position:absolute!important;top:12px!important;left:12px!important}' +
      '.chead .mgn-share{position:absolute!important;top:12px!important;left:56px!important;z-index:9!important}' +
      '@media(max-width:380px){.hero{padding-top:54px!important}.hero .share{top:-40px!important;width:34px!important;height:34px!important}#mbThemeBtn.mb-hero{top:-40px!important;left:42px!important;width:34px!important;height:34px!important}}';
    (document.head || document.documentElement).appendChild(st);
  }
  function mount() {
    criticalStyle();
    if (document.getElementById('mbThemeBtn')) return;
    var b = document.createElement('button');
    b.id = 'mbThemeBtn';
    b.type = 'button';
    var head = document.querySelector('.chead');
    var sb = document.querySelector('.mgn-sb2') || document.querySelector('.share');
    if (head) {
      b.className = 'mb-chead';
      head.classList.add('mgn-has-theme');
      head.appendChild(b);
    } else if (sb && sb.parentNode) {
      b.className = 'mb-hero';
      sb.parentNode.appendChild(b);
      /* الموضع من CSS فقط (صف واحد جنب زر المشاركة) — حساب الموضع بالجافاسكربت
         كان بيحط الزر تحت المشاركة لو التخطيط اتغيّر بعد القياس */
    } else {
      b.className = 'mb-fab';
      document.body.appendChild(b);
    }
    b.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(KEY, next); } catch (e) {}
      apply(next);
    });
    apply(document.documentElement.getAttribute('data-theme') || initial());
  }
  apply(initial());
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();

/* قراءة سهلة ونت خفيف — خط أكبر وتباين أعلى وحركة أقل، محفوظ على الجهاز.
   يعمل فوق الوضع المظلم ولا يلغيه، ولا يخفي أي محتوى أو مصدر. */
(function () {
  var KEY = 'mgn-easy-v1';
  function on() { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }
  function style() {
    if (document.getElementById('mbEasyStyle')) return;
    var st = document.createElement('style');
    st.id = 'mbEasyStyle';
    st.textContent =
      '#mbEasyBtn{width:36px;height:36px;flex:none;border-radius:50%;border:1px solid #d9c48f;background:#0b4a3acc;color:#f2c14e;display:grid;place-items:center;cursor:pointer;padding:0;z-index:9;font:800 13px Cairo,Tahoma,sans-serif}' +
      '#mbEasyBtn.mb-chead{position:absolute!important;top:12px!important;right:12px!important}' +
      '#mbEasyBtn.mb-hero{position:absolute!important;top:-42px!important;left:88px!important}' +
      '@media(max-width:380px){#mbEasyBtn.mb-hero{top:-40px!important;left:84px!important;width:34px!important;height:34px!important}}' +
      'html.mgn-easy{font-size:118%}' +
      'html.mgn-easy body{line-height:1.95}' +
      'html.mgn-easy *{animation:none!important;transition:none!important}' +
      'html.mgn-easy img{filter:none}' +
      'html.mgn-easy a{text-decoration-thickness:2px}';
    (document.head || document.documentElement).appendChild(st);
  }
  function apply(v) {
    document.documentElement.classList.toggle('mgn-easy', v);
    var b = document.getElementById('mbEasyBtn');
    if (b) {
      b.setAttribute('aria-pressed', v ? 'true' : 'false');
      b.setAttribute('aria-label', v ? 'إيقاف القراءة السهلة' : 'قراءة سهلة ونت خفيف');
      b.setAttribute('title', v ? 'إيقاف القراءة السهلة' : 'قراءة سهلة ونت خفيف');
    }
    if (v) {
      /* نت خفيف: تأجيل الصور غير المحمّلة بعد */
      try {
        document.querySelectorAll('img:not([loading])').forEach(function (im) {
          if (!im.complete) im.setAttribute('loading', 'lazy');
        });
      } catch (e) {}
    }
  }
  function mount() {
    style();
    if (document.getElementById('mbEasyBtn') || !document.body) return;
    var b = document.createElement('button');
    b.id = 'mbEasyBtn'; b.type = 'button'; b.textContent = 'Aa';
    var head = document.querySelector('.chead');
    var sb = document.querySelector('.mgn-sb2') || document.querySelector('.share');
    if (head) { b.className = 'mb-chead'; head.appendChild(b); }
    else if (sb && sb.parentNode) { b.className = 'mb-hero'; sb.parentNode.appendChild(b); }
    else return; /* بلا ترويسة مناسبة لا نزحم الصفحة بزر عائم */
    b.addEventListener('click', function () {
      var v = !on();
      try { localStorage.setItem(KEY, v ? '1' : '0'); } catch (e) {}
      apply(v);
    });
    apply(on());
  }
  style(); apply(on());
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
