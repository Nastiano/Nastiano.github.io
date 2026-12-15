# DESIGN SPEC — Ignacio Hormazabal portfolio

Status: **CP1 proposal**, awaiting owner approval. Values marked *measured* come from the running prototype.

## 1. Brief, audience, job

- **Subject:** Ignacio Hormazabal, Computer Engineering graduate (Ingeniería en Informática, Universidad Técnica Federico Santa María, 2026; Chile) who builds digital products where interface design and software engineering meet.
- **Audience:** recruiters, engineering teams, digital product studios, startups, freelance clients.
- **Primary job:** prove — through ten working products — that he can take a problem to deployed software, and make it easy to contact him.

## 2. Concept — "Design, with its spec showing"

Every interface carries an invisible layer that engineers read and users never see: grids, measurements, tokens, component names. The portfolio is a quiet editorial surface that can **reveal its own specification**:

- On load, the headline is set, fitted to the screen and briefly measured with redlines — one orchestrated moment.
- Hovering a headline with a mouse shows its live type metrics (width-axis value and size). The former Inspect toggle was removed in December 2026 at the owner's request.
- The portfolio becomes its first case study: it shows how it is built while it is being looked at.

## 3. Reference analysis — atelierbysebas.com/shop

| Principle (brief) | What the reference does | How it is reinterpreted here |
|---|---|---|
| Editorial layout, negative space | Generous white space, few elements per view | 12-column grid, flush-left text, sections separated by space before rules |
| Large expressive type | All-caps headings, big CTAs | Uppercase display set in Archivo and **fitted line-by-line with the width axis** |
| Minimal navigation | Three items + CTA | Four anchors + EN/ES + theme; mobile menu as a native modal dialog |
| Live/local detail | "LOCAL/" label with a live clock | Local time in Chile with UTC offset — useful for remote hiring |
| Horizontal typography | Repeating announcement strip | Brief's ticker, speed and direction follow scroll velocity; pausable |
| Product-oriented presentation | Square product imagery, price, "SHOP NOW" | Ten products with varied proportions, wireframe covers now, real screenshots after build |
| Strong CTAs | Short uppercase CTAs | Plain verbs in sentence case ("View projects", "Contact me") |
| Oversized footer wordmark | Lowercase name above © | Fitted uppercase name, same type system as the hero |

Not taken: fashion photography, the discount banner, shop language, the lowercase wordmark, exact composition.

## 4. Tokens

### Color (brief palette, refined only where accessibility required it)

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#F5F4F0` | `#101010` | page |
| `--surface` | `#ECEBE6` | `#1B1B1B` | covers, panels |
| `--ink` | `#111111` | `#F5F4F0` | text, strong rules |
| `--graphite` | `#66655F` (was `#777777`) | `#A3A29B` | secondary text |
| `--rule` | `#D9D8D2` | `#2E2E2B` | hairlines (decorative) |
| `--control` | `#8A8983` | `#6E6D68` | input borders (≥ 3:1) |
| `--signal` | `#3155FF` | `#7A8CFF` (was same blue) | selection, focus, inspect layer — nothing else |

Contrast (WCAG 2.x): `#777777` on paper was 4.07:1 (fails AA body text) → `#66655F` 5.31:1. Signal on paper 4.93:1; white on signal 5.42:1. Dark signal `#7A8CFF` on `#101010` 6.36:1 (the light-theme blue would be 3.5:1). An automated test reads `tokens.css` and fails the build if a text pair drops below 4.5:1.

**Accent rule:** signal blue means *selected, focused or inspected*. Remove it and the design still works in monochrome.

### Type

- **Archivo** (variable: weight 100–900, width 62–125%), self-hosted. One family for everything; hierarchy comes from width and weight.
  - Display: 800, uppercase, tracking −0.012em, leading 0.9, width fitted per line on the `wdth` axis (62–125) through `font-variation-settings`. *Measured:* Chrome rounds `font-stretch` to 0.25% steps, which left lines up to 2.4px short on a 1,325px measure; the variation setting keeps full precision.
  - Headings: 800, width 88%, `clamp(40px → 112px)`.
  - Text: 400/500, width 100%, 16–18px, leading 1.5, measure ≤ 62ch.
  - Labels (only where the brief pins uppercase: nav, filters): 600, width 112%, tracking +0.06em.
