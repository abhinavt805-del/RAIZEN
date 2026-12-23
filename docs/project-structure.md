# Project structure (Stage 7E, 23 Dec 2026)

Plain HTML, CSS and JavaScript. No framework and no build step.

```
raizen-websites/
├── index.html                          Gateway                         /
├── foundation/
│   ├── index.html                      Foundation home                 /foundation/
│   ├── about/index.html                About Us
│   ├── leadership-governance/index.html
│   ├── healthcare-project/index.html
│   ├── infrastructure-master-plan/index.html
│   ├── investors-partnerships/index.html
│   └── contact/index.html
├── hospital/
│   ├── index.html                      Hospital home                   /hospital/
│   ├── about/index.html
│   ├── centres-of-excellence/index.html
│   ├── specialities/index.html
│   ├── oncology/index.html
│   ├── infrastructure/index.html
│   ├── patient-information/index.html
│   └── location-contact/index.html
├── institute/
│   ├── index.html                      Institute home                  /institute/
│   ├── about/index.html
│   ├── academic-programmes/index.html
│   ├── learning-infrastructure/index.html
│   ├── faculty-governance/index.html
│   ├── student-development/index.html
│   └── admissions/index.html
├── research/
│   ├── index.html                      Research home                   /research/
│   ├── about/index.html
│   ├── vision-priorities/index.html
│   ├── infrastructure/index.html
│   ├── ethics-governance/index.html
│   ├── clinical-research-trials/index.html
│   └── publications-collaborations/index.html
├── education/index.html                Old address; forwards to /institute/ (noindex)
├── css/
│   ├── global.css                      Tokens, fonts, base
│   ├── components.css                  Header, footer, buttons, labels, shared parts
│   ├── responsive.css                  Breakpoints and navigation tiers
│   ├── hub.css                         Gateway
│   ├── foundation.css, hospital.css, institute.css, research.css
│   └── education.css                   Unused; kept because nothing is deleted
├── js/
│   ├── main.js                         Adds the "js" class
│   ├── components.js                   Site map; renders header and footer
│   ├── navigation.js                   Menus and keyboard handling
│   └── interactions.js                 Reveal and back-to-top
├── assets/
│   ├── fonts/                          Newsreader, Hanken Grotesk (self-hosted) and licences
│   ├── icons/                          Lucide licence and notes
│   ├── images/                         Four temporary concept images
│   └── logos/                          Crest, favicon, touch icon
├── sitemap.xml                         30 page addresses (placeholder domain)
├── robots.txt                          Allows indexing; names the sitemap (placeholder domain)
├── vercel.json                         Trailing slashes, /education/ redirect, headers
├── .vercelignore                       Keeps docs/, tools/ and README.md out of deployments
├── tools/
│   ├── check-links.mjs                 Link checker
│   └── set-domain.mjs                  Replaces the placeholder domain
├── docs/                               Internal documentation and screenshots (not deployed)
└── README.md
```

Totals: 30 live pages (1 gateway, 4 homepages, 25 secondary pages), 1 forwarding page.
