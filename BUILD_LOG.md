# BUILD LOG — Ignacio Hormazabal · Portfolio Ecosystem

Persistent progress record. Each entry states what was done, how it was verified and what is still open.

**Resume rule:** continue from the last checkpoint marked `APPROVED` in `APPROVAL_HISTORY.md`. Never advance past it and never redo verified work.

## Status

| Field | Value |
|---|---|
| Current stage | Ecosystem audit complete (Phases 1–8) |
| State | All 11 repositories published; GitHub reports successful Pages deployments for the latest commits; live pages not opened from this environment |
| Workspace | Cloud build workspace; this file is the repository copy |

## Master checklist

- [x] CP0–CP7: build and first publication, approved 2026-12-14 / 2026-12-15
- [x] Audit Phase 1: ecosystem audit (`ECOSYSTEM_AUDIT.md`), approved
- [x] Audit Phase 2: Selected Projects with screenshots and live links, approved
- [x] Audit Phase 3: READMEs and licences (`LICENSE_AUDIT.md`), approved
- [x] Audit Phase 4: academic profile, approved
- [x] Audit Phase 5: animations (`ANIMATION_AUDIT.md`), approved
- [x] Audit Phase 6: QA (`QA_REPORT.md`), approved
- [x] Audit Phase 7: publication
- [x] Audit Phase 8: final report (`FINAL_REPORT.md`)

---

## 2026-12-14 · CP0 — Account & Environment

### Objective
Verify the connected GitHub account and its permissions, audit the toolchain, check the 11 repository names for conflicts, research GitHub Pages requirements, and propose the workspace architecture.

### Commands executed (summary)
- Runtimes: `node -v`, `npm -v`, `pnpm/yarn/bun --version`, `java -version`, `javac -version`, `mvn -v`, `gradle --version`, `git --version`, `gh --version`
- GitHub: `gh auth status`, `gh api user`, read-only probe `gh api user/repos`, `gh api repos/Nastiano/taskflow-mvp`, integration `list_repos`
- Services: `docker info`, PostgreSQL / Redis binary checks, `google-chrome --version`
- Browser automation: Playwright 1.63 (Python) launching Chrome for Testing 158 with mobile emulation at DPR 3 and 2.625 — screenshots measured at 1179×2555 and 1081×2401 device pixels (expected 393×852@3, 412×915@2.625)
- Package research: `npm view <pkg> version` for the planned frontend stack
- Network reachability: GitHub API, npm registry, Maven Central, Google Fonts, Supabase, Render, Railway

### Environment

| Tool | Version | Status |
|---|---|---|
| OS | Ubuntu 24.04.5 LTS · x86_64 · 2 vCPU · 7.8 GiB RAM · 61 GB free | OK |
| Node.js | 22.23.5 | OK |
| npm / pnpm / yarn / bun | 10.9.9 / 10.28.0 / 1.22.22 / 1.4.4 | OK |
| JDK | OpenJDK 21.0.13.1 | OK |
| Maven | 3.9.11 | Installed — **cannot resolve dependencies** (Maven Central blocked, see P-101) |
| Gradle | 8.14.3 | Installed — same restriction |
| Git | 2.43.0 | OK |
| GitHub CLI | 2.89.0 | Works through the session proxy, repository-scoped only |
| PostgreSQL | 16.15 server + client | OK — usable for local integration tests |
| Redis | 7.0.15 | Available (only if it adds real value) |
| Docker | CLI only, no daemon | Not usable → no Testcontainers, no local Supabase stack |
| Supabase CLI | not installed | — |
| Browser automation | Playwright 1.63 (Python + npm global) · Chrome for Testing 158 | OK — mobile + DPR emulation verified |
| Media tools | ImageMagick `convert`, ffmpeg, fontconfig | OK |

| Network host | Result |
|---|---|
| api.github.com | Reachable (session-scoped token) |
| registry.npmjs.org | Reachable |
| repo.maven.apache.org | Blocked by session network policy (HTTP 403) |
| fonts.googleapis.com | Blocked → fonts self-hosted from npm (D-003) |
| supabase.com | Blocked |
| api.render.com · railway.com | Blocked |

