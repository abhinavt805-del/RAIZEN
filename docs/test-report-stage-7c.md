# Test report: Stage 7C, Institute secondary pages

Date: 23 Dec 2026. Browser: Chromium (headless), pages opened from the file system.
Scope: all 24 live pages (gateway, four homepages, six Foundation pages, seven Hospital pages, six Institute pages) at 360, 390, 768, 1024, 1440 and 1920 px.

## Link check
| Check | Result |
|---|---|
| `node tools/check-links.mjs` (source files and site map) | 25 HTML files, 885 local links, 0 broken |
| Links in the rendered pages, including header, mobile menu and footer | 995 link elements across 24 pages, 0 missing files, 0 missing anchors |
| Old address `education/` | Forwards to `institute/index.html` |

## Responsive check
| Check | Result |
|---|---|
| Page and width combinations | 144 (24 pages x 6 widths) |
| Horizontal overflow | None |
| Elements outside the viewport | None |
| Broken images | None |
| Header fits its container | Yes at every width |
| Footer fits | Yes at every width |

## Navigation, keyboard and motion
| Check | Result |
|---|---|
| Breadcrumbs on the six pages | RAIZEN > Institute > page name |
| Desktop navigation at 1440 px | RAIZEN websites menu, About, Programmes, Learning, Faculty, Students, and the "Admissions information" button |
| Mobile menu | 12 items; button reads "Close"; page behind is inert; Escape closes it |
| Footer | Six Institute pages listed |
| Skip link | First focus stop; moves to the main content |
| RAIZEN websites menu | Opens with Enter, closes with Escape, focus returns to the button |
| Focus ring | Visible |
| FAQ (Admissions Information) | Opens from the keyboard |
| Reduced motion | No content hidden; smooth scrolling off |
| Console | No errors or warnings on any page |

## Structure and SEO (six Institute pages)
| Check | Result |
|---|---|
| Titles | Six, all different (38 to 51 characters) |
| Meta descriptions | Six, all different (121 to 137 characters) |
| Canonical | Six, each matching its folder, placeholder domain kept |
| Open Graph | Complete; `og:url` equals the canonical |
| Robots | `index, follow` on all six |
| Breadcrumb structured data | Present on all six |
| Headings | One h1 per page; no skipped levels |
| Duplicate ids, images without alt text, unnamed links or buttons | None |
| Forms | None |
| Phrase scan | Clean on the six Institute pages. Two matches elsewhere, both on previously approved pages and neither a claim: "Indian Nursing Council" on the Foundation homepage (listed as an approval to be obtained) and the letters "placement" inside "joint replacement" on Hospital pages. |

## Not tested
Safari, Firefox, Edge, physical devices, screen readers by ear, browser zoom and text spacing, forced colours, print, and performance on a server.
