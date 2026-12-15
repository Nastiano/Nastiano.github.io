# Portfolio site

Source code of a bilingual (English and Spanish) personal portfolio for a software developer based in Chile. It presents ten independent portfolio projects, each a working demo in its own repository, together with an about section, a toolkit and a contact form.

**Live site:** https://nastiano.github.io/
Published with GitHub Pages from this repository; the latest deployment finished successfully on 2026-12-15.

## Purpose

Show a body of work in a form that is fast, accessible and honest: every project links to a running demo and to its source, and every status shown on the site is one that can be checked.

## Key features

- **Selected Projects.** Ten cards with a real screenshot of each demo, a short description, its focus, tags and category, a *View live demo* link (new tab) and a *View source* link. Filters by discipline keep complete rows for every filter.
- **Case studies.** One page per project at `/work/<project>/`: overview, problem, objective, users, features, user flow, stack, how its data is stored, deployment status, previous and next project.
- **About, Toolkit, Process, Beyond software.** Education and profile, tools without skill bars or percentages, a six-step process, and secondary interests kept in their own section.
- **Contact.** A validated form that hands the message to the visitor's own email app (`mailto:`); the site stores nothing.
- **Bilingual.** English at `/`, Spanish at `/es/`. The language switch keeps you on the same page; a saved choice (or a Spanish browser on a first visit) is applied before the first paint.
- **Animated background.** Topographic contour lines that react to the pointer, over soft drifting light. Still when reduced motion is requested.
- **Inspect mode.** Button or `I` key: layout grid, live type metrics and component names on the live page.
- **Built for every screen density.** Hairlines snap to whole device pixels; headlines are fitted line by line on the font's width axis.
- **Accessible.** Keyboard navigation, visible focus, skip link, landmarks, WCAG AA colour contrast (unit-tested), a pause button for the moving ticker, reduced-motion support.

## Screenshot

![Selected Projects section](docs/screenshot.webp)

## Technology stack

| Area | Choice |
|---|---|
| UI | React 19, TypeScript, CSS Modules with CSS custom-property tokens |
| Build | Vite; a second server build prerenders every page to static HTML |
| Fonts | Archivo (variable width axis) and JetBrains Mono, self-hosted via Fontsource |
| Tests | Vitest and Testing Library (unit and component), Playwright (11 device profiles) |
| Lint | oxlint |
| Hosting | GitHub Pages through GitHub Actions (static files only) |

No animation or UI library: motion uses CSS, the Web Animations API, View Transitions and scroll-driven animations, each with a reduced-motion fallback.

## Architecture overview

```
src/
  main.tsx            Hydrates prerendered pages; renders from scratch on unknown paths (404)
  entry-server.tsx    Server entry used only at build time
  App.tsx             Providers and the page for the current route
  router/             Routes, History-API navigation, <Link>
  seo/                Per-page <head>: title, description, canonical, hreflang, Open Graph, JSON-LD, llms.txt
  pages/              Home, CaseStudy, BrandBoard, NotFound
  components/         Header, Hero, Marquee, Work, Sections, Contact, Footer, FitLines, Backdrop
  spec/               Inspect mode
  i18n/ theme/        Language and theme providers
  lib/                Fitting, pixel snapping, contrast, time, contact validation, hooks
  config/ data/       Site settings, projects, case studies
public/images/projects/   Demo screenshots (WebP, 720 and 1200 px wide)
scripts/
  prerender.mjs       Writes dist/**/index.html for every page, 404.html, sitemap.xml, robots.txt, llms.txt
  og-images.mjs       Renders the social preview images
  capture-previews.mjs  Captures the demo screenshots from built copies of the ten apps
tests/                unit/, components/ (Vitest) and e2e/ (Playwright)
```

**Routing.** Real URLs, no hash routing. Every page is rendered at build time to its own `index.html`, so GitHub Pages serves each address as a static file with its own metadata, and the browser then hydrates it. Unknown addresses get `404.html`, excluded from search engines.

## Requirements

- Node.js 22 or newer and npm
- For end-to-end tests: Playwright's Chromium (`npx playwright install chromium`) or an installed Chrome

## Installation

```bash
git clone https://github.com/Nastiano/Nastiano.github.io.git
cd Nastiano.github.io
npm ci
```

## Local development

```bash
npm run dev          # http://localhost:5173
```

## Environment variables

None. To run the end-to-end tests with an installed Chrome instead of Playwright's browser, set `PLAYWRIGHT_CHROMIUM_PATH=/path/to/chrome` in the shell (test-only, not read by the site).

## Backend configuration

None. The site is static. The ten projects it links to have their own backend notes in their repositories.

## Database configuration

None.

## Testing

```bash
npm run lint && npm run typecheck
npm test             # Vitest unit and component tests
npm run build && npm run test:e2e   # Playwright on 11 phone, tablet and desktop profiles
```

The deployment workflow runs lint, type checks, unit tests and the build before publishing.

## Production build

```bash
npm run build        # tsc -b, client build, server build, then scripts/prerender.mjs into dist/
npm run preview      # serve dist/ at http://localhost:4173
```

## Deployment

`.github/workflows/deploy.yml` publishes `dist/` to GitHub Pages on every push to `main` (Settings → Pages → Source: **GitHub Actions**). The repository is a user site, so it is served at the domain root. No secrets or repository variables are needed. The workflow runs with read-only permissions; only the deploy job gets `pages: write` and `id-token: write`.

**Security notes.** No API keys or secrets in the repository or the bundle. A Content Security Policy is written into every page at build time (scripts only from the site plus one inline script allowed by its hash; images only from the site). External links open with `rel="noreferrer"` or `rel="noopener"`.

## Editing content

| To change | Edit |
|---|---|
| Contact links, education, availability, background style | `src/config/site.ts` |
| Any visible text, in both languages | `src/i18n/en.ts` and `src/i18n/es.ts` (Spanish is type-checked against English) |
| Project list, stacks, data mode and deployment status | `src/data/projects.ts` |
| Case-study text | `src/data/case-studies.ts` |
| Colours, type scale, spacing, motion | `src/styles/tokens.css` |
| Project screenshots | `node scripts/capture-previews.mjs <baseUrl> public/images/projects` |

## Known limitations

- The ten linked demos run with demo data in the visitor's browser; their Supabase back ends are prepared but not yet switched on.
- The contact form depends on the visitor having an email app configured.
- Physical-device testing is limited to emulated device profiles.

## Future improvements

- Switch the demos to their Supabase back ends once configured.
- Add a short video walkthrough per project.
- Measure Core Web Vitals on the published site over time.

## Design

The design specification (concept, tokens, layout, density strategy) is in [`docs/DESIGN_SPEC.md`](docs/DESIGN_SPEC.md). The brand board is at `/brand/` on the site.

## License

MIT, see [LICENSE](LICENSE). Fonts (Archivo, JetBrains Mono) are under the SIL Open Font License 1.1 and React under MIT: see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
