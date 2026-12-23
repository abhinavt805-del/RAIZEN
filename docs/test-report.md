# Stage 6 test report

Date: 23 Dec 2026. Browser: Chromium (headless), pages opened from the file system. Pages: gateway, Foundation, Hospital, Institute, Research. Widths: 360, 390, 768, 1024, 1440, 1920 px.

## Results

| # | Check | Scope | Result |
|---|---|---|---|
| 1 | Horizontal overflow | 5 pages x 6 widths = 30 | 0 failures |
| 2 | Elements extending beyond the viewport | 30 | 0 |
| 3 | Broken images | 30 | 0 |
| 4 | Header: navigation and button inside the container | 30 | 0 failures |
| 5 | Responsive footer: fits the viewport; 1 column at 360 and 390, 2 at 768, 4 from 1024 | 30 | Pass |
| 6 | Internal links in the page source and site map (`node tools/check-links.mjs`) | 6 HTML files, 273 links | 0 broken |
| 7 | Links as rendered in the browser, including the JavaScript header, dropdown, mobile menu and footer: target file exists, target anchor exists | 5 pages at 390 and 1440: 380 link elements, 140 distinct targets | 0 broken |
| 8 | Console errors and warnings; failed requests | 30 | 0 |
| 9 | Desktop navigation: correct links per website; current website marked in the notice bar | 5 | Pass |
| 10 | Mobile menu: opens, button reads "Close", page behind is inert, Escape closes | 5 | Pass |
| 11 | Dropdown "RAIZEN websites": opens with Enter, Escape closes, focus returns | Gateway, Foundation, Institute (desktop); Hospital and Research carry it in the mobile menu | Pass |
| 12 | Breadcrumbs | Foundation, Hospital, Institute, Research: "RAIZEN > [website]", first item links to the gateway. The gateway has none, by design | Pass |
| 13 | Footer: five website links and the page's own section links | 5 | Pass |
| 14 | Placeholder navigation ("in preparation" entries, inactive social icons) | 5 | None remain |
| 15 | Old address `education/` | 1 | Forwards to `institute/index.html` |
| 16 | Keyboard: first Tab reaches "Skip to main content" and it works | 5 | Pass |
| 17 | Keyboard: FAQ items open with Enter | Hospital, Institute, Research | Pass |
| 18 | Visible focus ring on controls | 5 | Pass |
| 19 | Reduced motion: no hidden content, smooth scrolling off | 5 | Pass |
| 20 | One h1; no skipped heading levels | 5 | Pass |
| 21 | Duplicate ids | 5 | None |
| 22 | Images with alternative text; links and buttons with names | 5 | All |
| 23 | One header, main and footer landmark | 5 | Pass |
| 24 | Touch targets under 40 px high (buttons, navigation) | 5 | None |
| 25 | SEO: title, description, Open Graph title, description and image, language, viewport, icon | 5 | All present |
| 26 | `noindex` left on a live page | 5 | None (only on the forwarding page) |
| 27 | Forms | 5 | None |
| 28 | Wording scan for removed or prohibited phrases | 5 | None found |

Phrases scanned for in check 28: "Nothing on the campus is operating", "not yet operational", "has not been built", "No doctors have been appointed", "in preparation", "Apply Now", "Admissions Open", "Join Our Research Team", "Submit Your Research", "Raizen Institute of", "NABH accredited", "approved by", "affiliated to".

## Metadata

| Page | Title length | Description length |
|---|---|---|
| Gateway | 60 | 151 |
| Foundation | 49 | 127 |
| Hospital | 64 | 157 |
| Institute | 60 | 144 |
| Research | 58 | 137 |

## Navigation by website (desktop, 1440 px)

| Website | Links | Button |
|---|---|---|
| Gateway | RAIZEN websites, Campus, Development, Location | Enquiries |
| Foundation | RAIZEN websites, Vision, Development, Governance | Contact |
| Hospital | About Hospital, Centres of Excellence, Specialities, Infrastructure, Patient Services | Appointment enquiry |
| Institute | RAIZEN websites, About, Programmes, Learning, Faculty, Campus | Official updates |
| Research | Vision, Priorities, Clinical research, Ethics, Collaboration | Official updates |

## Not tested

Safari, Firefox, Edge and other browsers; physical devices; screen readers by ear; zoom and text-spacing; forced-colours mode; performance on a server; printing. See section G of `launch-readiness.md`.

## Screenshots

`docs/screenshots/`: each of the five pages at 1440 px and 390 px (ten files), plus `all-pages-overview.jpg`.
