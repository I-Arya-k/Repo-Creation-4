/* ==========================================================================
   Arya Khanal Portfolio — Subpages (Projects Filter & Contact Letter Preview)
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

  /* Copy Email Helper */
  var copyBtn = document.getElementById("copy-email");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var email = "mymailarya0@gmail.com";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          copyBtn.textContent = "Copied!";
          if (window.PortfolioUI) window.PortfolioUI.toast("Copied mymailarya0@gmail.com");
          setTimeout(function () {
            copyBtn.textContent = "Copy email";
          }, 1800);
        });
      }
    });
  }

  /* Interactive Contact Mailto Composer + Live Letter Preview */
  var form = document.getElementById("contact-form");
  var statusEl = document.getElementById("form-status");
  var previewSubject = document.getElementById("lp-subject");
  var previewBody = document.getElementById("lp-body");

  if (form) {
    var nameIn = document.getElementById("c-name");
    var emailIn = document.getElementById("c-email");
    var topicIn = document.getElementById("c-topic");
    var msgIn = document.getElementById("c-message");

    function updateLetterPreview() {
      if (!previewSubject || !previewBody) return;
      var n = (nameIn.value || "Your Name").trim();
      var t = (topicIn.value || "Client Website").trim();
      var m = (msgIn.value || "Start typing your message to preview how your note will look...").trim();
      previewSubject.textContent = "[Portfolio] " + t + " — " + n;
      previewBody.textContent = m;
    }

    [nameIn, topicIn, msgIn].forEach(function (el) {
      if (el) el.addEventListener("input", updateLetterPreview);
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (nameIn.value || "").trim();
      var email = (emailIn.value || "").trim();
      var topic = (topicIn.value || "Project Inquiry").trim();
      var message = (msgIn.value || "").trim();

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
