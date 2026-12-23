# RAIZEN websites: implementation plan

Four interconnected static websites for RAIZEN Medical Research and Healthcare Foundation, plus a gateway page, built with HTML5, CSS3 and vanilla JavaScript only.

## 1. Guiding rules

1. **Nothing proposed reads as operational.** Every facility, service, programme and research activity carries a status label (Existing, Proposed, Planned, Future). A site-wide notice bar states the project is in planning.
2. **No invented facts.** No doctors, qualifications, accreditations, approvals, testimonials or affiliations unless supplied and verified. Unknowns are shown as "in preparation", never filled in.
3. **Conflicting figures stay off the pages** until resolved in `data-verification.md`. Published facts are tracked in `content-register.md`.
4. **Forms never pretend to work.** Until a backend exists, public pages carry no form at all (decision D15); contact sections say that official channels will be published when confirmed.
6. **No placeholder navigation.** Nothing that looks like a link leads nowhere, and pages that do not exist are not listed.
5. **Concept images are captioned as concept images.**

## 2. Structure

```
raizen-websites/
├── index.html              Gateway to the four websites
├── foundation/             RAIZEN Foundation: index.html plus about/, leadership-governance/, healthcare-project/,
│                           infrastructure-master-plan/, investors-partnerships/, contact/ (each with index.html)
├── hospital/               RAIZEN Hospital
├── institute/              RAIZEN Institute
├── education/              Forwards to institute/ (older links)
├── research/               RAIZEN Research
├── assets/  images/ logos/ icons/ fonts/
├── css/
│   ├── global.css          Tokens, fonts, reset, typography, layout primitives
│   ├── components.css      Header, nav, buttons, status tags, figures, footer
│   ├── responsive.css      Breakpoints for the shared components
│   ├── hub.css             Gateway page only            (added to the brief's structure)
│   └── foundation.css, hospital.css, education.css, research.css
├── js/
│   ├── main.js             Bootstrap (flags JS as active)
│   ├── components.js       Shared header and footer + site map   (added)
│   ├── navigation.js       Mobile menu, dropdowns, keyboard handling
│   └── interactions.js     Scroll reveal, back to top, pending forms
├── tools/check-links.mjs   Link and anchor checker                (added)
└── docs/
```

Changes from the structure in the brief: `css/hub.css`, `js/components.js`, `tools/` and `docs/design-system.md` were added. Nothing was removed.

## 3. Decisions

### 3a. Completed decisions

| # | Decision | Decided |
|---|---|---|
| D1 | Header and footer are rendered by `js/components.js` from one site map, so the websites work when opened from the file system. Each page has a `<noscript>` fallback | Stage 1 |
| D2 | A page appears in navigation only when marked `built: true` in the site map. Unbuilt pages are not shown anywhere | Stage 1; tightened in Stage 6 |
| D3 | Fonts are self-hosted: Newsreader and Hanken Grotesk (SIL Open Font Licence) | Stage 1; confirmed in every later brief |
| D4 | Official crest used as a raster PNG with its background removed; wordmark typeset beside it | Stage 1 |
| D5 | Hospital name: "Raisen Institute of Oncology & Superspeciality Hospital" | Stage 3 brief |
| D6 | The only project figures published are 350 beds (proposed) and approximately 5 acres, with location and approximate distances | Stage 1; Stage 3 brief |
| D7 | No dates on the phase sequence | Stage 1 |
| D9 | No `noindex` on the five live pages; it remains only on the `education/` forwarding page | Stages 2 to 5 |
| D11 | Primary brand colour Slate Navy `#151D25`; Navy `#123A55`; Gold `#D9A46A`; Off White `#F5F7F3`; White `#FFFFFF`; Deep Green `#102C29` supporting only | Stage 2 final review |
| D13 | Vision and mission published as proposed statements pending formal adoption | Stage 2 final review |
| D14 | Internal documentation gaps are never listed on public pages; they are tracked in internal registers in `content-register.md` | Stage 2 final review |
| D15 | No non-functional form on any public page | Stage 2 final review |
| D16 | Five information labels: Existing, Proposed, Planned, Future, Pending verification | Stage 2 final review |
| D17 | Navigation uses homepage section links until secondary pages exist; each names the page it stands in for and is replaced automatically | Stage 2 final review |
| D19 | Presentation crops are used only as clearly marked temporary assets, captioned as concept or indicative illustrations | Stage 3 brief |
| D21 | The Institute website lives in `institute/`; `education/index.html` forwards to it. From Stage 6 every link points directly at `institute/` | Stage 4 brief; Stage 6 |
| D22 | Wording rule: pages do not state whether the hospital has been built or whether doctors have been appointed. Approved sentences: "The hospital is not yet open and is not receiving patients." and "Details of the hospital's medical team will be published once confirmed." | Stage 3 corrections |
| D23 | The Institute is labelled Proposed on every page; Research is labelled Planned | Stage 4 final refinements |
| D24 | All six research infrastructure items are labelled Future | Stage 5 refinement |
| D25 | No general statement about what is or is not operating on the campus. Approved form: "The Hospital and the Institute are proposed developments, and the Research centre is planned for a later phase." | Stage 4 refinements; Stage 6 |
| D8 | Secondary pages are separate dedicated pages for each major topic, each in its own folder | Confirmed 23 Dec 2026 |
| D27 | No social media placeholders. No social link or icon is displayed; links are added only when official account URLs are supplied. Footers do not list unbuilt pages | Stage 6; confirmed 23 Dec 2026 |
| D30 | Search engine indexing is enabled. No live page carries `noindex` | Confirmed 23 Dec 2026 |
| D31 | One main domain with folders: `/`, `/foundation/`, `/hospital/`, `/institute/`, `/research/` | Confirmed 23 Dec 2026 |
| D32 | Six Foundation secondary pages, in the folders `about`, `leadership-governance`, `healthcare-project`, `infrastructure-master-plan`, `investors-partnerships`, `contact` | Stage 7A, approved on review |

