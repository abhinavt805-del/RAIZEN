# Public-launch readiness report

RAIZEN websites: gateway, Foundation, Hospital, Institute, Research. Prepared at the end of Stage 6, 23 Dec 2026.

**Summary.** The five homepages are built, consistent with one another and technically sound in the one browser tested. They are **not ready for public launch**. What stands between this build and launch is not code: it is confirmation of facts, legal and regulatory verification, real imagery, hosting, a privacy policy, and testing in other browsers and with assistive technology. Each item below says who needs to act.

Nothing in this report, or on the websites, states a contact detail, registration, accreditation, approval, affiliation, doctor, faculty member, researcher, partner, publication or financial figure, because none has been supplied and verified.

---

## A. Completed and verified

Verified means checked in this build by test or by inspection. It does not mean the underlying facts have been confirmed by the Foundation; see B and C.

| Area | State |
|---|---|
| Five homepages | Gateway, Foundation, Hospital, Institute and Research built to their approved briefs |
| Brand | Slate Navy `#151D25` primary, Navy `#123A55`, Gold `#D9A46A`, Off White `#F5F7F3`, White `#FFFFFF`, Deep Green `#102C29` supporting. Newsreader headings, Hanken Grotesk text. Official crest in the header, footer and browser icon |
| Shared system | One header, navigation, footer and component set used by all five pages, driven by one site map (`js/components.js`) |
| Names | "RAIZEN Medical Research and Healthcare Foundation" and "Raisen Institute of Oncology & Superspeciality Hospital" spelled identically everywhere |
| Location | "Khilikheda, near Obedullaganj, District Raisen, Madhya Pradesh, India" used consistently; no street address, PIN code, map or coordinates anywhere |
| Capacity and area | "350 beds" (proposed) and "approximately 5 acres" used consistently. No other project figure is published |
| Status labels | Hospital: Proposed. Institute: Proposed. Research: Planned. Research infrastructure, clinical trials, collaborations and publications: Future. Five-label legend on every page |
| Operating status | Hospital: "not yet open and is not receiving patients". Institute: "not operating and admissions are not open". Research: "no operational research programme has been confirmed". No general statement about the campus or the Foundation |
| Regulatory wording | No approval, recognition, affiliation, accreditation, registration, ethics committee or trial is claimed on any page |
| People | No doctor, faculty member, researcher, board member or office bearer is named |
| Forms | None on any page. No booking, admission, application or registration flow |
| Navigation | All links between the five pages work in both directions; no broken link, no placeholder entry, no link to an unbuilt page |
| Technical | See `test-report.md`: 30 page-and-width combinations, links, console, keyboard, reduced motion, metadata, headings and ids all pass in Chromium |

## B. Pending factual confirmation

For the Foundation to confirm. Until confirmed, the wording on the pages stays conditional.

