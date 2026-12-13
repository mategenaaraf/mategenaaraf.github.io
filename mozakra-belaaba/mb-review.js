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
  /* بنك أسئلة الصفحة نفسها: أغلب صفحات الأسئلة عندها const D={"levels":[{"q":[{t,c,w,n,p}]}]}
     فالإجابة الصح والشرح ورقم الصفحة موجودين في الصفحة، حتى لو الواجهة مش بتعرضهم. */
  var bankCache, bankTried = false;
  function bank() {
    try {
      if (window.D && window.D.levels) return window.D;
      if (typeof D !== "undefined" && D && D.levels) return D;
    } catch (e) {}
    /* في صفحات الوزارة البنك متعرّف جوه closure مش على window — بنقراه من نص السكربت مرة واحدة */
    if (bankTried) return bankCache || null;
    bankTried = true;
    try {
      var ss = document.scripts, i, t, k, start, depth, j, ch, end;
      for (i = 0; i < ss.length; i++) {
        t = ss[i].textContent || "";
        k = t.indexOf("const D=");
        if (k < 0) k = t.indexOf("var D=");
        if (k < 0) continue;
        start = t.indexOf("{", k);
        if (start < 0) continue;
        depth = 0; end = -1;
        for (j = start; j < t.length; j++) {
          ch = t[j];
          if (ch === "\"") { j++; while (j < t.length && t[j] !== "\"") { if (t[j] === "\\") j++; j++; } }
          else if (ch === "{") depth++;
          else if (ch === "}") { depth--; if (depth === 0) { end = j + 1; break; } }
        }
        if (end > 0) { bankCache = JSON.parse(t.slice(start, end)); break; }
      }
    } catch (e) { bankCache = null; }
    return bankCache || null;
  }
  function norm(x) {
    return (x || "").replace(/[\u064B-\u0652]/g, "")
      .replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })   /* ٠-٩ -> 0-9 */
      .replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); })
      .replace(/\s+/g, " ").trim();
  }
  function lookup(qtext) {
    var d = bank(); if (!d || !qtext) return null;
    var want = norm(qtext), i, j, q, L = d.levels || [];
    for (i = 0; i < L.length; i++) {
      var qs = L[i].q || [];
      for (j = 0; j < qs.length; j++) {
        q = qs[j];
        if (norm(q.t) === want) return q;
      }
    }
    return null;
  }
  function pageOf(q) {
    if (!q) return "";
    if (q.p) return String(q.p);
    var m = (q.n || "").match(/\(\s*ص\s*([^\)]+)\)/);
    return m ? m[1].trim() : "";
  }

  /* اسم الدرس من المسار: مادة · صف · ترم (بدل عنوان الصفحة العام) */
  var SUBJ = {math:"رياضيات",science:"علوم",arabic:"عربي",english:"إنجليزي",social:"دراسات",fiqh:"فقه",tawhid:"توحيد",hadith:"حديث",tafsir:"تفسير",quran:"قرآن",nahw:"نحو",sarf:"صرف",balagha:"بلاغة",adab:"أدب",thaqafa:"ثقافة",french:"فرنساوي",ict:"حاسب",history:"تاريخ",mutalaa:"مطالعة",reading:"قراءة",chem:"كيمياء",religious:"تربية دينية",math2:"رياضيات"};
  var GRADE = {grade4:"رابع ابتدائي",grade5:"خامس ابتدائي",grade6:"سادس ابتدائي",prep1:"أولى إعدادي",prep2:"ثانية إعدادي",prep3:"ثالثة إعدادي",sec1:"أولى ثانوي",sec2:"ثانية ثانوي",sec3:"ثالثة ثانوي"};
  var TERM = {term1:"الترم الأول",term2:"الترم الثاني",october:"مراجعة أكتوبر",november:"مراجعة نوفمبر",december:"مراجعة ديسمبر"};
  function lessonName(path) {
    try {
      var parts = String(path || "").split("/").filter(Boolean);
      var subj = "", grade = "", term = "";
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        if (SUBJ[p] && !subj) subj = SUBJ[p];
        if (GRADE[p] && !grade) grade = GRADE[p];
        if (TERM[p] && !term) term = TERM[p];
      }
      var out = [subj, grade, term].filter(Boolean).join(" · ");
      return out;
    } catch (e) { return ""; }
  }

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
        var qtEl0 = document.getElementById("qtxt") || document.querySelector(".q, .qtext, #q");
        var qTxt = bare(txt(qtEl0));
        var fromBank = lookup(qTxt);
        var fb = document.getElementById("feedback") || document.getElementById("fb");
        var corr = fromBank ? (fromBank.c || "") : "";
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
        if (!pg) pg = pageOf(fromBank);
        var lname = lessonName(location.pathname);
        add({
          q: qTxt,
          c: corr, ch: bare(txt(b)),
          t: lname || (document.querySelector("h1") ? txt(document.querySelector("h1")) : (document.title || "")),
          u: location.pathname, p: pg, st: stage()
        });
      } catch (e) {}
    }, 900);
  }, true);

  window.MBWrong = { list: list, clear: clear, remove: remove, KEY: KEY, lessonName: lessonName };
})();