### GitHub verification
- Authenticated identity (`gh api user` through the Claude GitHub integration): login **`Nastiano`**, display name "Nast", type `User`, id 128749470, https://github.com/Nastiano, 3 public repositories.
- Repositories visible to the integration (`can_push: true`): `Nastiano/Nastiano`, `Nastiano/whatsapp-api` (fork), `Nastiano/coding-interview-university` (fork); collaborator access to `BeatMap-music/BeatMap-Page`, `seba-gallardo/Proyecto-Software`, `Rgutierrezb/Veterinaria`.
- Account-level endpoints (needed to **create** repositories, e.g. `POST /user/repos`) are blocked: "sessions are bound to their configured repositories". Verified with a read-only `GET user/repos` → HTTP 403. Nothing was created or modified.
- Repo-scoped calls to repositories not attached to the session return 403 until attached through the integration.
- Name conflicts: none of the 3 public repositories owned by `Nastiano` uses any of the 11 target names. Private repositories cannot be listed from this session → owner confirmation needed (P-105).
- claude.ai connectors matching "github": none installed. GitHub access comes from the Claude GitHub integration.

### Reference site (first pass)
`atelierbysebas.com/shop` is a Framer site. Observed: header with a "LOCAL/" label and a live clock; three-item navigation (SERVICES, SHOP, CONTACT NOW as CTA); a repeated announcement strip (likely a marquee); uppercase headings with sentence-case body copy; square imagery; short uppercase CTAs; contact block with a location line; footer with an oversized lowercase wordmark, ©, and "Back To Top". The text-only fetch exposes no CSS, colours or fonts — visual study continues in CP1.

### GitHub Pages research
See `DEPLOYMENT_GUIDE.md` (limits, workflow template, action versions to re-verify before CP7).

### Files created
`BUILD_LOG.md`, `MASTER_REPOSITORY_INDEX.md`, `ARCHITECTURE.md`, `DEPLOYMENT_GUIDE.md`, `APPROVAL_HISTORY.md`, `DECISION_LOG.md`, `PENDING_TASKS.md`

### Tests / builds
None in this checkpoint — no application code exists yet.

### Remaining problems
See `PENDING_TASKS.md` (P-101 Maven Central, P-102 repository creation, P-103 Supabase, P-104 backend hosting, P-105 private-name check).

---

## 2026-12-14 · CP1 — Branding & Creative Direction

### Objective
Define the visual identity and prove it in a working prototype before building the full portfolio.

### Delivered
- Concept "Design, with its spec showing": display type fitted line by line on the width axis, one orchestrated redline moment on load, and an Inspect mode (button or `I`) that shows the grid, live type metrics and component names.
- Tokens: the brief's palette refined for WCAG AA (graphite `#66655F`, dark-theme signal `#7A8CFF`), Archivo variable (width 62–125) self-hosted, JetBrains Mono only inside the Inspect layer, 4px spacing scale, 12/6/4 grid, motion tokens.
- Wordmark as briefed (with ®), frame-mark alternative without legal claim, IH monogram and favicon built from rectangles.
- Prototype in `portfolio/` (new independent repo): header with live Chile time and availability, hero, scroll-coupled pausable ticker, selected-work grid (filters animated with the View Transitions API, editorial spans that always fill rows, procedural wireframes instead of fake screenshots), About/Toolkit placeholders, contact band, fitted footer, brand board at `#/brand`. English/Spanish and light/dark are complete.
- `portfolio/docs/DESIGN_SPEC.md`: reference analysis, tokens, layout, principles, review against generic defaults, pixel-density and bilingual strategy, measured QA results.

### Commands executed (summary)
`npm create vite@latest portfolio -- --template react-ts` (create-vite 9.4.1) · `npm install` · `npx tsc -b` · `npx oxlint` · `npx vitest run` · `npm run build` · `PLAYWRIGHT_CHROMIUM_PATH=/usr/bin/google-chrome npx playwright test` · Python Playwright captures · `ffmpeg` (video) · `git init -b main` + 5 commits.

### Results (all executed)

| Check | Result |
|---|---|
| Type check — `tsc -b` (TypeScript 7.0.2) | pass |
| Lint — oxlint 1.98 (correctness, suspicious, react, jsx-a11y, import) | 0 errors, 0 warnings |
| Unit + component — Vitest 5.1.2 | 52 / 52 passed |
| Responsive end-to-end — Playwright 1.66, 11 device profiles | 22 passed, 11 skipped by design (desktop-only and touch-only tests) |
| Production build — Vite 8.4.3 | JS 283 kB (89.7 kB gzip) · CSS 35 kB (9.9 kB gzip) · Archivo latin 90 kB woff2, preloaded |

Not run yet: Lighthouse / real-device performance (CP2, CP6).

