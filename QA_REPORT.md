# QA report

Date: 2026-12-15. Scope: the portfolio and the ten project demos, at the commits prepared locally for publication (Phase 7).

**What was tested.** Production builds on a local mirror of the published layout: the portfolio at `/` and each demo at `/<repository>/`, served with gzip compression like GitHub Pages.

**What was not tested.**
- The pages at `https://nastiano.github.io` themselves. This environment cannot reach `*.github.io`.
- Physical phones. Phones were emulated with Playwright device profiles.

**Tools.** Node 22.23, Chrome for Testing 158, Playwright 1.66, Lighthouse 13.8 (mobile preset with simulated throttling unless marked desktop), PostgreSQL 16 for the database tests.

## 1. Automated checks per repository

| Repository | Lint | Types | Unit and component tests | Build | End-to-end (Playwright) | Database and RLS tests |
|---|---|---|---|---|---|---|
| Portfolio | 0 problems | OK | 92 / 92 | OK (25 pages prerendered) | 60 passed, 83 skipped by design (11 device profiles) | n/a |
| Taskflow | 0 | OK | 19 / 19 | OK | 7 passed, 2 skipped by design | Passed |
| Stockroom | 0 | OK | 11 / 11 | OK | 12 passed | Passed |
| Leadspace | 0 | OK | 11 / 11 | OK | 11 passed, 4 skipped by design | Passed |
| Slot | 0 | OK | 9 / 9 | OK | 9 passed | Passed |
| Ledger | 0 | OK | 8 / 8 | OK | 12 passed | n/a (browser storage) |
| Forma | 0 | OK | 9 / 9 | OK | 12 passed | n/a (no data) |
| Objects | 0 | OK | 8 / 8 | OK | 9 passed | Passed |
| Resolve | 0 | OK | 8 / 8 | OK | 9 passed | Passed |
| Endpoint | 0 | OK | 11 / 11 | OK | 6 passed | n/a (no database) |
| Pulse | 0 | OK | 10 / 10 | OK | 9 passed | n/a (no backend) |

Skipped end-to-end tests are skipped on purpose: desktop-only tests do not run on phone profiles, touch-only tests do not run on desktop, and so on. The portfolio's end-to-end suite checks several things on every profile:
- no horizontal overflow;
- headline fitting;
- hairlines on whole device pixels;
- header tap targets of at least 44 px;
- reduced motion;
- language switching;
- static HTML and status codes.

## 2. Links and demos (crawler)

`scripts/qa-crawl.mjs` opened every page in `sitemap.xml` (24 pages, English and Spanish) and every link on them.

| Check | Result |
|---|---|
| Pages answering 200 | 24 / 24 |
| Console errors or failed requests on portfolio pages | 0 |
| Internal links checked | 454, none broken |
| "View live demo" targets | 10 distinct, one per project, each `https://nastiano.github.io/<repository>/` |
| "View source" targets | 10 distinct, each `https://github.com/Nastiano/<repository>`; all ten repositories exist and are public (GitHub API) |
| Other external links | GitHub profile, LinkedIn, `mailto:` |
| Each demo opened from its link, desktop 1440 × 900 and phone 360 × 780 | 20 / 20 loaded with status 200, no console errors, no failed requests, no horizontal overflow, correct heading |

## 3. Lighthouse

Median of 3 mobile runs per page (desktop: 1 run). Scores are Performance / Accessibility / Best Practices / SEO.

