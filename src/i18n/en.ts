import type { ProjectSlug } from '../data/projects.ts'

interface ProjectCopy {
  category: string
  summary: string
}

export const en = {
  locale: 'en-US',
  meta: {
    title: 'Ignacio Hormazabal — Software developer',
    description:
      'Computer Science graduate building digital products across frontend, backend and interface design.',
  },
  a11y: {
    skip: 'Skip to content',
    home: 'Ignacio Hormazabal, back to top',
    primaryNav: 'Primary',
    menu: 'Menu',
    closeMenu: 'Close menu',
    language: 'Language',
    languageNames: { en: 'English', es: 'Spanish' },
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    localTime: 'Local time in Chile',
    newTab: '(opens in a new tab)',
  },
  inspect: {
    label: 'Inspect',
    hint: 'Show the layout grid, type metrics and component names (shortcut: I)',
  },
  nav: { work: 'Work', about: 'About', toolkit: 'Toolkit', contact: 'Contact' },
  status: { open: 'Open to work' },
  hero: {
    headline: 'Designing interfaces. Engineering solutions.',
    wide: ['Designing interfaces.', 'Engineering solutions.'],
    narrow: ['Designing', 'interfaces.', 'Engineering', 'solutions.'],
    intro: 'Computer Science graduate working across frontend, backend and digital product design.',
    secondary: 'Combining visual thinking with software engineering.',
    facts: [
      { term: 'Title', detail: 'Computer Science graduate' },
      { term: 'Based in', detail: 'Chile' },
      { term: 'Works with', detail: 'React, TypeScript, Java, Spring Boot, PostgreSQL' },
    ],
    ctaWork: 'View projects',
    ctaContact: 'Contact me',
    scroll: 'Scroll to selected work',
  },
  ticker: {
    label: 'How I work',
    items: ['Design', 'Develop', 'Engineer', 'Iterate', 'Build', 'Improve'],
    pause: 'Pause the moving text',
    play: 'Play the moving text',
  },
  work: {
    title: 'Selected work / 2026',
    subtitle: 'Ten functional experiments in software engineering and digital product development.',
    filterLabel: 'Filter projects by discipline',
    filters: { all: 'All', frontend: 'Frontend', backend: 'Backend', 'full-stack': 'Full-stack', 'ui-ux': 'UI/UX' },
    showing: (shown: number, total: number) => `Showing ${shown} of ${total} projects`,
    status: { building: 'In development', live: 'Live' },
    pendingLinks: 'Case study, live demo and repository open when it ships.',
    coverNote: 'Wireframe',
    coverLabel: (name: string) => `Wireframe of the ${name} main screen`,
    stackLabel: 'Technologies',
    projects: {
      taskflow: {
        category: 'Project management',
        summary: 'Kanban task manager with drag and drop, labels, due dates and a REST API.',
      },
      stockroom: {
        category: 'Inventory management',
        summary: 'Inventory control with SKUs, stock movements, low-stock alerts and CSV export.',
      },
      leadspace: {
        category: 'CRM',
        summary: 'Lightweight CRM for contacts, companies and a deal pipeline with follow-ups.',
      },
      slot: {
        category: 'Booking system',
        summary: 'Appointment booking with live availability and no double bookings.',
      },
      ledger: {
        category: 'Personal finance',
        summary: 'Personal finance tracker with budgets, monthly summaries and charts.',
      },
      forma: {
        category: 'Design system',
        summary: 'Design system with tokens, themes and fifteen accessible React components.',
      },
      objects: {
        category: 'E-commerce',
        summary: 'Editorial storefront with cart, wishlist and a simulated checkout.',
      },
      resolve: {
        category: 'Customer support',
        summary: 'Support desk for tickets, assignment, comments and resolution.',
      },
      endpoint: {
        category: 'API development',
        summary: 'REST client for building, sending and timing HTTP requests.',
      },
      pulse: {
        category: 'Analytics',
        summary: 'Analytics dashboard with KPIs, period comparisons and CSV import.',
      },
    } satisfies Record<ProjectSlug, ProjectCopy>,
  },
  stubs: {
    about: 'A little about me.',
    toolkit: 'Toolkit',
    note: 'Built in the next phase, once the visual direction is approved.',
  },
  contact: {
    headline: "Let's build something useful.",
    wide: ["Let's build", 'something useful.'],
    narrow: ["Let's build", 'something', 'useful.'],
    channels: { email: 'Email', github: 'GitHub', linkedin: 'LinkedIn' },
    pending: 'To be added',
  },
  footer: {
    place: 'Chile',
    backToTop: 'Back to top',
    spec: 'Design spec',
  },
  brand: {
    title: 'Brand board',
    intro: 'Visual system proposed for approval at checkpoint 1. Every value on this page is read from the live tokens.',
    back: 'Back to the site',
    wordmark: 'Wordmark',
    asBriefed: 'As briefed, with ®. Use only if the name is registered with INAPI.',
    alternative: 'Alternative: frame mark. Same rhythm, no legal claim.',
    monogram: 'Monogram and favicon, drawn from rectangles so it stays sharp at 16px.',
    colour: 'Colour',
    light: 'Light theme',
    dark: 'Dark theme',
    onPaper: 'on paper',
    signalRule: 'Signal blue appears only on what is selected, focused or inspected.',
    type: 'Typography',
    displayNote: 'Archivo 800, fitted line by line on the width axis (62–125%).',
    textScale: 'Text scale',
    sample: 'Designing interfaces and the systems behind them.',
    codeNote: 'JetBrains Mono, used only inside the Inspect layer.',
    grid: 'Grid and spacing',
    columns: (n: number) => `${n} columns`,
    motion: 'Motion',
    motionRules: [
      'One orchestrated moment: the hero is set, fitted and measured on load.',
      'Everything else answers an action: filtering, opening the menu, inspecting, switching theme.',
      'The ticker follows scroll speed and direction, and can be paused.',
      'Reduced-motion settings remove all of it.',
    ],
    density: 'Pixel density',
    densityNow: (dpr: number, hairline: string) => `This screen: ${dpr}× device-pixel ratio, hairline ${hairline}.`,
    densityNote: 'Hairlines snap to whole physical pixels on every screen density.',
    matrix: 'QA device matrix',
    device: 'Device',
    viewport: 'Viewport',
    ratio: 'Pixel ratio',
  },
}

export type Messages = typeof en
