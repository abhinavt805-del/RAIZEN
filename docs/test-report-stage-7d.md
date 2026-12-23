# Test report: Stage 7D, Research secondary pages

Date: 23 Dec 2026. Browser: Chromium (headless), pages opened from the file system.
Scope: all 30 live pages (gateway, four homepages, six Foundation, seven Hospital, six Institute and six Research pages) at 360, 390, 768, 1024, 1440 and 1920 px.

## Link check
| Check | Result |
|---|---|
| `node tools/check-links.mjs` (source files and site map) | 31 HTML files, 1,056 local links, 0 broken |
| Links in the rendered pages, including header, mobile menu and footer | 1,235 link elements across 30 pages, 0 missing files, 0 missing anchors |
| Old address `education/` | Forwards to `institute/index.html` |

## Responsive check
| Check | Result |
|---|---|
| Page and width combinations | 180 (30 pages x 6 widths) |
| Horizontal overflow | None |
| Elements outside the viewport | None |
| Broken images | None |
| Header fits its container | Yes at every width |
| Footer fits | Yes at every width |

## Navigation, keyboard and motion
| Check | Result |
|---|---|
| Breadcrumbs on the six pages | RAIZEN > Research > page name |
| Desktop navigation at 1440 px | About, Priorities, Clinical research, Ethics, Infrastructure, and the "Official updates" button |
| Mobile menu | 13 items; button reads "Close"; page behind is inert; Escape closes it |
| Footer | Six Research pages listed |
| Skip link | First focus stop; moves to the main content |
| Focus ring | Visible |
| FAQ (Clinical Research & Trials) | Opens from the keyboard |
| Reduced motion | No content hidden; smooth scrolling off |
| Console | No errors or warnings on any page |

## Structure and SEO (six Research pages)
| Check | Result |
|---|---|
| Titles | Six, all different (41 to 51 characters) |
| Meta descriptions | Six, all different (120 to 146 characters) |
| Canonical | Six, each matching its folder, placeholder domain kept |
| Open Graph | Complete; `og:url` equals the canonical |
| Robots | `index, follow` on all six |
| Breadcrumb structured data | Present on all six |
| Headings | One h1 per page; no skipped levels |
| Duplicate ids, images without alt text, unnamed links or buttons | None |
| Forms | None |
| Phrase scan | Clean on the six Research pages (same two harmless matches on earlier approved pages as in the Stage 7C report) |

The suite was run twice: once after the build, and again in full after the wording of five status sentences was brought into line with the approved homepage phrasing.

## Not tested
Safari, Firefox, Edge, physical devices, screen readers by ear, browser zoom and text spacing, forced colours, print, and performance on a server.
