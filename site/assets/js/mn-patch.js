(() => {
  "use strict";
  const SITE_URL = "https://mategenaaraf.github.io/site/";
  const YT_URL = "https://www.youtube.com/watch?v=7WNh_EORdZQ";
  window.shareWhatsApp = function (type) {
    const text = type === "quiz"
      ? "سؤال سريع من «ماتيجي نعرف» — اختبر نفسك وشارك السؤال: " + SITE_URL + "#daily"
      : "جرّب موقع «ماتيجي نعرف»؛ منصة عربية مجانية بدون تسجيل أو إعلانات فيها مراجعات وأسئلة، أذكار، كتب مسموعة، وحلقات وأدوات مفيدة: " + SITE_URL;
    window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank", "noopener,noreferrer");
  };
  window.shareFacebook = function () {
    window.open("https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(SITE_URL), "_blank", "noopener,noreferrer");
  };
  function fixTexts() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const v = node.nodeValue; if (!v) continue;
      const next = v.replace(/٣\s*لعبة/g, "3 ألعاب")
        .replace(/ابدأ الآن\s*[—-]\s*جميع المحتويات مجانية 100%/g, "ابدأ رحلتك الآن — مجاني 100% بدون تسجيل أو إعلانات");
      if (next !== v) node.nodeValue = next;
    }
    const msg = document.getElementById("secSearchMsg");
    const input = document.getElementById("secSearch");
    if (msg && input && !input.value.trim()) { msg.textContent = ""; msg.classList.add("mn-empty-search-idle"); }
    if (input && msg) input.addEventListener("input", () => {
      msg.classList.toggle("mn-empty-search-idle", !input.value.trim());
    });
  }
  function compactCities() {
    const sel = document.getElementById("city");
    if (!sel || document.getElementById("mnCities")) return;
    const row = document.createElement("div");
    row.id = "mnCities"; row.className = "mn-cities-compact";
    row.setAttribute("role", "group"); row.setAttribute("aria-label", "اختر المحافظة");
    const sync = () => row.querySelectorAll(".mn-city-chip").forEach((c) =>
      c.setAttribute("aria-pressed", c.dataset.v === sel.value ? "true" : "false"));
    Array.from(sel.options).forEach((o) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "mn-city-chip"; b.dataset.v = o.value; b.textContent = o.textContent;
      b.addEventListener("click", () => { sel.value = o.value; sel.dispatchEvent(new Event("change", { bubbles: true })); sync(); });
      row.appendChild(b);
    });
    sel.addEventListener("change", sync);
    const host = sel.closest(".citywrap") || sel.parentElement;
    if (host && host.parentElement) var prow=host.closest(".prow"); if(prow&&prow.parentElement) prow.parentElement.insertBefore(row, prow.nextSibling); else if(host.parentElement) host.parentElement.insertBefore(row, host.nextSibling);
    // External-pack idea integrated safely: expand/collapse the existing
    // horizontal governorate strip instead of adding a second strip/observer.
    if (row.parentElement && !document.getElementById("mnCitiesToggle")) {
      const toggle = document.createElement("button");
      toggle.type = "button"; toggle.id = "mnCitiesToggle"; toggle.className = "mn-cities-toggle";
      toggle.textContent = "عرض كل المحافظات";
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-controls", "mnCities");
      toggle.addEventListener("click", () => {
        const expanded = row.classList.toggle("mn-cities-expanded");
        toggle.setAttribute("aria-expanded", expanded ? "true" : "false");
        toggle.textContent = expanded ? "طيّ المحافظات" : "عرض كل المحافظات";
      });
      row.parentElement.insertBefore(toggle, row.nextSibling);
    }
    sync();
  }
  function repairVideo() {
    document.querySelectorAll("div,section,p").forEach((el) => {
      if (!/An error occurred\.?\s*Try watching this video on www\.youtube\.com/i.test(el.textContent || "")) return;
      const host = el.closest("[data-video-box],.video-box,.intro-video,#introFrame") || el.parentElement;
      if (!host || host.dataset.mnPatched === "1") return;
      host.dataset.mnPatched = "1";
      host.innerHTML = '<div class="mn-video-fallback-card"><strong>الموقع في دقيقة</strong>' +
        '<p style="margin:0;color:#bfd0ca;font-size:.92rem">تعذّر تشغيل المعاينة المضمّنة داخل المتصفح حاليًا. افتح الفيديو التعريفي مباشرة على يوتيوب بدون انقطاع.</p>' +
        '<div class="mn-video-fallback-actions"><a class="mn-video-fallback-btn" href="' + YT_URL + '" target="_blank" rel="noopener noreferrer">مشاهدة على يوتيوب</a>' +
        '<button type="button" class="mn-video-fallback-btn mn-video-fallback-btn--ghost" data-mn-video-retry>إعادة المحاولة</button></div></div>';
      const retry = host.querySelector("[data-mn-video-retry]");
      if (retry) retry.addEventListener("click", () => location.reload());
    });
  }
  function attachQuizShare() {
    const daily = document.getElementById("daily");
    const card = (daily && daily.closest("section,article,div")) || document.getElementById("mbDaily");
    /* البطاقة تُحمّل كسولًا: لا شريط مشاركة قبل ظهور السؤال نفسه */
    if (!card || !card.querySelector(".mbd") || card.querySelector(".mn-quiz-share-bar")) return;
    const bar = document.createElement("div");
    bar.className = "mn-quiz-share-bar";
    bar.innerHTML = '<button type="button" class="mn-quiz-share-btn" data-share="wa">مشاركة السؤال واتساب</button>' +
      '<button type="button" class="mn-quiz-share-btn" data-share="fb">مشاركة فيسبوك</button>';
    bar.querySelector('[data-share="wa"]').addEventListener("click", () => window.shareWhatsApp("quiz"));
    bar.querySelector('[data-share="fb"]').addEventListener("click", () => window.shareFacebook());
    card.appendChild(bar);
  }
  function watchDaily() {
    const host = document.getElementById("mbDaily");
    if (!host || host.dataset.mnWatched) return;
    host.dataset.mnWatched = "1";
    new MutationObserver(() => attachQuizShare()).observe(host, { childList: true, subtree: true });
  }
  function run() { fixTexts(); compactCities(); repairVideo(); attachQuizShare(); watchDaily(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
  // daily question renders async; retry share attach briefly
  let tries = 0; const t = setInterval(() => { fixTexts(); attachQuizShare(); compactCities(); if (++tries > 14) clearInterval(t); }, 800);
})();
