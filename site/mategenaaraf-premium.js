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
        s.src = "/site/assets/bg/" + key + ".js";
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
    document.querySelectorAll("[data-bg-key]").forEach((el) => {
      const key = el.getAttribute("data-bg-key");
      const name = SECTION_MEDIA[key] || TOOL_MEDIA[key];
      if (name) setBg(el, name);
    });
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
