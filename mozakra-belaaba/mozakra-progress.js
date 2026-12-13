/* مذاكرة بلعبة — دفتر تقدّم مشترك (مفتاح جديد ومستقل)
   - مفتاح التخزين: mgn_mb_progress_v1
   - مفيش أي كتابة على mbStage / mbGrade / mbTrack2 — تقدّم الطالب القديم زي ما هو.
   - بيسجّل صح/غلط لكل إجابة عشان النسبة تعبّر عن اللي الطالب عرفه فعلًا، مش عن إنه فتح الصفحة.
   - مفيش تصفير: أي قراءة غلط أو JSON بايظ بيرجع أصفار من غير ما يمسح المخزّن. */
(function (root) {
  "use strict";
  var KEY = "mgn_mb_progress_v1";
  var STAGES = ["p", "a", "e"]; /* ابتدائي / أزهر ثانوي / إعدادي أزهر — نفس رموز mbStage */

  function blank() { var o = {}; STAGES.forEach(function (s) { o[s] = { c: 0, w: 0 }; }); return { v: 1, s: o, t: 0 }; }
  function load() {
    try {
      var raw = root.localStorage.getItem(KEY);
      if (!raw) return blank();
      var d = JSON.parse(raw);
      if (!d || typeof d !== "object" || !d.s) return blank();
      var b = blank();
      STAGES.forEach(function (s) {
        var x = d.s[s] || {};
        b.s[s] = { c: Math.max(0, +x.c || 0), w: Math.max(0, +x.w || 0) };
      });
      b.t = +d.t || 0;
      return b;
    } catch (e) { return blank(); }
  }
  function save(d) { try { d.t = Date.now(); root.localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }

  function currentStage() {
    /* مسار الصفحة هو الأصدق: الصفحة بتاعة مرحلة معيّنة، فالإجابة تتحسب عليها
       حتى لو mbStage قديم من مرحلة تانية اتفتحت قبل كده. */
    try {
      var p = (root.location && root.location.pathname) || "";
      if (p.indexOf("/azhar-prep/") > -1) return "e";
      if (p.indexOf("/primary/") > -1) return "p";
      if (p.indexOf("/ministry/") > -1) return "p";   /* صفحات الوزارة هنا رابع/خامس/سادس ابتدائي */
      if (p.indexOf("/azhar/") > -1) return "a";
    } catch (e) {}
    try {
      var s = root.localStorage.getItem("mbStage");
      if (STAGES.indexOf(s) > -1) return s;
    } catch (e) {}
    return null;
  }

  /* تسجيل إجابة واحدة. stage اختياري — لو مش موجود بياخده من mbStage (قراءة بس). */
  function record(ok, stage) {
    var st = stage || currentStage();
    if (STAGES.indexOf(st) === -1) return null;
    var d = load();
    if (ok) d.s[st].c += 1; else d.s[st].w += 1;
    save(d);
    return d.s[st];
  }

  function stats(stage) {
    var d = load(), x = d.s[stage] || { c: 0, w: 0 }, n = x.c + x.w;
    return { correct: x.c, wrong: x.w, total: n, pct: n ? Math.round((x.c / n) * 100) : null };
  }
  function hasAny() { var d = load(); return STAGES.some(function (s) { return (d.s[s].c + d.s[s].w) > 0; }); }

  /* ربط عام: بعد أي ضغطة على اختيار، لو الصفحة علّمت الاختيار ok/no (نمط صفحات الأسئلة)
     بنسجّل النتيجة مرة واحدة. لو الصفحة مش بتستخدم الأنماط دي، مفيش أي أثر. */
  var OKCLS = ["ok", "right", "correct", "good"], NOCLS = ["no", "wrong", "bad", "err"];
  function cls(el) { return (" " + (el.className || "") + " ").toLowerCase(); }
  function marked(el, list) { var c = cls(el); return list.some(function (k) { return c.indexOf(" " + k + " ") > -1; }); }
  function watch() {
    var pending = null;
    document.addEventListener("click", function (ev) {
      var t = ev.target && ev.target.closest ? ev.target.closest(".opt,button,[role=button]") : null;
      if (!t) return;
      pending = { el: t, at: Date.now() };
    }, true);
    try {
      new MutationObserver(function () {
        if (!pending) return;
        if (Date.now() - pending.at > 15000) { pending = null; return; }
        var el = pending.el;
        if (marked(el, OKCLS)) { record(true); pending = null; }
        else if (marked(el, NOCLS)) { record(false); pending = null; }
      }).observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ["class"] });
    } catch (e) {}
  }

  root.MBProgress = { record: record, stats: stats, hasAny: hasAny, stage: currentStage, KEY: KEY };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", watch);
  else watch();
})(window);
