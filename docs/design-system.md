# Shared design system

One system for all four websites. Tokens live in `css/global.css`; shared components in `css/components.css`.

## Brand summary (final)

| Element | Value |
|---|---|
| Primary dark colour | Slate Navy `#151D25` |
| Secondary | Navy `#123A55` |
| Accent | Gold `#D9A46A` |
| Background | Off White `#F5F7F3` |
| White | `#FFFFFF` |
| Supporting colour | Deep Green `#102C29` (never the primary) |
| Headings | Newsreader |
| Body text | Hanken Grotesk |
| Mark | Official RAIZEN crest, with the wordmark typeset beside it |

These are approved decisions. They are not open for review.

## Direction

A quiet, institutional look: slate navy surfaces, a serif for headlines, generous space, hairline rules instead of boxes and shadows. The idea that sets it apart is honesty about status: a small label on every facility says whether it exists, is proposed, is planned, or is a future aim.

## Colour

**Final brand palette, approved 22 Dec 2026.** The primary brand colour is Slate Navy `#151D25`, sampled from the dark of the official crest. Sage `#B0BAA5` is also taken from the crest; the gold sits between the crest's peach and its metallic gold.

| Token | Hex | Use |
|---|---|---|
| `--color-primary` | `#151D25` | Slate Navy. Primary brand colour and dark surface: header, heroes, contact; headings on light |
| `--color-secondary` | `#123A55` | Navy: secondary dark surface, links, research band |
| `--color-accent` | `#D9A46A` | Gold: accent on dark surfaces, primary button, section rule |
| `--color-background` | `#F5F7F3` | Page background |
| `--color-white` | `#FFFFFF` | Raised bands, form panel, dropdown |

Derived tones

| Token | Hex | Use |
|---|---|---|
| `--c-primary-950` | `#0E141A` | Notice bar and footer |
| `--c-primary-800`, `-700` | `#1E2A35`, `#2B3A48` | Image placeholders, dark button hover |
| `--c-deep-green` | `#102C29` | Deep Green. Approved as a supporting colour only (`.surface-green`); never the primary. Currently used for the vision and mission band |
| `--c-sage`, `--c-sage-100` | `#B0BAA5`, `#E5EBE1` | Crest ribbon colour; wordmark tint and soft bands |
| `--c-gold-ink` | `#8A5A24` | Gold darkened for text on light backgrounds |
| `--c-text`, `--c-text-muted` | `#202A2A`, `#56635F` | Body and secondary text |
| `--c-on-dark`, `--c-on-dark-muted` | `#F5F7F3`, `#B9C3C4` | Text on dark surfaces |

Supporting tone per website: Hospital uses Navy for its feature panels; Institute uses Deep Green; Research uses Sage; Foundation uses Deep Green for one band. Headers, heroes and footers are Slate Navy on every website.

Working aliases (`--c-primary`, `--c-navy`, `--c-gold`, `--c-offwhite`) point at the approved tokens, so changing a `--color-*` value changes every page.

Measured contrast (WCAG AA needs 4.5:1 for text): body 13.7; muted on off-white 5.8, on sage 5.2; gold-ink on off-white 5.5; muted-on-dark 9.5 on primary, 6.6 on navy, 8.3 on deep green; gold 7.7 on primary, 5.4 on navy. Gold on white is about 2.2:1 and is never used for text on light backgrounds.

## Typography

| Role | Typeface | Notes |
|---|---|---|
| Headlines | Newsreader (variable, optical size) | Weight 400, slightly tight tracking |
| Text and interface | Hanken Grotesk (variable) | 17px base, 1.6 line height |

Scale (fluid): display 2.5–4.4rem, h1 2.2–3.75rem, h2 1.8–2.75rem, h3 1.3–1.6rem, lead 1.1–1.3rem, body 1.0625rem, small 0.9375rem, fine 0.8125rem. Text lines are capped at 62 characters. Sentence case throughout; no all-caps labels.

## Space and layout

- 4px base spacing scale (`--sp-1` to `--sp-9`); section padding 4–8rem, fluid.
- Container 76rem with fluid gutters.
- Breakpoints: 40rem, 62rem (desktop navigation), 80rem.
- Radii: 3px on controls, none on photography. No drop shadows except the dropdown menu.

## Components

Shared by all four websites (`css/components.css`, `css/responsive.css`, `js/`).

