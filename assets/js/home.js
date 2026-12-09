/* ==========================================================================
   Arya Khanal Portfolio — Home Page Interactions
   ========================================================================== */

(function () {
  "use strict";

  /* Marquee */
  var mq = document.getElementById("mq");
  if (mq) {
    var mqT = ["React", "Tailwind", "JavaScript", "HTML & CSS", "Python", "Java", "MySQL"]
      .map(function (s) {
        return s + " ✦ ";
      })
      .join("");
    mq.textContent = mqT + mqT + mqT + mqT;
  }

  /* Loader */
  var loader = document.getElementById("ld");
  var counterEl = document.getElementById("c");
  if (loader && counterEl) {
    document.body.style.overflow = "hidden";
    var p = 0;
    var iv = setInterval(function () {
      p += Math.floor(Math.random() * 8) + 4;
      if (p >= 100) {
        p = 100;
        clearInterval(iv);
        setTimeout(function () {
          loader.classList.add("done");
          document.body.style.overflow = "";
          if (window.PortfolioUI) window.PortfolioUI.reveal();
        }, 320);
      }
      counterEl.textContent = p;
    }, 80);
  }

  /* Variable-weight Hero Name */
  document.querySelectorAll("#home h1 .l").forEach(function (line) {
    var text = line.textContent;
    line.textContent = "";
    text.split("").forEach(function (ch) {
      var span = document.createElement("span");
      span.textContent = ch;
      line.appendChild(span);
    });
  });

  var letters = document.querySelectorAll("#home h1 .l span");
  var pv = document.getElementById("pv");
  var mx = 0, my = 0, px = 0, py = 0;

  window.addEventListener("pointermove", function (e) {
    mx = e.clientX;
    my = e.clientY;
    letters.forEach(function (s) {
      var r = s.getBoundingClientRect();
      var d = Math.hypot(r.left + r.width / 2 - e.clientX, r.top + r.height / 2 - e.clientY);
      var n = Math.max(0, 1 - d / 340);
      s.style.fontWeight = Math.round(300 + n * 600);
    });
  });

  if (pv) {
    (function followPreview() {
      px += (mx - px) * 0.2;
      py += (my - py) * 0.2;
      pv.style.left = Math.min(window.innerWidth - 340, px + 28) + "px";
      pv.style.top = Math.max(20, py - 70) + "px";
      requestAnimationFrame(followPreview);
    })();

    document.querySelectorAll(".proj").forEach(function (row) {
      row.addEventListener("pointerenter", function () {
        pv.querySelector("h4").textContent = row.dataset.t || "";
        pv.querySelector("p").textContent = row.dataset.d || "";
        pv.querySelector(".mono:last-child").textContent = row.dataset.s || "";
        pv.classList.add("on");
      });
      row.addEventListener("pointerleave", function () {
        pv.classList.remove("on");
      });
    });
  }

  /* 3D Interactive Card */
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
  }
})();