| Page | Mobile | LCP | TBT | CLS | Performance range |
|---|---|---|---|---|---|
| Portfolio home (EN) | 97 / 100 / 100 / 100 | 0.8 s | 200 ms | 0.000 | 96–97 |
| Portfolio home (ES) | 97 / 100 / 100 / 100 | 0.8 s | 188 ms | 0.000 | 97–99 |
| Case study (Taskflow) | 100 / 100 / 100 / 100 | 1.8 s | 39 ms | 0.006 | 98–100 |
| Portfolio home, desktop | 100 / 100 / 100 / 100 | 0.2 s | 0 ms | 0.000 | — |
| Case study, desktop | 100 / 100 / 100 / 100 | 0.4 s | 0 ms | 0.006 | — |
| Taskflow | 99 / 100 / 100 / 100 | 0.8 s | 124 ms | 0.000 | 99–100 |
| Stockroom | 100 / 100 / 100 / 100 | 0.8 s | 72 ms | 0.000 | 100 |
| Leadspace | 98 / 100 / 100 / 100 | 0.8 s | 103 ms | 0.087 | 97–98 |
| Slot | 99 / 100 / 100 / 100 | 0.8 s | 106 ms | 0.001 | 98–99 |
| Ledger | 92 / 100 / 100 / 100 | 0.8 s | 357 ms | 0.002 | 90–93 |
| Forma | 99 / 100 / 100 / 100 | 0.8 s | 108 ms | 0.018 | 99 |
| Objects | 98 / 100 / 100 / 100 | 2.3 s | 73 ms | 0.043 | 97–98 |
| Resolve | 99 / 100 / 100 / 100 | 0.8 s | 96 ms | 0.032 | 99–100 |
| Endpoint | 100 / 100 / 100 / 100 | 0.8 s | 10 ms | 0.008 | 100 |
| Pulse | 88 / 100 / 100 / 100 | 0.8 s | 473 ms | 0.001 | 86–89 |

These are lab numbers from a shared two-core machine. Expect a few points of difference on the published site and on real devices.

## 4. Issues found and fixed in this phase

| # | Where | Issue | Fix |
|---|---|---|---|
| Q1 | Ledger, Pulse | Charts sit inside `aria-hidden` wrappers (a data table carries the same numbers for assistive technology), but Recharts made the chart surface focusable (axe: `aria-hidden-focus`) | `accessibilityLayer={false}` on those charts |
| Q2 | Pulse | Hidden CSV file input had no accessible name and was a second tab stop next to its visible button | `aria-label` and `tabIndex={-1}`; the visible button stays the control |
| Q3 | Slot | "Book" button: pine text on coral at 4.49:1, just under WCAG AA 4.5:1 | Coral lightened to `#e3805e` (4.83:1) |
| Q4 | Slot | Booking steps used `h3`/`h4` directly under the page `h1` | Steps are `h2`, slot groups `h3` (looks unchanged) |
| Q5 | Stockroom | Product names (`h3`) had no `h2` above them | Visually hidden `h2` "Products" before the list |
| Q6 | Objects | Large serif headline was painted late; Lighthouse performance 89 on an uncompressed server | Headline font preloaded with the HTML. Measured with gzip: performance 98, LCP 2.3 s |
| Q7 | All ten demos | `tsconfig.tsbuildinfo` (TypeScript build cache) was tracked by git and changed on every build | Removed from the index and added to `.gitignore` (the file stays on disk) |

After the fixes, Accessibility is 100 on every page measured.

## 5. Security and privacy checks

| Check | Result |
|---|---|
| Supabase secret or service-role keys in any repository, including full git history | None found |
| `.env` files tracked | None |
| Owner's full name in any README, third-party notice or audit document | None (README rule from Phase 3) |
| Content Security Policy on every portfolio page | Present (prerender test) |

## 6. Known limitations (not fixed here)

- **Live pages unverified.** GitHub reports a successful deployment for all eleven repositories, but the published pages have not been opened from this environment. Phase 7 republishes, then verification needs a browser on another network.
- **Pulse performance 88 and Ledger 92.** Lighthouse attributes the blocking time to the app's own bundle at start-up (Pulse: about 0.9 s of scripting under 4× CPU throttling). That bundle generates the sample data and renders the charts. It was not profiled further. Both scores are acceptable for demos, and a web worker is listed as a future improvement in the Pulse README.
- **Leadspace CLS 0.087.** This is under the 0.1 "good" threshold. The element that shifts is the filter and action row at the top of the page.
- **Physical devices.** Testing used emulated profiles only. Checks on the owner's own phones are still recommended.
