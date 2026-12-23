/* ==========================================================================
   RAIZEN websites — components.js
   Single source of truth for the shared header, navigation and footer.

   Every page declares, on <body>:
     data-site="hub | foundation | hospital | institute | research"
     data-root="./"  (root page)  or  "../"  (pages inside a website folder)
     data-page="index.html"       (file name, used to mark the current page)
   and contains <div id="site-header"></div> and <div id="site-footer"></div>.

   Why JavaScript instead of fetch()/server includes: the websites must open
   directly from the file system (file://), where fetch() is blocked. Each
   page keeps a <noscript> fallback navigation. See docs/project-plan.md.

   To publish a new page: add it to the website's `pages` list below with
   built: true. Pages with built: false are never linked, so the navigation
   cannot contain a broken link.
   ========================================================================== */
(function () {
  "use strict";

  var NOTICE =
    "<strong>Project in planning.</strong> The facilities described on this website are proposed or planned developments.";

  var SITES = {
    hub: {
      label: "RAIZEN",
      wordmark: "RAIZEN",
      sub: "Medical Research and Healthcare Foundation",
      folder: "",
      blurb: "Gateway to the four RAIZEN websites.",
      pages: [
        { title: "Campus", href: "index.html#campus", built: true },
        { title: "Development", href: "index.html#development", built: true },
        { title: "Location", href: "index.html#location", built: true }
      ],
      cta: { title: "Enquiries", href: "index.html#contact" }
    },
    foundation: {
      label: "RAIZEN Foundation",
      wordmark: "RAIZEN <span>Foundation</span>",
      sub: "Medical Research and Healthcare Foundation",
      folder: "foundation/",
      blurb: "The parent organisation behind the campus.",
      /* Six secondary pages (Stage 7A), each in its own folder. Short labels
         in the header; full page titles in the footer (`footerTitle`).
         `tier` thins the desktop row on narrower screens (see the Hospital
         entry). The four-website dropdown stays in the mobile menu only. */
      networkDropdown: "mobile",
      pages: [
        { title: "Home", href: "index.html", built: true, tier: "mobile", footer: false },
        { title: "About", footerTitle: "About Us", href: "about/index.html", built: true },
        { title: "Leadership", footerTitle: "Leadership & Governance", href: "leadership-governance/index.html", built: true },
        { title: "Healthcare project", footerTitle: "Our Healthcare Project", href: "healthcare-project/index.html", built: true },
        { title: "Master plan", footerTitle: "Infrastructure & Master Plan", href: "infrastructure-master-plan/index.html", built: true, tier: 2 },
        { title: "Investors", footerTitle: "Investor & Partnerships", href: "investors-partnerships/index.html", built: true, tier: 2 },
        { title: "Contact Us", href: "contact/index.html", built: true, nav: false }
      ],
      cta: { title: "Contact", href: "contact/index.html" }
    },
    hospital: {
      label: "RAIZEN Hospital",
      wordmark: "RAIZEN <span>Hospital</span>",
      sub: "Raisen Institute of Oncology & Superspeciality Hospital",
      folder: "hospital/",
      blurb: "Proposed oncology-led tertiary care hospital.",
      /* The four-website dropdown stays in the mobile menu only: on desktop
         this navigation is long and the notice bar already links the sites. */
      networkDropdown: "mobile",
      pages: [
        /* Stage 7B: seven dedicated pages, each in its own folder. `tier`
           thins the desktop row on narrower screens: tier 2 shows from
           1280px, tier 3 from 1792px, and tier "mobile" only in the mobile
           menu (on desktop the logo is the home link). Every link is always
           in the mobile menu. `footerTitle` = label used in the footer. */
        { title: "Home", href: "index.html", built: true, tier: "mobile", footer: false },
        { title: "About", footerTitle: "About Hospital", href: "about/index.html", built: true },
        { title: "Centres of Excellence", href: "centres-of-excellence/index.html", built: true },
        { title: "Specialities", footerTitle: "Medical Specialities", href: "specialities/index.html", built: true },
        { title: "Oncology", footerTitle: "Oncology Programme", href: "oncology/index.html", built: true },
        { title: "Infrastructure", href: "infrastructure/index.html", built: true, tier: 2 },
        { title: "Patient information", footerTitle: "Patient Information", href: "patient-information/index.html", built: true, tier: 3 },
        { title: "Contact", footerTitle: "Location & Contact", href: "location-contact/index.html", built: true, tier: 3 }
      ],
      cta: { title: "Appointment enquiry", href: "patient-information/index.html#appointments" }
    },
    institute: {
      label: "RAIZEN Institute",
      wordmark: "RAIZEN <span>Institute</span>",
      sub: "Nursing and healthcare education",
      folder: "institute/",
      blurb: "Proposed nursing and healthcare education institute.",
      pages: [
        /* Stage 7C: six dedicated pages, each in its own folder (see the
           Foundation and Hospital entries for how `tier`, `nav` and
           `footerTitle` work). Admissions is reached from the header button. */
        { title: "Home", href: "index.html", built: true, tier: "mobile", footer: false },
        { title: "About", footerTitle: "About Institute", href: "about/index.html", built: true },
        { title: "Programmes", footerTitle: "Academic Programmes", href: "academic-programmes/index.html", built: true },
        { title: "Learning", footerTitle: "Learning & Infrastructure", href: "learning-infrastructure/index.html", built: true },
        { title: "Faculty", footerTitle: "Faculty & Governance", href: "faculty-governance/index.html", built: true, tier: 2 },
        { title: "Students", footerTitle: "Student Development", href: "student-development/index.html", built: true, tier: 2 },
        { title: "Admissions Information", href: "admissions/index.html", built: true, nav: false }
      ],
      cta: { title: "Admissions information", href: "admissions/index.html" }
    },
    research: {
      label: "RAIZEN Research",
      wordmark: "RAIZEN <span>Research</span>",
      sub: "Research and clinical innovation",
      folder: "research/",
      blurb: "Planned research and clinical innovation initiative.",
      /* As on the Hospital website: the four-website dropdown stays in the
         mobile menu only, because the notice bar links the sites on desktop. */
      networkDropdown: "mobile",
      pages: [
        /* Stage 7D: six dedicated pages, each in its own folder (see the
           Foundation and Hospital entries for how `tier` and `footerTitle`
           work). */
        { title: "Home", href: "index.html", built: true, tier: "mobile", footer: false },
        { title: "About", footerTitle: "About Research", href: "about/index.html", built: true },
        { title: "Priorities", footerTitle: "Research Vision & Priorities", href: "vision-priorities/index.html", built: true },
        { title: "Clinical research", footerTitle: "Clinical Research & Trials", href: "clinical-research-trials/index.html", built: true },
        { title: "Ethics", footerTitle: "Ethics & Governance", href: "ethics-governance/index.html", built: true, tier: 2 },
        { title: "Infrastructure", footerTitle: "Research Infrastructure", href: "infrastructure/index.html", built: true, tier: 2 },
        { title: "Publications", footerTitle: "Publications & Collaborations", href: "publications-collaborations/index.html", built: true, tier: 3 }
      ],
      cta: { title: "Official updates", href: "index.html#opportunities" }
    }
  };
  var NETWORK = ["foundation", "hospital", "institute", "research"];

  /* Resolve stand-in links: drop any link whose `until` page is now built,
     and drop the section call-to-action once contact.html exists. */
  Object.keys(SITES).forEach(function (key) {
    var s = SITES[key];
    var isBuilt = function (href) {
      return s.pages.some(function (p) { return p.href === href && p.built; });
    };
    s.pages = s.pages.filter(function (p) { return !(p.until && isBuilt(p.until)); });
    if (s.cta && s.cta.until && isBuilt(s.cta.until)) s.cta = null;
  });

  var body = document.body;
  var siteKey = SITES[body.dataset.site] ? body.dataset.site : "hub";
  var site = SITES[siteKey];
  var root = body.dataset.root || "./";
  var page = body.dataset.page || "index.html";

  function siteUrl(key, file) {
    return root + SITES[key].folder + (file || "index.html");
  }
  function pageUrl(href) {
    /* On the page itself, "index.html#campus" becomes "#campus" so the
       browser scrolls instead of reloading. */
    var parts = href.split("#");
    if (parts[0] === page && parts[1]) return "#" + parts[1];
    return siteUrl(siteKey, href);
  }

  /* Official RAIZEN crest (raster, supplied 22 Dec 2026). alt is empty
     because the wordmark beside it already names the organisation. */
  function crest(size) {
    var file = size === "large" ? "raizen-crest-480.png" : "raizen-crest-160.png";
    return '<img class="brand-mark" src="' + root + "assets/logos/" + file + '" width="881" height="813" alt="">';
  }
  var CHEVRON =
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m3 6 5 5 5-5"/></svg>';

  function brand(size) {
    return (
      '<a class="brand' + (size === "large" ? " brand-large" : "") + '" href="' + siteUrl(siteKey) + '" aria-label="' + site.label + ' home">' + crest(size) +
      '<span class="brand-text"><span class="brand-name">' + site.wordmark + "</span>" +
      '<span class="brand-sub">' + site.sub + "</span></span></a>"
    );
  }

  function networkItems(detail) {
    return NETWORK.map(function (key) {
      var s = SITES[key];
      var current = key === siteKey ? ' aria-current="true"' : "";
      var inner = detail ? "<strong>" + s.label + "</strong><span>" + s.blurb + "</span>" : s.label.replace("RAIZEN ", "");
      return '<a href="' + siteUrl(key) + '"' + current + ">" + inner + "</a>";
    });
  }

  function renderHeader() {
    var links = site.pages
      .filter(function (p) { return p.built && p.nav !== false; })
      .map(function (p) {
        var current = p.href === page ? ' aria-current="page"' : "";
        var tier = p.tier ? ' class="nav-tier-' + p.tier + '"' : "";
        return "<li" + tier + '><a class="nav-link" href="' + pageUrl(p.href) + '"' + current + ">" + p.title + "</a></li>";
      })
      .join("");

    var dropdown =
      '<li class="nav-dropdown' + (site.networkDropdown === "mobile" ? " nav-dropdown-mobile" : "") + '"><button class="nav-dropdown-toggle" type="button" aria-expanded="false" aria-controls="nav-websites">' +
      "RAIZEN websites" + CHEVRON + "</button>" +
      '<div class="nav-dropdown-menu" id="nav-websites">' +
      (siteKey !== "hub" ? '<a href="' + siteUrl("hub") + '"><strong>RAIZEN gateway</strong><span>Overview of the campus and all websites.</span></a>' : "") +
      networkItems(true).join("") + "</div></li>";

    var cta = site.cta
      ? '<div class="nav-cta"><a class="btn btn-gold btn-small" href="' + pageUrl(site.cta.href) + '">' + site.cta.title + "</a></div>"
      : "";

    return (
      '<div class="notice-bar"><div class="container"><p>' + NOTICE + "</p>" +
      '<nav class="network-links" aria-label="RAIZEN websites">' + networkItems(false).join("") + "</nav></div></div>" +
      '<header class="site-header' + (site.pages.filter(function (p) { return p.built && p.nav !== false; }).length > 5 ? " site-header-dense" : "") + '"><div class="container">' + brand() +
      '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">' +
      '<span class="nav-toggle-bars" aria-hidden="true"></span><span class="nav-toggle-label">Menu</span></button>' +
      '<nav class="primary-nav" id="primary-nav" aria-label="Main"><ul class="nav-list">' + dropdown + links + "</ul>" + cta + "</nav>" +
      "</div></header>"
    );
  }

  /* Official social media accounts. Add the URL when an account is
     confirmed, for example ["LinkedIn", "https://…", ICONS.linkedin].
     While the list is empty the footer shows no social icons at all:
     no placeholder that looks like a link is ever rendered. */
  var SOCIAL = [];

  function renderFooter() {
    var year = new Date().getFullYear();
    var sites =
      '<li><a href="' + siteUrl("hub") + '"><strong>RAIZEN gateway</strong><span>Campus overview</span></a></li>' +
      NETWORK.map(function (key) {
        var s = SITES[key];
        return '<li><a href="' + siteUrl(key) + '"><strong>' + s.label + "</strong><span>" + s.blurb + "</span></a></li>";
      }).join("");

    /* Only pages that exist are listed. Pages still to be written are
       not shown, so the footer never carries a placeholder entry. */
    var built = site.pages.filter(function (p) { return p.built && p.footer !== false; });
    var pagesList = built.map(function (p) {
      return '<li><a href="' + pageUrl(p.href) + '">' + (p.footerTitle || p.title) + "</a></li>";
    }).join("");

    var social = SOCIAL.length
      ? '<ul class="social-list" aria-label="Social media">' + SOCIAL.map(function (s) {
          return '<li><a href="' + s[1] + '" aria-label="' + s[0] + '" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true">' + s[2] + "</svg></a></li>";
        }).join("") + "</ul>"
      : "";

    return (
      '<footer class="site-footer"><div class="container">' +
      '<div class="footer-main">' +
      '<div class="footer-brand">' + brand("large") +
      "<p>RAIZEN Medical Research and Healthcare Foundation is planning a proposed oncology-led healthcare, education and research campus at Khilikheda, near Obedullaganj, District Raisen, Madhya Pradesh.</p>" +
      social + "</div>" +
      '<div><h2 class="footer-heading">RAIZEN websites</h2><ul class="footer-links footer-sites">' + sites + "</ul></div>" +
      '<div><h2 class="footer-heading">' + (siteKey === "hub" ? "On this page" : "On this website") + '</h2><ul class="footer-links">' + pagesList + "</ul></div>" +
      '<div><h2 class="footer-heading">Proposed location</h2><p>Khilikheda, near Obedullaganj<br>District Raisen<br>Madhya Pradesh, India</p></div>' +
      "</div>" +
      '<div class="footer-legal"><p>Information on this website describes a project in planning. Facilities, services, academic programmes and research activities are proposed or planned, are subject to statutory approvals, and may change. Nothing here is an offer of medical services, admission or investment.</p>' +
      "<p>&copy; " + year + " RAIZEN Medical Research and Healthcare Foundation</p></div>" +
      "</div></footer>" +
      '<button class="back-to-top" type="button" aria-label="Back to top"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m3 10 5-5 5 5"/></svg></button>'
    );
  }

  var headerSlot = document.getElementById("site-header");
  var footerSlot = document.getElementById("site-footer");
  if (headerSlot) headerSlot.innerHTML = renderHeader();
  if (footerSlot) footerSlot.innerHTML = renderFooter();

  /* Exposed for the link checker and for later stages */
  window.RAIZEN = { sites: SITES, network: NETWORK, current: siteKey };
})();
