# Ecosystem audit

Phase 1 of the portfolio audit and polish. Status on 2026-12-15, 13:40 (America/Santiago). Nothing has been changed yet; this file records what was found.

## How each fact was checked

| Fact | Source |
| --- | --- |
| Repositories, visibility, push rights | GitHub repository list for the connected account `Nastiano` |
| Branches and latest commit | `git ls-remote` against GitHub |
| Build and deploy result | GitHub Actions runs and jobs (API) |
| Deployment URL | Latest GitHub deployment status (`environment_url`), reported by GitHub Pages |
| Page actually loading | **Not checked from this session**: `*.github.io` is outside this session's network allowlist. The same builds pass Playwright locally on 3 viewports. To be checked in a browser before any card says "verified" |
| README, LICENSE, code | Local clones at the pushed commits |
| Pages source settings, repository variables | **Not readable**: those API paths are blocked for this session. `has_pages` is `true` for all 11 |

## Summary

| # | Repository | Main stack | Frontend | Backend | Demo URL (reported by GitHub) | Deployment | Build | README | License |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 00 | [Nastiano.github.io](https://github.com/Nastiano/Nastiano.github.io) | React 19, TS, Vite, prerendered pages | Done | None | https://nastiano.github.io/ | Success (161ab89) | Push run and manual run: success | Good, but has the owner's name; no screenshots | MIT, © 2026 Nast |
| 01 | [taskflow-mvp](https://github.com/Nastiano/taskflow-mvp) | React, TS, Tailwind 4, dnd-kit, Supabase | Done | Supabase SQL written and tested locally; **not applied** | https://nastiano.github.io/taskflow-mvp/ | Success (449f782) | Manual run success; first push run failed (Pages not yet enabled) | Short, has the owner's name, no screenshots | MIT, © 2026 Nast |
| 02 | [stockroom-mvp](https://github.com/Nastiano/stockroom-mvp) | React, TS, Tailwind 4, Supabase | Done | Same as 01 | https://nastiano.github.io/stockroom-mvp/ | Success (c07dd56) | Same as 01 | Short (4 sections), name, no screenshots | MIT, © 2026 Nast |
| 03 | [leadspace-mvp](https://github.com/Nastiano/leadspace-mvp) | React, TS, Tailwind 4, dnd-kit, Supabase | Done | Same as 01 | https://nastiano.github.io/leadspace-mvp/ | Success (14daac7) | Same as 01 | Same as 02 | MIT, © 2026 Nast |
| 04 | [slot-booking-mvp](https://github.com/Nastiano/slot-booking-mvp) | React, TS, Tailwind 4, Supabase (btree_gist) | Done | Same as 01 | https://nastiano.github.io/slot-booking-mvp/ | Success (5ee76ea) | Same as 01 | Same as 02 | MIT, © 2026 Nast (added by me: the repo was created without a LICENSE) |
| 05 | [ledger-finance-mvp](https://github.com/Nastiano/ledger-finance-mvp) | React, TS, Tailwind 4, IndexedDB, Recharts | Done | None by design | https://nastiano.github.io/ledger-finance-mvp/ | Success (ad4696a) | Same as 01 | Same as 02 | MIT, © 2026 Nast |
| 06 | [forma-design-system](https://github.com/Nastiano/forma-design-system) | React, TS, Tailwind 4, CSS tokens | Done | None by design | https://nastiano.github.io/forma-design-system/ | Success (32186d9) | Same as 01 | Short (3 sections), name, no screenshots | MIT, © 2026 Nast |
| 07 | [objects-ecommerce-mvp](https://github.com/Nastiano/objects-ecommerce-mvp) | React, TS, Tailwind 4, Supabase | Done | Same as 01 | https://nastiano.github.io/objects-ecommerce-mvp/ | Success (9dd504d) | Same as 01 | Same as 02 | MIT, © 2026 Nast |
| 08 | [resolve-support-mvp](https://github.com/Nastiano/resolve-support-mvp) | React, TS, Tailwind 4, Supabase (role RLS) | Done | Same as 01 | https://nastiano.github.io/resolve-support-mvp/ | Success (1a43a8a) | Same as 01 | Same as 02 | MIT, © 2026 Nast |
| 09 | [endpoint-api-explorer](https://github.com/Nastiano/endpoint-api-explorer) | React, TS, Tailwind 4, IndexedDB, Edge Function code | Done | Edge Function written; **not deployed**; in-browser copy of the API works | https://nastiano.github.io/endpoint-api-explorer/ | Success (0287d65) | Same as 01 | Same as 02 | MIT, © 2026 Nast |
| 10 | [pulse-analytics-mvp](https://github.com/Nastiano/pulse-analytics-mvp) | React, TS, Tailwind 4, Recharts | Done | None by design | https://nastiano.github.io/pulse-analytics-mvp/ | Success (fd10bed) | Same as 01 | Same as 02 | MIT, © 2026 Nast |

All 11 repositories: public, one branch (`main`), push allowed for this session, no open changes locally.

## What each demo is today

Every MVP has two data modes and shows which one is active in its header.

- **Supabase apps (01–04, 07, 08)** run in **local demo mode** (data in the visitor's browser) because no Supabase variables are set and the SQL has not been run on the project. They are functional demos, not connected to the live database yet.
- **Ledger (05), Forma (06), Pulse (10)** have no backend by design.
- **Endpoint (09)** uses the in-browser copy of its demo API; the Supabase Edge Function is not deployed.

## Identified problems

| # | Where | Problem | Severity |
| --- | --- | --- | --- |
| P1 | Portfolio, About and metadata (EN/ES) | Says "Computer Science graduate" / "Titulado en Computer Science". Incorrect: the degree is Ingeniería en Informática, Universidad Técnica Federico Santa María, egresado 2026 | High |
| P2 | Portfolio, project cards | No direct demo links; cards say "In development" and "Live demo and repository open when it ships", although all 10 are now deployed | High |
| P3 | Portfolio, project cards | Cards show drawn wireframes, not screenshots of the real apps | Medium |
| P4 | All 11 READMEs | Contain the owner's full name (portfolio: 2 places; each MVP: the "Project NN of … portfolio" line) | High (privacy rule) |
| P5 | 10 MVP READMEs | Short; missing screenshots, requirements, architecture, deployment, known limitations, future improvements; demo URL not stated | Medium |
| P6 | Workflow history | First push run failed in 10 repos because Pages was not enabled yet; later manual runs succeeded. Cosmetic | Low |
| P7 | Live check | Pages loading not verified from this session (network allowlist) | Medium: must be checked before calling any demo "verified live" |
| P8 | Supabase | SQL not applied; anonymous sign-ins not confirmed; variables not set | Medium (documented, apps still work in local mode) |
| P9 | Endpoint | Edge Function not deployed (needs the Supabase CLI on the owner's side) | Low |
| P10 | Docs | `BUILD_LOG.md`, `MASTER_REPOSITORY_INDEX.md`, `PENDING_TASKS.md` exist only in the local workspace, not in the main repository | Low |
| P11 | MVP interfaces (not READMEs) | Each app's top bar and HTML title show the owner's full name ("Ignacio Hormazabal — …"). Allowed by the brief (it only restricts READMEs) but worth a decision | Decision |
| P12 | Git history | Commits are authored "Ignacio Hormazabal <nxst1210@gmail.com>", visible on GitHub. Changing this needs a history rewrite and force-push | Decision |

## Recommended corrections (by phase)

- **Phase 2:** 10 editorial project cards on the home page, each with a real screenshot (`public/images/projects/<name>-preview.webp`, captured from the built apps), category, focus, tags, **View live demo** (only after the URL is seen loading) and **View source**. Cards label the data mode honestly (local demo, sample data, no backend).
- **Phase 3:** rewrite the 11 READMEs to the 20-point structure without the owner's name; `LICENSE_AUDIT.md` with third-party notices (fonts are SIL OFL 1.1 via Fontsource, icons ISC via lucide, libraries MIT/ISC/Apache-2.0).
- **Phase 4:** degree, institution and year in both languages, everywhere "Computer Science" appears (About, hero line, metadata, JSON-LD, `llms.txt`).
- **Phase 5:** animation inventory and refinement (hero reveal, section entrances, card image transitions), `ANIMATION_AUDIT.md`.
- **Phases 6–8:** full QA, push, verify each commit and deployment, final report.
