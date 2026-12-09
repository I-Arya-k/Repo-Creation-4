/* ==========================================================================
   Arya Khanal Portfolio — Home Page Interactions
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
      p += Math.floor(Math.random() * 11) + 7;
      if (p >= 100) {
        p = 100;
        clearInterval(iv);
        setTimeout(function () {
          loader.classList.add("done");
          document.body.style.overflow = "";
        }, 250);
      }
      counterEl.textContent = p;
      if (fillEl) fillEl.style.width = p + "%";
    }, 60);
  }

  /* 3D Interactive Silver / Matte Black Card */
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

  /* Tactile Hero Focus Lens Switcher */
  var lensBtns = document.querySelectorAll("[data-lens]");
  var lensLead = document.getElementById("hero-lead");
  var lensCopy = {
    frontend:
      "Frontend developer & BSc (Hons) IT student in Kathmandu. I design and build responsive interfaces with HTML, CSS, JavaScript, React, and Tailwind.",
    client:
      "Currently shaping multi-page client websites for Shangri-La Globe Travels and Aabha Group Pvt. Ltd., pairing responsive UI craft with AI-assisted PHP panels.",
    fullstack:
      "Growing steadily from frontend engineering into full-stack systems—exploring PHP, Node.js, MySQL, and ASP.NET Core MVC through hands-on builds like EduNexus."
  };

  if (lensBtns.length && lensLead) {
    lensBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-lens");
        lensBtns.forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        if (lensCopy[key]) lensLead.textContent = lensCopy[key];
      });
    });
  }

  /* Interactive Split-Pane Project Stage */
  var stageItems = document.querySelectorAll(".stage-item[data-project]");
  var stagePanel = document.getElementById("stage-panel");

  var projectArt = {
    shangrila:
      '<svg viewBox="0 0 400 180" fill="none" aria-hidden="true">' +
      '<path d="M-20 150 Q 80 65, 190 110 T 420 55" stroke="currentColor" stroke-opacity="0.24" stroke-width="1.2"/>' +
      '<path d="M-20 165 Q 100 95, 210 128 T 420 85" stroke="currentColor" stroke-opacity="0.16" stroke-width="1"/>' +
      '<path d="M-20 125 Q 70 40, 175 88 T 420 35" stroke="var(--accent)" stroke-opacity="0.55" stroke-width="1.3"/>' +
      '<circle cx="290" cy="58" r="18" stroke="var(--accent)" stroke-opacity="0.55" stroke-width="1.2"/>' +
      '</svg>',
    aabha:
      '<svg viewBox="0 0 400 180" fill="none" aria-hidden="true">' +
      '<line x1="200" y1="0" x2="200" y2="180" stroke="currentColor" stroke-opacity="0.16" stroke-width="1"/>' +
      '<line x1="0" y1="90" x2="400" y2="90" stroke="currentColor" stroke-opacity="0.16" stroke-width="1"/>' +
      '<rect x="130" y="34" width="140" height="112" stroke="var(--accent)" stroke-opacity="0.5" stroke-width="1.2"/>' +
      '<circle cx="200" cy="90" r="24" stroke="currentColor" stroke-opacity="0.28" stroke-width="1.2"/>' +
      '</svg>',
    edunexus:
      '<svg viewBox="0 0 400 180" fill="none" aria-hidden="true">' +
      '<rect x="44" y="32" width="88" height="44" stroke="currentColor" stroke-opacity="0.22"/>' +
      '<rect x="156" y="32" width="88" height="44" stroke="var(--accent)" stroke-opacity="0.6"/>' +
      '<rect x="268" y="32" width="88" height="44" stroke="currentColor" stroke-opacity="0.22"/>' +
      '<rect x="100" y="102" width="88" height="44" stroke="currentColor" stroke-opacity="0.22"/>' +
      '<rect x="212" y="102" width="88" height="44" stroke="var(--accent)" stroke-opacity="0.6"/>' +
      '<line x1="200" y1="76" x2="144" y2="102" stroke="currentColor" stroke-opacity="0.24"/>' +
      '<line x1="200" y1="76" x2="256" y2="102" stroke="currentColor" stroke-opacity="0.24"/>' +
      '</svg>',
    creativenexus:
      '<svg viewBox="0 0 400 180" fill="none" aria-hidden="true">' +
      '<circle cx="200" cy="90" r="64" stroke="currentColor" stroke-opacity="0.18"/>' +
      '<circle cx="200" cy="90" r="38" stroke="var(--accent)" stroke-opacity="0.55"/>' +
      '<circle cx="264" cy="90" r="5" fill="var(--accent)" fill-opacity="0.7"/>' +
      '<circle cx="152" cy="54" r="4" fill="currentColor" fill-opacity="0.45"/>' +
      '<circle cx="168" cy="134" r="4" fill="currentColor" fill-opacity="0.45"/>' +
      '<line x1="152" y1="54" x2="264" y2="90" stroke="currentColor" stroke-opacity="0.2"/>' +
      '<line x1="264" y1="90" x2="168" y2="134" stroke="currentColor" stroke-opacity="0.2"/>' +
      '</svg>'
  };

  function updateStage(item) {
    if (!stagePanel || !item) return;
    stageItems.forEach(function (el) {
      el.classList.toggle("active", el === item);
    });

    var key = item.getAttribute("data-project");
    var title = item.getAttribute("data-title") || "";
    var num = item.getAttribute("data-num") || "";
    var tag = item.getAttribute("data-tag") || "";
    var desc = item.getAttribute("data-desc") || "";
    var stack = item.getAttribute("data-stack") || "";
    var href = item.getAttribute("href") || "#";
    var plateTitle = item.getAttribute("data-plate") || title;

    var artEl = stagePanel.querySelector(".cover-plate-art");
    var plateNumEl = stagePanel.querySelector(".cover-plate-num");
    var plateTagEl = stagePanel.querySelector(".cover-plate-tag");
    var plateTitleEl = stagePanel.querySelector(".cover-plate-title");
    var metaEl = stagePanel.querySelector(".stage-panel-meta");
    var h3El = stagePanel.querySelector("h3");
    var pEl = stagePanel.querySelector("p");
    var stackEl = stagePanel.querySelector(".stage-stack");
    var linkEl = stagePanel.querySelector(".stage-link");

    if (artEl) artEl.innerHTML = projectArt[key] || "";
    if (plateNumEl) plateNumEl.textContent = "Folio " + num;
    if (plateTagEl) plateTagEl.textContent = tag;
    if (plateTitleEl) plateTitleEl.textContent = plateTitle;
    if (metaEl) metaEl.innerHTML = "<span>" + num + "</span><span>" + tag + "</span>";
    if (h3El) h3El.textContent = title;
    if (pEl) pEl.textContent = desc;
    if (stackEl) stackEl.textContent = stack;
    if (linkEl) linkEl.setAttribute("href", href);
  }

  if (stageItems.length && stagePanel) {
    stageItems.forEach(function (item) {
      item.addEventListener("pointerenter", function () {
        updateStage(item);
      });
      item.addEventListener("focus", function () {
        updateStage(item);
      });
    });
  }
})();
