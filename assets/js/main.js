/* ==========================================================================
   Arya Khanal Portfolio — Shared UI Scripts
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
      if (el) el.textContent = "Kathmandu " + t + " NPT";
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

  /* Custom Pointer Cursor */
  var dot = document.getElementById("dot");
  var mx = -100, my = 0, dx = -100, dy = 0;

  if (dot && window.matchMedia && window.matchMedia("(hover: hover)").matches) {
    window.addEventListener("pointermove", function (e) {
      mx = e.clientX;
      my = e.clientY;
      var target = e.target.closest && e.target.closest("a, button, .btn, .proj, .proj-card, .cd, .case-nav-link");
      dot.style.width = dot.style.height = target ? "56px" : "16px";
    });

    (function animateDot() {
      dx += (mx - dx) * 0.2;
      dy += (my - dy) * 0.2;
      dot.style.left = dx + "px";
      dot.style.top = dy + "px";
      requestAnimationFrame(animateDot);
    })();
  }

  /* Hire Pill on Scroll */
  window.addEventListener(
    "scroll",
    function () {
      var hire = document.getElementById("hire");
      if (hire) hire.classList.toggle("show", window.scrollY > window.innerHeight * 0.5);
    },
    { passive: true }
  );

  /* Scroll Reveal & Number Counters */
  function reveal() {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".rv").forEach(function (el) {
      io.observe(el);
    });

    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var targetVal = parseInt(el.getAttribute("data-count") || el.textContent, 10);
          var start = performance.now();
          so.unobserve(el);
          (function step(now) {
            var q = Math.min(1, (now - start) / 1200);
            el.textContent = Math.round(targetVal * (1 - Math.pow(1 - q, 3)));
            if (q < 1) requestAnimationFrame(step);
          })(start);
        }
      });
    });

    document.querySelectorAll(".stats b").forEach(function (b) {
      so.observe(b);
    });
  }

  window.PortfolioUI = {
    reveal: reveal
  };

  /* Auto-run reveal on pages without the preloader */
  if (!document.getElementById("ld")) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", reveal);
    } else {
      reveal();
    }
  }
})();