| # | Item | Where it matters |
|---|---|---|
| B1 | Legal name and legal form of the parent body ("Foundation" throughout the presentation; "Raizen Trust" once) | All pages, footer copyright line |
| B2 | Spelling of the hospital's formal name. "Raisen Institute…" is used, as in the Stage 3 brief; the presentation uses both "Raisen" and "Raizen" | Hospital, gateway, Foundation |
| B3 | Current status of the site and of any construction. Not stated on any page | Hospital, gateway |
| B4 | Whether anything should carry the "Existing" label. Nothing does at present | All pages |
| B5 | The Foundation's role (plan the campus, arrange funding, oversee governance), published as "proposed" | Foundation, Research |
| B6 | Vision and mission: drafts published as proposed statements, awaiting formal adoption or replacement | Foundation |
| B7 | Road distances and travel times (single source: presentation slide 4) | Gateway, Hospital, Institute |
| B8 | Final list of hospital centres, specialities and services; bed distribution (the presentation's table does not add up) | Hospital |
| B9 | Medical team: whether any doctors are appointed. Page says details "will be published once confirmed" | Hospital |
| B10 | Final list of Institute programmes; the phase in which the Institute is to be developed | Institute |
| B11 | Faculty structure and appointments; the Institute's governing arrangements | Institute |
| B12 | Whether any research activity, staff, collaboration, publication or grant exists | Research |
| B13 | Which research facilities are part of the detailed project plan (all six are labelled Future) | Research |
| B14 | Phase order and any dates. Order is published; no dates are | Gateway |
| B15 | The Sanskrit motto on the crest: exact text and meaning. Not typeset anywhere | Brand |
| B16 | Project figures that conflict inside the presentation (cost, built-up area, manpower, funding, timeline, payback, revenue). None is published. See `data-verification.md` | Any future investor page |
| B17 | Wording drafted during the build: one-line descriptions of centres, specialities, programmes, principles, priorities and facilities; FAQ answers | All four websites |

## C. Pending legal and regulatory verification

For the Foundation and its legal and compliance advisers. The websites make no claim on any of these; each must be verified before any claim is added.

| # | Item |
|---|---|
| C1 | Registration of the Foundation: certificate, number, registered office |
| C2 | Board members and office bearers, with consent to publish names |
| C3 | Land: ownership, title, and the legal basis on which the project holds the site. The presentation is inconsistent on this |
| C4 | Funding: what is committed, before any funding statement is made |
| C5 | Hospital: registration under the applicable clinical establishments law and every other statutory approval, as each is applied for and granted |
| C6 | Hospital accreditation (NABH, NABL): none claimed; may be stated only once granted |
| C7 | Radiation safety approvals for any radiation oncology or imaging service |
| C8 | Institute: Indian Nursing Council, State Nursing Council and university affiliation, per programme; any state government approvals |
| C9 | Research: Institutional Ethics Committee and its registration; clinical trial registration; any other research approvals |
| C10 | Trade mark status of the crest (it carries a TM mark) and the right to use it online |
| C11 | Legal review of the site-wide disclaimer in the footer, and of the "proposed" wording generally, including advertising rules that apply to hospitals, medical practitioners and educational institutions |
| C12 | Legal review of the Investor & Partnerships page (Stage 7A), in particular its notice that it is not an offer or invitation to invest. No financial figure, investor or partner is published |

## D. Pending brand assets and image replacements

| # | Item | Current state |
|---|---|---|
| D1 | Crest as a vector file (SVG, AI or EPS) | Raster PNG, 881 px, background removed. Sharp at current sizes; not suitable for print or very large use |
| D2 | Brand guidelines, if any exist | None supplied. The design system in `design-system.md` stands in |
| D3 | Hospital exterior rendering, high resolution | `concept-hospital-exterior.jpg`, 837 px, cut from the presentation. Soft on large screens. Used on gateway, Foundation, Hospital |
| D4 | Campus master plan, high resolution, and confirmation of which building design is current (the presentation shows three) | `concept-campus-masterplan.jpg`, 1124 px. Used on gateway, Foundation, Hospital, Research |
| D5 | Institute imagery | `concept-campus-academic-blocks.jpg`, 452 px detail of the same plan |
| D6 | Research imagery | `concept-campus-research-block.jpg`, 272 px detail of the same plan |
| D7 | Photography | None exists in the project. None of another hospital has been used |
| D8 | Social media accounts | **Decided (23 Dec 2026): no placeholders.** No social link or icon is shown on any page. Links are added in `js/components.js` only when official account URLs are supplied. The URLs themselves are pending |
| D9 | Sharing image for links (Open Graph) | Uses the renderings above; needs a purpose-made 1200 x 630 image and absolute URLs once the domain is known |

Every image on the sites is captioned as a concept rendering or indicative illustration, and each `<img>` that is a temporary asset is marked `TEMPORARY ASSET` in the HTML.

## E. Hosting and domain configuration

Decided items are marked. Everything else in this section is pending.

| # | Item | State |
|---|---|---|
| E1 | Domain structure | **Decided (23 Dec 2026): one main domain with folders:** `/`, `/foundation/`, `/hospital/`, `/institute/`, `/research/`. This is how the project is built |
| E1a | The domain name itself | **Pending.** Not yet confirmed. No domain has been assumed or invented |
| E1b | Replacing the placeholder `https://deployment-domain-placeholder.example` in all 30 pages, `sitemap.xml` and `robots.txt` (32 files) | **Pending** until the real domain is supplied. Then: `node tools/set-domain.mjs https://your-domain` (see `deployment.md`) |
| E2 | Hosting for static files, with HTTPS | **Prepared for Vercel (Stage 7E); not deployed.** `vercel.json` and `.vercelignore` added. HTTPS is automatic once a domain is attached |
| E3 | Server redirect from `/education/` to `/institute/` | **Done** in `vercel.json` (Stage 7E). The forwarding page is kept as a fallback |
| E4 | `sitemap.xml` and `robots.txt` | **Done with the placeholder domain** (Stage 7E). 30 addresses |
| E4a | Canonical and absolute Open Graph URLs on the five homepages | **Done with the placeholder domain** (Stage 7E) |
| E5 | Search engine indexing | **Decided (23 Dec 2026): enabled.** All 30 live pages state `index, follow`. Only the `education/` forwarding page is excluded |
| E6 | Structured data (Organization, Hospital, CollegeOrUniversity) only after the corresponding facts are verified | **Pending** |
| E7 | Header and footer are rendered by JavaScript so the sites work from the file system. For launch, consider a build step that writes them into each page, for search engines and for visitors without JavaScript | **Pending** |
| E8 | Security headers, caching and compression on the server; a 404 page | **Partly done** (Stage 7E): three security headers and font caching in `vercel.json`; compression is automatic on Vercel. Content-Security-Policy and a custom 404 page remain **pending** |
| E9 | Analytics, if wanted, and the consent mechanism it would require | **Pending** |
| E10 | Hindi or other language versions, if wanted. The sites are in English only | **Pending** |

## F. Pending privacy policy and enquiry backend

| # | Item |
|---|---|
| F1 | Official contact channels: telephone, email, postal address. None is published; each page says they will be published when confirmed |
| F2 | Privacy policy, written for India's data protection law, covering whatever the sites will collect |
| F3 | Terms of use and a medical disclaimer for the Hospital website |
| F4 | Enquiry backend: where enquiries go, who answers them, how long they are kept. The form components exist in the shared stylesheet but no form is on any page |
| F5 | Appointment enquiries: only once the hospital is receiving patients, and only with a process behind them |
| F6 | Admission and research enquiries: only once programmes are approved and the research framework is established |
| F7 | Spam protection, consent wording and data-retention rules for any form |

## G. Pending browser and accessibility testing

| # | Item | Done so far |
|---|---|---|
| G1 | Safari (macOS and iOS), Firefox, Edge, Samsung Internet | Chromium only |
| G2 | Physical phones and tablets, including low-cost Android devices and slow connections | Emulated widths only |
| G3 | Screen readers: NVDA or JAWS on Windows, VoiceOver on iOS and macOS, TalkBack on Android | Structure checked by script; not listened to |
| G4 | Full keyboard walk-through of every page by a person | Scripted checks of skip link, menus, dropdowns, FAQ and focus rings |
| G5 | Zoom to 200% and 400%, and text-spacing overrides | Not tested |
| G6 | High-contrast and forced-colours modes | Not tested |
| G7 | Independent accessibility audit against WCAG 2.2 AA | Contrast measured (5.2:1 to 13.7:1); no audit |
| G8 | Performance measurement on a real server (Core Web Vitals) | Not measured. Pages are light: no frameworks, self-hosted fonts, four small images |
| G9 | Printing | Not tested; no print stylesheet |
| G10 | Proofreading by the Foundation, and by a clinician for the Hospital page | Not done |

---

## Launch checklist

- [ ] B1 to B17 confirmed or the affected wording removed
- [ ] C1 to C12 verified by legal and compliance advisers
- [ ] D1, D3 to D6 replaced with supplied assets; D9 prepared
- [x] Domain structure decided: one main domain with folders (E1)
- [x] Search indexing decided: enabled (E5)
- [x] Social media: no placeholders (D8)
- [x] Secondary pages: separate dedicated pages for each major topic
- [ ] Domain name confirmed (E1a)
- [x] Vercel configuration prepared; redirect and basic headers in place (E2, E3, E8)
- [ ] Vercel preview deployment checked; domain attached; DNS changed (E2)
- [ ] Custom 404 page and Content-Security-Policy, if wanted (E8)
- [ ] Placeholder replaced: `node tools/set-domain.mjs --check` reports 0 files (E1b)
- [x] Canonical URLs on all 30 pages; `sitemap.xml` and `robots.txt` written, with the placeholder (E4, E4a)
- [ ] F1 published; F2 and F3 written and linked from every footer
- [ ] G1 to G5 completed with no blocking defect; G10 done
- [ ] Final link check, console check and six-width check re-run on the live server
- [ ] Written sign-off from the Foundation

## Decisions confirmed on 23 Dec 2026

1. **Domain structure:** one main domain with folders: `/`, `/foundation/`, `/hospital/`, `/institute/`, `/research/`.
2. **Search engine indexing:** enabled.
3. **Social media links:** no placeholders. Links are added only when official account URLs are supplied.
4. **Secondary pages:** separate dedicated pages for each major topic.

## Stage 7B additions: Hospital pages, verification still required

1. Clinical confirmation of the proposed scope listed under each of the eight centres.
2. Clinical review of the general one-sentence descriptions of the fourteen specialities.
3. Confirmation that the hospital intends to seek national hospital and laboratory accreditation after opening.
4. Confirmation of the two opening phases and of the Cath Lab as a later-phase facility.
5. Confirmation of the patient topics promised before opening.
6. The four road distances, site address and map.
7. Official Hospital contact channels.
8. Canonical addresses on the seven pages use the placeholder domain, like the Foundation pages: 13 of 19 HTML files now contain it.
9. Replacement of the two temporary concept images used on the About and Infrastructure pages.

## Stage 7C additions: Institute pages, verification still required

1. The final list of programmes, and for each: recognition, affiliation, intake, duration, eligibility, fees, dates and examination arrangements.
2. Faculty structure and appointments.
3. Whether any governance body or post already exists (the page says none has been constituted).
4. Confirmation that the Institute is proposed by the Foundation as part of its campus, in those words.
5. Official contact channels for prospective students.
6. The hostel "in the campus plan", location details and road distances.
7. Label choice: the Stage 7C brief allows "Proposed or Future"; the pages keep "Proposed" throughout, following the Stage 4 decision.
8. Canonical addresses on the six pages use the placeholder domain: 19 of 25 HTML files now contain it.
9. Replacement of the temporary concept image on the About page (452 px wide, visibly soft at desktop size).

## Stage 7D additions: Research pages, verification still required

1. Confirmation of the five new status sentences (content register RD3, RD4, RD8, RD10, RD12).
2. Whether research is confirmed to follow the hospital and Institute in sequence.
3. Any research framework, ethics committee, staff, partnership or publication, when one exists: none is stated on the website.
4. The Research homepage still carries the heading "Proposed research infrastructure" above six "Future" items (an open decision since Stage 5). The new Infrastructure page avoids the mismatch; the homepage is unchanged.
5. Canonical addresses on the six pages use the placeholder domain: 25 of 31 HTML files now contain it.
6. Replacement of the temporary master plan image used on the About and Infrastructure pages.

## Unresolved decisions requiring your input

1. **Research heading.** "Proposed research infrastructure" sits above six items all labelled Future. Keep, or change the heading to match?
2. **Foundation education section** (homepage): the three nursing approvals were labelled "To be obtained", a label outside the approved set. In Stage 7E the label was changed to "Pending verification". Confirm, or say if another approved label is preferred.
3. **Two phrases left as approved:** the gateway heading "Built in three phases" and the Foundation headline "…built as one institution".
4. **Supporting tones per website:** Hospital navy, Institute Deep Green, Research sage.
5. **Hospital header:** "Home" in the mobile menu only; links thinned on narrower desktops; formal name in the hero and not in the desktop header.
6. **Investor & Partnerships page:** legal review of its notice and wording before launch.
7. **Institute wording** (Stage 7C): "There are no students today", "No classroom or laboratory is in use today" and "No committee or post has been constituted" are more categorical than the approved "not confirmed" style. Keep or soften?

Still to be supplied, not decisions: the domain name, hosting, official contact channels, official social media URLs, and the items in sections B to D.
