/* مذاكرة بلعبة — شريط سفلي موحّد لكل الصفحات (ملف واحد، مسار مطلق)
   - بيحقن الشريط مرة واحدة، بنفس عيلة هوية المرحلة ١ (كريمي/ذهبي/تيل).
   - بيضيف مساحة تحت الصفحة بحجم الشريط عشان مايغطّي آخر عنصر.
   - لو الطالب وسط سؤال/امتحان لسه مجاوبش، أي خروج من الشريط بيسأله الأول.
   - مفيش أي قراءة أو كتابة في localStorage. */
(function () {
  if (window.__mbNav) return;
  window.__mbNav = 1;
  var ITEMS = [
    { t: "الرئيسية", href: "/site/", ic: '<path d="M4 11l8-7 8 7"/><path d="M6.5 10v9h11v-9"/>' },
    { t: "التعلم", href: "/mozakra-belaaba/", on: 1, ic: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v16.5H6.5A2.5 2.5 0 0 0 4 22z"/><path d="M4 5.5v16.5"/>' },
    { t: "الأنشطة", href: "/site/cards/games.html", ic: '<path d="M4 9h16v9a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z"/><path d="M8 3v4M16 3v4M9 14h6"/>' },
    { t: "الكتب", href: "/site/cards/books.html", ic: '<path d="M3.6 4.6v13.2c4.5 0 6.5.4 8 1.9 1.5-1.5 3.5-1.9 8-1.9V4.6c-4.5 0-6.5.4-8 1.9z"/><path d="M12 6.5v13.2"/>' },
    { t: "الأدوات", href: "/site/cards/tools.html", ic: '<path d="M14.5 6.5a4 4 0 1 0 3 6.6l3 3-2.4 2.4-3-3a4 4 0 0 1-6.6-3z"/><path d="M9 9l-5 5 3 3 5-5"/>' }
  ];
  var CSS = ''
    + '.mb-bottomnav{position:fixed;left:50%;transform:translateX(-50%);bottom:10px;width:min(520px,94vw);'
    + 'background:#FDF8EC;border:2px solid #C09848;border-radius:22px;box-shadow:0 12px 30px #8a6d2f33;'
    + 'display:flex;justify-content:space-around;align-items:stretch;padding:5px 6px;height:66px;z-index:2147483000;box-sizing:border-box;'
    + 'font-family:Cairo,system-ui,sans-serif;direction:rtl}'
    + '.mb-bottomnav a{background:none;border:0;color:#3d5a54;font-weight:800;font-size:13px;text-decoration:none;'
    + 'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;flex:1 1 0;min-width:0;min-height:0;'
    + 'padding:4px 2px;border-radius:14px;line-height:1.05;box-sizing:border-box}'
    + '.mb-bottomnav a .mbic{display:flex;align-items:center;justify-content:center;height:24px;color:#065D69}'
    + '.mb-bottomnav a svg{width:24px;height:24px;flex:none}'
    + '.mb-bottomnav a.on{background:#F1E7CC;color:#065D69}'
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
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
