# Final integration QA report (Stage 7E)

Date: 23 Dec 2026. Browser: Chromium (headless).
Scope: all 30 live pages. Two runs: from the file system (as in every earlier stage), and over HTTP from a local server set up to behave as `vercel.json` specifies, serving only the files a Vercel deployment would contain.

## 1. Links and navigation
| Check | Result |
|---|---|
| Source link checker (`node tools/check-links.mjs`) | 31 HTML files, 1,051 local links, 0 broken |
| Links in the rendered pages (header, mobile menu, footer, body) | 1,235 link elements across the 30 pages, 0 missing files, 0 missing anchors |
| Placeholder or empty links (`href="#"`, pending items) | None |
| External links | None |
| Cross-website links | Notice bar and footer link all four websites and the gateway on every page; current website marked |
| Breadcrumbs | Gateway none; homepages two levels; all 25 secondary pages three levels |
| Mobile menu | Opens, shows "Close", makes the page inert, closes on Escape, on all 30 pages (8 to 14 items by website) |

## 2. Responsive layout
| Check | Result |
|---|---|
| Combinations | 180 (30 pages x 360, 390, 768, 1024, 1440, 1920 px) |
| Horizontal overflow | None |
| Elements outside the viewport | None |
| Missing or broken images | None |
| Header fits; one header height (81 px) everywhere | Yes |
| Footer fits; 1, 2 and 4 columns by width | Yes |

## 3. Console, keyboard, motion
| Check | Result |
|---|---|
| Console errors or warnings; failed requests | None, in both runs |
| Skip link first and working | All 30 pages |
| Focus ring visible | All 30 pages |
| Website menu (Gateway, Institute) | Opens with Enter, closes with Escape, focus returns |
| FAQ sections | Open from the keyboard |
| Reduced motion | No content hidden; smooth scrolling off |
| Structure | One h1 per page, no skipped heading levels, no duplicate ids, all images have alt text, all links and buttons named, one header, main and footer per page |
| Forms | None on any page |

## 4. Consistency across the five websites
Measured in the browser on every page, not read from the source.

| Item | Result |
|---|---|
| Heading typeface | Newsreader on all 30 |
| Body typeface | Hanken Grotesk on all 30 |
| Page background | #F5F7F3 on all 30 |
| Header background | #151D25 on all 30 |
| Header button | #D9A46A, same corner radius, on all 30 |
| Logo | Same crest file on all 30 |
| Notice bar text and four-website links | Identical on all 30 |
| Footer | Same structure; five website links on all 30 |
| Social media links or icons | None |
| Status labels in use | Existing, Proposed, Planned, Future, Pending verification. No other label |
| Colours in the stylesheets | Defined once as tokens in `global.css`; no stray brand colours |

## 5. Served as Vercel would serve it
| Check | Result |
|---|---|
| Direct visit to each of the 30 page addresses | 200, no failed asset, no console message |
| Refresh on each | Same |
| Address without trailing slash (`/foundation/about`) | Redirects to `/foundation/about/` |
| Files with extensions (`/css/global.css`) | Served, not redirected |
| `/education/` and `/education/index.html` | Redirect to `/institute/` |
| `/docs/…`, `/tools/…`, `/README.md` | Not present in the deployment (404) |
| `/sitemap.xml`, `/robots.txt` | Served |
| Unknown address | 404 |

The local server imitates Vercel's documented behaviour for `trailingSlash`, `redirects` and `.vercelignore`. It is not Vercel itself: repeat the checks in this section on a Vercel preview deployment before going public.

## 6. Issues found and fixed in this stage
| # | Issue | Fix |
|---|---|---|
| 1 | The five homepages had no canonical address, no `og:url`, no stated robots directive and a relative `og:image` (not valid for sharing) | Added, in the same form as the 25 secondary pages, with the placeholder domain. Head metadata only; nothing visible changed |
| 2 | One status label outside the approved set: "To be obtained", three times on the Foundation homepage (nursing approvals) | Label text changed to "Pending verification". Same style; no other wording changed |
| 3 | No `sitemap.xml` or `robots.txt` | Added |
| 4 | Without configuration, Vercel serves `/foundation/about` and `/foundation/about/` alike, and the first breaks the pages' relative paths | `vercel.json` with `trailingSlash: true` |
| 5 | A deployment of the whole folder would publish `docs/`, including the internal verification registers | `.vercelignore` |
| 6 | The `/education/` forward relied on a page refresh | Server redirect added in `vercel.json`; the page is kept as a fallback |

## 7. Not tested
Safari, Firefox, Edge, physical devices, screen readers by ear, browser zoom and text spacing, forced colours, print, performance on a real server, and Vercel itself.
