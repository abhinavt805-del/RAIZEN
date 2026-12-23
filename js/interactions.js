/* ==========================================================================
   RAIZEN websites — interactions.js
   Scroll reveal, back-to-top, and pending-form handling.
   ========================================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Scroll reveal: elements marked data-reveal fade in once ---------- */
  var revealTargets = document.querySelectorAll("[data-reveal]");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach(function (el) { el.classList.add("is-revealed"); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.1 });
    revealTargets.forEach(function (el) { observer.observe(el); });
  }

  /* ---- Back to top ------------------------------------------------------ */
  var backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    var ticking = false;
    var update = function () {
      backToTop.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.8);
      ticking = false;
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { window.requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      var skip = document.querySelector(".skip-link");
      if (skip) skip.focus({ preventScroll: true });
    });
    update();
  }

  /* ---- Forms awaiting backend integration -------------------------------
     Any <form data-pending> is never submitted. The form shows a clear
     message that nothing was sent or stored. No success state is simulated. */
  document.querySelectorAll("form[data-pending]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var status = form.querySelector("[data-form-status]");
      if (!status) return;
      status.hidden = false;
      status.textContent =
        "This form is not connected yet, so your enquiry was not sent or stored. Online enquiries will open once the service is set up.";
      status.focus();
    });
  });
})();
