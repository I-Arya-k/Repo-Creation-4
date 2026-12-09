/* ==========================================================================
   Arya Khanal Portfolio — Subpages (Projects Filter, Interactive Previews, Form)
   ========================================================================== */

(function () {
  "use strict";

  /* Projects Category Filter */
  var filterBtns = document.querySelectorAll("[data-filter]");
  var spreads = document.querySelectorAll(".proj-spread[data-category]");
  var countEl = document.getElementById("proj-count");

  if (filterBtns.length && spreads.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var filter = btn.getAttribute("data-filter");
        filterBtns.forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });

        var shown = 0;
        spreads.forEach(function (card) {
          var cats = (card.getAttribute("data-category") || "").split(" ");
          var match = filter === "all" || cats.indexOf(filter) !== -1;
          card.classList.toggle("is-hidden", !match);
          if (match) shown += 1;
        });

        if (countEl) {
          countEl.textContent = "Showing " + shown + " of " + spreads.length + " projects";
        }
      });
    });
  }

  /* Interactive Live Preview Tabs on Projects & Case Study Pages */
  document.querySelectorAll(".live-preview").forEach(function (box) {
    var tabs = box.querySelectorAll("[data-tab-target]");
    var panels = box.querySelectorAll("[data-tab-pane]");
    if (!tabs.length || !panels.length) return;

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var target = tab.getAttribute("data-tab-target");
        tabs.forEach(function (t) {
          t.classList.toggle("active", t === tab);
        });
        panels.forEach(function (p) {
          p.style.display = p.getAttribute("data-tab-pane") === target ? "flex" : "none";
        });
      });
    });
  });

  /* Copy Email Helper */
  var copyBtn = document.getElementById("copy-email");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var email = "mymailarya0@gmail.com";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          copyBtn.textContent = "Copied!";
          setTimeout(function () {
            copyBtn.textContent = "Copy email";
          }, 1800);
        });
      }
    });
  }

  /* Interactive Contact Mailto Composer */
  var form = document.getElementById("contact-form");
  var statusEl = document.getElementById("form-status");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (document.getElementById("c-name").value || "").trim();
      var email = (document.getElementById("c-email").value || "").trim();
      var topic = (document.getElementById("c-topic").value || "Project Inquiry").trim();
      var message = (document.getElementById("c-message").value || "").trim();

      if (!name || !email || !message) {
        if (statusEl) statusEl.textContent = "Please fill in your name, email, and message.";
        return;
      }

      var subject = encodeURIComponent("[Portfolio] " + topic + " — " + name);
      var body = encodeURIComponent(
        "Name: " + name + "\nEmail: " + email + "\nTopic: " + topic + "\n\n" + message
      );
      if (statusEl) {
        statusEl.textContent = "Opening your email client to send directly to mymailarya0@gmail.com...";
      }
      window.location.href = "mailto:mymailarya0@gmail.com?subject=" + subject + "&body=" + body;
    });
  }
})();
