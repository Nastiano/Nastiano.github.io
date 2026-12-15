/**
 * Owner-editable facts. Anything still unknown stays `null` and renders as a labelled
 * placeholder — never invented. See PENDING_TASKS.md in the workspace (P-002…P-006).
 */
/**
 * Page background: animated contour lines, coloured light, or both together. See the backdrop
 * options in docs/DESIGN_SPEC.md.
 */
export type BackdropStyle = 'contours' | 'light' | 'contours-light'

export const site = {
  owner: 'Ignacio Hormazabal',
  backdrop: 'contours-light' as BackdropStyle,
  /**
   * The ® symbol states that a mark is registered. In Chile, Ley 19.039 art. 28 b) fines the
   * commercial use of an unregistered mark with registered-mark indications. Keep `true` only if
   * the name is registered with INAPI; `false` shows the frame mark instead.
   */
  registeredMark: false,
  country: 'Chile',
  /** IANA zone used for the live clock (mainland Chile). */
  timeZone: 'America/Santiago',
  availability: { open: true },
  githubUser: 'Nastiano',
  pagesOrigin: 'https://nastiano.github.io',
  links: {
    github: 'https://github.com/Nastiano',
    email: 'ignacio.hormazaval@usm.cl' as string | null,
    linkedin: 'https://www.linkedin.com/in/ignacio-hormazabal-9048b9282' as string | null,
  },
  /** Degree text per language lives in src/i18n (about.education). */
  education: {
    institution: 'Universidad Técnica Federico Santa María' as string | null,
    year: 2026 as number | null,
  },
  year: 2026,
} as const