- **JetBrains Mono** — only for the live type metrics shown on headlines, because that content is code. It downloads only when shown.

### Space, grid, breakpoints

- 4px base: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 · 192.
- Columns 4 / 6 / 12 at < 768 / ≥ 768 / ≥ 1024px. Gutter 16→24px. Margin `clamp(20px, 3.4vw, 64px)`, plus safe-area insets. Max content width 1680px.
- Section gap `clamp(72px → 160px)`.

### Motion

| Token | Value |
|---|---|
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` |
| `--dur-fast / base / slow / reveal` | 140 / 240 / 480 / 1000 ms |

## 5. Layout (wireframes)

Desktop 1440:
```
IGNACIO HORMAZABAL®   Chile 20:18 UTC−3   ● Open to work      WORK ABOUT TOOLKIT CONTACT   EN/ES  ◐
──────────────────────────────────────────────────────────────────────────────────────────────────────────
DESIGNING INTERFACES.                       ← fitted to full width (width axis)
ENGINEERING SOLUTIONS.                      ← fitted to full width
intro (5 col)              facts (4 col)            CTAs (3 col)
═ DESIGN — DEVELOP — ENGINEER — ITERATE — BUILD — IMPROVE — ════════════ (ticker)
SELECTED WORK / 2026                        subtitle
ALL 10  FRONTEND 3  BACKEND 3  FULL-STACK 6  UI/UX 3
[ 01  8 col 16:10 ][ 02 4 col 4:5 ]
[ 03 5 col 1:1 ][ 04  7 col 3:2  ]
[ 05 4 ][ 06 4 ][ 07 4 ]  (4:5)
[ 08  7 col 3:2 ][ 09 5 col 1:1 ]
[ 10            12 col 21:9               ]
LET'S BUILD / SOMETHING USEFUL.  (fitted)
IGNACIO HORMAZABAL  (fitted footer)
```

Mobile 375: header = wordmark + menu; hero breaks one word per line (4 fitted lines); one column of projects at 4:3.

Home, after the work grid (CP2):
```
A LITTLE ABOUT ME.
story (7 col)                                   Education (4 col, surface panel)
                                                Degree: Ingeniería en Informática · Status: Graduate · Institution: UTFSM · Graduated: 2026
