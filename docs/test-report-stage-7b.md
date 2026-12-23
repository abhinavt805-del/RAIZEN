# Test report: Stage 7B, Hospital secondary pages

Date: 23 Dec 2026. Browser: Chromium (headless), pages opened from the file system.
Scope: all 18 live pages (gateway, four homepages, six Foundation pages, seven Hospital pages) at 360, 390, 768, 1024, 1440 and 1920 px.

## Link check
| Check | Result |
|---|---|
| `node tools/check-links.mjs` (source files and site map) | 19 HTML files, 713 local links, 0 broken |
| Links in the rendered pages, including header, mobile menu and footer | 761 link elements across 18 pages, 0 missing files, 0 missing anchors |
| Old address `education/` | Forwards to `institute/index.html` |

## Responsive check
| Check | Result |
|---|---|
| Page and width combinations | 108 (18 pages x 6 widths) |
| Horizontal overflow | None |
| Elements outside the viewport | None |
| Broken images | None |
| Header fits its container | Yes at every width (see note) |
| Footer fits | Yes at every width |

Note: with seven Hospital pages the first run failed the header-fit check at 1440 px on the eight Hospital pages. "Patient information" was moved to the widest tier (shown in the header from 1792 px; always in the mobile menu and footer, and reached at every width by the "Appointment enquiry" button). The suite was then re-run in full and passed.

## Navigation, keyboard and motion
| Check | Result |
|---|---|
| Breadcrumbs on the seven pages | RAIZEN > Hospital > page name |
| Desktop navigation at 1440 px | About, Centres of Excellence, Specialities, Oncology, Infrastructure, and the Appointment enquiry button |
| Mobile menu | 14 items; button reads "Close"; page behind is inert; Escape closes it |
| Footer | Seven Hospital pages listed |
| Skip link | First focus stop; moves to the main content |
| Focus ring | Visible |
| FAQ (Patient Information) | Opens from the keyboard |
| Reduced motion | No content hidden; smooth scrolling off |
| Console | No errors or warnings on any page |

## Structure and SEO (seven Hospital pages)
| Check | Result |
|---|---|
| Titles | Seven, all different (36 to 54 characters) |
| Meta descriptions | Seven, all different (131 to 158 characters) |
| Canonical | Seven, each matching its folder, placeholder domain kept |
| Open Graph | Complete; `og:url` equals the canonical |
| Robots | `index, follow` on all seven |
| Breadcrumb structured data | Present on all seven |
| Headings | One h1 per page; no skipped levels |
| Duplicate ids, images without alt text, unnamed links or buttons | None |
| Forms | None |
| Phrase scan (wording rules and promotional or operational claims) | Clean on all 18 pages |

## Not tested
Safari, Firefox, Edge, physical devices, screen readers by ear, browser zoom and text spacing, forced colours, print, and performance on a server.
