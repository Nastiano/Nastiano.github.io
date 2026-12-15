# Animation audit

Date: 2026-12-15. Scope: the portfolio and the ten project demos. Method: listed every `transition`, `animation`, `@keyframes`, Web Animations API call, View Transition, `requestAnimationFrame` loop and library animation (dnd-kit, Recharts) in the source; checked what property each one animates and what happens under `prefers-reduced-motion: reduce`. No animation library was added.

Rules applied: animate `transform` and `opacity` for anything that moves; colour changes on hover are allowed (short, paint-only, no layout); every animation has a reduced-motion state; motion is decorative or answers a user action, never needed to understand content.

## Portfolio

| Element | What moves | Property | Trigger | Reduced motion | Verdict |
|---|---|---|---|---|---|
| Background contour lines | Canvas contours rise under the pointer and ripple under a tap | Canvas redraw (rAF), opacity fade-in | Starts on first interaction; pauses with the tab | One still drawing, no pointer or ripple response | Keep. Drops to lower resolution automatically when frames are slow |
| Background light | Four soft colour fields drift | `transform` keyframes, 38–52 s periods | Always | `animation: none` | Keep |
| Hero headline | Lines rise into place, staggered 90 ms | `transform` | Page load (once) | Instant | Keep: the page's one orchestrated entrance |
| Hero meta row | Fades and rises after the headline | `opacity`, `transform` | Page load (once) | Instant | Keep |
| Ticker (marquee) | Continuous horizontal scroll; speeds up with scroll velocity | Web Animations API on `transform` | Always, with a pause button (WCAG 2.2.2) | Not animated, pause button hidden | Keep |
| Project filter | Cards rearrange | View Transitions (`transform`, `opacity` on snapshots) | Filter click | Instant swap | Keep |
| Project card | Screenshot zooms slightly; underline grows; demo arrow moves | `transform` | Hover / focus | Instant | Keep |
| Theme switch | Cross-fade between themes | View Transition, `opacity` | Theme button | Instant | Keep |
| Mobile menu | Panel wipes down; items rise, staggered | `clip-path` (panel), `opacity` + `transform` (items) | Menu button | Instant | Keep. `clip-path` is not compositor-only, but it runs once per opening, briefly, on one panel. Frame timing is not measured here |
| Process timeline | Line fills as it scrolls into view | `transform: scaleX` with scroll-driven `animation-timeline: view()` | Scroll (supporting browsers only) | Not applied (`no-preference` guard) | Keep |
| Links, buttons, inputs | Colour, border and underline changes | `color`, `background-color`, `border-color`, `background-size`, `text-decoration-color` | Hover / focus | Instant | Keep: paint-only, ≤ 200 ms |

Global safety net: under reduced motion every transition and animation in the site runs for 1 ms and at most once (`src/styles/base.css`). JavaScript-driven motion (canvas, ticker, View Transitions) checks the same media query itself.

Update after Phase 8: the Inspect mode (button and `I` shortcut) was removed at the owner's request.

**Change made:** removed the unused procedural wireframe cover component (`src/components/Wireframe/`, its draw code and the `wireframe` field in the project data). Real screenshots replaced it in Phase 2; it no longer rendered anywhere but was still compiled into the type graph.

## Project demos

The ten demos are working tools, so motion is kept deliberately small: feedback on actions, nothing decorative.

| App | Motion present | Issue found | Change made |
|---|---|---|---|
| Taskflow | Card drag overlay and drop; colour hovers; completion bar | Completion bar animated `width` (layout on every frame). dnd-kit's drop animation is JavaScript and ignored the reduced-motion CSS rule | Bar now animates `transform: scaleX` from the left. Drop animation is turned off under reduced motion (`src/lib/motion.ts`) |
| Stockroom | None (hover colours only) | No reduced-motion rule at all | Added the same rule as the other apps |
| Leadspace | Deal drag overlay and drop; colour hovers | Drop animation ignored reduced motion | Turned off under reduced motion |
| Slot | Colour hovers | None | Iteration-count added to the rule (see below) |
| Ledger | Bar chart grows in (Recharts) | Recharts animates in JavaScript and ignored reduced motion | `isAnimationActive` is off under reduced motion |
| Forma | Switch thumb slide (`transform`), tooltip fade (`opacity`), button spinner, indeterminate progress | Spinner kept spinning under reduced motion | Spinner only spins with `motion-safe`; the button keeps its busy state and label. Indeterminate progress animates `background-position` on the native `<progress>` bar, which cannot host a transformed child: accepted, small element, stops under reduced motion |
| Objects | Product illustration zoom on hover (`transform`) | None | Iteration-count added |
| Resolve | Colour hovers | None | Iteration-count added |
| Endpoint | Colour hovers | None | Iteration-count added |
| Pulse | "Live" dot pulse (`motion-safe` only); charts render without animation | None | Iteration-count added |

**Shared fix:** the reduced-motion rule in nine apps shortened animations to 0.01 ms but did not limit repeats, so an infinite animation would flicker instead of stopping. Every app now also sets `animation-iteration-count: 1` under reduced motion (Forma already did).

## Not added, on purpose

- No scroll-reveal on every section and no hover lift on every card: one orchestrated entrance (the hero) reads better than scattered effects.
- No animation library (Framer Motion, GSAP): CSS, the Web Animations API and View Transitions cover every case at zero bundle cost.

## Verification

| Check | Result |
|---|---|
| Portfolio: oxlint, `tsc -b`, Vitest | 0 problems, OK, 92 / 92 passed |
| Ten apps: lint, typecheck, unit tests, production build | All pass (8–19 tests each) |
| Playwright on the apps with JavaScript motion changes | Taskflow 7, Leadspace 11, Ledger 12, Forma 12 passed |
| Portfolio Playwright (11 device profiles, includes reduced-motion and overflow checks) | Re-run in Phase 6 QA |

No frame-rate or Lighthouse numbers are claimed here; they belong to Phase 6.
