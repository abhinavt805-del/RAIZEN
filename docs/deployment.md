# Deployment notes

## The domain placeholder

All 30 pages carry canonical and Open Graph URLs, the 25 secondary pages carry breadcrumb structured data, and `sitemap.xml` and `robots.txt` carry full addresses. These need the full address of each page, and the main domain has not been confirmed. Until it is, every such address uses this placeholder:

```
https://deployment-domain-placeholder.example
```

It is not a real domain and was not chosen as a suggestion. The `.example` ending is reserved for documentation and cannot be registered, so the placeholder can never point at a real website.

**The pages must not be deployed with the placeholder in place.** A canonical URL that points at a domain that does not exist tells search engines the page lives somewhere else.

### Replacing it

From the `raizen-websites/` folder:

```
node tools/set-domain.mjs --check                   # lists files that still contain the placeholder
node tools/set-domain.mjs https://www.your-domain   # replaces it in every HTML file, sitemap.xml and robots.txt
```

The domain is written with `https://`, with no path and no trailing slash. The tool also removes the "DEPLOYMENT PLACEHOLDER" comment from each page head.

### URL structure (decided 23 Dec 2026)

One main domain, with each website in a folder and each secondary page in its own folder. The domain name itself is not yet confirmed.

| Page | URL |
|---|---|
| Gateway | `/` |
| Foundation home | `/foundation/` |
| About Us | `/foundation/about/` |
| Leadership & Governance | `/foundation/leadership-governance/` |
| Our Healthcare Project | `/foundation/healthcare-project/` |
| Infrastructure & Master Plan | `/foundation/infrastructure-master-plan/` |
| Investor & Partnerships | `/foundation/investors-partnerships/` |
| Contact Us | `/foundation/contact/` |
| Hospital, Institute, Research homes | `/hospital/`, `/institute/`, `/research/` |
| Their secondary pages | One folder each; the full list is in `project-structure.md` and `sitemap.xml` |

The server must serve `index.html` for a folder address, which is the default on almost every host.

### Where the placeholder appears

In every live page: `<link rel="canonical">`, `og:url` and `og:image`; in the 25 secondary pages also the `BreadcrumbList` structured data; and in `sitemap.xml` and `robots.txt`. 32 files in all.

## Vercel (prepared in Stage 7E; not deployed)

See `seo-deployment-report.md` for the full account. In short: static project, framework preset "Other", no build; `vercel.json` sets trailing slashes, the `/education/` redirect and headers; `.vercelignore` keeps `docs/`, `tools/` and `README.md` out of every deployment.

## Decided and pending

| Item | State |
|---|---|
| Domain structure: one main domain with folders | Decided |
| Search engine indexing | Decided: enabled |
| Hosting | Prepared for Vercel; not deployed |
| Canonical URLs on all 30 pages | Done, with the placeholder |
| `sitemap.xml` and `robots.txt` | Done, with the placeholder |
| Redirect from `/education/` | Done in `vercel.json` |
| Domain name | Pending |
| Placeholder replacement | Pending until the domain is supplied |
| HTTPS and DNS | Pending (automatic on Vercel once the domain is attached) |

## Before going live

See `launch-readiness.md`, section E, for the full hosting list (HTTPS, redirect from `/education/`, sitemap, robots file, 404 page, search indexing decision).
