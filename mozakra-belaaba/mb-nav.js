/* مذاكرة بلعبة — شريط سفلي موحّد لكل الصفحات (ملف واحد، مسار مطلق)
   - بيحقن الشريط مرة واحدة، بنفس عيلة هوية المرحلة ١ (كريمي/ذهبي/تيل).
   - بيضيف مساحة تحت الصفحة بحجم الشريط عشان مايغطّي آخر عنصر.
   - لو الطالب وسط سؤال/امتحان لسه مجاوبش، أي خروج من الشريط بيسأله الأول.
   - مفيش أي قراءة أو كتابة في localStorage. */
(function () {
  if (window.__mbNav) return;
  window.__mbNav = 1;
  /* الشريط الموحّد: نفس الأقسام الستة الرئيسية في كل صفحات الموقع (صور مرجعية) */
  var ITEMS = [
    { t: "القرآن والأذكار", href: "/site/cards/quran.html", ic: '<path d="M12 5.5C10.4 4.2 8.2 3.8 4.5 3.8v14.4c3.7 0 5.9.4 7.5 1.7 1.6-1.3 3.8-1.7 7.5-1.7V3.8c-3.7 0-5.9.4-7.5 1.7z"/><path d="M12 5.5v14.4"/><path d="M16.8 7.2a2.6 2.6 0 1 0 1.8 4.4 3.4 3.4 0 0 1-1.8-4.4z" fill="currentColor" stroke="none"/>' },
    { t: "المذاكرة", href: "/site/cards/study.html", on: 1, ic: '<path d="M2.5 9.5L12 5l9.5 4.5L12 14z"/><path d="M6.5 11.5v4.2c0 1.7 2.5 3 5.5 3s5.5-1.3 5.5-3v-4.2"/><path d="M21.5 9.5V15"/>' },
    { t: "الألعاب", href: "/site/cards/games.html", ic: '<path d="M7.5 7h9a5 5 0 0 1 5 5v1.5a3.5 3.5 0 0 1-6.2 2.2L14 14.3H10l-1.3 1.4A3.5 3.5 0 0 1 2.5 13.5V12a5 5 0 0 1 5-5z"/><path d="M7 10v4M5 12h4"/><circle cx="16" cy="10.5" r=".9" fill="currentColor" stroke="none"/><circle cx="18.2" cy="12.7" r=".9" fill="currentColor" stroke="none"/>' },
    { t: "الأدوات", href: "/site/cards/tools.html", ic: '<path d="M14.7 6.3a4.2 4.2 0 0 0-5.6 5.6L3 18l3 3 6.1-6.1a4.2 4.2 0 0 0 5.6-5.6l-2.8 2.8-2.4-.7-.7-2.4z"/>' },
    { t: "الحلقات", href: "/site/cards/episodes.html", ic: '<path d="M5 20V10a7 7 0 0 1 14 0v10"/><path d="M3.5 20h17"/><path d="M10 9.8l5 2.9-5 2.9z" fill="currentColor" stroke="none"/>' },
    { t: "الحكايات", href: "/site/cards/stories.html", ic: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/><path d="M15.5 7.5l.9 1.9 2.1.3-1.5 1.5.4 2.1-1.9-1-1.9 1 .4-2.1-1.5-1.5 2.1-.3z" fill="currentColor" stroke="none"/>' }
  ];
  var CSS = ''
    + '.mb-bottomnav{position:fixed;left:50%;transform:translateX(-50%);bottom:10px;width:min(640px,96vw);'
    + 'background:#FDF8EC;border:2px solid #C09848;border-radius:22px;box-shadow:0 12px 30px #8a6d2f33;'
    + 'display:flex;justify-content:space-around;align-items:stretch;padding:5px 6px;height:74px;z-index:2147483000;box-sizing:border-box;'
    + 'font-family:Cairo,system-ui,sans-serif;direction:rtl}'
    + '.mb-bottomnav a{background:none;border:0;color:#3d5a54;font-weight:800;font-size:10px;text-decoration:none;'
    + 'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;flex:1 1 0;min-width:0;min-height:0;'
    + 'padding:4px 2px;border-radius:14px;line-height:1.05;box-sizing:border-box}'
    + '.mb-bottomnav a .mbic{display:flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:50%;background:#065D69;color:#f2c14e;border:1.5px solid #d9a441}'+'.mb-bottomnav a.on{background:#065D69;color:#fdf6e0}'+'.mb-bottomnav a.on .mbic{background:#f2c14e;color:#065D69}'
    + '.mb-bottomnav a svg{width:20px;height:20px;flex:none}'
    + '.mb-bottomnav a.on{background:#F1E7CC;color:#065D69}'
    + '@media(max-width:400px){.mb-bottomnav a{font-size:9px;padding-inline:0}.mb-bottomnav a .mbic{width:29px;height:29px}.mb-bottomnav a svg{width:18px;height:18px}}'
    + 'body{padding-bottom:calc(64px + 40px + env(safe-area-inset-bottom,0px))!important}';
  function quizOpen() {
    try {
      var opts = document.querySelectorAll("#opts button, .opts .opt, .opt");
      if (!opts.length) return false;
      var fb = document.querySelector("#feedback, .fb, .pa");
      var answered = fb && (fb.textContent || "").trim().length > 0;
      var marked = false;
      for (var i = 0; i < opts.length; i++) if (/(^| )(ok|bad|no|sel)( |$)/.test(opts[i].className || "")) marked = true;
      return !answered && !marked;
    } catch (e) { return false; }
  }
  function build() {
    if (document.querySelector(".mb-bottomnav")) return;
    var st = document.createElement("style");
    st.textContent = CSS;
    document.head.appendChild(st);
    var nav = document.createElement("nav");
    nav.className = "mb-bottomnav";
    nav.setAttribute("aria-label", "تنقّل سريع");
    var here = location.pathname;
    ITEMS.forEach(function (it) {
      var a = document.createElement("a");
      a.href = it.href;
      var isOn = it.href !== "/site/" && here.indexOf(it.href) === 0;
      if (isOn) { a.className = "on"; a.setAttribute("aria-current", "page"); }
      else if (it.on && here.indexOf("/mozakra-belaaba/") === 0 && !document.querySelector(".mb-bottomnav a.on")) a.className = "on";
      a.innerHTML = '<span class="mbic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" '
        + 'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + it.ic + "</svg></span>" + it.t;
      a.addEventListener("click", function (ev) {
        if (quizOpen() && !window.confirm("متأكد؟ لو خرجت من هنا إجاباتك في السؤال الحالي هتضيع.")) {
          ev.preventDefault();
          ev.stopPropagation();
        }
      }, true);
      nav.appendChild(a);
    });
    document.body.appendChild(nav);
    /* أي زر مثبّت تحت الصفحة (position:fixed قريب من القاع) بيترفع فوق الشريط عشان مايتغطاش */
    function liftFixed() {
      try {
        var all = document.body.getElementsByTagName("*");
        for (var i = 0; i < all.length; i++) {
          var e = all[i];
          if (e === nav || nav.contains(e)) continue;
          var cs = getComputedStyle(e);
          if (cs.position !== "fixed") continue;
          var q = e.getBoundingClientRect();
          if (q.height < 24 || q.height > innerHeight * 0.5) continue;
          if (q.bottom < innerHeight - 96 || q.bottom > innerHeight + 4) continue;
          var b = parseFloat(cs.bottom);
          if (isNaN(b)) b = 0;
          if (e.getAttribute("data-mb-lifted")) continue;
          e.setAttribute("data-mb-lifted", "1");
          e.style.setProperty("bottom", Math.round(b + 84) + "px", "important");
        }
      } catch (err) {}
    }
    setTimeout(liftFixed, 500);
    setTimeout(liftFixed, 1500);
  }
  /* شخصية رحلة الأزهري حسب العمر + شكل الرحلة في كل صفحة مادة */
  try { var js = document.createElement("script"); js.src = "/site/journey-subjects.js?v=3"; js.defer = true; document.head.appendChild(js); } catch (e) {}
  function backBtn() {
    if (document.querySelector(".back,.mgn-back,.js-back")) return;
    var b = document.createElement("button"); b.className = "js-back"; b.type = "button";
    b.setAttribute("aria-label", "رجوع");
    b.textContent = "→ رجوع";
    b.style.cssText = "position:fixed;top:calc(10px + env(safe-area-inset-top,0px));inset-inline-start:10px;z-index:2147483001;background:#fffaf0;color:#065d69;border:1.5px solid #d9c48f;border-radius:999px;padding:7px 13px;font-family:Cairo,system-ui,sans-serif;font-size:13px;font-weight:900;cursor:pointer;box-shadow:0 8px 20px rgba(4,63,73,.22)";
    b.addEventListener("click", function () { if (history.length > 1) history.back(); else location.href = "/site/cards/study.html"; });
    document.body.appendChild(b);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { build(); backBtn(); });
  else { build(); backBtn(); }
})();

/* أمان/وصولية (تدقيق٢): noopener لكل target=_blank + alt/title احتياطيان */
(function(){try{
  function run(){
    document.querySelectorAll('a[target="_blank"]').forEach(function(a){
      var rel=(a.getAttribute('rel')||'').split(/\s+/).filter(Boolean);
      ['noopener','noreferrer'].forEach(function(t){if(rel.indexOf(t)<0)rel.push(t);});
      a.setAttribute('rel',rel.join(' '));
    });
    document.querySelectorAll('img:not([alt])').forEach(function(im){im.setAttribute('alt',im.getAttribute('title')||'');});
    document.querySelectorAll('iframe:not([title])').forEach(function(fr){fr.setAttribute('title','محتوى مضمّن');});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
}catch(e){}})();
