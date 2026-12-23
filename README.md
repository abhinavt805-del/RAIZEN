# RAIZEN websites

Static websites for RAIZEN Medical Research and Healthcare Foundation: a gateway page and four website homepages (Foundation, Hospital, Institute, Research). HTML, CSS and vanilla JavaScript; no build step and no dependencies.

**Status:** all five homepages are built and tested in one browser. They are not ready for public launch. See `docs/launch-readiness.md`.

## Preview

Open `index.html` in a browser. Everything works from the file system.

To preview over HTTP instead (closer to a real server):

```
cd raizen-websites
python3 -m http.server 8080
```

then open http://localhost:8080.

## Pages

| Page | File |
|---|---|
| Gateway | `index.html` |
| RAIZEN Foundation | `foundation/index.html`, plus six secondary pages: `foundation/about/`, `leadership-governance/`, `healthcare-project/`, `infrastructure-master-plan/`, `investors-partnerships/`, `contact/` |
| RAIZEN Hospital | `hospital/index.html` |
| RAIZEN Institute | `institute/index.html` (`education/` forwards here) |
| RAIZEN Research | `research/index.html` |

## Check links

```
node tools/check-links.mjs
```

## Documentation

- `docs/launch-readiness.md`: what is complete and what is pending before launch; decisions needing input
- `docs/test-report.md`, `docs/test-report-stage-7a.md`: test results
- `docs/deployment.md`: the domain placeholder and how to replace it
- `docs/project-plan.md`: structure, decisions (completed, awaiting confirmation, open), stages
- `docs/design-system.md`: brand, tokens and components
- `docs/content-register.md`: every published statement and its source; internal registers of unverified items
- `docs/data-verification.md`: conflicting and unsourced figures in the investor presentation
- `docs/development-progress.md`: stage-by-stage log
- `docs/screenshots/`: each page at 1440 px and 390 px

## Deployment (Stage 7E)

Prepared for Vercel as a static project (framework preset "Other", no build). Not deployed. Before public launch, replace the placeholder domain: `node tools/set-domain.mjs https://your-domain`. See `docs/seo-deployment-report.md`, `docs/final-qa-report.md` and `docs/project-structure.md`.
