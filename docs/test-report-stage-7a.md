# Stage 7A test report

Date: 23 Dec 2026. Browser: Chromium (headless), pages opened from the file system. Widths: 360, 390, 768, 1024, 1440, 1920 px.

Pages tested: the six new Foundation pages (About Us, Leadership & Governance, Our Healthcare Project, Infrastructure & Master Plan, Investor & Partnerships, Contact Us) and, for regression, the five homepages.

## Results

| # | Check | Scope | Result |
|---|---|---|---|
| 1 | Horizontal overflow | 11 pages x 6 widths = 66 | 0 failures |
| 2 | Elements extending beyond the viewport | 66 | 0 |
| 3 | Broken images | 66 | 0 |
| 4 | Header: navigation and button inside the container | 66 | 0 failures |
| 5 | Responsive footer: 1 column at 360 and 390, 2 at 768, 4 from 1024 | 66 | Pass |
| 6 | Internal links in the page source and site map (`node tools/check-links.mjs`) | 12 HTML files, 457 links | 0 broken |
| 7 | Links as rendered, including header, mobile menu and footer: target file and anchor exist | 11 pages at 390 and 1440 | 0 broken |
| 8 | Console errors and warnings; failed requests | 66 | 0 |
| 9 | Foundation navigation on all seven Foundation pages: About, Leadership, Healthcare project, Master plan, Investors; Contact button; current page marked | 7 | Pass |
| 10 | Mobile menu: opens, "Close", page behind inert, Escape closes; 12 links including Home and the four-website list | 7 | Pass |
| 11 | Breadcrumbs: RAIZEN > Foundation > page title, first two linked | 6 new pages | Pass |
| 12 | Footer lists all six secondary pages by full title, on every Foundation page | 7 | Pass |
| 13 | Keyboard: first Tab reaches "Skip to main content" and it works; visible focus ring | 11 | Pass |
| 14 | Reduced motion: no hidden content, smooth scrolling off | 11 | Pass |
| 15 | One h1; no skipped heading levels; no duplicate ids | 11 | Pass |
| 16 | Images with alternative text; links and buttons with names; one header, main, footer | 11 | Pass |
| 17 | Unique title and description on each new page | 6 | Pass |
| 18 | Canonical URL, `og:url`, Open Graph title, description and image, breadcrumb structured data | 6 new pages | Present, with the documented placeholder domain |
| 19 | Indexable: `index, follow`; no `noindex` | 6 new pages | Pass |
| 20 | Forms | 11 | None |
| 21 | Wording scan for removed or prohibited phrases | 11 | None found |
| 22 | Five homepages: layout, links, console | 5 | Unchanged and passing |

## Metadata of the new pages

| Page | Title | Title length | Description length |
|---|---|---|---|
| About Us | About RAIZEN Foundation \| Purpose, vision and objectives | 56 | 158 |
| Leadership & Governance | Leadership and governance \| RAIZEN Foundation | 45 | 144 |
| Our Healthcare Project | Our healthcare project \| RAIZEN Foundation | 42 | 146 |
| Infrastructure & Master Plan | Infrastructure and master plan \| RAIZEN Foundation | 50 | 152 |
| Investor & Partnerships | Investors and partnerships \| RAIZEN Foundation | 46 | 151 |
| Contact Us | Contact RAIZEN Foundation | 25 | 128 |

## Domain placeholder

`node tools/set-domain.mjs --check` reports 6 of 12 HTML files containing `https://deployment-domain-placeholder.example`. This is expected until the domain is confirmed. See `deployment.md`.

## Not tested

Safari, Firefox, Edge; physical devices; screen readers by ear; zoom and text spacing; structured data in a search engine's validator (it needs a live URL).

## Screenshots

`docs/screenshots/foundation-<page>-desktop-1440.jpg` and `-mobile-390.jpg` for each of the six pages, plus `foundation-secondary-overview.jpg`.