What I work on: 6 items, 3 columns, ruled
TOOLKIT                                         intro (no skill bars or percentages)
Frontend | Backend | Databases | Design | Tools  (5 ruled lists)
DEVELOPMENT PROCESS
──────────────── track fills with scroll ────────────────
01 DISCOVER  02 DEFINE  03 DESIGN  04 DEVELOP  05 TEST  06 ITERATE
┌ Beyond software (surface panel, smaller type) ───────────────┐
│ 3D asset explorations: tools (images added when available)    │
│ Current interests and self-directed learning: 4 topics       │
└──────────────────────────────────────────────────────────────┘
LET'S BUILD / SOMETHING USEFUL.  channels (email, GitHub, LinkedIn)  + Send a message form
```

Case study `/work/<project>/`:
```
← All work
TASKFLOW                                         ← fitted, one line
Project 01 | Technologies | Category | Status    (ruled row)
[ demo screenshot, 16:10 ]
Brief        BRIEF: overview (lead), problem, objective, target users
Product      PRODUCT: features, numbered user flow, then dashed "Documented when this project is built." rows
Engineering  ENGINEERING: planned stack (frontend / backend / data), pending rows
Quality      QUALITY: deployment status (5 rows: Not yet / Not applicable / Planned), pending rows
Links        LINKS: planned demo and repository addresses, "Available when the project is published."
(sticky index on desktop)
← Previous project  NAME                                   NAME  Next project →
```

Alignment: flush-left, ragged-right text; display lines are justified by the width axis, never by letter-spacing.

## 6. Principles

1. The work is the subject; everything else stays quiet. One signature: the spec layer.
2. Type is engineered, not decorated: lines are fitted with the width axis, and hovering a headline shows the numbers.
3. Signal blue means selected, focused or inspected (plus the live availability dot).
4. Honest content: placeholders say they are placeholders; wireframes are labelled wireframes; demos are labelled demos.
5. Motion answers actions. The only unprompted motion is the hero's opening sequence and the brief's ticker (pausable).
6. Density-aware: hairlines snap to physical pixels on every screen density; marks and covers are vector; tap targets ≥ 44px.

## 7. Review against generic defaults (second pass)

Before building, the plan was compared with what a generic "editorial developer portfolio" would look like. Changes made:

| First idea | Why it was generic | Revised |
|---|---|---|
| Inter or Space Grotesk | the default "tech" faces | Archivo, chosen for its 62–125% width axis, which powers line fitting |
| Monospace for every small label | the most common template tell | Mono only for code (headline metrics) |
| Eyebrow labels and "(01)" before each section | decoration, not information | Removed. Numbers stay only on the ten projects and the six-step process (real sequences) |
| Wireframes drawing in on scroll on every card | scattered reveal effects | Static, procedurally drawn wireframes; selection frame only on hover |
| "→" appended to CTAs | template chrome | Plain verbs; an external-link icon only where a link leaves the site |
| Meta joined with middle dots | template chrome | Labelled rows (`<dl>`) |
| Cursor follower, magnetic buttons, preloader counter | common "creative" defaults | Not used |

Kept on purpose because the brief pins them: the palette, uppercase headings and nav, the ticker text with em dashes, thin separators, square corners.

## 8. Pixel density (owner request)

The browser lays out in CSS pixels and multiplies by the device-pixel ratio (DPR); phone "PPI" maps to DPR between 2× and 4.5×.

- **Hairlines snap to device pixels:** `--hairline = round(DPR × 0.5) / DPR` → 1px @1×, 0.5px @2×, 0.381px @2.625×, 0.667px @3×, 0.444px @4.5× — always whole physical pixels, never blurred. Recomputed when DPR changes (zoom, external monitor).
- **Project covers** are real screenshots of each demo (WebP, 720 and 1200 px wide, chosen by `srcset`). The procedural wireframe covers used before the demos existed were removed in December 2026.
- **Type** fits each screen's width exactly; re-fits on resize and rotation.
- Viewport `viewport-fit=cover` + safe-area insets; small viewport units for full-height areas; `text-size-adjust: 100%`.
- Hover effects only for `(hover: hover) and (pointer: fine)`.
- Line sets follow the screen: phones and portrait tablets (container < 1,100px) set the headline one word per line; landscape tablets and desktops use two lines. A short word may grow up to 1.6× so every line still spans the measure (e.g. "DISEÑO").

QA matrix (Playwright emulation, viewport @ DPR): Galaxy S9+ 320×658 @4.5 · Galaxy S24 360×780 @3 · iPhone SE 375×667 @2 · iPhone 17 402×681 @3 · Pixel 7 412×839 @2.625 · iPhone 17 Pro Max 440×763 @3 · iPad Mini 768×1024 @2 · iPad Pro 11 834×1194 @2 · desktop 1440×900 @1 and @2 · 1920×1080 @1.

## 9. Bilingual strategy

- English default; Spanish complete. One component tree; copy lives in `src/i18n/en.ts` and `es.ts`.
- `es.ts` is typed against `en.ts`: a missing or extra key fails the type check, and a unit test compares the key trees.
- Selection persists in `localStorage`; first visit follows the browser language; switching re-renders without reloading and updates `<html lang>`, title and description.
- Copy is written per language, not translated word-for-word (e.g. "Designing interfaces. Engineering solutions." → "Diseño interfaces. Desarrollo soluciones.").
- Since CP2 the language lives in the URL: English at `/…`, Spanish at `/es/…`, with `hreflang` alternates on every page. Switching language navigates to the same page in the other language without reloading. A saved choice, or a Spanish browser on a first visit, is applied by the inline head script before the first paint, so no one sees the wrong language flash.

## 10. Open decision for the owner

**"®" in the wordmark.** In Chile, Ley 19.039 art. 28 b) fines the commercial use of an unregistered mark with the indications of a registered one. The wordmark keeps "®" as briefed; `site.registeredMark` switches it to the frame mark (see the brand board) if the name is not registered with INAPI.

## 11. Measured in the prototype (CP1 QA)

Executed checks, not estimates. Tooling: Vitest 5.1.2, Playwright 1.66 driving Chrome for Testing 158 with 11 device profiles.

| Check (every device profile) | Result |
|---|---|
| Page never wider than the device (compared with the configured width, since mobile emulation widens `innerWidth` to fit overflow) | pass |
| Each headline line within 1px of its container, in English and in Spanish | pass |
| Hairline lands on whole physical pixels (1px @1×, 0.5px @2×, 0.381px @2.625×, 0.667px @3×, 0.444px @4.5×) | pass |
| Header tap targets ≥ 44 CSS px | pass |
| Opening redlines fade after the intro | pass |
| No console errors | pass |
| Filters (desktop) and modal menu with Escape + focus return (touch) | pass |

Problems the checks caught and the fixes applied:

1. Unfitted lines widened the hero's implicit grid column, so the fit measured an inflated width → `grid-template-columns: minmax(0, 1fr)`.
2. The idle measuring probe kept 100px text and widened the page by 133px at 1440px → the probe is emptied after each fit.
3. `font-stretch` quantisation in Chrome → `font-variation-settings: "wdth"`.
4. Header 13px too wide at 320px → icon-only menu button below 360px; its label stays available to screen readers.
5. The opening redlines never faded (the effect cancelled its own timer) → fixed, with an end-to-end assertion.
6. Visual review: empty band in the desktop hero → the ticker now shows in the first screen; mobile CTAs moved before the facts (DOM order, not CSS `order`); the ticker's pause control no longer covers the words; portrait tablets use the four-line headline.

Not measured yet: Lighthouse scores and real-device performance (scheduled for CP2 and CP6).

## 12. CP2: pages, routing and metadata

- **Real URLs, prerendered.** A small History-API router (`/`, `/work/<project>/`, `/brand/`, each also under `/es/`). At build time a server bundle renders all 24 pages to static `index.html` files, plus `404.html`, `sitemap.xml`, `robots.txt` and `llms.txt`. GitHub Pages then serves every address as a real file (status 200, its own title and description) and the browser hydrates it. Unknown addresses get `404.html`, which renders the not-found page in the right language with `noindex`.
- **Per-page head.** Title, description, canonical, `hreflang` (en, es, x-default), Open Graph and Twitter tags with a rendered 1200×630 image per language (`scripts/og-images.mjs`, same fitted-headline treatment as the hero), and a JSON-LD `Person` on the home page with provided facts only.
- **Navigation behaviour.** In-app links never reload. A new page starts at its top (or its `#target`) instantly; jumps within a page follow the CSS `scroll-behavior` (smooth unless reduced motion is requested). After a page change focus moves to the main content or the target section, so screen readers start in the right place. Back and forward render synchronously so the browser restores scroll on the right page.
- **Case-study template.** Five groups (Brief, Product, Engineering, Quality, Links) with a sticky index on desktop. Only content from the brief is filled in; every section that needs the built project says so. Deployment status is a table of honest values (Not yet / Not applicable / Planned), never "Live" until verified.
- **Contact form.** Hands a validated message to the visitor's email app (`mailto:`), so the site stores nothing and needs no server. Errors are written per field, linked with `aria-describedby`, and focus moves to the first invalid field. While the site has no email address the form is shown disabled with the reason, instead of pretending to send.
- **Content Security Policy** in a `<meta>` tag (Pages cannot set headers): own files only, the inline head script by hash, no plugins, no form submissions.
- **Restraint kept.** The only new motion is the Process track, driven by scroll position (no timers), plus the existing reveal on the case title. Beyond software sits in a quieter surface panel with smaller type, so 3D and security read as secondary.

