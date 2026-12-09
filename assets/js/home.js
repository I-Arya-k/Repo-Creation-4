/* ==========================================================================
   Arya Khanal Portfolio — Home Page Interactions (Loader, 3D Card, Tabs)
   ========================================================================== */

(function () {
  "use strict";

  /* Loader Curtain */
  var loader = document.getElementById("ld");
  var counterEl = document.getElementById("c");
  var fillEl = document.getElementById("ld-fill");
  if (loader && counterEl) {
    document.body.style.overflow = "hidden";
    var p = 0;
    var iv = setInterval(function () {
      p += Math.floor(Math.random() * 10) + 6;
      if (p >= 100) {
        p = 100;
        clearInterval(iv);
        setTimeout(function () {
          loader.classList.add("done");
          document.body.style.overflow = "";
        }, 260);
      }
      counterEl.textContent = p;
      if (fillEl) fillEl.style.width = p + "%";
    }, 65);
  }

  /* Tech Ribbon */
  var track = document.getElementById("ribbon-track");
  if (track) {
    var text = ["React", "Tailwind CSS", "JavaScript", "HTML5 & CSS3", "Python", "Java", "MySQL", "ASP.NET Core MVC"]
      .map(function (s) {
        return s + " · ";
      })
      .join("");
    track.textContent = text + text + text + text;
  }

  /* 3D Interactive Silver/Black Card */
  var cd = document.getElementById("cd");
  if (cd) {
    cd.addEventListener("pointermove", function (e) {
      var r = cd.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width;
      var y = (e.clientY - r.top) / r.height;
      cd.style.setProperty("--ry", (x - 0.5) * 20 + "deg");
      cd.style.setProperty("--rx", (0.5 - y) * 16 + "deg");
      cd.style.setProperty("--mx", x * 100 + "%");
      cd.style.setProperty("--my", y * 100 + "%");
    });
    cd.addEventListener("pointerleave", function () {
      cd.style.setProperty("--ry", "0deg");
      cd.style.setProperty("--rx", "0deg");
    });
    cd.addEventListener("click", function () {
      cd.classList.toggle("fl");
    });
    cd.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        cd.classList.toggle("fl");
      }
    });
  }

  /* Interactive About Tabs */
  var tabBtns = document.querySelectorAll("[data-tab]");
  var tabPanels = document.querySelectorAll("[data-panel]");
  if (tabBtns.length && tabPanels.length) {
    tabBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-tab");
        tabBtns.forEach(function (b) {
          b.classList.toggle("active", b === btn);
          b.setAttribute("aria-selected", b === btn ? "true" : "false");
        });
        tabPanels.forEach(function (panel) {
          panel.classList.toggle("active", panel.getAttribute("data-panel") === target);
        });
      });
    });
  }
})();
