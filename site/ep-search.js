/* «ابحث بموقفك» — بحث فوري في فهرس الحلقات (site/ep-search-data.js).
   يطابق كلمات العنوان وكلمات الموقف بالعامية بعد تطبيع عربي بسيط. */
(function () {
  "use strict";

  var STOP = ["انا", "وانا", "في", "من", "على", "علي", "الى", "اللي", "ولا", "او", "ايه", "هل", "ينفع", "حكم", "ما", "مش", "ده", "دي", "عشان", "لو", "عند", "بعد", "قبل", "مع", "عن", "هو", "هي", "كان", "يكون", "لا", "اني", "بسبب", "ازاي", "كده", "كمان", "بس", "لسه", "دلوقتي", "عايز", "عاوز", "لازم", "امتى", "ليه", "اي", "شي"];

  function normalize(s) {
    return String(s || "")
      .replace(/[ً-ٰٟـ]/g, "")          /* التشكيل والتطويل */
      .replace(/[إأآٱ]/g, "ا")                    /* توحيد الألفات والهمزات */
      .replace(/ة/g, "ه")                         /* التاء المربوطة */
      .replace(/ى/g, "ي")                         /* الألف المقصورة */
      .replace(/ؤ/g, "و").replace(/ئ/g, "ي").replace(/ء/g, "")
      .replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); })
      .toLowerCase()
      .replace(/[^\u0621-\u064A0-9a-z]+/g, " ")
      .trim();
  }

  function tokens(s) {
    return normalize(s).split(" ").filter(Boolean);
  }

  function queryTokens(s) {
    var t = tokens(s), kept = t.filter(function (w) { return STOP.indexOf(w) === -1; });
    return kept.length ? kept : t;
  }

  function wordScore(q, words, exact, part) {
    var best = 0;
    for (var i = 0; i < words.length; i++) {
      if (words[i] === q) return exact;
      if (q.length >= 3 && words[i].length >= 3 && (words[i].indexOf(q) !== -1 || q.indexOf(words[i]) !== -1)) best = part;
    }
    return best;
  }

  var STATUS_RANK = { p: 0, pl: 1, sf: 2, a: 2 };

  function search(data, query, limit) {
    var qs = queryTokens(query);
    if (!qs.length) return [];
    var phrase = normalize(query), out = [];
    data.forEach(function (e) {
      var score = 0, tw = tokens(e.t), kw = tokens(e.k);
      qs.forEach(function (q) {
        if (/^\d+$/.test(q) && parseInt(q, 10) === e.n) score += 100;
        score += Math.max(wordScore(q, tw, 5, 3), wordScore(q, kw, 4, 2));
      });
      if (phrase.length >= 4) {
        if (normalize(e.t).indexOf(phrase) !== -1) score += 8;
        else if (normalize(e.k).indexOf(phrase) !== -1) score += 6;
      }
      if (score > 0) out.push({ e: e, score: score });
    });
    out.sort(function (a, b) {
      return b.score - a.score ||
        (STATUS_RANK[a.e.st] - STATUS_RANK[b.e.st]) ||
        a.e.n - b.e.n;
    });
    return out.slice(0, limit || 30);
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { normalize: normalize, tokens: tokens, search: search };
    return;
  }

  var STATUS = { p: "منشورة", pl: "منشورة في قائمة تشغيل", a: "في الأرشيف", sf: "في الأرشيف" };
  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function render(list, box, countEl, query) {
    if (!normalize(query)) {
      countEl.textContent = "";
      box.innerHTML = '<p class="hint">اكتب موقفك بكلماتك، زي ما بتحكيه لصاحبك، وهنقرّبك لأقرب حلقة اتكلمت عنه.</p>';
      return;
    }
    countEl.textContent = list.length ? ("لقينا " + list.length + " حلقة قريبة من موقفك" + (list.length >= 30 ? " (أقرب ٣٠)" : "")) : "";
    if (!list.length) {
      box.innerHTML = '<p class="hint">ما لقيناش حلقة قريبة من الكلمات دي. جرّب كلمات أبسط أو مرادف تاني للموقف، أو شوف <a href="episodes.html">كل الحلقات</a>.</p>';
      return;
    }
    box.innerHTML = list.map(function (r) {
      var e = r.e, title = e.t ? esc(e.t) : "العنوان غير مسجل في الأرشيف بعد";
      var watch = "";
      if (e.yt) watch = '<a class="watch" href="https://www.youtube.com/watch?v=' + encodeURIComponent(e.yt) + '" target="_blank" rel="noopener">شوف الحلقة على يوتيوب</a>';
      else if (e.st === "p" || e.st === "pl") watch = '<a class="watch" href="episodes.html">شوفها في صفحة الحلقات</a>';
      var src = e.s ? ('<p class="src">المصدر: ' + (e.u
        ? '<a href="' + esc(e.u) + '" target="_blank" rel="noopener">' + esc(e.s) + "</a>"
        : esc(e.s)) + "</p>") : "";
      return '<article class="res"><div class="res-h"><span class="num">الحلقة ' + e.n + '</span>' +
        '<span class="badge b-' + esc(e.st) + '">' + esc(STATUS[e.st] || e.st) + "</span></div>" +
        "<h3>" + title + "</h3>" +
        (e.k ? '<p class="kw">موقف قريب: ' + esc(e.k) + "</p>" : "") +
        src + (watch ? '<p class="watch-p">' + watch + "</p>" : "") + "</article>";
    }).join("");
  }

  document.addEventListener("DOMContentLoaded", function () {
    var input = document.getElementById("q"), box = document.getElementById("results"),
        countEl = document.getElementById("cnt"), data = window.EP_SEARCH || [];
    if (!input || !box) return;
    try {
      var params = new URLSearchParams(location.search);
      var initial = params.get("q") || params.get("query") || "";
      if (initial) input.value = initial;
    } catch (e) {}
    function run() { render(search(data, input.value, 30), box, countEl, input.value); }
    input.addEventListener("input", run);
    document.querySelectorAll("[data-example]").forEach(function (b) {
      b.addEventListener("click", function () { input.value = b.getAttribute("data-example"); run(); input.focus(); });
    });
    var cov = document.getElementById("coverage");
    if (cov && data.length) cov.textContent = "الفهرس الحالي فيه " + data.length + " حلقة بمصدرها، من أصل ١٧٨ حلقة في جدول الحلقات، وبيزيد كل ما حلقات تتسجل بمصادرها.";
    run();
  });
})();
