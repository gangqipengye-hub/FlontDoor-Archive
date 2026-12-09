/* Mounts MeTube glass on the archive page.
   Does not read or write jiu-zhan-jiapu-v0.1-custom-sites. */
(function () {
  "use strict";

  var THEME_KEY = "jiu-zhan-jiapu-theme";
  var FROSTED = {
    secondary: 1,
    danger: 1,
    "relation-tag": 1,
    "relation-line": 1,
    "graph-node": 1,
    "graph-edge": 1,
    "case-open": 1,
    "icon-button": 1,
    "visual-panel-close": 1
  };
  var SPOTLIGHT = { "tl-card": 1, "case-hit": 1, "graph-card": 1 };
  var GLARE = { "case-detail": 1, "work-card": 1 };

  function reducedMotion() {
    if (document.documentElement.getAttribute("data-motion") === "reduced") return true;
    try {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (error) {
      return false;
    }
  }

  function syncThemeControl() {
    var dark = document.body.classList.contains("theme-dark");
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
  }

  var themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = !document.body.classList.contains("theme-dark");
      document.body.classList.toggle("theme-dark", next);
      try {
        localStorage.setItem(THEME_KEY, next ? "dark" : "light");
      } catch (error) {}
      syncThemeControl();
    });
  }
  syncThemeControl();

  document.addEventListener("click", function (event) {
    var button = event.target.closest && event.target.closest("[data-action^='motion-']");
    if (!button || !window.meTubeMotion) return;
    var action = button.getAttribute("data-action");
    if (action === "motion-auto") window.meTubeMotion.set("auto");
    else if (action === "motion-full") window.meTubeMotion.set("full");
    else if (action === "motion-reduced") window.meTubeMotion.set("reduced");
  });

  function decorateButton(el) {
    if (!el || el.nodeType !== 1) return;
    if (el.closest && el.closest("#visual-panel")) return;
    if (el.id === "visual-toggle" || el.id === "theme-toggle") return;
    if (el.classList.contains("button")) return;
    var tag = el.tagName;
    if (tag !== "BUTTON" && !(tag === "A" && el.classList.contains("btn"))) return;
    el.classList.add("button");
    var frosted = false;
    el.classList.forEach(function (name) {
      if (FROSTED[name]) frosted = true;
    });
    if (!frosted) el.classList.add("primary");
  }

  function decorateCard(el) {
    if (!el || el.nodeType !== 1 || !el.classList) return;
    var spotlight = false;
    var glare = false;
    el.classList.forEach(function (name) {
      if (SPOTLIGHT[name]) spotlight = true;
      if (GLARE[name]) glare = true;
    });
    if (spotlight) el.setAttribute("data-spotlight-card", "");
    if (glare) el.setAttribute("data-glare", "");
    if (spotlight || glare) {
      if (!el.hasAttribute("data-animated-content")) el.setAttribute("data-animated-content", "");
      if (!el.hasAttribute("data-glass-motion")) el.setAttribute("data-glass-motion", "");
    }
    if (el.classList.contains("save-conflict") || el.classList.contains("import-conflict")) {
      el.classList.add("panel");
      if (!el.hasAttribute("data-glass-motion")) el.setAttribute("data-glass-motion", "");
    }
    if (el.classList.contains("btn-row") || el.classList.contains("relation-tags") || el.classList.contains("graph-row")) {
      el.setAttribute("data-spotlight", "");
    }
  }

  function decorateTree(root) {
    if (!root) return;
    if (root.nodeType === 1) {
      decorateButton(root);
      decorateCard(root);
    }
    if (!root.querySelectorAll) return;
    root.querySelectorAll("button, a.btn").forEach(decorateButton);
    root.querySelectorAll(
      ".tl-card, .case-hit, .graph-card, .case-detail, .work-card, .save-conflict, .import-conflict, .btn-row, .relation-tags, .graph-row"
    ).forEach(decorateCard);
  }

  function remountBits() {
    if (window.meTubeSpotlight) window.meTubeSpotlight.mount(document);
    if (window.meTubeGlare) window.meTubeGlare.mount(document);
    if (window.meTubeShinyTitle) window.meTubeShinyTitle.mount(document);
    if (window.meTubeScrollReveal) window.meTubeScrollReveal.mount(document.body);
  }

  var applying = false;
  var queued = 0;
  function scheduleDecorate() {
    if (applying || queued) return;
    queued = window.requestAnimationFrame(function () {
      queued = 0;
      applying = true;
      try {
        decorateTree(document);
        remountBits();
      } finally {
        window.setTimeout(function () {
          applying = false;
        }, 0);
      }
    });
  }

  if (document.body) {
    new MutationObserver(scheduleDecorate).observe(document.body, { childList: true, subtree: true });
  }

  function bindScenePointer() {
    var field = document.querySelector(".scene-field");
    if (!field) return;
    var frame = 0;
    var x = 0;
    var y = 0;
    function leave() {
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
      field.classList.remove("is-lit");
    }
    function paint() {
      frame = 0;
      if (reducedMotion() || document.hidden || document.documentElement.getAttribute("data-glass") === "off") {
        leave();
        return;
      }
      field.style.setProperty("--scene-pointer-x", x + "px");
      field.style.setProperty("--scene-pointer-y", y + "px");
      field.classList.add("is-lit");
    }
    document.addEventListener("pointermove", function (event) {
      if (reducedMotion() || document.hidden || event.pointerType === "touch") return;
      if (document.documentElement.getAttribute("data-glass") === "off") {
        leave();
        return;
      }
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(paint);
    }, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) leave();
    });
  }

  function start() {
    decorateTree(document);
    remountBits();
    bindScenePointer();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();
