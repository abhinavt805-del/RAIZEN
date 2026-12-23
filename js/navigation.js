/* ==========================================================================
   RAIZEN websites — navigation.js
   Behaviour for the shared header: mobile menu, dropdown menus, Escape and
   outside-click handling. Markup is rendered by components.js.
   ========================================================================== */
(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  if (!header) return;

  var toggle = header.querySelector(".nav-toggle");
  var nav = header.querySelector(".primary-nav");
  var dropdownToggles = header.querySelectorAll(".nav-dropdown-toggle");
  var desktop = window.matchMedia("(min-width: 62rem)");
  var label = toggle.querySelector(".nav-toggle-label");
  var background = document.querySelectorAll("main, #site-footer, .notice-bar");

  function closeDropdowns(except) {
    dropdownToggles.forEach(function (btn) {
      if (btn !== except) btn.setAttribute("aria-expanded", "false");
    });
  }

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
    if (label) label.textContent = open ? "Close" : "Menu";
    /* Keep keyboard and screen-reader focus inside the open menu */
    background.forEach(function (el) { el.inert = open; });
    if (open) {
      /* The notice bar scrolls away, so anchor the panel to the header's
         real bottom edge rather than a fixed offset. */
      nav.style.setProperty("--nav-top", header.getBoundingClientRect().bottom + "px");
    } else {
      closeDropdowns();
    }
  }

  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });

  dropdownToggles.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      closeDropdowns(btn);
      btn.setAttribute("aria-expanded", String(!open));
    });
  });

  /* Close the mobile menu after choosing a link (in-page anchors included) */
  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) setMenu(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    var openDropdown = header.querySelector('.nav-dropdown-toggle[aria-expanded="true"]');
    if (openDropdown) {
      openDropdown.setAttribute("aria-expanded", "false");
      openDropdown.focus();
    } else if (toggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      toggle.focus();
    }
  });

  document.addEventListener("click", function (event) {
    if (!event.target.closest(".nav-dropdown")) closeDropdowns();
  });

  /* Dropdowns close when keyboard focus leaves them */
  header.querySelectorAll(".nav-dropdown").forEach(function (item) {
    item.addEventListener("focusout", function (event) {
      if (desktop.matches && !item.contains(event.relatedTarget)) closeDropdowns();
    });
  });

  /* Reset the mobile state when the viewport crosses the desktop breakpoint */
  desktop.addEventListener("change", function () { setMenu(false); });
})();
