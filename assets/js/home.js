/* ==========================================================================
   Arya Khanal Portfolio — Home Page Interactions (Loader & 3D Silver/Black Card)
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
        }, 280);
      }
      counterEl.textContent = p;
    }, 65);
  }

  /* 3D Interactive Silver / Sleek Black Card */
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
})();