| Component | Class | Notes |
|---|---|---|
| Notice bar | `.notice-bar` | Project-in-planning statement plus links to the four websites (from 992px) |
| Header and navigation | `.site-header`, `.primary-nav` | Sticky. Crest plus typeset wordmark; the website name drops under RAIZEN on phones; descriptor line hides between 992px and 1200px to give the navigation room |
| Dropdown | `.nav-dropdown` | Opens on click or Enter; Escape closes and returns focus; closes when focus leaves or on outside click |
| Mobile navigation | `.nav-toggle` | Full-screen panel below 992px. Button reads Menu or Close; page behind is made inert while open; Escape closes |
| Buttons | `.btn-gold`, `.btn-dark`, `.btn-navy`, `.btn-outline`, `.btn-small`, `.btn-row` | 48px minimum height (44px small); disabled and pressed states |
| Text link | `.text-link`, `.link-go` | `.link-go` is the gold-underlined "Go to…" link |
| Status tag | `.status-existing`, `-proposed`, `-planned`, `-future` | Project status. Dot is filled, half, empty or dotted, so status does not rely on colour |
| Pending tag | `.status-pending` | Dashed outline, no dot. The fifth label, "Pending verification": something to be confirmed before it is stated as fact. The text can vary where clearer ("To be obtained" for approvals). Not used to list missing internal documents; those stay in the internal register |
| Section head | `.section-head`, `.section-head-stack`, `.rule` | Heading left and supporting line right, or stacked |
| Containers | `.container`, `.container-narrow` | 76rem (84rem from 1792px) and 52rem |
| Surfaces | `.surface-dark`, `-navy`, `-green`, `-white`, `-sage` | Section backgrounds with matching text and focus colours |
| Breadcrumbs | `.breadcrumbs` | `nav` with an ordered list; current page marked `aria-current` |
| Page hero | `.page-hero` | Breadcrumbs, h1, lead and button row for website homes and inner pages |
| Figure | `.figure` + `figcaption` | Caption bar states what the image is |
| Websites directory | `.directory`, `.directory-row` | One row per website, like a wayfinding board. Moved here from the gateway stylesheet |
| Forms (not currently used on any public page) | `.form`, `.form-grid-2`, `.field`, `.input`, `.select`, `.textarea`, `.form-banner`, `.form-status`, `.form-panel` | Visible labels, optional markers, hints, error style. Every form carries `data-pending` until a backend exists: a banner says it is not connected, and submitting shows "not sent or stored" |
| Pending note | `.pending-note` | For details that are not yet published |
| Footer | `.site-footer` | Large crest, list of all RAIZEN websites, this website's page or section links (only pages that exist), proposed location, disclaimer. Social icons appear only when a real account URL is added to `SOCIAL` in `js/components.js` |
| Back to top | `.back-to-top` | Appears after 80% of a screen; hidden while the mobile menu is open |
| Scroll reveal | `[data-reveal]` | Used on one or two blocks per page only; off for reduced-motion users and without JS |

| Icons | `.icon`, `.icon-large`, `.icon-sprite` | One line-icon set (Lucide, 1.5px stroke, navy on light, gold on navy). Symbols are inlined in each page because external sprite files do not load from the file system. Icons are decorative (`aria-hidden`); the heading beside each carries the meaning |
| Labels legend | `.labels-legend` | Shared version of the five-label legend |
| Questions and answers | `.faq` | Native `details`/`summary`; keyboard-operable without JavaScript |
| Long navigation | `tier`, `nav: false`, `footerTitle`, `networkDropdown: "mobile"` in `js/components.js`; `.site-header-dense` | For websites with more than five links. Lower-priority links join the desktop row at 1280px and 1792px; the descriptor line under the wordmark is hidden on desktop; the four-website dropdown moves to the mobile menu (the notice bar links the websites on desktop) |

Gateway-only patterns (`css/hub.css`): split hero, project record strip, status key, phase sequence, distance scale.

Foundation patterns (`css/foundation.css`, prefix `f-`): hero with crest and straddling plan image, statement paragraph, information-labels legend, proposed vision and mission pair, objectives ledger, six-step care pathway, image and text split, approvals list, research aims list, outreach list, governance principles list, contact information list.

Hospital patterns (`css/hospital.css`, prefix `h-`): full-width hero with the rendering behind a slate scrim and a two-line headline; overview with a proposed-specifications sheet; ruled grid of eight centres with a navy lead panel; cancer-care model diagram (four disciplines joining one team band, with a diagnostics band beneath); icon directory of fourteen specialities; infrastructure list with a sticky heading and status tags; seven care principles as an editorial list; campus figure with four captions; patient information blocks with FAQ; proposed-location address with distance list.

Motion on the Hospital page: one entrance on load (headline rises, image settles) and one reveal each on the cancer model and campus image. All off under reduced motion.

Foundation secondary pages reuse the homepage patterns and add: a page hero with three-level breadcrumbs; status rows (`.f-rows`); three columns on navy (`.f-cols`); phase sequence (`.f-phases`); full-width plan figure; design-principles list on Deep Green; address and distance list; notice panel (`.f-notice`); plain list (`.f-plain`); and a closing "More about the Foundation" list linking the other five pages (`.f-more-list`). Secondary pages sit two folders deep, so they set `data-root="../../"` and `data-page="<folder>/index.html"`.

Institute patterns (`css/institute.css`, prefix `i-`): hero with a framed plan detail and status note; statement paragraph; programme list in two groups with paired status notes; seven-part learning list on Deep Green; three-node ecosystem diagram with labelled connectors; icon infrastructure list; governance list on Navy; student-development list; address with distance list; FAQ; closing band.

Research patterns (`css/research.css`, prefix `r-`): hero with a small plate image and a contents bar of the five priorities; vision ledger; priority rows with topic lists; clinical research statement as a pull quote with a principles list on Navy; governance principles on Sage; four-part ecosystem strip with the campus plan; plain list of collaboration types; publications list on Slate; icon infrastructure list; FAQ; closing band.

## Information labels

Five labels, shown as a legend on all five pages: **Existing**, **Proposed**, **Planned**, **Future**, **Pending verification**. Public copy uses conditional wording ("proposed", "would", "is intended to") for anything that depends on funding, land arrangements or statutory approvals, and never states that an approval has been obtained.

## Responsive behaviour

Tested widths: 360, 390, 768, 1024, 1440, 1920. Breakpoints: 640px (two-column details), 992px (desktop navigation and main layout shifts), 1280px (wider navigation spacing), 1792px (wider container, larger base type). Below 376px the lockup and buttons tighten.

## Image treatment

Square corners, no filters, no shadows, always captioned. Renderings are captioned "Concept rendering". When real photography arrives: architecture and interiors in daylight, people in natural working situations, no posed stock. Target weights: hero under 250 KB, others under 150 KB, with `loading="lazy"` below the first screen and explicit width and height.

## Accessibility baseline

Skip link, landmarks, one h1 per page, visible focus rings, `aria-expanded` on menu controls, 44px touch targets, WCAG AA text contrast, reduced-motion support, no information conveyed by colour alone.
