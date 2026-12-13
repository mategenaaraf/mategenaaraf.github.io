/* ماتيجي نعرف — طبقة نص الرحلة (مشتركة)
   توحيد الأرقام العربي-هندي ومنع انفصال علامة الترقيم عن الرقم في نص السؤال والشرح.
   تُربط بعد باقي السكربتات: <script src="/site/journey-text.js" defer></script> */
(function () {
  if (window.__jt) return; window.__jt = 1;
  var AR = "٠١٢٣٤٥٦٧٨٩";
  function conv(s) { return s.replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  /* صيغة واحدة للأرقام: فاصل الآلاف العربي ٬ للأعداد من ٥ خانات وأكثر،
     والأعداد ذات ٤ خانات تفضل زي ما هي (السنوات وأرقام الصفحات). */
  function grp(d) {
    if (d.length < 5) return d;
    var out = "";
    for (var i = d.length; i > 0; i -= 3) {
      var st = Math.max(0, i - 3);
      out = d.slice(st, i) + (out ? "\u066C" + out : "");
    }
    return out;
  }
  function group(s) {
    return s.replace(/[0-9\u0660-\u0669][0-9\u0660-\u0669,٬]*/g, function (m) {
      return grp(m.replace(/[,٬]/g, "").replace(/[0-9]/g, function (d) { return AR[+d]; }));
    });
  }
  function process(el) {
    if (!el || el.nodeType !== 1) return;
    if (el.getAttribute("data-jt") === "1") return;
    el.setAttribute("data-jt", "1");
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode; if (!p) return 2;
        var tag = p.nodeName.toUpperCase();
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "SVG") return 2;
        if (p.closest && p.closest("svg")) return 2;
        if (p.classList && p.classList.contains("arb")) return 2;
        return n.nodeValue && /[0-9\u0660-\u0669]/.test(n.nodeValue) ? 1 : 2;
      }
    });
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (t) {
      var s = t.nodeValue, out = "", i = 0;
      var re = /([0-9\u0660-\u0669][0-9\u0660-\u0669.,٬]*)([.!؟]?)/g, m;
      while ((m = re.exec(s))) {
        out += group(conv(s.slice(i, m.index)));
        out += '<bdi class="jt-nb" dir="ltr">' + group(conv(m[1])) + (m[2] || "") + "</bdi>";
        i = m.index + m[0].length;
      }
      out += group(conv(s.slice(i)));
      if (out !== conv(s)) {
        var sp = document.createElement("span");
        sp.className = "jt-wrap";
        sp.innerHTML = out;
        t.parentNode.replaceChild(sp, t);
      } else if (s !== group(conv(s))) {
        t.nodeValue = group(conv(s));
      }
    });
  }
  function run() {
    var app = document.getElementById("app") || document.body;
    process(app.querySelector(".qcard"));
    var q = app.querySelector(".q");
    if (q) process(q);
    var pa = app.querySelector(".pa-txt");
    if (pa) process(pa);
  }
  function boot() {
    run();
    try {
      new MutationObserver(function () { run(); })
        .observe(document.getElementById("app") || document.body, { childList: true, subtree: true });
    } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
