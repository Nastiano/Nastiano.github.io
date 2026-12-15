/** Language-neutral project data. Copy (category, summary) lives in src/i18n. */

export type Discipline = 'frontend' | 'backend' | 'full-stack' | 'ui-ux'

export type WireframeKind =
  | 'kanban'
  | 'table'
  | 'pipeline'
  | 'calendar'
  | 'finance'
  | 'components'
  | 'catalog'
  | 'tickets'
  | 'request'
  | 'analytics'

export type ProjectStatus = 'building' | 'live'

export interface Project {
  slug: string
  number: string
  name: string
  disciplines: readonly Discipline[]
  stack: readonly string[]
  repo: string
  wireframe: WireframeKind
  status: ProjectStatus
}

export const projects = [
  {
    slug: 'taskflow',
    number: '01',
    name: 'Taskflow',
    disciplines: ['full-stack', 'backend'],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Spring Boot', 'PostgreSQL'],
    repo: 'taskflow-mvp',
    wireframe: 'kanban',
    status: 'building',
  },
  {
    slug: 'stockroom',
    number: '02',
    name: 'Stockroom',
    disciplines: ['full-stack'],
    stack: ['React', 'TypeScript', 'Supabase', 'PostgreSQL'],
    repo: 'stockroom-mvp',
    wireframe: 'table',
    status: 'building',
  },
  {
    slug: 'leadspace',
    number: '03',
    name: 'Leadspace',
    disciplines: ['full-stack', 'backend'],
    stack: ['React', 'TypeScript', 'Spring Boot', 'PostgreSQL'],
    repo: 'leadspace-mvp',
    wireframe: 'pipeline',
    status: 'building',
  },
  {
    slug: 'slot',
    number: '04',
    name: 'Slot',
    disciplines: ['full-stack'],
    stack: ['React', 'TypeScript', 'Supabase'],
    repo: 'slot-booking-mvp',
    wireframe: 'calendar',
    status: 'building',
  },
  {
    slug: 'ledger',
    number: '05',
    name: 'Ledger',
    disciplines: ['frontend'],
    stack: ['React', 'TypeScript', 'IndexedDB', 'Charts'],
    repo: 'ledger-finance-mvp',
    wireframe: 'finance',
    status: 'building',
  },
  {
    slug: 'forma',
    number: '06',
    name: 'Forma',
    disciplines: ['ui-ux', 'frontend'],
    stack: ['React', 'TypeScript', 'Design tokens'],
    repo: 'forma-design-system',
    wireframe: 'components',
    status: 'building',
  },
  {
    slug: 'objects',
    number: '07',
    name: 'Objects',
    disciplines: ['full-stack', 'ui-ux'],
    stack: ['React', 'TypeScript', 'Spring Boot', 'PostgreSQL'],
    repo: 'objects-ecommerce-mvp',
    wireframe: 'catalog',
    status: 'building',
  },
  {
    slug: 'resolve',
    number: '08',
    name: 'Resolve',
    disciplines: ['full-stack'],
    stack: ['React', 'TypeScript', 'Supabase Auth', 'Row Level Security'],
    repo: 'resolve-support-mvp',
    wireframe: 'tickets',
    status: 'building',
  },
  {
    slug: 'endpoint',
    number: '09',
    name: 'Endpoint',
    disciplines: ['backend'],
    stack: ['React', 'TypeScript', 'Spring Boot', 'OpenAPI'],
    repo: 'endpoint-api-explorer',
    wireframe: 'request',
    status: 'building',
  },
  {
    slug: 'pulse',
    number: '10',
    name: 'Pulse',
    disciplines: ['frontend', 'ui-ux'],
    stack: ['React', 'TypeScript', 'Recharts', 'CSV'],
    repo: 'pulse-analytics-mvp',
    wireframe: 'analytics',
    status: 'building',
  },
] as const satisfies readonly Project[]

export type ProjectSlug = (typeof projects)[number]['slug']

export type Filter = 'all' | Discipline

export const FILTERS: readonly Filter[] = ['all', 'frontend', 'backend', 'full-stack', 'ui-ux']

export function filterProjects<T extends Pick<Project, 'disciplines'>>(list: readonly T[], filter: Filter): T[] {
  return filter === 'all' ? [...list] : list.filter((project) => project.disciplines.includes(filter))
}

export function countByFilter(list: readonly Pick<Project, 'disciplines'>[]): Record<Filter, number> {
  return Object.fromEntries(FILTERS.map((filter) => [filter, filterProjects(list, filter).length])) as Record<
    Filter,
    number
  >
}
