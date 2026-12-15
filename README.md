# Ignacio Hormazabal — Portfolio

Personal portfolio of Ignacio Hormazabal, Computer Science graduate based in Chile. It presents ten software projects, an about section, a toolkit and a contact form, in English and Spanish, with light and dark themes.

Planned address: **https://nastiano.github.io/** (repository `Nastiano/Nastiano.github.io`).

> **Status: checkpoint 2, local build.** The site is complete and tested on this machine. It is **not published yet**: the repository is created and deployed only after checkpoint 7 is approved. The ten projects it lists are **in development**; their case-study pages say what is planned and label everything that is not built yet.

## What the site does

- **Selected work.** Ten projects with procedural wireframe covers, filters by discipline (the grid keeps complete rows for every filter) and an animated rearrangement.
- **Case studies.** One page per project at `/work/<project>/`: overview, problem, objective, users, features and user flow from the brief; planned stack; an honest deployment status table; previous and next project.
- **About, Toolkit, Process, Beyond software.** Graduate profile with education details marked "To be added" until provided; tools without skill bars or percentages; a six-step process; 3D and cybersecurity kept as quieter, secondary interests.
- **Contact.** Validated form that hands the message to the visitor's email app (`mailto:`). It stays disabled, with the reason shown, until an email address is added to `src/config/site.ts`.
- **Bilingual.** English at `/`, Spanish at `/es/`. The language switch keeps you on the same page, and a saved choice (or a Spanish browser on a first visit) is applied before the first paint.
- **Animated background.** Topographic contour lines that rise under the mouse and ripple under a tap, over soft drifting coloured light (`site.backdrop` also offers either one alone). Still for reduced motion; starts on the first interaction.
- **Inspect mode.** Button or `I` key: layout grid, live type metrics and component names, the design spec shown on the live page.
- **Built for every screen density.** Hairlines snap to whole physical pixels at 1×, 2×, 2.625×, 3× and 4.5×; wireframes are drawn at the measured size; headlines are fitted line by line on the font's width axis.
- **Accessible.** Keyboard navigation, visible focus, skip link, landmark and heading structure, WCAG AA colour contrast (unit-tested), a pause button for the moving ticker, and reduced-motion support.

## Stack

| Area | Choice |
|---|---|
| UI | React 19, TypeScript 7, CSS Modules with CSS custom-property tokens |
| Build | Vite 8; a second server build prerenders every page to static HTML |
| Fonts | Archivo (variable width axis) and JetBrains Mono, self-hosted via Fontsource |
| Tests | Vitest + Testing Library (unit and component), Playwright (11 device profiles) |
| Lint | oxlint (correctness errors, suspicious warnings, React, a11y and import rules) |
| Hosting | GitHub Pages through GitHub Actions (static files only, no backend) |

No animation or UI library: motion uses CSS, the Web Animations API, View Transitions and scroll-driven animations, each with a reduced-motion fallback.

## Run it locally

Requirements: Node.js 22 or newer and npm.

```bash
npm install
npm run dev          # development server, http://localhost:5173
npm run build        # type-check, build and prerender into dist/
npm run preview      # serve dist/ at http://localhost:4173
```

| Script | What it does |
|---|---|
| `npm run lint` | oxlint over the project |
| `npm run typecheck` | `tsc -b` for the app, tests and configs |
| `npm test` | Vitest unit and component tests |
| `npm run test:e2e` | Playwright on 11 phone, tablet and desktop profiles (builds must exist; starts `vite preview` itself) |
| `npm run build` | `tsc -b`, client build, server build, then `scripts/prerender.mjs` |

To run the end-to-end tests with an installed Chrome instead of Playwright's bundled browser, set `PLAYWRIGHT_CHROMIUM_PATH=/path/to/chrome`.

## Editing content

| To change | Edit |
|---|---|
| Email, LinkedIn, education details, availability, ® or frame mark, background style | `src/config/site.ts` |
| Any visible text, in both languages | `src/i18n/en.ts` and `src/i18n/es.ts` (Spanish is type-checked against English, so a missing key fails the build) |
| Project list, stacks, planned stack and deployment status | `src/data/projects.ts` |
| Case-study text | `src/data/case-studies.ts` |
| Colours, type scale, spacing, motion | `src/styles/tokens.css` |
| Social preview images | `scripts/og-images.mjs`, then commit `public/og/*.png` |

