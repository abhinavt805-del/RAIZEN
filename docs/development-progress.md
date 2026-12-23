# Development progress

## Stage 1: complete (22 Dec 2026)

### Done
- Read all 26 slides of the investor presentation (image-only PDF; read visually and by OCR).
- `data-verification.md`: 24 conflicts, 6 unsourced claims, and a list of statements the sites must not make.
- `content-register.md`: 15 published statements with sources.
- `project-plan.md` and `design-system.md`.
- Folder structure, design tokens, self-hosted fonts.
- Shared header, navigation (dropdown, mobile menu), footer, back to top, scroll reveal, pending-form handler.
- Gateway page `index.html`: hero, project record, websites directory, status key, campus plan, phase sequence, distance scale, enquiries, footer.
- Placeholder home pages for the four websites so every link works.

### Checks run
| Check | Result |
|---|---|
| `node tools/check-links.mjs` | 5 HTML files, 0 broken links or anchors |
| Browser console (Chromium, opened from the file system) | No errors or warnings on gateway or placeholders |
| Horizontal overflow at 1440px and 390px | None |
| Desktop and mobile screenshots reviewed | Yes: `docs/screenshots/` |
| Mobile menu and dropdown opened | Yes |

Not yet tested: Safari and Firefox, real devices, screen readers, tablet widths between 640px and 992px by eye. Planned for Stage 8.

### Update, 22 Dec 2026: official crest added
- Crest cut out from its background and used in the header, footer and browser tab icon on all five pages. Placeholder mark removed.
- Palette checked against the crest: see `design-system.md`. Sage token updated to the crest's value; other tokens unchanged pending decision D11.
- Link check, console check and desktop/mobile screenshots re-run: all clean.

### Known limits
- Both images are crops from the presentation (837px and 1124px wide). They soften on large screens. Higher-resolution renderings are needed.
- The crest is a raster image. It is sharp at current sizes but a vector file is still needed for print-quality and large uses.
- Header and footer need JavaScript (plan decision D1).

## Stage 2: complete (22 Dec 2026). Awaiting approval before any other homepage is started

### Done
- **Colour tokens:** `--color-primary: #151D25` and the other four approved tokens are now the source for every stylesheet.
- **Shared components reviewed and extended:** breadcrumbs, page hero, form system, pending tag, extra button variants and states, container and section-head variants, shared websites directory. Details in `design-system.md`.
- **Navigation:** mobile button now reads Menu or Close; page behind the open menu is inert; labels no longer wrap at laptop width; Foundation navigation links to homepage sections until its inner pages exist.
- **Bug fixed from Stage 1:** on phones, the longer lockups ("RAIZEN Foundation", "RAIZEN Hospital"…) pushed the Menu button off screen on the four website homes. The website name now sits under RAIZEN.
- **Foundation homepage** (`foundation/index.html`, `css/foundation.css`): all 13 sections (governance and contact later revised, see corrections below).
- SEO: titles and descriptions shortened to search-result length on the gateway and Foundation pages.

### Checks run (Chromium, opened from the file system)
| Check | Result |
|---|---|
| Internal links and anchors (`node tools/check-links.mjs`) | 5 HTML files, 0 broken |
| Six widths (360, 390, 768, 1024, 1440, 1920) on gateway, Foundation and a placeholder home | No horizontal overflow, no element off screen, on all 18 combinations |
| Images | All load; all have alt text, width and height; below-the-fold images lazy-load |
| Console | No errors or warnings |
| Mobile menu at 360 and 768 | Opens, label changes to Close, background inert, Escape closes |
| Desktop dropdown by keyboard | Enter opens, Tab moves into the menu, Escape closes and returns focus |
| Anchor navigation and back to top | Work |
| Structure | One h1 per page, no skipped heading levels, no duplicate ids, every field labelled, every link and button named, `lang="en-IN"` |
| Touch targets | No button or nav control under 40px high |
| Contrast | All text pairs between 5.2:1 and 13.7:1 |
| Reduced motion | Reveal animation and smooth scrolling switch off |
| Metadata | Title, description, Open Graph tags and icons on every page |

Not tested: Safari, Firefox, physical phones, screen readers (structure was checked by script, not by listening). Canonical URLs, sitemap and structured data wait for domains.

### Decisions from the Stage 2 review (all closed, 22 Dec 2026)
1. Primary colour: Slate Navy `#151D25`, final. Deep Green is a supporting colour only.
2. Vision and mission: published as proposed statements pending formal adoption.
3. Disclosure table: removed from the public page; kept as an internal register in `content-register.md`.
4. Enquiry form: removed from the public page.
5. Foundation navigation: homepage section links kept for now.

## Stage 2 final-review corrections: complete (22 Dec 2026)

### Changes
- **Branding:** documentation records Slate Navy `#151D25` as the final primary colour; all "awaiting confirmation" wording removed.
- **Vision and mission:** headings read "Proposed vision" and "Proposed mission", with a note that the statements have not been formally adopted.
- **Governance:** disclosure table removed. The section now has a short statement and a five-part proposed framework (oversight, use of funds, reporting, procurement, compliance). The line about registration details in the introduction was also removed.
- **Qualified wording:** every sentence about funding, the site, approvals and operations was reviewed. Changes include "is developing" to "proposes" or "is planning"; "will" to "would" or "is intended to"; "Site" to "Proposed site"; "Location" to "Proposed location" in the shared footer; accreditation described as something the hospital would seek after opening, with none held today.
- **Five labels:** a legend (Existing, Proposed, Planned, Future, Pending verification) added under the Foundation introduction; "Pending verification" added to the gateway's key.
- **Contact:** form removed. The section states that official enquiry channels will be published when confirmed, gives the proposed project location, and says the hospital is not receiving patients. The header button now reads "Contact".
- **Navigation:** section links name the page they stand in for, so the About, Leadership, Investor relations and Contact pages replace them automatically when built.
- **Gateway (wording only):** hero, record label, phase note and location line brought into line with the above.