### Issues found by QA and fixed
See `portfolio/docs/DESIGN_SPEC.md` §11 — hero column inflation, idle probe widening the page, Chrome `font-stretch` quantisation, 320px header overflow, redlines that never faded, `UTC+0` label on some ICU builds, plus seven visual-review fixes.

### Files
- `portfolio/` — independent Git repository, branch `main`, 7 local commits, no remote.
- Workspace QA tools (not part of any repository): `_qa/contact_sheet.py`, `_qa/capture.py`, `_qa/device_shots.py`, `_qa/record.py`.

### Remaining problems / notes
- Local commits carry the session's default identity (`Claude <noreply@anthropic.com>`); they are re-authored before the first push according to P-007.
- About, Toolkit, Process, Beyond Software and case studies are built in CP2.
- Use of "®" pending the owner's decision (P-008).

### 2026-12-14 · CP1 change request — background
Owner approved CP1 and asked for a more attractive background. Applied:
- Fixed dot grid ("engineering paper", 24px step) the content scrolls over; snapped crisp at 3× (verified in a 600×420 device-px close-up).
- SVG paper grain rasterised once per tile; theme-specific (dark specks on light, light specks on dark).
- Inspector glow: a signal-blue copy of the grid inside a soft circular mask, moved with `transform` and kept aligned with `patternPhase()` (unit-tested); follows the mouse, appears on tap for touch screens.
- Frosted translucent header (`backdrop-filter`), opaque under `prefers-reduced-transparency`; backdrop hidden in forced-colours mode and print.
- Results: type check pass · oxlint 0/0 · Vitest 56/56 · Playwright 22 passed, 11 skipped by design (new assertion: glow follows the mouse) · build JS 285 kB (90.5 kB gzip), CSS 38 kB (10.7 kB gzip).

---

## 2026-12-14 · CP2 — Portfolio Implementation

### Objective
Turn the approved CP1 prototype into the complete portfolio: every section of the brief, case studies, real URLs in both languages, metadata, responsive QA on the device matrix, and a deployment workflow (not run before CP7).

### Delivered (in `portfolio/`)
- **Routing and pages:** own History-API router; `/`, `/work/<project>/` (10), `/brand/`, each also under `/es/`; 24 pages prerendered to static HTML plus `404.html`, `sitemap.xml`, `robots.txt`, `llms.txt`. Hydration on load; no reloads on navigation.
- **Metadata:** per-page title, description, canonical, hreflang (en, es, x-default), Open Graph/Twitter with rendered 1200×630 images per language, JSON-LD `Person` (provided facts only).
- **Home sections:** About + Education (graduate; institution and year "To be added"), Toolkit (no percentages), Process 01–06 with a scroll-driven track, Beyond software (quiet panel; 3D tools and four labelled placeholder slots; learning topics incl. cybersecurity), contact channels plus a validated form.
- **Case studies:** 10 pages built only from the brief; build-dependent sections marked "Documented when this project is built"; planned stack; deployment status Not yet / Not applicable / Planned; previous/next.
- **Contact form:** per-field validation, errors linked to fields, focus to the first error, `mailto:` hand-off with honest wording; disabled with the reason until an email exists (P-002).
- **Security:** Content Security Policy meta tag with the inline script's SHA-256; no secrets, no backend.
- **CI:** `.github/workflows/deploy.yml` (lint, tests, prerendering build, Pages deploy with least privilege). Action major versions checked with `git ls-remote`.
- **Docs:** full `README.md`; `docs/DESIGN_SPEC.md` §5 (new layouts), §9 (URL languages), §12 (CP2 decisions), §13 (CP2 measurements and fixes).

### Commands executed (summary)
`npx tsc -b` · `npx oxlint` · `npx vitest run` · `npm run build` (client + SSR build + `node scripts/prerender.mjs`) · `PLAYWRIGHT_CHROMIUM_PATH=/usr/bin/google-chrome npx playwright test` · `node scripts/og-images.mjs` · Lighthouse 13.8.0 (`npm install --no-save lighthouse` in `_qa/lighthouse`, 3 runs per page and form factor) · Python Playwright captures and a throttled trace (`_qa/cp2_shots.py`, `_qa/trace_tasks.py`) · `git ls-remote --tags` for action versions · 7 commits (incl. docs).

### Results (all executed, local production build)

