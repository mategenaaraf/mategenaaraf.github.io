/* مذاكرة بلعبة — دفتر الغلطات (مفتاح مستقل تمامًا عن mgn_mb_progress_v1)
   - بيسجّل السؤال اللي الطالب غلط فيه + الإجابة الصح + إجابته هو + الدرس.
   - مفيش أي كتابة على mgn_mb_progress_v1 ولا على mbStage/mbGrade/mbTrack2.
   - لو التخزين مقفول أو الملف بايظ، بيرجع قائمة فاضية من غير ما يمسح حاجة. */
(function () {
  "use strict";
  var KEY = "mgn_mb_wrong_v1";
  function load() {
    try {
      var d = JSON.parse(localStorage.getItem(KEY) || "null");
      if (!d || typeof d !== "object" || !d.items) return { v: 1, items: {}, t: 0 };
      return d;
    } catch (e) { return { v: 1, items: {}, t: 0 }; }
  }
  function save(d) { try { d.t = Date.now(); localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  function stage() {
    /* مسار الصفحة أولًا (الصفحة بتاعة مرحلة معيّنة)، وبعدها mbStage */
    try {
      var p = (location && location.pathname) || "";
      if (p.indexOf("/azhar-prep/") > -1) return "e";
      if (p.indexOf("/primary/") > -1) return "p";
      if (p.indexOf("/ministry/") > -1) return "p";   /* وزارة: رابع/خامس/سادس ابتدائي */
      if (p.indexOf("/azhar/") > -1) return "a";
    } catch (e) {}
    try { return localStorage.getItem("mbStage") || ""; } catch (e) { return ""; }
  }
  function txt(el) { return el ? (el.textContent || "").replace(/\s+/g, " ").trim() : ""; }
  function bare(s) { return (s || "").replace(/^([٠-٩0-9]+[\.\u066B]?|[أ-ي]\s*[\)\.])\s*/, "").trim(); }
  function k(u, q) { return u + "|" + (q || "").slice(0, 140); }

  function add(o) {
    if (!o.q) return;
    var d = load(), key = k(o.u, o.q), ex = d.items[key];
    if (ex) { ex.n = (ex.n || 1) + 1; ex.ts = Date.now(); ex.ch = o.ch || ex.ch; ex.c = o.c || ex.c; }
    else d.items[key] = { q: o.q, c: o.c || "", ch: o.ch || "", t: o.t || "", u: o.u, p: o.p || "", st: o.st || "", n: 1, ts: Date.now() };
    save(d);
  }
  function list() {
    var d = load(), a = [], kk;
    for (kk in d.items) if (Object.prototype.hasOwnProperty.call(d.items, kk)) {
      var it = d.items[kk];
      a.push({ k: kk, q: it.q, c: it.c, ch: it.ch, t: it.t, u: it.u, p: it.p, st: it.st, n: it.n || 1, ts: it.ts || 0 });
    }
    a.sort(function (x, y) { return y.ts - x.ts; });
    return a;
  }
  function remove(kk) { var d = load(); delete d.items[kk]; save(d); }
  function clear() { try { localStorage.removeItem(KEY); } catch (e) {} }

  /* الالتقاط: بيشتغل مع أي صفحة أسئلة بتعلّم الاختيار الغلط (bad/no/wrong/err)
     والإجابة الصح (ok/right/correct/good)، وبيقدر يقرا الإجابة الصح من صندوق التغذية الراجعة كمان. */
  var NOCLS = /(^| )(bad|no|wrong|err)( |$)/, OKCLS = /(^| )(ok|right|correct|good)( |$)/;
  function has(el, re) { return re.test(" " + ((el && el.className) || "").toString().toLowerCase() + " "); }
  document.addEventListener("click", function (ev) {
    var t = ev.target;
    var b = t && t.closest ? t.closest(".opt, #opts button, .opts button, .opts .opt") : null;
    if (!b) return;
    setTimeout(function () {
      try {
        if (!has(b, NOCLS)) return;
        var okEl = document.querySelector("#opts .ok, .opts .ok, .opt.ok, button.ok");
        if (!okEl) {
          var cands = (b.parentElement || document).querySelectorAll(".opt, button");
          for (var i = 0; i < cands.length; i++) if (has(cands[i], OKCLS)) { okEl = cands[i]; break; }
        }
        var fb = document.getElementById("feedback") || document.getElementById("fb");
        var corr = "";
        if (fb) {
          var line = fb.querySelector(".res .line, .line");
          if (line) corr = txt(line).replace(/^الإجابة الصح\s*:?\s*/, "");
          if (!corr) {
            var t2 = txt(fb);
            var m = t2.match(/الإجابة الصح\s*:?\s*(.+)$/);
            if (m) corr = m[1].split("|")[0].slice(0, 120);
          }
        }
        if (!corr && okEl) corr = bare(txt(okEl));
        var pg = "";
        if (fb) { var pe = fb.querySelector(".pg"); if (pe) pg = txt(pe).replace(/^صفحة\s*/, ""); }
        var qt = document.getElementById("qtxt") || document.querySelector(".q, .qtext, #q");
        var h1 = document.querySelector("h1");
        add({
          q: bare(txt(qt)),
          c: corr, ch: bare(txt(b)),
          t: h1 ? txt(h1) : (document.title || ""),
          u: location.pathname, p: pg, st: stage()
        });
      } catch (e) {}
    }, 900);
  }, true);

  window.MBWrong = { list: list, clear: clear, remove: remove, KEY: KEY };
})();
