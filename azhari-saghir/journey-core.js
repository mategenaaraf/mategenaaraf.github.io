/* رحلة الأزهري الصغير — منطق المواد العام (قابل للاختبار في Node والمتصفح)
   ابتدائي ٤–٦ + إعدادي أزهر ١–٣ + ثانوي أزهر ١–٣ (بكالوريا) + مراجعة يناير.
   البنوك تُحمَّل كسولًا وقت التشغيل من ملفاتها الأصلية؛ لا تُنسخ أسئلة هنا. */
(function (root) {
  "use strict";
  var STAGES = [
    { id: "primary", label: "ابتدائي", grades: ["1", "2", "3", "4", "5", "6"] },
    { id: "prep", label: "إعدادي أزهر", grades: ["prep1", "prep2", "prep3"] },
    { id: "secondary", label: "ثانوي أزهر", grades: ["sec1", "sec2", "sec3"] }
  ];
  var GRADE_LABELS = {
    "1": "الصف الأول الابتدائي", "2": "الصف الثاني الابتدائي", "3": "الصف الثالث الابتدائي",
    "4": "الصف الرابع الابتدائي", "5": "الصف الخامس الابتدائي", "6": "الصف السادس الابتدائي",
    prep1: "الصف الأول الإعدادي الأزهري", prep2: "الصف الثاني الإعدادي الأزهري", prep3: "الصف الثالث الإعدادي الأزهري",
    sec1: "الصف الأول الثانوي الأزهري (بكالوريا)", sec2: "الصف الثاني الثانوي الأزهري", sec3: "الصف الثالث الثانوي الأزهري"
  };
  function stageOf(grade) {
    var g = String(grade == null ? "" : grade);
    for (var i = 0; i < STAGES.length; i++) if (STAGES[i].grades.indexOf(g) > -1) return STAGES[i].id;
    if (/^grade[1-6]$/.test(g)) return "primary";
    if (/^prep[1-3]$/.test(g)) return "prep";
    if (/^sec[1-3]$/.test(g)) return "secondary";
    return "primary";
  }
  function gradeLabel(grade) { return GRADE_LABELS[String(grade)] || String(grade || ""); }

  /* شخصية الولد في الهيرو: SVG داخلي يتبدّل حسب المرحلة، بلا صور خارجية.
     ابتدائي: طفل صغير برأس كبير وحقيبة ويلوّح. إعدادي: مراهق ~١٣–١٥ أطول
     وأقل طفولية يحمل كتابًا. ثانوي: شاب ~١٦–١٨ وقور بعمامة الأزهر وكتاب. */
  function characterSVG(stage) {
    var s = STAGES.some(function (x) { return x.id === stage; }) ? stage : stageOf(stage);
    var skin = "#f2c49b", skinD = "#e0a878";
    if (s === "primary") {
      return '<svg class="jc jc-primary" viewBox="0 0 120 150" role="img" aria-label="طفل صغير في المرحلة الابتدائية يلوّح بيده">' +
        '<ellipse cx="60" cy="144" rx="34" ry="5" fill="rgba(0,0,0,.18)"/>' +
        '<rect x="34" y="82" width="18" height="34" rx="8" fill="#c2185b"/><rect x="68" y="82" width="18" height="34" rx="8" fill="#c2185b"/>' +
        '<path d="M42 118h14v20H42zM64 118h14v20H64z" fill="#274b73"/><path d="M38 138h20v7H38zM62 138h20v7H62z" fill="#7a1fa2"/>' +
        '<path d="M40 78q20-10 40 0l4 42H36z" fill="#14a06e"/><rect x="52" y="92" width="16" height="16" rx="3" fill="#f2c14e"/>' +
        '<path d="M42 84q-16 8-18 24" stroke="' + skin + '" stroke-width="11" fill="none" stroke-linecap="round"/>' +
        '<path d="M78 82q18-12 20-30" stroke="' + skin + '" stroke-width="11" fill="none" stroke-linecap="round"/>' +
        '<circle cx="99" cy="48" r="8" fill="' + skin + '"/>' +
        '<circle cx="60" cy="48" r="30" fill="' + skin + '"/>' +
        '<path d="M31 44a29 29 0 0 1 58 0l-4-16a30 30 0 0 0-50 0z" fill="#fff" stroke="#d9c9a3" stroke-width="2"/>' +
        '<circle cx="49" cy="52" r="3.4" fill="#263238"/><circle cx="71" cy="52" r="3.4" fill="#263238"/>' +
        '<circle cx="42" cy="62" r="5" fill="#f4a7a7" opacity=".8"/><circle cx="78" cy="62" r="5" fill="#f4a7a7" opacity=".8"/>' +
        '<path d="M51 63q9 8 18 0" stroke="#8d4b2f" stroke-width="3" fill="none" stroke-linecap="round"/></svg>';
    }
    if (s === "prep") {
      return '<svg class="jc jc-prep" viewBox="0 0 120 170" role="img" aria-label="طالب إعدادي في نحو الثالثة عشرة إلى الخامسة عشرة يحمل كتابًا">' +
        '<ellipse cx="60" cy="164" rx="32" ry="5" fill="rgba(0,0,0,.18)"/>' +
        '<path d="M46 112h13v44H46zM62 112h13v44H62z" fill="#37474f"/><path d="M42 156h19v7H42zM60 156h19v7H60z" fill="#263238"/>' +
        '<path d="M40 62q20-9 40 0l5 54H35z" fill="#0f6f8c"/><path d="M60 56v60" stroke="#0a4f63" stroke-width="3"/>' +
        '<path d="M42 68q-13 20-10 40" stroke="#0f6f8c" stroke-width="12" fill="none" stroke-linecap="round"/>' +
        '<circle cx="32" cy="111" r="6.5" fill="' + skin + '"/>' +
        '<path d="M78 68q14 16 12 34" stroke="#0f6f8c" stroke-width="12" fill="none" stroke-linecap="round"/>' +
        '<rect x="76" y="96" width="30" height="40" rx="3" transform="rotate(8 91 116)" fill="#7a1fa2"/>' +
        '<rect x="81" y="101" width="20" height="30" rx="2" transform="rotate(8 91 116)" fill="#fff8e1"/>' +
        '<circle cx="89" cy="104" r="6.5" fill="' + skin + '"/>' +
        '<ellipse cx="60" cy="38" rx="21" ry="24" fill="' + skin + '"/>' +
        '<path d="M39 36q1-24 21-24t21 24q-4-13-21-13t-21 13z" fill="#3e2723"/>' +
        '<circle cx="52" cy="40" r="2.6" fill="#263238"/><circle cx="68" cy="40" r="2.6" fill="#263238"/>' +
        '<path d="M47 34q5-3 9 0M64 34q5-3 9 0" stroke="#3e2723" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
        '<path d="M53 52q7 5 14 0" stroke="#8d4b2f" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>';
    }
    return '<svg class="jc jc-secondary" viewBox="0 0 120 185" role="img" aria-label="طالب ثانوي أزهري شاب بعمامة الأزهر يحمل كتابًا">' +
      '<ellipse cx="60" cy="179" rx="32" ry="5" fill="rgba(0,0,0,.18)"/>' +
      '<path d="M45 126h14v46H45zM62 126h14v46H62z" fill="#263238"/><path d="M41 172h20v7H41zM60 172h20v7H60z" fill="#10231b"/>' +
      '<path d="M38 70q22-10 44 0l6 60H32z" fill="#0a4f34"/><path d="M60 64v66" stroke="#f2c14e" stroke-width="2.5"/>' +
      '<path d="M48 66h24l-12 18z" fill="#fffdf5"/>' +
      '<path d="M40 76q-12 24-8 46" stroke="#0a4f34" stroke-width="13" fill="none" stroke-linecap="round"/>' +
      '<circle cx="32" cy="125" r="6.5" fill="' + skinD + '"/>' +
      '<path d="M80 76q13 18 10 38" stroke="#0a4f34" stroke-width="13" fill="none" stroke-linecap="round"/>' +
      '<rect x="72" y="108" width="32" height="44" rx="3" transform="rotate(6 88 130)" fill="#5d4037"/>' +
      '<rect x="77" y="113" width="22" height="34" rx="2" transform="rotate(6 88 130)" fill="#fff8e1"/>' +
      '<circle cx="88" cy="116" r="6.5" fill="' + skinD + '"/>' +
      '<ellipse cx="60" cy="42" rx="20" ry="24" fill="' + skinD + '"/>' +
      '<path d="M40 34q0-22 20-22t20 22q-20-8-40 0z" fill="#8e1f2f"/>' +
      '<path d="M36 36q24-14 48 0l-3 10q-21-9-42 0z" fill="#ffffff" stroke="#d9c9a3" stroke-width="1.6"/>' +
      '<path d="M41 30q19-10 38 0" stroke="#e8dcc0" stroke-width="4" fill="none"/>' +
      '<circle cx="52" cy="46" r="2.6" fill="#263238"/><circle cx="68" cy="46" r="2.6" fill="#263238"/>' +
      '<path d="M46 40q6-3 11 0M63 40q6-3 11 0" stroke="#263238" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      '<path d="M53 59q7 4 14 0" stroke="#7a3b26" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      '<path d="M48 66q12 7 24 0l-3 8q-9 4-18 0z" fill="#4e342e" opacity=".55"/></svg>';
  }

  /* محوّل سؤال بنك {q|t,c,w[],n,p} أو يناير {t,o[],a,n,p} إلى سؤال رحلة */
  function adaptQuestion(q, bank, shuffle) {
    if (!q) return null;
    var text = q.q || q.t, correct = q.c, wrong = q.w;
    if (correct == null && Array.isArray(q.o) && typeof q.a === "number") {
      correct = q.o[q.a];
      wrong = q.o.filter(function (_, i) { return i !== q.a; });
    }
    if (!text || correct == null || !Array.isArray(wrong) || wrong.length < 1) return null;
    bank = bank || {};
    var opts = shuffle([correct].concat(wrong.slice(0, 3)));
    return {
      q: text, opts: opts, ans: opts.indexOf(correct), kind: "mcq", off: false,
      expl: (q.n || "").replace(/\s*\(ص\s*[0-9٠-٩]+(?:\s*[-–—]\s*[0-9٠-٩]+)?\)\s*$/, "").trim(),
      src: "من الكتاب" + (q.p ? " · ص " + q.p : ""),
      book: { sub: bank.subject, unit: q.levelTitle || bank.unit, pg: q.p || "" }
    };
  }
  function starsOfPct(p) { return p >= 90 ? 3 : p >= 75 ? 2 : p >= 50 ? 1 : 0; }
  function bankProgress(rec, total) {
    rec = rec || {};
    var seen = rec.seen ? Object.keys(rec.seen).length : 0;
    var tot = total || rec.total || 0;
    return {
      seen: seen, total: tot,
      pct: tot ? Math.min(100, Math.round(seen / tot * 100)) : 0,
      stars: rec.stars || 0, best: rec.best || 0, played: rec.played || 0,
      examBest: rec.exam ? Math.round(rec.exam.best / rec.exam.n * 100) : null
    };
  }
  function pickUnseen(levels, rec, n, shuffle) {
    rec.seen = rec.seen || {};
    var idx = levels.map(function (_, i) { return i; });
    var fresh = shuffle(idx.filter(function (i) { return !rec.seen[i]; }));
    if (fresh.length < n) {
      var keep = fresh.slice();
      rec.seen = {};
      keep.forEach(function (i) { rec.seen[i] = 1; });
      fresh = keep.concat(shuffle(idx.filter(function (i) { return keep.indexOf(i) < 0; })));
    }
    return fresh.slice(0, n);
  }

  /* استخراج بنك صفحة مادة وقت التشغيل دون نسخ ودون تنفيذ كود الصفحة:
     الصفحات تحمل const DATA = {levels:[{q:[{t,c,w,n,p}]}]} فنحلّل JSON فقط. */
  function extractDataObject(html) {
    if (typeof html !== "string") return null;
    /* الصفحات مش متوحّدة في المسافات: فيه منها "const DATA = {" وفيه منها
       "const DATA ={". بنقبل أي مسافات حوالين = بدل البحث الحرفي. */
    var m = /const\s+DATA\s*=\s*\{/.exec(html);
    if (!m) return null;
    var start = html.indexOf("{", m.index);
    if (start < 0) return null;
    var depth = 0, inStr = false, esc = false;
    for (var i = start; i < html.length; i++) {
      var ch = html[i];
      if (inStr) {
        if (esc) esc = false;
        else if (ch === "\\") esc = true;
        else if (ch === '"') inStr = false;
      } else if (ch === '"') inStr = true;
      else if (ch === "{") depth++;
      else if (ch === "}") {
        depth--;
        if (depth === 0) {
          try { return JSON.parse(html.slice(start, i + 1)); } catch (e) { return null; }
        }
      }
    }
    return null;
  }
  function flattenLevels(data) {
    var out = [];
    if (!data || !Array.isArray(data.levels)) return out;
    data.levels.forEach(function (lv, li) {
      (lv.q || []).forEach(function (q) {
        if (q && (q.t || q.q) && q.c != null && Array.isArray(q.w) && q.w.length) {
          out.push({ q: q.t || q.q, c: q.c, w: q.w, n: q.n || "", p: q.p || "",
                     levelIndex: li, levelTitle: lv.title || lv.short || "" });
        }
      });
    });
    return out;
  }
  function extractPageQuestions(html) { return flattenLevels(extractDataObject(html)); }
  function flattenJanuary(bank) {
    var out = [];
    if (!bank || !Array.isArray(bank.questions)) return out;
    bank.questions.forEach(function (q, i) {
      if (q && q.t && Array.isArray(q.o) && typeof q.a === "number" && q.o[q.a] != null) {
        out.push({ q: q.t, c: q.o[q.a],
                   w: q.o.filter(function (_, j) { return j !== q.a; }),
                   n: q.n || "", p: q.p || "", levelIndex: 0,
                   levelTitle: q.lvlShort || "مراجعة يناير", janIndex: i });
      }
    });
    return out;
  }

  /* ترحيل تقدّم مذاكرة بلعبة القديم دون حذف أو تصفير أي مفتاح */
  var LEGACY_PREFIXES = ["mb-ministry-", "mbj:v1", "mbj:res:", "mbjp:v1:", "mbx-exam-v1", "mb-ministry", "mbl:v1"];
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
  /* نفس بصمة site/journey-progress.js: djb2 لنص السؤال + رقم المستوى */
  function legacyHash(text, levelIndex) {
    var s = String(text == null ? "" : text) + "|" + levelIndex, h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36);
  }
  function bankRec(S, id) {
    S.bp = S.bp || {};
    return S.bp[id] = S.bp[id] || { seen: {}, stars: 0, best: 0, played: 0 };
  }
  /* mig1: نقاط XP القديمة مرة واحدة. mig2: تقدّم كل بنك (mbjp بصمات أسئلة،
     mbj إجابات يناير، mbj:res نتيجة يناير) يُحفظ معلّقًا ويُطبَّق عند تحميل
     البنك. catalog فيه id و legacyPath و janKey. لا حذف ولا تصفير أبدًا. */
  function migrateLegacy(storage, S, catalog) {
    var result = { migrated: false, xp: 0, keys: 0, banks: 0 };
    var keys = [];
    try {
      for (var i = 0; i < storage.length; i++) {
        var k = storage.key(i);
        if (!k || k === "az4") continue;
        if (LEGACY_PREFIXES.some(function (p) { return k.indexOf(p) === 0; })) keys.push(k);
      }
    } catch (e) { /* تخزين غير متاح */ }
    function read(k) {
      try { var raw = storage.getItem(k); return raw ? JSON.parse(raw) : null; }
      catch (e) { return null; }
    }
    if (!S.mig1) {
      var xp = 0;
      keys.forEach(function (k) { xp += Math.min(extractScore(read(k), 0), 500); });
      S.mig1 = { at: Date.now(), keys: keys.length, xp: xp };
      if (xp) S.xp = (S.xp || 0) + xp;
      result.migrated = true; result.xp = xp; result.keys = keys.length;
    }
    if (!S.mig2 && Array.isArray(catalog)) {
      var byPath = {}, byJan = {};
      catalog.forEach(function (m) {
        if (m.legacyPath) byPath[m.legacyPath] = m;
        if (m.janKey) byJan[m.janKey] = m;
      });
      var banks = 0;
      keys.forEach(function (k) {
        var v = read(k);
        if (!v || typeof v !== "object") return;
        if (k.indexOf("mbjp:v1:") === 0) {
          var m1 = byPath[k.slice("mbjp:v1:".length)];
          if (m1 && Array.isArray(v.h) && v.h.length) {
            var r1 = bankRec(S, m1.id);
            r1.legacyHashes = v.h.slice(0, 2000);
            if (v.n) r1.total = Math.max(r1.total || 0, v.n);
            banks++;
          }
        } else if (k.indexOf("mbj:res:") === 0) {
          var m2 = byJan[k.slice("mbj:res:".length)];
          if (m2 && num(v.score) && num(v.n)) {
            var r2 = bankRec(S, m2.id), prev = r2.exam;
            r2.exam = { best: Math.max(prev ? prev.best : 0, v.score), n: v.n,
              h: ((prev && prev.h) || []).concat([{ d: v.ts || Date.now(), s: v.score, n: v.n,
                p: v.pct || Math.round(v.score / v.n * 100), legacy: 1 }]).slice(-20) };
            r2.stars = Math.max(r2.stars || 0, starsOfPct(Math.round(v.score / v.n * 100)));
            banks++;
          }
        } else if (k.indexOf("mbj:v1:") === 0) {
          var m3 = byJan[k.slice("mbj:v1:".length)];
          if (m3 && Array.isArray(v.a)) {
            var answered = [];
            v.a.forEach(function (a, i) { if (a != null) answered.push(i); });
            if (answered.length) { bankRec(S, m3.id).legacyJan = answered; banks++; }
          }
        }
      });
      S.mig2 = { at: Date.now(), banks: banks };
      result.migrated = true; result.banks = banks;
    }
    return result;
  }
  /* تطبيق التقدّم المعلّق بعد تحميل بنك بمطابقة البصمات وإجابات يناير */
  function applyLegacySeen(rec, questions) {
    if (!rec || !Array.isArray(questions)) return 0;
    rec.seen = rec.seen || {};
    var marked = 0;
    if (Array.isArray(rec.legacyHashes) && rec.legacyHashes.length) {
      var set = {};
      rec.legacyHashes.forEach(function (h) { set[h] = 1; });
      questions.forEach(function (q, i) {
        if (!rec.seen[i] && set[legacyHash(q.q, q.levelIndex || 0)]) { rec.seen[i] = 1; marked++; }
      });
      delete rec.legacyHashes;
    }
    if (Array.isArray(rec.legacyJan) && rec.legacyJan.length) {
      var jan = {};
      rec.legacyJan.forEach(function (i) { jan[i] = 1; });
      questions.forEach(function (q, i) {
        if (!rec.seen[i] && q.janIndex != null && jan[q.janIndex]) { rec.seen[i] = 1; marked++; }
      });
      delete rec.legacyJan;
    }
    if (questions.length) rec.total = questions.length;
    return marked;
  }

  var api = {
    adaptQuestion: adaptQuestion, starsOfPct: starsOfPct, bankProgress: bankProgress,
    pickUnseen: pickUnseen, migrateLegacy: migrateLegacy, LEGACY_PREFIXES: LEGACY_PREFIXES,
    STAGES: STAGES, GRADE_LABELS: GRADE_LABELS, stageOf: stageOf, gradeLabel: gradeLabel,
    characterSVG: characterSVG, extractDataObject: extractDataObject,
    flattenLevels: flattenLevels, extractPageQuestions: extractPageQuestions,
    flattenJanuary: flattenJanuary, legacyHash: legacyHash, applyLegacySeen: applyLegacySeen
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.JourneyCore = api;
})(typeof window !== "undefined" ? window : globalThis);
