/* Pratham More — portfolio interactions.
   Nav, active-section highlighting, scroll reveal, hero role rotator,
   project rendering/filtering + case-study dialog, certificate modal,
   resume preview, contact form, scroll-to-top. */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Mobile nav ---------- */
  var hamburger = document.querySelector(".hamburger");
  var navMenu = document.querySelector(".nav-menu");
  function setMenu(open) {
    if (!hamburger || !navMenu) return;
    hamburger.classList.toggle("active", open);
    navMenu.classList.toggle("active", open);
    hamburger.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      var first = navMenu.querySelector("a");
      if (first) first.focus();
    }
  }
  if (hamburger && navMenu) {
    hamburger.addEventListener("click", function () {
      setMenu(!navMenu.classList.contains("active"));
    });
    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && navMenu.classList.contains("active")) {
        setMenu(false); hamburger.focus();
      }
    });
  }

  /* ---------- Header state + scroll-to-top ---------- */
  var header = document.getElementById("header");
  var toTop = document.getElementById("to-top");
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 40);
    if (toTop) toTop.classList.toggle("visible", window.scrollY > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  });

  /* Native smooth scroll (CSS scroll-behavior) handles anchors; this only
     fixes the fixed-header offset via scroll-margin-top in CSS. No JS
     hijacking, so href="#" and keyboard focus keep working. */

  /* ---------- Active nav link ---------- */
  var navLinks = document.querySelectorAll(".nav-menu a[href^='#']");
  var sections = Array.prototype.map.call(navLinks, function (a) {
    return document.querySelector(a.getAttribute("href"));
  }).filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) {
          var on = a.getAttribute("href") === "#" + en.target.id;
          a.classList.toggle("active", on);
          if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll("[data-reveal]");
  if (reduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("revealed"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("revealed"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Hero role rotator ---------- */
  var roleEl = document.getElementById("role-rotator");
  if (roleEl && !reduced) {
    var roles = ["Software Developer", "Full-Stack Developer", "Python Developer", "Problem Solver"];
    var i = 0;
    setInterval(function () {
      roleEl.classList.add("role-out");
      setTimeout(function () {
        i = (i + 1) % roles.length;
        roleEl.textContent = roles[i];
        roleEl.classList.remove("role-out");
      }, 350);
    }, 2600);
  }

  /* ---------- Projects: render, filter, case-study dialog ---------- */
  var grid = document.getElementById("projects-grid");
  var filterBar = document.getElementById("project-filters");
  var dialog = document.getElementById("case-dialog");
  var projects = window.PROJECTS || [];
  var lastFocus = null;

  function thumb(p) {
    if (p.image) {
      return '<div class="project-thumb"><img src="' + p.image + '" alt="' + p.imageAlt +
        '" loading="lazy" decoding="async">' +
        (p.featured ? '<span class="badge-featured">Featured</span>' : "") + "</div>";
    }
    return '<div class="project-thumb thumb-generated" aria-hidden="true">' +
      '<i class="fas ' + p.icon + '"></i><span>' + p.title + "</span>" +
      (p.featured ? '<span class="badge-featured">Featured</span>' : "") + "</div>";
  }

  function renderProjects(filter) {
    if (!grid) return;
    var list = projects.filter(function (p) {
      return !filter || filter === "all" || p.cats.indexOf(filter) !== -1;
    });
    grid.innerHTML = list.map(function (p, idx) {
      var delay = reduced ? 0 : Math.min(idx * 70, 350);
      return '<article class="project-card" data-reveal style="transition-delay:' + delay + 'ms">' +
        thumb(p) +
        '<div class="project-body"><h3>' + p.title + "</h3>" +
        '<p class="project-tagline">' + p.tagline + "</p>" +
        "<p>" + p.description + "</p>" +
        '<ul class="tag-list">' + p.stack.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul>" +
        '<div class="project-actions">' +
        '<button type="button" class="btn btn-primary btn-sm" data-case="' + p.id + '">View Case Study</button>' +
        '<a class="btn btn-ghost btn-sm" href="' + p.github + '" target="_blank" rel="noopener"><i class="fab fa-github" aria-hidden="true"></i> GitHub</a>' +
        (p.live ? '<a class="btn btn-ghost btn-sm" href="' + p.live + '" target="_blank" rel="noopener"><i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i> Live Demo</a>' : "") +
        "</div></div></article>";
    }).join("");
    grid.querySelectorAll("[data-reveal]").forEach(function (el) { el.classList.add("revealed"); });
    var empty = document.getElementById("projects-empty");
    if (empty) empty.hidden = list.length > 0;
  }

  function openCase(id) {
    var p = projects.filter(function (x) { return x.id === id; })[0];
    if (!p || !dialog) return;
    lastFocus = document.activeElement;
    var c = p.case;
    function items(arr) {
      return "<ul>" + arr.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>";
    }
    dialog.innerHTML =
      '<button type="button" class="dialog-close" data-close aria-label="Close case study"><i class="fas fa-xmark" aria-hidden="true"></i></button>' +
      '<p class="dialog-kicker">Project Case Study</p><h3>' + p.title + "</h3>" +
      '<p class="dialog-tagline">' + p.tagline + "</p>" +
      '<ul class="tag-list">' + p.stack.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul>" +
      "<h4>Problem</h4><p>" + c.problem + "</p>" +
      "<h4>Solution</h4><p>" + c.solution + "</p>" +
      "<h4>Architecture &amp; workflow</h4>" + items(c.architecture) +
      "<h4>Key features</h4>" + items(p.features) +
      "<h4>Challenges faced</h4><p>" + c.challenges + "</p>" +
      "<h4>How I addressed them</h4><p>" + c.implemented + "</p>" +
      "<h4>Future improvements</h4>" + items(c.future) +
      '<div class="dialog-actions">' +
      '<a class="btn btn-primary btn-sm" href="' + p.github + '" target="_blank" rel="noopener"><i class="fab fa-github" aria-hidden="true"></i> View on GitHub</a>' +
      (p.live ? '<a class="btn btn-ghost btn-sm" href="' + p.live + '" target="_blank" rel="noopener">Live Demo</a>' : "") +
      "</div>";
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    try { history.replaceState(null, "", "?project=" + encodeURIComponent(p.id)); } catch (e) { /* file:// */ }
    var closeBtn = dialog.querySelector("[data-close]");
    if (closeBtn) closeBtn.focus();
  }

  function closeDialog() {
    if (!dialog) return;
    if (typeof dialog.close === "function" && dialog.open) dialog.close();
    else dialog.removeAttribute("open");
    try { history.replaceState(null, "", location.pathname + location.hash); } catch (e) { /* ignore */ }
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  if (grid && projects.length) {
    renderProjects("all");
    if (filterBar) {
      filterBar.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-filter]");
        if (!btn) return;
        filterBar.querySelectorAll("[data-filter]").forEach(function (b) {
          var on = b === btn;
          b.classList.toggle("active", on);
          b.setAttribute("aria-pressed", String(on));
        });
        renderProjects(btn.getAttribute("data-filter"));
      });
    }
    grid.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-case]");
      if (btn) openCase(btn.getAttribute("data-case"));
    });
    if (dialog) {
      dialog.addEventListener("click", function (e) {
        if (e.target.closest("[data-close]")) closeDialog();
        else if (e.target === dialog) closeDialog();
      });
      dialog.addEventListener("close", function () {
        try { history.replaceState(null, "", location.pathname + location.hash); } catch (e) { /* ignore */ }
        if (lastFocus && lastFocus.focus) lastFocus.focus();
      });
    }
    /* Deep link: ?project=<id> opens that case study (shareable). */
    var q = new URLSearchParams(location.search).get("project");
    if (q) openCase(q);
  }

  /* ---------- Certificate / resume PDF modal ---------- */
  var pdfDialog = document.getElementById("pdf-dialog");
  var pdfFrame = document.getElementById("pdf-frame");
  var pdfTitle = document.getElementById("pdf-title");
  document.querySelectorAll("[data-pdf]").forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      if (!pdfDialog || !pdfFrame) { window.open(link.getAttribute("href"), "_blank", "noopener"); return; }
      lastFocus = link;
      pdfTitle.textContent = link.getAttribute("data-pdf-title") || "Document";
      pdfFrame.src = link.getAttribute("href");
      if (typeof pdfDialog.showModal === "function") pdfDialog.showModal();
      var closeBtn = pdfDialog.querySelector("[data-close]");
      if (closeBtn) closeBtn.focus();
    });
  });
  if (pdfDialog) {
    pdfDialog.addEventListener("click", function (e) {
      if (e.target.closest("[data-close]") || e.target === pdfDialog) pdfDialog.close();
    });
    pdfDialog.addEventListener("close", function () {
      pdfFrame.removeAttribute("src"); pdfFrame.src = "";
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    });
  }

  /* ---------- Contact form (existing Formspree endpoint) ---------- */
  var form = document.getElementById("contact-form");
  if (form) {
    var status = document.getElementById("form-status");
    var submitBtn = form.querySelector("[type=submit]");
    function setStatus(kind, msg) {
      if (!status) return;
      status.hidden = false;
      status.className = "form-status " + kind;
      status.textContent = msg;
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      /* Honeypot: real users never fill _gotcha. */
      var honey = form.querySelector("[name=_gotcha]");
      if (honey && honey.value) return;
      var name = form.name.value.trim();
      var email = form.email.value.trim();
      var subject = form.subject.value.trim();
      var message = form.message.value.trim();
      if (name.length < 2) { setStatus("error", "Please enter your name."); form.name.focus(); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setStatus("error", "Please enter a valid email address."); form.email.focus(); return; }
      if (subject.length < 3) { setStatus("error", "Please add a short subject."); form.subject.focus(); return; }
      if (message.length < 10) { setStatus("error", "Please write a message of at least 10 characters."); form.message.focus(); return; }
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "Sending…"; }
      fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      }).then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        form.reset();
        setStatus("success", "Thank you — your message has been sent. I'll get back to you soon.");
      }).catch(function () {
        setStatus("error", "Sorry, the message could not be sent. Please email me directly at morepratham48@gmail.com.");
      }).then(function () {
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = "Send Message"; }
      });
    });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