## 13. Measured in CP2

Executed on the local production build (`vite preview`) on 2026-12-14. Not measured on the published site yet (checkpoint 8).

| Check | Result |
|---|---|
| Vitest unit and component tests | 83 passed (13 files): routes, metadata, sitemap, llms.txt, form validation and mailto encoding, routing in the app, contact form behaviour, copy parity, contrast |
| Playwright, 11 device profiles | 60 passed, 83 skipped by design. New: header labels on one line in both languages (also at 1024 and 1280px), case-study layout on every profile (Spanish, longest copy), static HTML and metadata for each page type, hydration without console errors, card → case study without reload, back button, header links from a case study, 404, saved-language and Spanish-browser redirects, disabled form |
| Lighthouse 13.8, mobile, median of 3 | Home 91 / 100 / 100 / 100 (performance runs 89–96); case study 99 / 100 / 100 / 100 |
| Lighthouse 13.8, desktop, median of 3 | 100 / 100 / 100 / 100 on both pages |

Problems the checks caught and the fixes applied:

1. Lighthouse found no `<title>`: the head updater set the title and then removed the element along with the other managed tags → it now swaps the tags as one set. Accessibility and SEO went from 96 and 92 to 100.
2. Case-study layout shift 0.086: the fitted title grew after measuring and pushed the page down → lines start from a size estimated from the container width (`cqi`) and the longest line, so the fit only adjusts by a few pixels (0.005).
3. Mobile Total Blocking Time: all ten wireframe covers were drawn at load → covers are drawn when they come within 400px of the viewport. Home performance median 90 → 95 in that batch.
4. Opening a case study from far down the home page left the new page scrolled (smooth scroll was still running) → page changes jump instantly.
5. Visual review: "DESARROLLAR" overflowed into the next Process column in Spanish → step names scale with their column (`min(text-xl, 13.5cqi)`); step names misaligned when one description wrapped → steps pack to the top; double section gaps → one gap between sections; the not-found code used signal blue and the code font, against the colour and type rules → graphite, Archivo.
6. The Content Security Policy blocked the smallest font subsets, which Vite inlines as `data:` URLs (caught by the console-error check) → `font-src 'self' data:`.
7. Walkthrough review: "Sobre mí" broke onto two lines in the Spanish header between 1024 and about 1300px (present since CP1, missed because no check looked for wrapping) → navigation labels never wrap, and a new end-to-end check fails on any header label that breaks across lines.

