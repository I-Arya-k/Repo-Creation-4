/* ==========================================================================
   Arya Khanal Portfolio — Shared UI Scripts (Theme, Clock, Mobile Menu)
   ========================================================================== */

(function () {
  "use strict";

  var root = document.documentElement;
  var themeBtns = document.querySelectorAll("[data-theme-toggle]");

  function getEffectiveTheme() {
    var saved = root.getAttribute("data-theme");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("ak-theme", theme);
    } catch (e) {}
    themeBtns.forEach(function (btn) {
      btn.textContent = theme === "dark" ? "Light" : "Dark";
      btn.setAttribute("aria-label", "Switch to " + (theme === "dark" ? "light" : "dark") + " theme");
    });
  }

  try {
    var stored = localStorage.getItem("ak-theme");
    if (stored === "light" || stored === "dark") {
      applyTheme(stored);
    } else {
      themeBtns.forEach(function (btn) {
        var cur = getEffectiveTheme();
        btn.textContent = cur === "dark" ? "Light" : "Dark";
      });
    }
  } catch (e) {}

  themeBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = getEffectiveTheme() === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  });

  /* Kathmandu Clock */
  function updateClock() {
    var t = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Kathmandu"
    }).format(new Date());
    ["clk", "clk2"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.textContent = "Kathmandu · " + t + " NPT";
    });
  }
  updateClock();
  setInterval(updateClock, 30000);

  /* Mobile Drawer */
  var drawer = document.getElementById("nav-drawer");
  var openBtn = document.getElementById("menu-open");
  var closeBtn = document.getElementById("menu-close");

  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (openBtn) openBtn.addEventListener("click", function () { setDrawer(true); });
  if (closeBtn) closeBtn.addEventListener("click", function () { setDrawer(false); });
  if (drawer) {
    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setDrawer(false); });
    });
  }
  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setDrawer(false);
  });
})();
