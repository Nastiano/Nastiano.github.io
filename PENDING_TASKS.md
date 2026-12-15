# PENDING TASKS

Updated 2026-12-15. Each item says who acts, and what the site does until then.

## Owner actions

| ID | Item | Until then |
|---|---|---|
| P-201 | **Open the live pages** (portfolio and the ten demos) once from a normal browser, or share the URLs so they can be checked. GitHub reports successful deployments, but this build environment cannot reach `*.github.io`. | Statuses say "deployment succeeded", not "verified" |
| P-202 | **Supabase back ends (optional).** Run the SQL files from the build workspace (`cp4-supabase-setup.sql`, `slot-supabase.sql`, `cp6-supabase-setup.sql`) in the Supabase SQL Editor and enable Anonymous sign-ins. Then set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` as repository **variables** in the six Supabase apps and re-run their workflows. Never use the secret key. | The six apps run on demo data in each visitor's browser, and say so on screen |
| P-203 | **Endpoint Edge Function (optional).** `supabase functions deploy endpoint-demo --no-verify-jwt`, then set the two variables in `endpoint-api-explorer`. | The demo API runs inside the page |
| P-204 | Check the site on your own phones. | Tested on 11 emulated device profiles |
| P-005 | 3D work images (renders, wireframes, UV layouts, texture previews), optional. | Four slots labelled as placeholders |
| P-004 | Portrait photo, optional. | No portrait |
| L1 | Add `"license": "MIT"` to each `package.json` (cosmetic). | Not set; packages are private |

## Resolved during the ecosystem audit

- Academic profile: Egresado de Ingeniería en Informática, Universidad Técnica Federico Santa María, 2026 (was "Computer Science").
- Selected Projects: real screenshots, live demo and source links for all ten projects.
- READMEs: 20-section structure, no personal names; third-party notices added.
- Licence: MIT in all eleven repositories, holder "Nast" (owner decision).
- Accessibility and loading fixes from QA (see `QA_REPORT.md`).

## Owner decisions on record

- Owner name stays in the demo apps' top bar and page titles; READMEs stay name-free.
- Git history is not rewritten.
