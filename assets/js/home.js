/* ==========================================================================
   Arya Khanal Portfolio — Home Page Interactions
   ========================================================================== */

(function () {
  "use strict";

  /* Loader Curtain */
  var loader = document.getElementById("ld");
  var counterEl = document.getElementById("c");
  if (loader && counterEl) {
    document.body.style.overflow = "hidden";
    var p = 0;
    var iv = setInterval(function () {
      p += Math.floor(Math.random() * 10) + 7;
      if (p >= 100) {
        p = 100;
        clearInterval(iv);
        setTimeout(function () {
          loader.classList.add("done");
          document.body.style.overflow = "";
        }, 250);
      }
      counterEl.textContent = p;
    }, 60);
  }

  /* Pause-on-Hover Editorial Ribbon */
  var track = document.getElementById("ribbon-track");
  if (track) {
    var t = ["React & Tailwind", "Responsive UI", "JavaScript ES6+", "Client Websites", "Full-Stack Learning", "Kathmandu, Nepal"]
      .map(function (s) {
        return s + " ✦ ";
      })
      .join("");
    track.textContent = t + t + t + t;
  }

  /* Magnetic Champagne Spotlight on Hero */
  var hero = document.querySelector(".hero-left");
  if (hero) {
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      var x = ((e.clientX - r.left) / r.width) * 100;
      var y = ((e.clientY - r.top) / r.height) * 100;
      hero.style.setProperty("--hx", x.toFixed(1) + "%");
      hero.style.setProperty("--hy", y.toFixed(1) + "%");
    });
  }

  /* 3D Interactive Silver Front / Sleek Black Back Card */
  var cd = document.getElementById("cd");
  if (cd) {
    cd.addEventListener("pointermove", function (e) {
      var r = cd.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width;
      var y = (e.clientY - r.top) / r.height;
      cd.style.setProperty("--ry", (x - 0.5) * 22 + "deg");
      cd.style.setProperty("--rx", (0.5 - y) * 18 + "deg");
      cd.style.setProperty("--mx", x * 100 + "%");
      cd.style.setProperty("--my", y * 100 + "%");
    });
    cd.addEventListener("pointerleave", function () {
      cd.style.setProperty("--ry", "0deg");
      cd.style.setProperty("--rx", "0deg");
    });
    cd.addEventListener("click", function (e) {
      if (e.target && e.target.closest && e.target.closest(".card-copy-trigger")) return;
      cd.classList.toggle("fl");
    });
    cd.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        cd.classList.toggle("fl");
      }
    });

    var copyBtn = cd.querySelector(".card-copy-trigger");
    if (copyBtn) {
      copyBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText("mymailarya0@gmail.com");
        }
        if (window.PortfolioUI) window.PortfolioUI.toast("Copied mymailarya0@gmail.com");
      });
    }
  }

  /* Live UI Radius Playground */
  document.querySelectorAll("[data-radius-opt]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var val = btn.getAttribute("data-radius-opt");
      document.documentElement.style.setProperty("--radius-ui", val);
      document.querySelectorAll("[data-radius-opt]").forEach(function (b) {
        b.classList.toggle("active", b === btn);
      });
      if (window.PortfolioUI) window.PortfolioUI.toast("Corner radius set to " + val);
    });
  });

  /* Live Accent Theme Switcher (Champagne / Terracotta / Sage) */
  var accentBtns = document.querySelectorAll("[data-accent-opt]");
  if (accentBtns.length) {
    var currentAccent = document.documentElement.getAttribute("data-accent") || "champagne";
    accentBtns.forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-accent-opt") === currentAccent);
      b.addEventListener("click", function () {
        var val = b.getAttribute("data-accent-opt");
        if (val === "champagne") {
          document.documentElement.removeAttribute("data-accent");
        } else {
          document.documentElement.setAttribute("data-accent", val);
        }
        try {
          localStorage.setItem("ak-accent", val);
        } catch (e) {}
        accentBtns.forEach(function (x) {
          x.classList.toggle("active", x === b);
        });
        if (window.PortfolioUI) window.PortfolioUI.toast("Accent switched to " + val);
      });
    });
  }

  /* Scroll-Drawn Journey Spine */
  var spineWrap = document.getElementById("journey-spine");
  var spineFill = document.getElementById("spine-fill");
  if (spineWrap && spineFill) {
    function updateSpine() {
      var r = spineWrap.getBoundingClientRect();
      var vh = window.innerHeight;
      var progress = (vh * 0.72 - r.top) / Math.max(1, r.height);
      var clamped = Math.min(1, Math.max(0.12, progress));
      spineFill.style.transform = "scaleY(" + clamped.toFixed(3) + ")";
    }
    window.addEventListener("scroll", updateSpine, { passive: true });
    updateSpine();
  }
})();