### Checks re-run (Chromium, from the file system)
| Check | Result |
|---|---|
| Internal links and anchors | 5 HTML files, 0 broken |
| Six widths (360, 390, 768, 1024, 1440, 1920) on gateway, Foundation and a placeholder home | No overflow, nothing off screen, on all 18 combinations |
| Console | No errors or warnings |
| Image paths | All images load on all pages |
| Colour tokens | The five approved values resolve correctly; header, hero and contact compute to `#151D25`, research band to `#123A55`, primary button to `#D9A46A`, page to `#F5F7F3`. No old green token remains; `#102C29` exists only as the supporting token |
| Accessibility | One h1 per page, no skipped headings, no duplicate ids, all links and buttons named, all images with alt text, touch targets 40px or more, contrast 5.2:1 to 13.7:1 |
| Keyboard and menu | Dropdown and mobile menu open, close on Escape, focus returns |
| Reduced motion | Animation and smooth scrolling switch off |
| Foundation page | 0 forms, 0 tables |
| Navigation swap | On a temporary copy with About and Leadership marked built, the section links were replaced by the page links |

Not tested: Safari, Firefox, physical phones, screen readers by ear.

## Stage 3: Hospital homepage complete (22 Dec 2026). Awaiting approval; no secondary hospital pages started

### Done
- `hospital/index.html` rebuilt as the full homepage with the 12 sections in the Stage 3 brief: header, hero, overview, centres of excellence, comprehensive cancer care, medical specialities, infrastructure and technology, patient-centred care, project development, patient information with FAQ, location, footer.
- `css/hospital.css`: hospital page styles (prefix `h-`).
- Shared additions, all backwards-compatible: icon system, labels legend, FAQ component, long-navigation handling (priority tiers, dense header, mobile-only items, footer labels). The Foundation page was not edited.
- Headline and supporting text used exactly as supplied.
- No form, no booking flow, no named doctors, no accreditation, no equipment specifications, no financial figures, no bed split, no dates.