| Check | Result |
|---|---|
| Type check — `tsc -b` | pass |
| Lint — oxlint | 0 errors, 0 warnings |
| Unit + component — Vitest | 91 / 91 passed (14 files) |
| End-to-end — Playwright, 11 device profiles | 60 passed, 83 skipped by design, 0 failed |
| Production build | JS 346 kB (110 kB gzip) · CSS 54 kB (13 kB gzip) · 25 HTML pages |
| Lighthouse mobile (median of 3) | Home 95 / 100 / 100 / 100 · Case study 100 / 100 / 100 / 100 (after the new background) |
| Lighthouse desktop (median of 3) | Home and case study 100 / 100 / 100 / 100 |

Not measured: the published site (CP8) and physical phones (needs the owner's devices or the preview link, P-009).

### Issues found by QA and fixed
See `portfolio/docs/DESIGN_SPEC.md` §13: missing `<title>` after head updates, case-title layout shift, blocking time from drawing all covers at load, page changes inheriting smooth scroll, Spanish step name overflow, misaligned step names, double section gaps, not-found code breaking the colour and type rules, CSP blocking inlined font subsets, and "Sobre mí" wrapping in the Spanish header at 1024–1300px (a CP1 bug found in the walkthrough review).

### Files
- `portfolio/` — 15 local commits on `main`, no remote. CP2 commits: `c32dd08` feat (routes, case studies, sections, form), `870eb8c` perf, `749a61e` ci, `a5662c7` CSP, `9dc1772` docs, `370e077` fix (Spanish header), plus a docs commit with the final numbers.
- Workspace QA tools (not in any repository): `_qa/cp2_shots.py`, `_qa/trace_tasks.py`, `_qa/record_cp2.py`, `_qa/lighthouse/`.

### Remaining problems / notes
- Owner data still missing: email and LinkedIn (P-002), education details (P-003), availability confirmation (P-006), ® decision (P-008), preview link (P-009), licence (P-010).
- The workflow has not run (the repository does not exist until CP7).

### CP2 change request — background, second pass (2026-12-15)
Owner re-sent "APPROVED, REQUEST CHANGES Pero pone mas bonito el fondo." before CP2 was presented; recorded as a background request, not CP2 approval.
- Built three styles on the real page (`site.backdrop`): contour lines (canvas, marching squares, pointer hill, tap ripples, parallax), coloured light, both (default). See `portfolio/docs/DESIGN_SPEC.md` §14.
- Contrast: light opacity capped as a group; graphite #5c5b55 / #b0afa8; new unit test for text under every light colour.
- Performance: first version measured mobile home 72 (long frames under 4× CPU slowdown) → solid highlight bands, 1× canvas on phones, start on engagement → 95 (home), 100 (case study).
- Also fixed: tablet process grid (3 columns), 320px tool rows, phone video framing in the deliverables.
- Re-run after the change: tsc, oxlint, Vitest 91/91, Playwright 60 passed / 83 skipped, Lighthouse 3× mobile and desktop.
- Commits: `4dfc7f9` style, `d4a91e6` feat (17 local commits in total).

### CP2 approval (2026-12-15)
Owner answered the checkpoint questions: APPROVED; background option 3; remove ®; no preview link. Applied: frame mark, header gap tweak for 1280px Spanish. Re-run: Vitest 91/91, Playwright 60 passed / 83 skipped. 18 local commits.

### Owner data (2026-12-15 08:07 CLT)
Email and LinkedIn received and applied; contact form enabled. Vitest 91/91, Playwright 60 passed / 83 skipped. 19 local commits.

---

## 2026-12-15 · CP3 — MVP Development Strategy

Owner instructions (08:23, 08:25 CLT): unique design and palette per MVP, complementing the portfolio; no hosting worries; Supabase database; small functional demo projects.
Delivered: `MVP_STRATEGY.md` (architecture, specs, databases, stacks, hosting, repositories, design system per app, order) and `_qa/cp3/MVP design directions.png` (10 palettes and type pairings, contrast checked with a script: all text pairs ≥ 4.5:1 after darkening Taskflow's accent to #CC3A1E). Hosting research (Supabase, Render, Railway, Neon pricing pages, 2026-12-15) recorded in §6. No application code yet.
CP3 APPROVED 2026-12-15 with Supabase only (no Spring Boot).

---

## 2026-12-15 · CP4 progress — 01 Taskflow

- Supabase project URL and publishable key received. The owner also pasted a **secret key** in chat: they were told to revoke it. It was not stored anywhere and is not used.
- `taskflow-mvp/` is an independent git repo (1 commit):
  - React, TypeScript, Vite, Tailwind 4, TanStack Query, dnd-kit, supabase-js.
  - Repository layer with two backends: Supabase (anonymous session plus `taskflow_seed_demo()`) and a local demo in `localStorage`.
  - Migration with RLS.
  - Pages workflow (vars `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`).
  - README.
- Results:
  - tsc pass; oxlint 0 issues;
  - Vitest 19/19;
  - Playwright 7 passed and 2 skipped (desktop, tablet, phone): drag and drop persists after reload, create and delete, no overflow, no console errors;
  - `npm run db:test`: RLS isolation, constraints and `anon` denied, on local PostgreSQL 16.
- Not verified: the live Supabase mode. supabase.co is not reachable from this session, and the migration has not been applied to the project yet (owner step).

---

## 2026-12-15 · CP4 progress — 02 Stockroom and 03 Leadspace

- `stockroom-mvp/` (commit 25e5921): products with SKU, stock in/out, movement history, low-stock warnings, search and filters, CSV export (BOM, CRLF), EN/ES. Stock is changed only by a database trigger from movements; movements are append-only; column-level grants.
  - Results: tsc pass; oxlint 0; Vitest 11/11; Playwright 12/12 (desktop, tablet, phone); `db:test` pass.
- `leadspace-mvp/` (commit a0de2a9): companies, contacts, six-stage pipeline with drag and drop (mouse, touch, keyboard), deal notes, follow-up dates (due/overdue flags), totals and win rate, search, EN/ES. Rules in the database: links only within the owner's rows, contact must work at the deal's company, won deal needs a value, closing sets closed_at and clears follow-up, notes add/delete only.
  - Results: tsc pass; oxlint 0; Vitest 11/11; Playwright 11 passed, 4 skipped (drag tests run on desktop only); `db:test` pass.
- `_qa/cp4-supabase-setup.sql`: the three migrations in one file for the owner to run in the SQL Editor.
- Not verified: live Supabase mode for all three apps (host not reachable from this session; migrations not yet applied). Nothing pushed to GitHub (CP7).
- CP4 presented for approval.

CP4 APPROVED 2026-12-15. CP5 started.

---

## 2026-12-15 · CP5 — 04 Slot, 05 Ledger, 06 Forma

- `slot-booking-mvp/` (97a2297): services, free times for ten working days in America/Santiago, booking form, day view with confirm/cancel. Database: `timestamptz`, exclusion constraint against overlaps (btree_gist), clinic-hours/15-minute/future checks in a trigger, end derived from the service, forward-only status, times not editable, RLS. Results: tsc, oxlint 0; Vitest 9/9 (incl. daylight-saving conversion); Playwright 9/9; `db:test` pass.
- `ledger-finance-mvp/` (341a0f9): IndexedDB only, no backend. Entries in CLP, periods (month, 3 months, year, custom), running balance, budgets, Recharts income/expense chart with table view, spending by category, CSV. Chart colours checked with the dataviz palette validator (#00806A / #B42F2F pass on #FBF7EE). Results: Vitest 8/8 (fake-indexeddb); Playwright 12/12.
- `forma-design-system/` (d78d2d4): tokens with light/dark values (all text pairs ≥ 4.5:1, unit-tested), 15 components, docs site with previews, options, copyable code, a11y notes. Results: Vitest 9/9; Playwright 12/12 (every page, three viewports).
- Fix carried back to Stockroom (4a36f86): CSV BOM written as an escape instead of a literal invisible character.
- `_qa/slot-supabase.sql` for the owner. Not verified: Slot live Supabase mode (same reason as CP4). Nothing pushed.

CP5 APPROVED 2026-12-15. Secret key revoked (owner). CP6 started.

---

## 2026-12-15 · CP6 — 07 Objects, 08 Resolve, 09 Endpoint, 10 Pulse

- `objects-ecommerce-mvp/` (a6df6be): 12 invented products drawn as SVG illustrations (no photos), search/category/price/sort, product page, cart (max 10 each), wishlist, simulated checkout with no payment fields, confirmation with a DEMO- number. `objects_place_order()` prices from the catalogue on the server in one transaction. Vitest 8/8; e2e 9/9; `db:test` pass.
- `resolve-support-mvp/` (bc5a5c3): customer and agent roles enforced by RLS (customers see only their tickets, never internal notes; only agents update); workflow table shared by DB and UI; resolving needs an assignee; customer reply reopens. The demo role switch is documented as demo-only. Vitest 8/8; e2e 9/9; `db:test` pass.
- `endpoint-api-explorer/` (f55765e): request builder, response viewer, IndexedDB history (50), examples incl. failing ones, external URLs opt-in and https only. Demo API written once (`supabase/functions/endpoint-demo/api.ts`) and run in the browser or as an Edge Function. Vitest 11/11; e2e 6/6. Not verified: Edge Function deployment (no Deno/Supabase CLI access here).
- `pulse-analytics-mvp/` (7c708fc): seeded sample data (180 days × 4 channels), KPIs vs previous period, trend with previous period, channel bars, table, filters, CSV upload with line errors, CSV export. Okabe–Ito palette checked with the validator (WARNs relieved by labels and tables). Vitest 10/10; e2e 9/9.
- All apps: status toasts now clear after 4 s (committed in each repo).
- Portfolio (e45eb44): case studies and stacks now match what was built (Supabase, no Spring Boot). Vitest 91/91; e2e 60 passed.
- `_qa/cp6-supabase-setup.sql` (Objects + Resolve). Nothing pushed.

CP6 APPROVED 2026-12-15. Preparing CP7 plan; no remote created.

2026-12-15 13:00 · All 11 local repos rewritten to author/committer Ignacio Hormazabal <nxst1210@gmail.com> (owner-provided). GitHub token in this session still invalid; no remote created.

2026-12-15 13:10 · Owner created the 11 repos (public). Inspected before writing: each has an initial commit by "Nast" with an MIT LICENSE and/or an empty-title README (slot-booking-mvp has no LICENSE). Merged each initial commit into the local history (no force push needed); kept our README; added the same MIT LICENSE to slot-booking-mvp for consistency; READMEs now state MIT. Push attempt refused: "Claude doesn't have GitHub access" (GitHub App not installed). Delivered `_qa/publish-repos.zip`: 11 verified git bundles, publish.sh / publish.ps1 (fast-forward pushes, enable Pages via workflow, optional Supabase variables only with --with-supabase), README.txt. Secret scan of bundles: clean.

2026-12-15 13:15 · GitHub App installed by owner. Pushed main to all 11 repos (fast-forward, no force). GitHub Pages API is blocked through this session's proxy, so Pages cannot be enabled from here; first workflow runs will fail at the Pages step until the owner sets Source = GitHub Actions. No Supabase variables set (SQL not yet applied).

---

## 2026-12-15 · Ecosystem audit (Phases 1–7)

- **Phase 1:** `ECOSYSTEM_AUDIT.md`. Owner decisions recorded: keep the LICENSE holder "Nast", keep the name in the app UIs, and do not rewrite git history.
- **Phase 2:** Selected Projects section.
  - Each card has a real 1440 × 900 screenshot (WebP, 720 and 1200 px), focus line, data-mode label, live demo link (new tab) and source link. Case studies link the same way.
  - Capture script: `scripts/capture-previews.mjs`.
- **Phase 3:** documentation and licences.
  - READMEs rewritten in 11 repositories (20 sections, no personal names, screenshot in `docs/`).
  - `THIRD_PARTY_NOTICES.md` added in each repository.
  - `LICENSE_AUDIT.md` written. All production dependencies are under MIT, ISC, 0BSD, BSD-3-Clause or OFL-1.1.
- **Phase 4:** academic profile.
  - Replaced "Computer Science" everywhere with Ingeniería en Informática, UTFSM, egreso 2026: hero, About, meta, JSON-LD `alumniOf`, OG images, noscript text.
  - Added a test that rejects "student", "master" and "certified".
- **Phase 5:** `ANIMATION_AUDIT.md`.
  - Taskflow progress bar moved to `scaleX`.
  - The reduced-motion setting now also stops the JavaScript animations (dnd-kit drop, Recharts) and any looping animation in all apps.
  - Removed the unused wireframe cover component.
- **Phase 6:** `QA_REPORT.md`.
  - All suites pass. Crawler: 24 pages, 454 internal links, 20 demo loads, nothing broken.
  - Lighthouse mobile medians: portfolio home 97, other pages 88–100. Accessibility 100 everywhere after fixes Q1–Q7.
  - `tsconfig.tsbuildinfo` is no longer tracked in the ten apps.
- **Phase 7:** publication.
  - Fast-forward pushes to all 10 apps. Each push-triggered workflow completed with success, and GitHub reports a successful Pages deployment for each pushed commit (17:49–17:50 UTC).
  - The portfolio is pushed with this file; its deployment is checked after the push.
  - No force-push, no history rewrite, no visibility change, no Supabase variables set.
