(() => {
  "use strict";
  document.body.classList.add("mn-premium");
  // Reuse the site's existing compressed realistic WebP images (each split
  // v7-img-*.js is <180KB) instead of duplicating binary assets.
  const SECTION_MEDIA = {
    quran: "mushaf", study: "study", games: "games", tools: "tools",
    stories: "stories", books: "bg:books", episodes: "episodes", daily: "bg:daily"
  };
  const TOOL_MEDIA = { calc: "bg:tool-calc", converter: "bg:tool-calc", prayer: "mosque", default: "tools" };
  const loaded = {};
  function loadImage(name) {
    if (name.indexOf("bg:") === 0) {
      const key = name.slice(3);
      if (window.MGN_BG && window.MGN_BG[key]) return Promise.resolve(window.MGN_BG[key]);
      if (loaded[name]) return loaded[name];
      loaded[name] = new Promise((resolve) => {
        const s = document.createElement("script");
        s.src = "/site/assets/bg/" + key + ".js?v=2";
        s.onload = () => resolve((window.MGN_BG || {})[key] || "");
        s.onerror = () => resolve("");
        document.head.appendChild(s);
      });
      return loaded[name];
    }
    if (window.MGN_V7_IMG && window.MGN_V7_IMG[name]) return Promise.resolve(window.MGN_V7_IMG[name]);
    if (loaded[name]) return loaded[name];
    loaded[name] = new Promise((resolve) => {
      const s = document.createElement("script");
      s.src = "/site/v7-img-" + name + ".js";
      s.onload = () => resolve((window.MGN_V7_IMG || {})[name] || "");
      s.onerror = () => resolve("");
      document.head.appendChild(s);
    });
    return loaded[name];
  }
  async function setBg(el, name) {
    const url = await loadImage(name);
    if (url) el.style.setProperty("--bg-img", 'url("' + url + '")');
  }
  function applyLiveBackgrounds() {
    /* تحميل كسول: صورة كل بلاطة (WebP base64) لا تُطلب إلا عند اقترابها من
       الشاشة — الهيرو ظاهر فيُحمّل فورًا، وباقي البلاطات (~380KB) تنتظر التمرير.
       البلاطات لها تدرّج لوني ثابت تحت الصورة فلا قفزة ولا فراغ في أي ثيم. */
    const els = Array.from(document.querySelectorAll("[data-bg-key]"));
    const load = (el) => {
      const key = el.getAttribute("data-bg-key");
      const name = SECTION_MEDIA[key] || TOOL_MEDIA[key];
      if (name) setBg(el, name);
    };
    if (!("IntersectionObserver" in window)) { els.forEach(load); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); load(e.target); } });
    }, { rootMargin: "600px" });
    els.forEach((el) => io.observe(el));
  }
  function bindToolHoverPreview() {
    const stage = document.getElementById("mnToolStage");
    if (!stage) return;
    document.querySelectorAll("[data-tool-bg]").forEach((btn) => {
      const setPreview = () => {
        const key = btn.getAttribute("data-tool-bg");
        setBg(stage, TOOL_MEDIA[key] || TOOL_MEDIA.default);
        const label = stage.querySelector("[data-tool-title]");
        if (label) label.textContent = btn.dataset.toolTitle || btn.textContent.trim();
      };
      btn.addEventListener("mouseenter", setPreview);
      btn.addEventListener("focus", setPreview);
      btn.addEventListener("touchstart", setPreview, { passive: true });
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => { applyLiveBackgrounds(); bindToolHoverPreview(); });
  } else { applyLiveBackgrounds(); bindToolHoverPreview(); }
})();
