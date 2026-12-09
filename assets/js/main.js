/* ==========================================================================
   Arya Khanal Portfolio — Shared UI (Theme, Clock, Progress, Command Palette, Demos)
   ========================================================================== */

(function () {
  "use strict";

  var root = document.documentElement;
  var themeBtns = document.querySelectorAll("[data-theme-toggle]");

  /* Toast Helper */
  var toastEl = document.createElement("div");
  toastEl.className = "toast";
  toastEl.setAttribute("role", "status");
  toastEl.setAttribute("aria-live", "polite");
  document.body.appendChild(toastEl);
  var toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("show");
    }, 2200);
  }

  /* Theme Switcher */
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
    var storedAccent = localStorage.getItem("ak-accent");
    if (storedAccent === "champagne" || storedAccent === "terracotta" || storedAccent === "sage") {
      root.setAttribute("data-accent", storedAccent);
    }
  } catch (e) {}

  themeBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = getEffectiveTheme() === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  });

  /* Silk Reading Progress Hairline */
  var bar = document.createElement("div");
  bar.className = "read-progress";
  document.body.appendChild(bar);

  function updateProgress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.transform = "scaleX(" + pct + ")";
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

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

  /* Command Palette (Ctrl+K / Cmd+K / Jump button) */
  var inProjectsDir = /\/projects\/[^/]+$/i.test(window.location.pathname);
  var prefix = inProjectsDir ? "../" : "";

  var cmdItems = [
    { label: "Home", hint: "Page", href: prefix + "index.html" },
    { label: "All Projects", hint: "Page", href: prefix + "projects.html" },
    { label: "Skills & Toolbox", hint: "Page", href: prefix + "skills.html" },
    { label: "About & Journey", hint: "Page", href: prefix + "about.html" },
    { label: "Contact", hint: "Page", href: prefix + "contact.html" },
    { label: "01 · Shangri-La Globe Travels", hint: "Case Study", href: prefix + "projects/shangri-la-globe-travels.html" },
    { label: "02 · Aabha Group Pvt. Ltd.", hint: "Case Study", href: prefix + "projects/aabha-group.html" },
    { label: "03 · EduNexus", hint: "Case Study", href: prefix + "projects/edunexus.html" },
    { label: "04 · Creative Nexus Club", hint: "Case Study", href: prefix + "projects/creative-nexus-club.html" },
    { label: "Copy Email (mymailarya0@gmail.com)", hint: "Action", action: "copy-email" },
    { label: "Toggle Dark / Light Theme", hint: "Action", action: "toggle-theme" }
  ];

  var backdrop = document.createElement("div");
  backdrop.className = "cmd-backdrop";
  backdrop.setAttribute("aria-hidden", "true");
  backdrop.innerHTML =
    '<div class="cmd-box" role="dialog" aria-label="Quick navigation">' +
    '<div class="cmd-search-row">' +
    '<span class="mono" style="color:var(--accent)">Jump</span>' +
    '<input type="text" id="cmd-input" placeholder="Search pages, projects, or actions..." autocomplete="off">' +
    '<button type="button" class="mini-btn" id="cmd-close">Esc</button>' +
    "</div>" +
    '<div class="cmd-list" id="cmd-list"></div>' +
    "</div>";
  document.body.appendChild(backdrop);

  var cmdInput = backdrop.querySelector("#cmd-input");
  var cmdList = backdrop.querySelector("#cmd-list");
  var cmdClose = backdrop.querySelector("#cmd-close");

  function renderCmdList(query) {
    var q = (query || "").trim().toLowerCase();
    var filtered = cmdItems.filter(function (item) {
      return !q || item.label.toLowerCase().indexOf(q) !== -1 || item.hint.toLowerCase().indexOf(q) !== -1;
    });

    if (!filtered.length) {
      cmdList.innerHTML = '<div style="padding:14px;color:var(--mute);font-size:14px">No matching destination found.</div>';
      return;
    }

    cmdList.innerHTML = filtered
      .map(function (item, idx) {
        if (item.href) {
          return '<a class="cmd-item" href="' + item.href + '"><span>' + item.label + '</span><span class="mono">' + item.hint + "</span></a>";
        }
        return '<button class="cmd-item" type="button" data-cmd-action="' + item.action + '" data-idx="' + idx + '"><span>' + item.label + '</span><span class="mono">' + item.hint + "</span></button>";
      })
      .join("");

    cmdList.querySelectorAll("[data-cmd-action]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var act = btn.getAttribute("data-cmd-action");
        if (act === "copy-email") {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText("mymailarya0@gmail.com");
          }
          showToast("Copied mymailarya0@gmail.com");
          setCmdOpen(false);
        } else if (act === "toggle-theme") {
          var next = getEffectiveTheme() === "dark" ? "light" : "dark";
          applyTheme(next);
          showToast("Switched to " + next + " theme");
        }
      });
    });
  }

  function setCmdOpen(open) {
    backdrop.classList.toggle("open", open);
    backdrop.setAttribute("aria-hidden", open ? "false" : "true");
    if (open) {
      renderCmdList("");
      cmdInput.value = "";
      setTimeout(function () { cmdInput.focus(); }, 30);
    }
  }

  document.querySelectorAll("[data-cmd-open]").forEach(function (btn) {
    btn.addEventListener("click", function () { setCmdOpen(true); });
  });
  cmdClose.addEventListener("click", function () { setCmdOpen(false); });
  backdrop.addEventListener("click", function (e) {
    if (e.target === backdrop) setCmdOpen(false);
  });
  cmdInput.addEventListener("input", function () {
    renderCmdList(cmdInput.value);
  });

  window.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      setCmdOpen(!backdrop.classList.contains("open"));
    } else if (e.key === "Escape") {
      setDrawer(false);
      setCmdOpen(false);
    }
  });

  /* 4 Bespoke Interactive Project Micro-Demos */
  function initProjectDemos() {
    /* 1. Shangri-La Destination & Module Deck */
    document.querySelectorAll("[data-demo='shangrila']").forEach(function (rootEl) {
      var slides = [
        { tag: "01 / Tour Packages", title: "Package Catalog & Itineraries", body: "Multi-page tour layouts designed for clear browsing of routes, highlights, and pricing tiers across desktop and mobile." },
        { tag: "02 / Agency Services", title: "Travel Services & Support", body: "Dedicated service pages organizing ticketing, guided trips, and custom travel planning without visual clutter." },
        { tag: "03 / Galleries", title: "Destination Image Galleries", body: "Interactive JavaScript gallery views showcasing destinations cleanly with responsive grid spacing." },
        { tag: "04 / PHP Panel", title: "Content & Upload Panel", body: "AI-assisted PHP backend tools enabling package updates and media uploads without editing source code." }
      ];
      var idx = 0;
      var tagEl = rootEl.querySelector(".deck-tag");
      var titleEl = rootEl.querySelector("h4");
      var bodyEl = rootEl.querySelector("p");
      var dots = rootEl.querySelectorAll(".deck-dots button");

      function renderDeck(n) {
        idx = (n + slides.length) % slides.length;
        var s = slides[idx];
        if (tagEl) tagEl.textContent = s.tag;
        if (titleEl) titleEl.textContent = s.title;
        if (bodyEl) bodyEl.textContent = s.body;
        dots.forEach(function (d, i) { d.classList.toggle("active", i === idx); });
      }

      rootEl.querySelectorAll("[data-deck-prev]").forEach(function (b) {
        b.addEventListener("click", function () { renderDeck(idx - 1); });
      });
      rootEl.querySelectorAll("[data-deck-next]").forEach(function (b) {
        b.addEventListener("click", function () { renderDeck(idx + 1); });
      });
      dots.forEach(function (d, i) {
        d.addEventListener("click", function () { renderDeck(i); });
      });
    });

    /* 2. Aabha Group 4-Division Expanding Fan */
    document.querySelectorAll("[data-demo='aabha']").forEach(function (rootEl) {
      var blades = rootEl.querySelectorAll(".fan-blade");
      blades.forEach(function (blade) {
        blade.addEventListener("click", function () {
          blades.forEach(function (b) { b.classList.toggle("active", b === blade); });
        });
        blade.addEventListener("pointerenter", function () {
          blades.forEach(function (b) { b.classList.toggle("active", b === blade); });
        });
      });
    });

    /* 3. EduNexus LMS Stepper */
    document.querySelectorAll("[data-demo='edunexus']").forEach(function (rootEl) {
      var steps = [
        { tag: "Step 01 · MVC Catalog", title: "Browse Available Courses", body: "Learners explore structured course listings rendered through ASP.NET Core MVC views and clean card hierarchy." },
        { tag: "Step 02 · Enrollment", title: "Enroll & Track Progress", body: "Students enroll in selected courses, linking their user account to course modules stored in SQLite." },
        { tag: "Step 03 · Learning", title: "Structured Lessons & Quizzes", body: "Sequential lesson pages paired with interactive quiz modules to verify understanding per topic." },
        { tag: "Step 04 · Security", title: "Role-Based Access Control", body: "C# controllers enforce distinct permissions separating student views from administrative management." }
      ];
      var btns = rootEl.querySelectorAll(".lms-step-btn");
      var tagEl = rootEl.querySelector(".lms-tag");
      var titleEl = rootEl.querySelector("h4");
      var bodyEl = rootEl.querySelector("p");

      btns.forEach(function (btn, i) {
        btn.addEventListener("click", function () {
          btns.forEach(function (b) { b.classList.toggle("active", b === btn); });
          var s = steps[i];
          if (s) {
            if (tagEl) tagEl.textContent = s.tag;
            if (titleEl) titleEl.textContent = s.title;
            if (bodyEl) bodyEl.textContent = s.body;
          }
        });
      });
    });

    /* 4. Creative Nexus Club Live Discovery Filter */
    document.querySelectorAll("[data-demo='creativenexus']").forEach(function (rootEl) {
      var btns = rootEl.querySelectorAll("[data-club-cat]");
      var cards = rootEl.querySelectorAll(".club-pill-card");
      btns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var cat = btn.getAttribute("data-club-cat");
          btns.forEach(function (b) { b.classList.toggle("active", b === btn); });
          cards.forEach(function (c) {
            var match = cat === "all" || c.getAttribute("data-cat") === cat;
            c.classList.toggle("muted", !match);
            c.classList.toggle("matched", cat !== "all" && match);
          });
        });
      });
    });
  }

  initProjectDemos();

  window.PortfolioUI = {
    toast: showToast
  };
})();
