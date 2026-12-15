# Third-party notices

This repository's own code is under the MIT licence (see `LICENSE`). The production build also contains the following third-party packages, each under its own licence. Their copyright stays with their authors.

| Package | Licence |
| --- | --- |
| `@fontsource-variable/archivo` | OFL-1.1 |
| `@fontsource-variable/jetbrains-mono` | OFL-1.1 |
| `react` | MIT |
| `react-dom` | MIT |

- **Fonts** (`@fontsource*` packages) are distributed under the [SIL Open Font License 1.1](https://openfontlicense.org). The font files are bundled into the build unmodified; the licence and copyright notices ship inside each package in `node_modules`.
- **Icons** are drawn inline for this site; no icon library is used.
- Counting the packages these depend on, the production dependency tree has 5 packages, all under these licences: MIT, OFL-1.1 (checked with `npm ls --omit=dev --all` on 2026-12-15).
- Development-only tools (Vite, TypeScript, Vitest, Playwright, oxlint, Tailwind CSS) are not part of the published site.

No code, images or data were copied from other projects. Project screenshots show the ten demo applications, which are original work published under MIT in their own repositories.
