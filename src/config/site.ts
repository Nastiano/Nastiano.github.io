/**
 * Owner-editable facts. Anything still unknown stays `null` and renders as a labelled
 * placeholder — never invented. See PENDING_TASKS.md in the workspace (P-002…P-006).
 */
export const site = {
  owner: 'Ignacio Hormazabal',
  /**
   * The ® symbol states that a mark is registered. In Chile, Ley 19.039 art. 28 b) fines the
   * commercial use of an unregistered mark with registered-mark indications. Keep `true` only if
   * the name is registered with INAPI; `false` shows the frame mark instead.
   */
  registeredMark: true,
  country: 'Chile',
  /** IANA zone used for the live clock (mainland Chile). */
  timeZone: 'America/Santiago',
  availability: { open: true },
  githubUser: 'Nastiano',
  pagesOrigin: 'https://nastiano.github.io',
  links: {
    github: 'https://github.com/Nastiano',
    email: null as string | null,
    linkedin: null as string | null,
  },
  education: {
    degree: 'Computer Science',
    institution: null as string | null,
    year: null as number | null,
  },
  year: 2026,
} as const
