/* ═══════════════════════════════════════════════
   SLoW LAGOS — main.js
   ═══════════════════════════════════════════════ */

(function () {
  "use strict";

  /* ─── ELEMENTS ─── */
  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  const scrollHint = document.getElementById("scrollHint");
  const bookingBtn = document.getElementById("bookingBtn");
  const bookingForm = document.getElementById("bookingForm");
  const bookingSuccess = document.getElementById("bookingSuccess");
  const yearEl = document.getElementById("year");

  /* ══════════════════════════════════════
     1. DYNAMIC COPYRIGHT YEAR
  ══════════════════════════════════════ */
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ══════════════════════════════════════
     2. FADE-UP — set js-ready so items
        only hide once JS is running,
        preventing blank-page flash
  ══════════════════════════════════════ */
  document.querySelectorAll(".fade-up").forEach(function (el) {
    el.classList.add("js-ready");
  });

  const fadeObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          fadeObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );

  document.querySelectorAll(".fade-up").forEach(function (el) {
    fadeObserver.observe(el);
  });

  /* ══════════════════════════════════════
     3. NAVBAR — shrink on scroll + active
  ══════════════════════════════════════ */
  function handleNavScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    /* Hide scroll hint once user has scrolled past hero */
    if (scrollHint) {
      if (window.scrollY > window.innerHeight * 0.4) {
        scrollHint.classList.add("hidden");
      } else {
        scrollHint.classList.remove("hidden");
      }
    }
  }

  window.addEventListener("scroll", handleNavScroll, { passive: true });
  handleNavScroll(); /* run once on load */

  /* ══════════════════════════════════════
     4. ACTIVE NAV LINK (highlight on scroll)
  ══════════════════════════════════════ */
  var sections = Array.from(document.querySelectorAll("section[id]"));
  var navAnchors = Array.from(
    document.querySelectorAll('.nav-links a[href^="#"]'),
  );

  var sectionObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navAnchors.forEach(function (a) {
            a.classList.remove("active");
          });
          var match = document.querySelector(
            '.nav-links a[href="#' + entry.target.id + '"]',
          );
          if (match) match.classList.add("active");
        }
      });
    },
    { rootMargin: "-35% 0px -60% 0px" },
  );

  sections.forEach(function (s) {
    sectionObserver.observe(s);
  });

  /* ══════════════════════════════════════
     5. HAMBURGER MENU
  ══════════════════════════════════════ */
  function closeMenu() {
    navLinks.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  navToggle.addEventListener("click", function () {
    var isOpen = navLinks.classList.toggle("open");
    navToggle.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  /* Close on link click */
  navLinks.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", closeMenu);
  });

  /* Close on outside click */
  document.addEventListener("click", function (e) {
    if (!navbar.contains(e.target)) closeMenu();
  });

  /* Close on Escape key */
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });

  /* ══════════════════════════════════════
     6. BOOKING FORM — validation + submit
  ══════════════════════════════════════ */
  if (bookingBtn) {
    bookingBtn.addEventListener("click", function () {
      var fname = document.getElementById("fname");
      var lname = document.getElementById("lname");
      var email = document.getElementById("email");
      var phone = document.getElementById("phone");
      var date = document.getElementById("date");
      var time = document.getElementById("time");
      var guests = document.getElementById("guests");

      /* Simple required-field validation */
      var fields = [fname, lname, email, phone, date, time, guests];
      var allFilled = fields.every(function (f) {
        return f.value.trim() !== "";
      });

      if (!allFilled) {
        fields.forEach(function (f) {
          if (!f.value.trim()) {
            f.style.borderColor = "rgba(201,80,80,0.6)";
            f.addEventListener(
              "input",
              function () {
                f.style.borderColor = "";
              },
              { once: true },
            );
          }
        });
        return;
      }

      /* Simulate submission — swap to success state */
      bookingBtn.textContent = "Sending…";
      bookingBtn.disabled = true;

      setTimeout(function () {
        bookingForm.style.display = "none";
        bookingSuccess.classList.add("visible");
      }, 900);
    });
  }
})();
