# SEO and deployment-readiness report (Stage 7E)

Date: 23 Dec 2026.

## SEO state of the 30 pages
| Item | State |
|---|---|
| Titles | 30, all different, 25 to 64 characters |
| Meta descriptions | 30, all different, 120 to 158 characters |
| Robots directive | `index, follow` on all 30 |
| `noindex` | Only on the `education/` forwarding page |
| Canonical | On all 30; each equals its sitemap address and its `og:url` |
| Open Graph | `og:type`, `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`, `og:locale` on all 30; every image file exists |
| Structured data | BreadcrumbList on the 25 secondary pages, valid JSON. No Organization, Hospital or College data: those wait for verified facts |
| Language | `en-IN` on all 30 |
| `sitemap.xml` | 30 addresses, one per live page, none for `education/` |
| `robots.txt` | Allows all; names the sitemap |
| Domain | **Placeholder.** `https://deployment-domain-placeholder.example` in 32 files: 30 pages, `sitemap.xml`, `robots.txt` |

## The one step that blocks public launch
The real domain. When it is confirmed, from the project folder:

```
node tools/set-domain.mjs https://www.your-domain
node tools/set-domain.mjs --check        # must report 0 files
```

This rewrites all 32 files. The tool was dry-run on a copy of the project with a test value and left no placeholder behind. Do not publish to the public domain before this step: canonical addresses, the sitemap and the robots file would all point at a domain that does not exist.

## Vercel
| Item | State |
|---|---|
| Project type | Static files. Framework preset "Other"; no build command; no install command; output directory is the project root |
| `vercel.json` | Added. `trailingSlash: true`; permanent redirect `/education/…` to `/institute/`; three security headers on every response; long cache on font files |
| `.vercelignore` | Added. Excludes `docs`, `tools`, `README.md` |
| Folder structure | `/`, `/foundation/`, `/hospital/`, `/institute/`, `/research/` under one domain, unchanged |
| Direct access and refresh on every page | Verified locally under the same rules (see `final-qa-report.md`, section 5) |
| Frameworks or dependencies added | None |
| Domain configured | No |
| Deployed | No. Nothing has been published and no DNS has been touched |

Why `trailingSlash: true` is required: every page loads its styles and scripts by relative path. Vercel's default serves a folder page with and without the final slash; without it, the relative paths resolve one level too high and the page loads unstyled. The setting redirects the slashless form.

Internal links point at `…/index.html`, so the sites also work when opened from the file system. On the server each page is therefore reachable at two addresses (`/hospital/about/` and `/hospital/about/index.html`); the canonical tag names the first. `cleanUrls` was left off because it would add a redirect to every internal click.

### Suggested order
1. Import the folder into Vercel as a preview deployment (not production, no custom domain).
2. On the preview address, repeat section 5 of `final-qa-report.md`.
3. Confirm the domain; run `set-domain.mjs`; redeploy.
4. Attach the domain in Vercel and change DNS.
5. Submit `sitemap.xml` to search engines.

Preview deployments on `*.vercel.app` are publicly reachable unless deployment protection is on. Until the facts in `launch-readiness.md` are verified, keep protection on or share the address only with the project team.

## Not included, by decision or for lack of information
- A custom 404 page (Vercel shows its own). Not added: no new pages in this stage.
- A Content-Security-Policy header. The pages use inline SVG and JSON-LD and would need a tested policy.
- Analytics, privacy policy, terms, enquiry backend.
- Header and footer are rendered by JavaScript; search engines that do not run scripts see the page content and the `<noscript>` navigation, not the full header and footer.
