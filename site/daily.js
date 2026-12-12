/* سؤال اليوم — اختيار حتمي من التاريخ (بتوقيت القاهرة) فالسؤال واحد لكل الزوار في اليوم.
   سلسلة الأيام في localStorage بمفتاح mbdaily:v1. المحتوى تبسيط لفتاوى منشورة، لا فتوى جديدة. */
(function () {
  "use strict";
  var KEY = "mbdaily:v1";

  function cairoDateStr(d) {
    try {
      return new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
    } catch (e) {
      return d.toISOString().slice(0, 10);
    }
  }
  function dayNumber(dateStr) { // أيام منذ 1970-01-01 لتاريخ YYYY-MM-DD
    var p = dateStr.split("-");
    return Math.floor(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000);
  }
  function pickIndex(dateStr, count) {
    return ((dayNumber(dateStr) % count) + count) % count;
  }
  function nextStreak(state, todayStr) {
    if (!state || typeof state.streak !== "number" || !state.last) return 1;
    var diff = dayNumber(todayStr) - dayNumber(state.last);
    if (diff === 0) return state.streak;
    if (diff === 1) return state.streak + 1;
    return 1;
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { cairoDateStr: cairoDateStr, dayNumber: dayNumber, pickIndex: pickIndex, nextStreak: nextStreak, KEY: KEY };
    return;
  }

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { return null; }
  }
  function save(s) {
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  var AR = function (n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); };

  function render() {
    var box = document.getElementById("mbDaily");
    var data = window.MB_DAILY || [];
    if (!box || !data.length) return;
    var today = cairoDateStr(new Date());
    var item = data[pickIndex(today, data.length)];
    var state = load() || { last: null, streak: 0, answered: {} };
    var done = state.answered && Object.prototype.hasOwnProperty.call(state.answered, today);

    var h = '<div class="sec"><span class="dot"></span><h2>سؤال اليوم</h2>' +
      (state.streak ? '<span class="n">سلسلة ' + AR(state.streak) + ' يوم</span>' : '') + '</div>' +
      '<div style="background:#fffdf5;border-radius:18px;padding:16px;box-shadow:0 5px 0 #0003">' +
      '<p style="margin:0 0 12px;font-weight:700">' + esc(item.q) + '</p><div id="mbDailyChoices">';
    item.choices.forEach(function (c, i) {
      h += '<button type="button" data-i="' + i + '" style="display:block;width:100%;text-align:right;font:inherit;margin:0 0 8px;padding:10px 14px;border-radius:12px;border:2px solid #a7f3d0;background:#fff;cursor:pointer;min-height:44px">' + esc(c) + '</button>';
    });
    h += '</div><div id="mbDailyResult" aria-live="polite"></div>' +
      '<p style="margin:10px 0 0;font-size:.85em;color:#555">المحتوى تبسيط لفتاوى منشورة من مصدرها المذكور، وليس فتوى جديدة.</p></div>';
    box.innerHTML = h;

    function reveal(chosen) {
      var ok = chosen === item.answer;
      var btns = box.querySelectorAll("#mbDailyChoices button");
      btns.forEach(function (b, i) {
        b.disabled = true;
        if (i === item.answer) { b.style.background = "#d1fae5"; b.style.borderColor = "#047857"; }
        else if (i === chosen) { b.style.background = "#fee2e2"; b.style.borderColor = "#b91c1c"; }
      });
      document.getElementById("mbDailyResult").innerHTML =
        '<p style="margin:8px 0 4px;font-weight:700">' + (ok ? "إجابة صحيحة، أحسنت." : "الإجابة الصحيحة مظللة بالأخضر.") + '</p>' +
        '<p style="margin:0">من الحلقة ' + AR(item.ep) + ': «' + esc(item.title) + '» — المصدر: ' + esc(item.source) +
        ' <a href="' + esc(item.url) + '" target="_blank" rel="noopener">افتح المصدر</a></p>';
    }

    if (done) { reveal(state.answered[today]); return; }
    box.querySelectorAll("#mbDailyChoices button").forEach(function (b) {
      b.addEventListener("click", function () {
        var chosen = +b.getAttribute("data-i");
        state.streak = nextStreak(state, today);
        state.last = today;
        state.answered = state.answered || {};
        state.answered[today] = chosen;
        save(state);
        reveal(chosen);
      });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render);
  else render();
})();
