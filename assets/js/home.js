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

  /* Active Chapter Rail Tracking */
  var railLinks = document.querySelectorAll(".chapter-rail a[href^='#']");
  if (railLinks.length && "IntersectionObserver" in window) {
    var railObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = "#" + entry.target.id;
            railLinks.forEach(function (a) {
              a.classList.toggle("active", a.getAttribute("href") === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px" }
    );
    railLinks.forEach(function (a) {
      var target = document.querySelector(a.getAttribute("href"));
      if (target) railObserver.observe(target);
    });
  }

  /* Live Interactive Project Stage (Real Project Sections) */
  var projectSpecs = {
    shangrila: {
      num: "01",
      tag: "Client · 2025 · In Progress",
      title: "Shangri-La Globe Travels",
      desc: "Multi-page travel agency website featuring tour packages, travel services, and destination galleries. Frontend and layouts by me, with AI-assisted PHP content management and uploads.",
      stack: "HTML · CSS · JS · PHP (AI-assisted)",
      href: "projects/shangri-la-globe-travels.html",
      tabs: [
        {
          label: "Tour Packages",
          heading: "Multi-page Package Listings",
          text: "Structured pages presenting curated travel packages clearly across mobile and desktop screens.",
          items: ["Responsive grids", "Package details", "Mobile layout"]
        },
        {
          label: "Services",
          heading: "Travel Services Overview",
          text: "Clear breakdown of agency services with scannable layout hierarchy and consistent navigation.",
          items: ["Service sections", "Clean navigation", "HTML5 & CSS3"]
        },
        {
          label: "Galleries",
          heading: "Destination Image Galleries",
          text: "Interactive JavaScript gallery views showcasing destinations without clutter.",
          items: ["Interactive JS", "Responsive images", "Gallery layout"]
        },
        {
          label: "PHP Panel",
          heading: "Content Panel & Uploads",
          text: "AI-assisted PHP backend workflow for managing package entries and uploading media.",
          items: ["PHP (AI-assisted)", "Image uploads", "Content updates"]
        }
      ]
    },
    aabha: {
      num: "02",
      tag: "Client · 2025 · In Progress",
      title: "Aabha Group Pvt. Ltd.",
      desc: "Corporate website uniting media, advertising, IT hardware, and consultancy divisions with responsive layouts, interactive components, and AI-assisted PHP admin uploads.",
      stack: "HTML · CSS · JS · PHP (AI-assisted)",
      href: "projects/aabha-group.html",
      tabs: [
        {
          label: "Media & Ads",
          heading: "Media & Advertising Divisions",
          text: "Dedicated corporate sections highlighting media production and advertising services under one brand.",
          items: ["Division pages", "Editorial layout", "Responsive UI"]
        },
        {
          label: "IT Hardware",
          heading: "IT Hardware Division",
          text: "Structured presentation for hardware solutions integrated cleanly into the main company navigation.",
          items: ["Product overview", "Interactive UI", "JS components"]
        },
        {
          label: "Consultancy",
          heading: "Consultancy Services",
          text: "Focused corporate overview allowing prospective clients to inspect advisory offerings quickly.",
          items: ["Service layout", "Mobile-first", "Clear hierarchy"]
        },
        {
          label: "Admin & Uploads",
          heading: "AI-Assisted PHP Admin",
          text: "PHP content management and file upload tools developed with AI assistance while learning backend flow.",
          items: ["PHP (AI-assisted)", "Admin panel", "File uploads"]
        }
      ]
    },
    edunexus: {
      num: "03",
      tag: "Academic · LMS",
      title: "EduNexus",
      desc: "Academic learning management system supporting course browsing, enrollment, structured lessons, quizzes, and role-based access. Built with AI assistance as a full-stack learning project.",
      stack: "ASP.NET Core MVC · C# · SQLite",
      href: "projects/edunexus.html",
      tabs: [
        {
          label: "Courses",
          heading: "Course Catalog & Enrollment",
          text: "Students browse available academic courses and enroll directly through server-rendered MVC views.",
          items: ["Course browsing", "Enrollment flow", "MVC views"]
        },
        {
          label: "Lessons & Quizzes",
          heading: "Structured Lessons & Assessments",
          text: "Organized lesson modules paired with quiz checks backed by relational persistence.",
          items: ["Lesson modules", "Quiz system", "SQLite storage"]
        },
        {
          label: "Role Access",
          heading: "Role-Based Access Control",
          text: "Separates student and administrative capabilities across C# controllers and routes.",
          items: ["ASP.NET Core MVC", "C# controllers", "Role permissions"]
        }
      ]
    },
    creativenexus: {
      num: "04",
      tag: "Academic · Frontend",
      title: "Creative Nexus Club",
      desc: "Multi-page website for discovering student clubs, activities, and creative experiences across Nepal, built with semantic HTML, CSS, and interactive JavaScript components.",
      stack: "HTML · CSS · JavaScript",
      href: "projects/creative-nexus-club.html",
      tabs: [
        {
          label: "Club Discovery",
          heading: "Explore Clubs Across Nepal",
          text: "Multi-page structure helping visitors browse clubs and creative communities effortlessly.",
          items: ["Multi-page HTML", "Club listings", "Clear navigation"]
        },
        {
          label: "Activities",
          heading: "Creative Experiences & Events",
          text: "Organized activity sections with readable typography and responsive grids.",
          items: ["Activity cards", "Responsive CSS", "Mobile-first"]
        },
        {
          label: "Interactive UI",
          heading: "Vanilla JavaScript Craft",
          text: "Lightweight interactive components written in pure JavaScript without external libraries.",
          items: ["Vanilla JS", "Zero dependencies", "Fast loads"]
        }
      ]
    }
  };

  var stageItems = document.querySelectorAll(".stage-item[data-project]");
  var stagePanel = document.getElementById("stage-panel");

  function renderStageTab(spec, tabIdx) {
    if (!stagePanel || !spec) return;
    var tab = spec.tabs[tabIdx] || spec.tabs[0];
    var tabsEl = stagePanel.querySelector(".live-preview-tabs");
    var bodyEl = stagePanel.querySelector(".lp-body");

    if (tabsEl) {
      tabsEl.innerHTML = spec.tabs
        .map(function (t, i) {
          return (
            '<button class="lp-tab' +
            (i === tabIdx ? " active" : "") +
            '" type="button" data-lp-tab="' +
            i +
            '">' +
            t.label +
            "</button>"
          );
        })
        .join("");

      tabsEl.querySelectorAll(".lp-tab").forEach(function (btn) {
        btn.addEventListener("click", function () {
          renderStageTab(spec, parseInt(btn.getAttribute("data-lp-tab"), 10));
        });
      });
    }

    if (bodyEl && tab) {
      bodyEl.innerHTML =
        "<div><strong>" +
        tab.heading +
        '</strong><p style="margin-top:6px">' +
        tab.text +
        '</p></div><div class="lp-items">' +
        tab.items
          .map(function (it) {
            return "<span>" + it + "</span>";
          })
          .join("") +
        "</div>";
    }
  }

  function updateStage(item) {
    if (!stagePanel || !item) return;
    var key = item.getAttribute("data-project");
    var spec = projectSpecs[key];
    if (!spec) return;

    stageItems.forEach(function (el) {
      el.classList.toggle("active", el === item);
    });

    var metaEl = stagePanel.querySelector(".stage-panel-meta");
    var h3El = stagePanel.querySelector("h3");
    var descEl = stagePanel.querySelector(".stage-desc");
    var stackEl = stagePanel.querySelector(".stage-stack");
    var linkEl = stagePanel.querySelector(".stage-link");

    if (metaEl) metaEl.innerHTML = "<span>Folio " + spec.num + "</span><span>" + spec.tag + "</span>";
    if (h3El) h3El.textContent = spec.title;
    if (descEl) descEl.textContent = spec.desc;
    if (stackEl) stackEl.textContent = spec.stack;
    if (linkEl) linkEl.setAttribute("href", spec.href);

    renderStageTab(spec, 0);
  }

  if (stageItems.length && stagePanel) {
    updateStage(stageItems[0]);
    stageItems.forEach(function (item) {
      item.addEventListener("pointerenter", function () {
        updateStage(item);
      });
      item.addEventListener("focus", function () {
        updateStage(item);
      });
    });
  }

  /* Interactive Stack Highlighter (Toolbox) */
  var stackBtns = document.querySelectorAll("[data-stack-filter]");
  var stackCells = document.querySelectorAll(".specimen-cell[data-stack-cat]");
  if (stackBtns.length && stackCells.length) {
    stackBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var filter = btn.getAttribute("data-stack-filter");
        stackBtns.forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        stackCells.forEach(function (cell) {
          var cat = cell.getAttribute("data-stack-cat");
          var match = filter === "all" || cat === filter;
          cell.classList.toggle("dimmed", !match);
          cell.classList.toggle("highlighted", filter !== "all" && match);
        });
      });
    });
  }
})();