## 14. Background, second pass (owner request, 2026-12-15)

The owner asked again for a prettier background. Three options are built on the real page; `site.backdrop` selects one and the owner chooses at the CP2 review.

1. **Contours** (`contours`): topographic contour lines of a slowly changing terrain, traced with marching squares on a canvas. A hill rises under the mouse (lines there turn signal blue, in three fading bands); a tap sends a ripple ring; the terrain scrolls at 0.3× the page (parallax). Every fifth line is heavier, as on survey maps.
2. **Coloured light** (`light`): four soft lights (blue, violet, sky, peach) drifting on 38–52 s paths under the dot grid, and one that follows the pointer.
3. **Contours + light** (`contours-light`, default and recommended).

Rules kept: decorative only (`aria-hidden`), hidden in forced colours and print; reduced motion gets one still drawing and no lights moving; the first frame is drawn when the browser is idle after load and movement starts on the first scroll, pointer or key (or after 6 s), so loading never competes with it; ~30 fps, paused with the tab; phones draw the faint lines at 1× and any device that draws slowly drops to 1×, coarser cells and 20 fps.

Contrast: the lights' opacity is applied to the group, so overlapping lights can never tint the paper beyond `--light-strength` (0.16 light, 0.28 dark). `--graphite` moved from #66655f to #5c5b55 (light) and from #a3a29b to #b0afa8 (dark) so secondary text keeps 4.5:1 under the strongest tint; a unit test checks ink and graphite under every light colour. The hero's measurement readout got a paper chip like the other labels.

The colours of the light are ambient and never used for interface states; signal blue still means selected, focused or inspected (the contour highlight follows the pointer, the "inspected" spot).

Measured (local build, Lighthouse 13.8, median of 3, mobile): home 95, case study 100; accessibility, best practices and SEO 100. A first version that animated from load measured home 72 on mobile (frames of ~100 ms under 4× CPU slowdown); solid-colour highlight bands, 1× canvas on phones and starting on engagement fixed it.