Adding the email address in `src/config/site.ts` enables the contact form and the email link at the same time.

## How it is built

```
src/
  main.tsx            Hydrates prerendered pages; renders from scratch on unknown paths (404)
  entry-server.tsx    Server entry used only at build time
  App.tsx             Providers and the page for the current route
  router/             Routes, History-API navigation, <Link>
  seo/                Per-page <head>: title, description, canonical, hreflang, Open Graph, JSON-LD
  pages/              Home, CaseStudy, BrandBoard, NotFound
  components/         Header, Hero, Marquee, Work, Sections, Contact, Footer, FitLines, Wireframe, Backdrop
  spec/               Inspect mode (grid overlay and component labels)
  i18n/ theme/        Language and theme providers
  lib/                Fitting, pixel snapping, contrast, time, contact validation, hooks
  config/ data/       Site settings, projects, case studies
scripts/
  prerender.mjs       Writes dist/**/index.html for 24 pages, 404.html, sitemap.xml, robots.txt, llms.txt
  og-images.mjs       Renders public/og/og-en.png and og-es.png
tests/
  unit/ components/   Vitest
  e2e/                Playwright
```

**Routing.** Real URLs, no hash routing. At build time every page is rendered to its own `index.html`, so GitHub Pages serves each address as a static file with status 200 and its own metadata; the browser then hydrates it. Unknown addresses get `404.html`, which renders the not-found page in the right language and is excluded from search engines.

**Metadata.** Each page has a canonical URL, `hreflang` alternates for both languages, Open Graph and Twitter tags with a 1200×630 image per language, and the home page carries a JSON-LD `Person` with only the facts provided (name, role, country, GitHub).

## Security

- Static site: no backend, no database, no API keys, no environment variables and no secrets anywhere in the repository or the bundle.
- A Content Security Policy is written into every page at build time: scripts only from the site itself plus one inline script allowed by its SHA-256 hash, no plugins, no foreign hosts, no form submissions.
- The contact form validates input in the browser and sends nothing itself: the visitor's own email app sends the message, so no personal data is collected or stored by the site.
- External links open with `rel="noreferrer"`.
- The deployment workflow runs with read-only repository permissions; only the deploy job gets `pages: write` and `id-token: write`.

## Quality checks

Measured on 2026-12-15 on the local production build (`vite preview`), not on the published site.

| Check | Result |
|---|---|
| Unit and component tests (Vitest) | 91 passed, 14 files |
| End-to-end (Playwright, Chrome 158) | 60 passed; 83 skipped by design (desktop-only, touch-only and one-desktop-one-phone routing tests) across 11 device profiles |
| Layout | No horizontal overflow, headline lines within 1px of their container, hairlines on whole device pixels, header targets ≥ 44px, no header label broken across lines (both languages), on every profile |
| Lighthouse 13.8 mobile, median of 3 | Home: Performance 95, Accessibility 100, Best Practices 100, SEO 100. Case study: 100 / 100 / 100 / 100 |
| Lighthouse 13.8 desktop, median of 3 | Home and case study: 100 / 100 / 100 / 100 |
| Bundle | JS 346 kB (110 kB gzip), CSS 54 kB (13 kB gzip) |

Results vary a few points between runs on this shared two-core machine. Measurements on the published site belong to checkpoint 8; checks on physical phones need the owner's devices.

## Deployment

1. Create the public repository `Nastiano/Nastiano.github.io` (a user site, served at the domain root).
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Push to `main`. The workflow in `.github/workflows/deploy.yml` lints, tests, builds and publishes `dist/`.

No secrets or repository variables are needed. GitHub Pages limits that apply: static files only, published site up to 1 GB, soft bandwidth limit of 100 GB per month, and the free plan requires a public repository.

## Design

The design specification, with the concept, tokens, layout, density strategy and QA history, is in [`docs/DESIGN_SPEC.md`](docs/DESIGN_SPEC.md). The brand board is at `/brand/` on the site.

## Licence

No licence has been chosen yet. Until one is added, all rights are reserved by the author.