### Checks run (Chromium, from the file system)
| Check | Result |
|---|---|
| Internal links and anchors | 5 HTML files, 0 broken |
| Six widths (360, 390, 768, 1024, 1440, 1920) on gateway, Foundation, Hospital and a placeholder home | No overflow, nothing off screen, on all 24 combinations |
| Header fit | Navigation and button stay inside the container at 1024, 1280, 1440, 1536, 1792 and 1920 |
| Mobile navigation at 360 and 768 | Opens, label changes to Close, background inert, Escape closes; all seven links plus the button and the four-website list present |
| Images and icons | Both images load; all 34 icons resolve |
| Console | No errors or warnings |
| Accessibility basics | One h1, no skipped headings, no duplicate ids, all links named ("Learn more" links carry the centre's name for screen readers), images with alt text, touch targets 40px or more |
| Keyboard | Navigation reachable; FAQ items open with Enter; focus rings visible |
| Reduced motion | Hero entrance, reveal and smooth scrolling switch off |
| SEO metadata | Title (64 characters), description (152), Open Graph tags, icons; `noindex` from the placeholder removed |

Not tested: Safari, Firefox, physical phones, screen readers by ear.

### Known limits
- **Imagery is temporary.** The hero and campus images are the two crops from the investor presentation (837px and 1124px wide). They are marked `TEMPORARY ASSET` in the HTML and soften on large screens. The brief asks for high-quality architectural imagery and professional photography; none has been supplied, and stock photographs of other hospitals were not used.
- "Learn more" links on the centres go to sections of the homepage until the secondary pages exist.

### Design decisions needing approval (Stage 3)
1. **Home link.** On desktop the logo is the home link and "Home" appears only in the mobile menu, to keep the row to one line.
2. **Navigation thinning.** Desktop shows About Hospital, Centres of Excellence and Specialities from 992px; adds Infrastructure and Patient Services from 1280px; adds Contact from 1792px. Everything is always in the mobile menu and footer.
3. **Formal name in the header.** "Raisen Institute of Oncology & Superspeciality Hospital" is dropped from the desktop header for space and shown at the top of the hero and in the footer instead.
4. **Second line of the headline in sage** ("Compassionate Healing.").
5. **Navy as the hospital's feature colour** (oncology panel and cancer-care section), with gold kept to buttons, rules and one accent line.
6. **Status of each facility.** Cath Lab and the education and research blocks are labelled Planned (later phase); everything else Proposed. Nothing is labelled Existing.
7. **Icons.** Lucide line icons (open licence), with one icon drawn to match for gastroenterology.
8. **FAQ wording**, including "If you need medical care now, please contact a hospital that is operating or your local emergency service."

### Pending content for the Hospital website
- High-resolution renderings (exterior, entrance, interiors) and a current master plan; confirmation of which building design is final.
- Photography, when there is something real to photograph.
- Official contact channels; full site address when confirmed.
- Approved service list and bed distribution (data review C15).
- Doctors, once appointed and verified.
- Registration and accreditation details, as they are obtained.
- Decision on whether secondary pages are separate files or sections (plan decision D8).

## Stage 3 factual corrections: complete (22 Dec 2026)

Wording only. No change to design, layout, typography, colours, navigation or images.

### Correction 1: "has not been built" replaced
Approved sentence: "The hospital is not yet open and is not receiving patients."

| Page | Where | Before | After |
|---|---|---|---|
| Hospital | Hero image caption | "Concept rendering. The hospital is proposed and has not been built." | "Concept rendering. The hospital is not yet open and is not receiving patients." |
| Hospital | Overview | "The hospital has not been built and is not receiving patients." | Approved sentence |
| Hospital | FAQ, "Is RAIZEN Hospital open?" | "No. The hospital is proposed and has not been built. It is not receiving patients." | "No." plus the approved sentence |
| Hospital | Search description (meta) | "It is not yet built or open." | Approved sentence (description trimmed to 157 characters) |
| Hospital | Labels legend, "Proposed" | "…not built or approved." | "In the current project plan and subject to approvals." |
| Hospital | Infrastructure intro | "Each facility below is at the design stage… nothing listed here is installed." | "Each facility below is proposed. Equipment will be confirmed in phases and listed here as available only once it is." |
| Gateway | Hero image caption | Same caption as Hospital | Same new caption |
| Gateway | Status key, "Proposed" | "…Not yet built, and subject to funding and approvals." | "Part of the current project plan, and subject to funding and approvals." |
| Foundation | Hospital image caption | Same caption as Hospital | Same new caption |
| Foundation | Hero plan caption | "…Nothing shown has been built." | "…Layout and buildings are indicative." |
| Foundation | Labels legend, "Proposed" | "…not built or approved." | Same as Hospital |
| Foundation | Contact, medical enquiries | "The hospital is not yet built and is not receiving patients." | Approved sentence |

The gateway and Foundation lines were changed because the instruction covered every public-facing location and they made the same statement. The infrastructure intro was changed because "design stage" and "nothing installed" assert the same unverified fact in other words.

Left unchanged, for your decision: the gateway heading "Built in three phases", the Foundation headline "…built as one institution" and the Foundation line "planned as… the first part to be built". These describe the plan and do not say the hospital has not been built.

### Correction 2: doctor appointments
| Page | Where | Before | After |
|---|---|---|---|
| Hospital | Note under the specialities directory | "No speciality is operating yet and no doctors have been appointed." | "No speciality is operating yet. Details of the hospital's medical team will be published once confirmed." |
| Hospital | FAQ, "Who will the doctors be?" | "The medical team has not been appointed. Doctors' names and qualifications will be published only after…" | "Details of the hospital's medical team will be published once confirmed." |

### Records
`content-register.md` updated: rows H04, H10, H11, H15, F18 and the image captions; a wording rule added; construction status and doctor appointment status added to the internal register as pending verification.

### Checks re-run (Chromium, from the file system)
| Check | Result |
|---|---|
| Internal links and anchors | 5 HTML files, 196 links, 0 broken |
| Search for the removed phrases across all pages | None remain |
| Six widths (360 to 1920) on gateway, Foundation, Hospital and a placeholder home | No overflow on all 24 combinations |
| Mobile menu at 360 and 768 on Hospital | Opens, closes on Escape |
| Console | No errors or warnings |
| Structure | One h1 per page, no skipped headings, all links and images named |
| Layout | Unchanged; the new caption is longer and still fits on one line at desktop and two lines on mobile, as before |

## Stage 4: Institute homepage complete (22 Dec 2026). Awaiting approval; Research website not started

### Done
- `institute/index.html`: the full homepage with sections A to L of the Stage 4 brief: hero, about, proposed programmes, learning philosophy, clinical learning ecosystem, proposed infrastructure, faculty and academic governance, student development, campus and location, FAQ, closing, shared footer.
- `css/institute.css`: Institute page styles (prefix `i-`).
- Headline, supporting description and closing message used as supplied.
- No form, no "Apply Now", no "Admissions Open". No intake, duration, eligibility, fees, dates, examination arrangements, affiliation, faculty names, testimonials or statistics.

### New files
| File | Purpose |
|---|---|
| `institute/index.html` | Institute homepage |
| `css/institute.css` | Institute styles |
| `assets/images/concept-campus-academic-blocks.jpg` | 452 x 339 detail cut from the same presentation master plan, showing the blocks labelled Nursing Institute, Research and Academic Block, and Diagnostics and Support Services. Temporary asset |

### Shared files changed, and why
| File | Change | Why |
|---|---|---|
| `js/components.js` | The website entry `education` became `institute`: folder `institute/`, descriptor "Nursing and healthcare education", navigation links to this page's sections, an "Official updates" button | The brief names the files `institute/index.html` and `css/institute.css`. The header, dropdown and footer on every website now link to `institute/` |
| `js/components.js` | The one-line description of the Institute in the dropdown and footer of all websites changed from "Planned nursing institute on the campus." to "Proposed nursing and healthcare education institute." | The brief identifies the Institute as a proposed initiative |
| `education/index.html` | The Stage 1 placeholder was replaced by a page that forwards to `institute/index.html` | So that older links, including eight links inside the approved gateway, Foundation and Hospital pages, keep working without those pages being edited |

Not changed: `css/global.css`, `css/components.css`, `css/responsive.css`, `js/navigation.js`, `js/interactions.js`, and the gateway, Foundation and Hospital pages. `css/education.css` is left in place but is no longer loaded by any page.

### Checks run (Chromium, from the file system)
| Check | Result |
|---|---|
| Internal links and anchors | 6 HTML files, 232 links, 0 broken |
| Six widths (360, 390, 768, 1024, 1440, 1920) on gateway, Foundation, Hospital and Institute | No horizontal overflow on all 24 combinations |
| Header fit | Navigation and button inside the container at 1024, 1280, 1440 and 1920 |
| Navigation | Desktop links and dropdown work; mobile menu at 360 and 768 opens, shows Close, closes on Escape |
| Cross-website navigation | The Institute link in the notice bar of the gateway, Foundation, Hospital and Research pages opens the new page; the old `education/` address forwards to it |
| Images and icons | Hero image loads; all 7 icons resolve |
| Console | No errors or warnings |
| Keyboard | Navigation reachable; FAQ opens with Enter; visible focus |
| Reduced motion | Reveal and smooth scrolling switch off |
| Heading hierarchy | One h1, no skipped levels, no duplicate ids |
| SEO | Title 60 characters, description 144, Open Graph tags, icons |
| Prohibited wording scan | None of "apply now", "admissions open", "approved by", "recognised by", "affiliated to/with", "not been built" appears |

Not tested: Safari, Firefox, physical phones, screen readers by ear.

### Decisions needing approval (Stage 4)
1. **Folder name.** The Institute now lives in `institute/`, with `education/` forwarding to it. Eight links inside the approved gateway, Foundation and Hospital pages still point at `education/` and work through the forward. With your approval they can be pointed directly at `institute/` (a path change only).
2. **Status label.** This page labels the Institute **Proposed**, as the brief asks. The gateway, Foundation and Hospital pages label it **Planned** (later phase). One label should be chosen for all pages.
3. **Deep Green as the Institute's supporting colour** (learning philosophy band, centre of the ecosystem diagram, icons), where the Hospital uses navy.
4. **Hero image.** A detail cut from the presentation master plan. It is temporary and low resolution; no education photography has been supplied.
5. **Programme descriptions.** One line each, limited to what the qualification is. GNM and ANM are expanded to "General Nursing and Midwifery" and "Auxiliary Nurse Midwifery".
6. **Governance framework wording** (academic leadership, teaching faculty, curriculum oversight, student welfare, quality review) is drafted as intentions and names no person or body.
7. **Navigation.** About, Programmes and Learning from 992px; Faculty and Campus from 1280px; "Official updates" as the button.
8. **FAQ wording**, including "Please rely only on information published on the RAIZEN websites."

### Institute content and regulatory information still to be verified
Tracked in the internal register in `content-register.md`. In short: the final programme list; the status of Indian Nursing Council, State Nursing Council and university affiliation for each programme; programme details (intake, duration, eligibility, fees, dates, examinations); faculty structure and appointments; the governing arrangements; infrastructure specifications; clinical training arrangements with the hospital; official contact channels; the phase in which the Institute is to be developed.

## Stage 4 final refinements: complete (23 Dec 2026). Stage 5 not started

Wording and labels only. No change to layout, colours, typography, programme descriptions or images.

### Changes
1. **Institute status.** "Proposed" is now used for the Institute on the gateway, Foundation, Hospital and Institute pages (12 places; the full before-and-after list is in `content-register.md`). The Research centre remains "Planned". Where one line covered both, it now carries both labels side by side (gateway phase 3; Hospital campus section).
2. **Ecosystem sentence** on the Institute page replaced with "The hospital and Institute are proposed developments. The Research centre is planned for a later phase."
3. **Hero image** on the Institute page: caption and alternative text now say it is an indicative illustration, not a photograph of completed buildings.

### Files changed
`index.html`, `foundation/index.html`, `hospital/index.html`, `institute/index.html` (text and labels); `css/components.css` (one rule, `.status-pair`, so two labels sit side by side); `css/hospital.css` (one selector widened so the paired labels align as the single label did); `docs/content-register.md`; `docs/development-progress.md`; `docs/screenshots/`.

### Checks re-run (Chromium, from the file system)
| Check | Result |
|---|---|
| Link checker | 6 HTML files, 232 links, 0 broken |
| Six widths (360, 390, 768, 1024, 1440, 1920) on gateway, Foundation, Hospital and Institute | No horizontal overflow on all 24 combinations |
| Mobile menu at 360 and 768 on Institute | Opens, shows Close, closes on Escape |
| Console | No errors or warnings |
| Images | All load |
| Structure | One h1 per page, no skipped headings, all links and images named |
| Reduced motion | Animation and smooth scrolling switch off |
| Search for the Institute described as "planned" | None remains; "planned" now refers only to the Research centre and residential facilities |

Not tested: Safari, Firefox, physical phones, screen readers by ear.

### Still unresolved
- All items in the three internal registers in `content-register.md` (Foundation, Institute, and the wording rule on construction and doctor status).
- The data conflicts in `data-verification.md`.
- Two general operating-status sentences on the gateway and Foundation pages, flagged for decision.
- Stage 4 decisions 1 and 3 to 8 above (folder name and forward, Deep Green, hero image, drafted wording, navigation, FAQ). Decision 2 (status label) is now closed.

## Stage 5: Research homepage complete (23 Dec 2026). Awaiting approval; no further pages or features started

### Done
- `research/index.html`: the full homepage with sections A to M of the Stage 5 brief: hero, research vision, proposed research priorities, clinical research and trials, ethics and governance, research ecosystem, potential future collaborations, publications and knowledge sharing, proposed infrastructure, research opportunities, FAQ, closing, shared footer.
- `css/research.css`: Research page styles (prefix `r-`).
- Headline, supporting description and closing heading used as supplied. The required statement on clinical research and trials appears word for word, in the clinical research section and in the FAQ.
- RAIZEN Research is labelled **Planned** throughout. Research priorities are labelled Proposed; clinical trials, collaborations and publications are labelled Future; infrastructure items are labelled Proposed or Future.
- No form. No "Join Our Research Team" or "Submit Your Research". No trials, registrations, ethics committee, publications, grants, partners, staff, accreditation, statistics or outcomes are claimed.

### New and modified files
| File | Status | Note |
|---|---|---|
| `research/index.html` | Rebuilt | Was the Stage 1 placeholder |
| `css/research.css` | Rebuilt | Was a three-line token file |
| `assets/images/concept-campus-research-block.jpg` | New | 272 x 204 detail cut from the presentation master plan, showing the block labelled Research and Academic Block. Temporary asset |
| `js/components.js` | Shared, modified | See below |
| `docs/development-progress.md`, `docs/content-register.md`, `docs/project-plan.md` | Updated | |
| `docs/screenshots/` | Updated | Research at 1440 and 390 added |

### Shared file changed, and why
`js/components.js`, Research entry only: descriptor "Research and clinical innovation"; navigation links to this page's sections (Vision, Priorities, Clinical research, Ethics, Collaboration) with an "Official updates" button; footer page list; and the four-website dropdown kept in the mobile menu only, as on the Hospital website, so the desktop row fits on one line. The one-line description of Research shown in every website's menu and footer changed from "Planned research and academic block." to "Planned research and clinical innovation initiative."

Not changed: all shared stylesheets, `js/navigation.js`, `js/interactions.js`, and the gateway, Foundation, Hospital and Institute pages.

### Checks run (Chromium, from the file system)
| Check | Result |
|---|---|
| Internal links and anchors | 6 HTML files, 273 links, 0 broken |
| Six widths (360, 390, 768, 1024, 1440, 1920) on gateway, Foundation, Hospital, Institute and Research | No horizontal overflow on all 30 combinations |
| Header fit | Navigation and button inside the container at 1024, 1280, 1440 and 1920 on Research, and re-checked on Foundation, Hospital and Institute |
| Navigation and dropdowns | Desktop links work; mobile menu at 360 and 768 opens, shows Close, closes on Escape; the four-website list opens inside the mobile menu |
| Cross-website navigation | The Research link from the gateway, Foundation, Hospital and Institute pages opens the new page |
| Images and icons | Both images load; all 6 icons resolve |
| Console | No errors or warnings on any of the five pages |
| Keyboard | Navigation reachable; priority links and FAQ work from the keyboard; visible focus |
| Reduced motion | Reveal and smooth scrolling switch off |
| Heading hierarchy | One h1, no skipped levels, no duplicate ids |
| SEO | Title 58 characters, description 137, Open Graph tags, icons; `noindex` from the placeholder removed |
| Shared footer | Present with the four-website list and this page's section links |
| Prohibited wording scan | None of "join our research team", "submit your research", "currently conducting", "principal investigator", "grant", "accredit", "MoU", "in collaboration with", "published in" appears |
| Existing pages | Gateway, Foundation, Hospital and Institute re-tested at all six widths: unchanged and passing |

Not tested: Safari, Firefox, physical phones, screen readers by ear.

### Decisions needing approval (Stage 5)
1. **Hero image.** No scientific or research imagery has been supplied. The hero uses a small (272px) detail of the presentation master plan, shown as a small plate and captioned as an indicative illustration. It should be replaced.
2. **Infrastructure labels.** Research laboratories, collaboration spaces, digital resources and seminar facilities are labelled Proposed; clinical research facilities and data and analytics facilities are labelled Future.
3. **Section labels.** Clinical research and trials, collaborations and publications are labelled Future; priorities and governance principles are labelled Proposed.
4. **FAQ wording.** Answers say what "has not been confirmed or announced" rather than stating that something does not exist. For example: "The establishment of an Institutional Ethics Committee has not been confirmed or announced."
5. **Foundation's role** in the ecosystem section: "Proposed to set direction and to oversee how the institutions are governed."
6. **One-line descriptions** under the vision aims, priorities, principles, publication ambitions and facilities were drafted for this page.
7. **Navigation.** Vision, Priorities and Clinical research from 992px; Ethics and Collaboration from 1280px; "Official updates" as the button.
8. **Sage as the Research supporting tone**, where the Hospital uses navy and the Institute uses Deep Green.

### Research: factual and regulatory items still to be verified
Tracked in the internal register in `content-register.md`. In short: whether any research activity, staff, ethics committee, registration, collaboration, publication or grant exists; the phase and timing of the research block; the research governance framework and who will own it; infrastructure specifications; official contact channels.

## Stage 5 factual refinement: complete (23 Dec 2026). Stage 6 not started

### Change
In `research/index.html`, Proposed research infrastructure section, four status labels changed from Proposed to Future: Research laboratories, Academic collaboration spaces, Digital research resources, Seminar and conference facilities. Clinical research facilities and Data and analytics facilities were already Future. All six are now Future.

Reason: the project documentation establishes a planned Research and Academic Block, but does not yet confirm these individual facilities as components of the detailed project plan.

Nothing else changed: the section heading, the descriptions, every other section, the design, navigation, shared files and the other four websites are untouched. Stage 5 decision 2 (infrastructure labels) is closed by this correction.

Noted for your decision: the section heading still reads "Proposed research infrastructure", as instructed, while every item under it is now labelled Future.

### Files changed
`research/index.html` (four labels), `docs/content-register.md` (row S11 and the internal register), `docs/development-progress.md`, `docs/screenshots/research-*.jpg`.

### Checks re-run (Chromium, from the file system)
| Check | Result |
|---|---|
| Link checker | 6 HTML files, 273 links, 0 broken |
| Research page at 360, 390, 768, 1024, 1440 and 1920px | No horizontal overflow, nothing off screen, all images load, at all six widths |
| Mobile menu at 360 and 768 | Opens, shows Close, closes on Escape |
| Console | No errors or warnings |
| Labels in the infrastructure section | Six of six read Future |
| Other four pages | Not edited; re-tested at six widths, still passing |

## Stage 6: integration and quality assurance complete (23 Dec 2026). Awaiting approval; nothing further started

### Wording corrections
| Page | Before | After |
|---|---|---|
| Gateway, status key | "Nothing on the campus is operating yet. Every facility…" | "The Hospital and the Institute are proposed developments, and the Research centre is planned for a later phase. Every facility…" |
| Foundation, introduction | "The project is at the planning stage: funding, site arrangements and statutory approvals are still to be completed, and nothing on the campus is operating." | "The project is at the planning stage. The Hospital and the Institute are proposed developments, and the Research centre is planned for a later phase. Each depends on funding and statutory approvals." |
| All pages, notice bar (shared) | "…are proposed and are not yet operational." | "…are proposed or planned developments." |
| Gateway, phases; Hospital, FAQ "When will it open?" | "…funding and statutory approvals that are still to be obtained." | "…funding and statutory approvals." |
| Gateway, enquiries | "Official phone numbers, email addresses and enquiry forms are being set up." / "Contact details are not yet published. Online appointment and enquiry forms will open… once they are connected." | "Official contact details for the Foundation, Hospital, Institute and Research will be listed here once confirmed." / "Official enquiry channels will be published when they are confirmed. They will be listed on the RAIZEN websites. No enquiries are collected through this website." |
| Foundation, objectives | "Six objectives guide the project. None has been achieved yet; each describes…" | "Six objectives guide the project. Each describes…" |
| Foundation, research aims | "Partnerships with universities and research institutes. None has been agreed yet." | "Partnerships with universities and research institutes, to be named only once formally agreed." |
| Foundation, community | "These activities are intended for after the hospital opens. None has started." | "These activities are intended for after the hospital opens." |
| Hospital, campus section | "…a proposed campus that is also planned to teach…" | "…also intended to teach…" |

The first two are the corrections you specified. The rest remove the same kind of unsupported statement about current activities, agreements or approvals, found during the consistency review.

### Consistency fixes
- **Site area:** "Approximately 5 acres" on the gateway and Foundation, matching the Hospital page; "a campus of approximately five acres" in the Foundation text.
- **Location:** the Hospital specification now reads "Khilikheda, District Raisen, Madhya Pradesh", as elsewhere.
- **Names, bed capacity, distances, status labels:** reviewed; already consistent, no change.

### Navigation integration
- Seven links in the gateway, Foundation and Hospital pages now point directly at `institute/` and no longer pass through the `education/` forward. The forward stays for older links.
- Footers no longer list unbuilt pages as "in preparation".
- Footers no longer show inactive social icons. Icons will appear when an account URL is added to `SOCIAL` in `js/components.js`.

### Documentation
- New: `docs/launch-readiness.md`, `docs/test-report.md`.
- `design-system.md`: final brand summary added; obsolete review notes removed; Institute and Research patterns recorded.
- `project-plan.md`: decisions separated into completed, awaiting confirmation, and open; stages table brought up to date.
- `content-register.md`: Stage 6 changes recorded; superseded rows marked.
- `data-verification.md`: hospital-name decision recorded; note added that no conflicting figure is published.
- `README.md`: updated.

### Files changed in Stage 6
`index.html`, `foundation/index.html`, `hospital/index.html` (wording, link paths), `js/components.js` (notice wording, footer), `css/components.css` (social icon style for real links), all files in `docs/`, `README.md`. Not changed: `institute/index.html`, `research/index.html`, all other stylesheets and scripts, all images.

### Tests
Full results in `test-report.md`. Summary: 30 page-and-width combinations with no overflow, broken image, header or footer failure; 273 source links and 380 rendered link elements with none broken; no console message; keyboard, reduced motion, headings, ids, landmarks and metadata pass on all five pages. Chromium only.

## Stage 7A: Foundation secondary pages complete (23 Dec 2026). Awaiting approval; no Hospital, Institute or Research secondary pages started

### Pages created
| Page | Folder | Content |
|---|---|---|
| About Us | `foundation/about/` | Why the Foundation exists; what it proposes; proposed vision and mission; objectives; proposed role; label legend |
| Leadership & Governance | `foundation/leadership-governance/` | Leadership (to be published following confirmation, no names); proposed governance framework; governance within each institution; transparency |
| Our Healthcare Project | `foundation/healthcare-project/` | Project in brief; hospital; care pathway; education and research; community plans; phase order |
| Infrastructure & Master Plan | `foundation/infrastructure-master-plan/` | Conceptual plan image; seven blocks with status; design principles; links to each institution's infrastructure; phased development; proposed location |
| Investor & Partnerships | `foundation/investors-partnerships/` | Notice (not an offer); the project; proposed governance of funds; project information (to be shared once verified); potential future partnerships; enquiries |
| Contact Us | `foundation/contact/` | Enquiry channels (to be published); where each audience should look; proposed location |

Every page ends with links to the other five. Content reuses wording already approved on the homepages wherever possible. No name, registration, legal status, land statement, approval, funding commitment, investor, partner, figure beyond 350 beds and approximately 5 acres, or contact detail is published. No form.

### Modified files
| File | Change |
|---|---|
| `js/components.js` | Foundation entry: navigation now links to the six pages (About, Leadership, Healthcare project, Master plan, Investors, with Contact as the button); footer lists all six by full title. The temporary links to homepage sections are removed. The four-website dropdown moves to the mobile menu, as on the Hospital and Research websites |
| `css/foundation.css` | Styles for the secondary pages appended. Homepage styles unchanged |
| `css/components.css` | One line: supporting text in a section heading on a navy band now uses the light text colour (it was too dark to read there) |
| `docs/` | This file, `content-register.md`, `project-plan.md`, `design-system.md`, `launch-readiness.md`, `test-report-stage-7a.md`, `deployment.md` (new), screenshots |
| `README.md` | Page list |

New: the six `index.html` files above, `tools/set-domain.mjs`, `docs/deployment.md`, `docs/test-report-stage-7a.md`, twelve screenshots.

Not edited: the five homepage HTML files. The Foundation homepage's header and footer now show the new links, because they are drawn from the shared site map.

### SEO
Each new page has a unique title and description, a canonical URL, Open Graph tags including `og:url`, breadcrumb structured data, an explicit `index, follow` robots tag, one h1 and no skipped heading levels. Canonical and Open Graph addresses use the placeholder `https://deployment-domain-placeholder.example`, documented in `deployment.md` and replaced with one command.

### Tests
Full results in `test-report-stage-7a.md`. Summary: all 11 pages at six widths (66 combinations) with no overflow, broken image, header or footer failure; 457 source links and all rendered links unbroken; no console message; breadcrumbs, keyboard, reduced motion, headings and ids pass. Chromium only.

### Decisions needing approval (Stage 7A)
1. **Folder names:** `about`, `leadership-governance`, `healthcare-project`, `infrastructure-master-plan`, `investors-partnerships`, `contact`.
2. **Header labels** are shortened (About, Leadership, Healthcare project, Master plan, Investors); full titles are used on the pages, in breadcrumbs and in the footer. Master plan and Investors join the desktop row from 1280px.
3. **Foundation homepage navigation** no longer links to homepage sections (Vision, Development, Governance); it links to the new pages.
4. **Investor page wording**, in particular the notice that the page is not an offer or invitation to invest, and the five kinds of partnership that "may be explored". This page should have legal review before launch.
5. **"Utility and services block"** is listed among the blocks because it is labelled on the plan image; it is new to the websites. Its description and the four design principles are drafted from the presentation's master-plan slide.
6. **Structured data:** breadcrumbs only. No Organization data, since registration details are unverified.
7. **Canonical URLs on the five homepages** are not yet added; say if you want them added with the same placeholder.

## Stage 7A final documentation and SEO decision update (23 Dec 2026). Stage 7B not started

The six Foundation secondary pages passed review. This update changed documentation only. No page, stylesheet, script, image or navigation was changed.

### Decisions recorded
| Decision | State |
|---|---|
| One main domain with folders: `/`, `/foundation/`, `/hospital/`, `/institute/`, `/research/` | Decided |
| Search engine indexing | Decided: enabled |
| Social media links | Decided: no placeholders; links added only when official account URLs are supplied |
| Secondary pages | Decided: separate dedicated pages for each major topic |

### Still pending
| Item | Waiting on |
|---|---|
| The domain name | Your confirmation. None has been assumed or invented |
| Hosting and HTTPS configuration | Hosting choice |
| Replacing the placeholder `https://deployment-domain-placeholder.example` | The domain name |
| `sitemap.xml` and `robots.txt` | The domain name |
| Canonical URLs on the five homepages | The domain name |
| Official social media URLs | Supply when accounts exist |

### Verification
| Check | Result |
|---|---|
| Six Foundation secondary pages: titles | Six distinct titles |
| Descriptions | Six distinct descriptions |
| Canonical tags | Six distinct, each matching its folder, each using the placeholder domain |
| Open Graph | `og:title`, `og:description`, `og:url`, `og:image`, `og:type`, `og:site_name` present on all six; `og:url` equals the canonical URL |
| Robots directive | `index, follow` on all six |
| `noindex` anywhere on the 11 live pages | None |
| Social media links or icons displayed | None on any of the 11 pages; the `SOCIAL` list in `js/components.js` is empty |
| Link checker | 12 HTML files, 457 links, 0 broken |
| Responsive check, 11 pages at 360, 390, 768, 1024, 1440, 1920 px | 66 combinations, no overflow, no broken image, header and footer fit |
| Console | No errors or warnings |
| Pages, styles, scripts and images | Unchanged since the reviewed Stage 7A build (checked by file hash) |

### Files changed
`docs/launch-readiness.md`, `docs/project-plan.md`, `docs/development-progress.md`, `docs/deployment.md`. Nothing else.

## Stage 7B: Hospital secondary pages (23 Dec 2026)

Seven dedicated pages, each in its own folder under `hospital/`:
`about/`, `centres-of-excellence/`, `specialities/`, `oncology/`, `infrastructure/`, `patient-information/`, `location-contact/`.

- Content comes from the approved Hospital homepage and the approved Foundation pages. Every page carries the line "The hospital is not yet open and is not receiving patients." under its heading.
- No forms, no booking function, no contact details, no doctors, no accreditation claims, no postal address or coordinates.
- SEO as on the Foundation pages: unique title and description, `index, follow`, canonical and Open Graph address using the placeholder domain, breadcrumb structured data.
- The Hospital homepage file is unchanged.

### Shared files changed, and why
| File | Change |
|---|---|
| `js/components.js` | Hospital entry of the site map only: the header, mobile menu and footer now link to the seven pages instead of homepage sections. The unbuilt-page entries (including "Doctors" and "Appointments") were removed. The "Appointment enquiry" button now opens `patient-information/index.html#appointments`. No other site's entry changed. |
| `css/hospital.css` | Styles for the seven pages appended at the end. Existing rules unchanged, except `.h-legend`, which gains a border colour on the new pages and the homepage alike (same value as the Foundation legend). |

No change to `global.css`, `components.css`, `responsive.css`, the other scripts, or any Foundation, Gateway, Institute or Research file.

### Files created
`hospital/about/index.html`, `hospital/centres-of-excellence/index.html`, `hospital/specialities/index.html`, `hospital/oncology/index.html`, `hospital/infrastructure/index.html`, `hospital/patient-information/index.html`, `hospital/location-contact/index.html`, `docs/test-report-stage-7b.md`, 14 page screenshots and 2 overview sheets in `docs/screenshots/`.

### Files modified
`js/components.js`, `css/hospital.css`, `docs/development-progress.md`, `docs/content-register.md`, `docs/launch-readiness.md`, `docs/project-plan.md`.

### Tests
See `test-report-stage-7b.md`. All passed after one header fix.

## Stage 7C: Institute secondary pages (23 Dec 2026)

Six dedicated pages, each in its own folder under `institute/`:
`about/`, `academic-programmes/`, `learning-infrastructure/`, `faculty-governance/`, `student-development/`, `admissions/`.

- Content comes from the approved Institute homepage. Every page carries the line "RAIZEN Institute is a proposed educational initiative. It is not operating and admissions are not open." under its heading.
- No forms, no application or payment function, no faculty names, no recognition or affiliation claims, no intake, fees, dates or eligibility.
- Labels: "Proposed" throughout, as decided in the Stage 4 refinements; RAIZEN Research is "Planned"; unconfirmed details are "Pending verification".
- SEO as on the other secondary pages.
- The Institute homepage file is unchanged.

### Shared files changed, and why
| File | Change |
|---|---|
| `js/components.js` | Institute entry of the site map only: the header, mobile menu and footer now link to the six pages instead of homepage sections. The header button changes from "Official updates" (a homepage section) to "Admissions information" (the new page, which says admissions are not open). No other site's entry changed. |
| `css/institute.css` | Styles for the six pages appended at the end. Existing rules unchanged. |

No change to `global.css`, `components.css`, `responsive.css`, the other scripts, or any Foundation, Gateway, Hospital or Research file.

### Files created
`institute/about/index.html`, `institute/academic-programmes/index.html`, `institute/learning-infrastructure/index.html`, `institute/faculty-governance/index.html`, `institute/student-development/index.html`, `institute/admissions/index.html`, `docs/test-report-stage-7c.md`, 12 page screenshots and 1 overview sheet in `docs/screenshots/`.

### Files modified
`js/components.js`, `css/institute.css`, `docs/development-progress.md`, `docs/content-register.md`, `docs/launch-readiness.md`, `docs/project-plan.md`.

### Tests
See `test-report-stage-7c.md`. All passed.

## Stage 7D: Research secondary pages (23 Dec 2026)

Six dedicated pages, each in its own folder under `research/`:
`about/`, `vision-priorities/`, `infrastructure/`, `ethics-governance/`, `clinical-research-trials/`, `publications-collaborations/`.

- Content comes from the approved Research homepage. Every page carries the line "RAIZEN Research is a planned future initiative. No operational research programme has been confirmed." under its heading.
- No researchers, publications, partnerships, grants, trials, approvals, ethics committee or outcomes are stated. No forms.
- Labels as approved: RAIZEN Research "Planned"; the five priorities and seven governance principles "Proposed"; clinical research, publications, collaborations and all six infrastructure items "Future".
- The mandated clinical research sentence appears on Vision & Priorities, Ethics & Governance and Clinical Research & Trials.
- The Infrastructure page is headed "Research Infrastructure" and "Facilities the block may include", so the word "Proposed" does not sit above items labelled "Future".
- SEO as on the other secondary pages. The Research homepage file is unchanged.

### Shared files changed, and why
| File | Change |
|---|---|
| `js/components.js` | Research entry of the site map only: the header, mobile menu and footer now link to the six pages instead of homepage sections. The "Official updates" button is unchanged. No other site's entry changed. |
| `css/research.css` | Styles for the six pages appended at the end. Existing rules unchanged. |

No change to `global.css`, `components.css`, `responsive.css`, the other scripts, or any Foundation, Gateway, Hospital or Institute file.

### Files created
`research/about/index.html`, `research/vision-priorities/index.html`, `research/infrastructure/index.html`, `research/ethics-governance/index.html`, `research/clinical-research-trials/index.html`, `research/publications-collaborations/index.html`, `docs/test-report-stage-7d.md`, 12 page screenshots and 1 overview sheet in `docs/screenshots/`.

### Files modified
`js/components.js`, `css/research.css`, `docs/development-progress.md`, `docs/content-register.md`, `docs/launch-readiness.md`, `docs/project-plan.md`.

### Tests
See `test-report-stage-7d.md`. All passed.

### Project totals after Stage 7D
30 live pages: gateway, four homepages, and 25 secondary pages (Foundation 6, Hospital 7, Institute 6, Research 6).

## Stage 7E: final integration and QA (23 Dec 2026)

All five websites are in one project under the approved folder structure. No page was redesigned or rewritten.

### Changes
| File | Change | Why |
|---|---|---|
| `index.html`, `foundation/index.html`, `hospital/index.html`, `institute/index.html`, `research/index.html` | Head metadata only: `robots` (`index, follow`), canonical, `og:url`, absolute `og:image`, `og:locale`, with the placeholder domain | The homepages lacked what the 25 secondary pages have; a relative `og:image` is not valid |
| `foundation/index.html` | Label text "To be obtained" changed to "Pending verification" (three times) | The only status label outside the approved set |
| `sitemap.xml`, `robots.txt` | New | Required for indexing; use the placeholder domain |
| `vercel.json`, `.vercelignore` | New | Trailing slashes are required for the relative paths; internal docs must not be published |
| `tools/set-domain.mjs` | Also rewrites `sitemap.xml` and `robots.txt` | So one command replaces the placeholder everywhere |
| `docs/` | `final-qa-report.md`, `seo-deployment-report.md`, `project-structure.md` new; `deployment.md`, `launch-readiness.md`, `development-progress.md`, `project-plan.md`, `README.md` updated; ten homepage screenshots refreshed, two overview sheets added | |

No stylesheet or script used by the pages was changed. No visible change on any page except the three label texts.

### Tests
See `final-qa-report.md`. All passed. Nothing was deployed.

## What is needed from you

See `launch-readiness.md`: sections B to G list everything pending, and its last section lists the decisions needing your input. Earlier lists in this file are superseded by that report.

## Next
Nothing further has been started. Secondary pages, forms, replacement imagery, wider testing and deployment wait for your instruction.