### 3b. Decisions made during the build that still need your confirmation

| # | Decision | Made in |
|---|---|---|
| D18 | Hospital navigation thinned by priority on narrower desktops; "Home" in the mobile menu only; formal name in the hero, not the desktop header | Stage 3 |
| D20 | Lucide icon set (ISC licence), inlined per page | Stage 3 |
| D26 | Supporting tone per website: Hospital navy, Institute Deep Green, Research sage | Stages 3 to 5 |

| D28 | Notice bar wording: "Project in planning. The facilities described on this website are proposed or planned developments." | Stage 6 |

### 3c. Open decisions

| # | Question |
|---|---|

| D10 | The domain name. The structure is decided (D31); the name is not. Canonical URLs on the six Foundation pages keep the documented placeholder until it is supplied; canonical URLs on the five homepages, `sitemap.xml` and `robots.txt` follow then |
| D12 | The Sanskrit motto on the crest: exact text and meaning, and whether to show it |
| D29 | Research heading "Proposed research infrastructure" above items labelled Future |
| D33 | Which secondary pages the Hospital, Institute and Research websites should have |

Pending verification items (facts, legal, regulatory) are not decisions and are listed separately in `launch-readiness.md` sections B and C, and in the internal registers in `content-register.md`.

## 4. Stages

| Stage (as issued) | Scope | Status |
|---|---|---|
| 1 | Presentation review; data review; design system; structure; shared header, navigation, footer; gateway | Done, approved |
| 2 | Shared components; Foundation homepage; final-review corrections | Done, approved |
| 3 | Hospital homepage; factual corrections | Done, approved |
| 4 | Institute homepage; final refinements | Done, approved |
| 5 | Research homepage; factual refinement | Done, approved |
| 6 | Integration, consistency, wording corrections, documentation cleanup, full testing, launch-readiness report | Done, approved |
| 7A | Foundation secondary pages: About Us, Leadership & Governance, Our Healthcare Project, Infrastructure & Master Plan, Investor & Partnerships, Contact Us; documentation and SEO decision update | Done, passed review |
| Not started | Hospital, Institute and Research secondary pages; forms and backend; replacement imagery; other-browser and accessibility testing; hosting and deployment | Waiting on your instruction and on the items in `launch-readiness.md` |

Stage 7B (23 Dec 2026): seven Hospital secondary pages built in dedicated folders; awaiting review. Hospital header shows About, Centres of Excellence, Specialities and Oncology at every desktop width, Infrastructure from 1280 px, Patient information and Contact from 1792 px. Stages 7C and 7D not started.

Stage 7C (23 Dec 2026): six Institute secondary pages built in dedicated folders; awaiting review. Institute header shows About, Programmes and Learning at every desktop width, Faculty and Students from 1280 px, and an "Admissions information" button. Stage 7D not started.

Stage 7D (23 Dec 2026): six Research secondary pages built in dedicated folders; awaiting review. Research header shows About, Priorities and Clinical research at every desktop width, Ethics and Infrastructure from 1280 px, Publications from 1792 px. All four websites now have their secondary pages. Stage 7E not started.

Stage 7E (23 Dec 2026): final integration and QA complete; project prepared for Vercel, not deployed; awaiting review before public deployment. The domain name remains the blocking item.

## 5. Page inventory

| Website | Files | Brief's page list handled as |
|---|---|---|
| Foundation | index, about, leadership, investors, contact | Vision and mission inside About; institutional development inside index and investors |
| Hospital | index, about, oncology, specialities, infrastructure, doctors, patient-services, appointments, contact | Medical, surgical and radiation oncology as sections of oncology; the seven other specialities as sections of specialities; diagnostics inside infrastructure; careers inside contact (or a new careers.html, see D8) |
| Institute | index, about, courses, admissions, faculty | Infrastructure and student facilities inside about; careers and contact inside index footer area (or new files, see D8) |
| Research | index, oncology-research, clinical-research, collaborations | Clinical trials inside clinical-research; infrastructure, publications and opportunities inside index (or new files, see D8) |

## 6. Missing assets and information

See the "Needed from you" list in `development-progress.md`.
