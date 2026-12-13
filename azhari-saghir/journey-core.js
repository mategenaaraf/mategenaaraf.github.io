/* رحلة الأزهري الصغير — منطق المواد العام (قابل للاختبار في Node والمتصفح) */
(function (root) {
  "use strict";
  // محوّل سؤال بنك مذاكرة بلعبة {q,c,w[],n,p} إلى سؤال رحلة {q,opts,ans,expl,book}
  function adaptQuestion(q, bank, shuffle) {
    if (!q || !q.q || q.c == null || !Array.isArray(q.w) || q.w.length < 1) return null;
    var opts = shuffle([q.c].concat(q.w.slice(0, 3)));
    return {
      q: q.q, opts: opts, ans: opts.indexOf(q.c), kind: "mcq", off: false,
      expl: (q.n || "").replace(/\s*\(ص\s*[0-9٠-٩]+(?:\s*[-–—]\s*[0-9٠-٩]+)?\)\s*$/, "").trim(),
      src: "من الكتاب" + (q.p ? " · ص " + q.p : ""),
      book: { sub: bank.subject, unit: bank.unit, pg: q.p || "" }
    };
  }
  function starsOfPct(p) { return p >= 90 ? 3 : p >= 75 ? 2 : p >= 50 ? 1 : 0; }
  // تقدّم بنك واحد: نسبة الأسئلة المشاهدة ونجوم أفضل نتيجة
  function bankProgress(rec, total) {
    rec = rec || {};
    var seen = rec.seen ? Object.keys(rec.seen).length : 0;
    return {
      seen: seen, total: total || 0,
      pct: total ? Math.min(100, Math.round(seen / total * 100)) : 0,
      stars: rec.stars || 0, best: rec.best || 0, played: rec.played || 0,
      examBest: rec.exam ? Math.round(rec.exam.best / rec.exam.n * 100) : null
    };
  }
  // اختيار أسئلة دون تكرار حتى ينتهي البنك ثم دورة جديدة
  function pickUnseen(levels, rec, n, shuffle) {
    rec.seen = rec.seen || {};
    var idx = levels.map(function (_, i) { return i; });
    var fresh = shuffle(idx.filter(function (i) { return !rec.seen[i]; }));
    if (fresh.length < n) { // دورة جديدة مع إبقاء سجل النجوم/الأفضل
      var keep = fresh.slice();
      rec.seen = {};
      keep.forEach(function (i) { rec.seen[i] = 1; });
      fresh = keep.concat(shuffle(idx.filter(function (i) { return keep.indexOf(i) < 0; })));
    }
    return fresh.slice(0, n);
  }
  // ترحيل تقدّم مذاكرة بلعبة القديم دون حذف أو تصفير أي مفتاح
  var LEGACY_PREFIXES = ["mb-ministry-", "mbj:v1", "mbx-exam-v1", "mb-ministry", "mbl:v1"];
  function num(v) { var x = Number(v); return isFinite(x) && x > 0 ? x : 0; }
  function extractScore(obj, depth) {
    if (!obj || typeof obj !== "object" || depth > 3) return 0;
    var best = 0;
    ["stars", "xp", "points", "score", "best", "ok", "correct"].forEach(function (k) {
      best = Math.max(best, num(obj[k]));
    });
    Object.keys(obj).forEach(function (k) {
      if (obj[k] && typeof obj[k] === "object") best = Math.max(best, extractScore(obj[k], depth + 1));
    });
    return best;
  }
  function migrateLegacy(storage, S) {
    if (S.mig1) return { migrated: false, xp: 0, keys: 0 };
    var keys = [], xp = 0;
    try {
      for (var i = 0; i < storage.length; i++) {
        var k = storage.key(i);
        if (!k || k === "az4") continue;
        if (LEGACY_PREFIXES.some(function (p) { return k.indexOf(p) === 0; })) keys.push(k);
      }
    } catch (e) { /* تخزين غير متاح */ }
    keys.forEach(function (k) {
      try {
        var raw = storage.getItem(k), v = raw ? JSON.parse(raw) : null;
        xp += Math.min(extractScore(v, 0), 500); // سقف أمان لكل مفتاح
      } catch (e) { /* قيمة غير JSON: تُترك كما هي */ }
    });
    S.mig1 = { at: Date.now(), keys: keys.length, xp: xp };
    if (xp) S.xp = (S.xp || 0) + xp;
    return { migrated: true, xp: xp, keys: keys.length };
  }
  var api = { adaptQuestion: adaptQuestion, starsOfPct: starsOfPct, bankProgress: bankProgress, pickUnseen: pickUnseen, migrateLegacy: migrateLegacy, LEGACY_PREFIXES: LEGACY_PREFIXES };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.JourneyCore = api;
})(typeof window !== "undefined" ? window : globalThis);
