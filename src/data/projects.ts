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

/** 'no' = not yet, 'na' = not applicable, 'planned' = part of the build plan, 'yes' = verified live. */
export type DeploymentValue = 'no' | 'na' | 'planned' | 'yes'

export interface Deployment {
  frontend: DeploymentValue
  backend: DeploymentValue
  local: DeploymentValue
  demoData: DeploymentValue
  simulated: DeploymentValue
}

export interface StackPlan {
  frontend: readonly string[]
  backend: readonly string[]
  data: readonly string[]
}

export interface Project {
  slug: string
  number: string
  name: string
  disciplines: readonly Discipline[]
  stack: readonly string[]
  repo: string
  wireframe: WireframeKind
  status: ProjectStatus
  plan: StackPlan
  deployment: Deployment
}

export const projects = [
  {
    slug: 'taskflow',
    number: '01',
    name: 'Taskflow',
    disciplines: ['full-stack', 'backend'],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    repo: 'taskflow-mvp',
    wireframe: 'kanban',
    status: 'building',
    plan: { frontend: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'], backend: ['Supabase', 'SQL triggers'], data: ['PostgreSQL', 'Row Level Security'] },
    deployment: { frontend: 'no', backend: 'no', local: 'na', demoData: 'planned', simulated: 'na' },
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
    plan: { frontend: ['React', 'TypeScript', 'Vite'], backend: ['Supabase'], data: ['PostgreSQL', 'Row Level Security'] },
    deployment: { frontend: 'no', backend: 'no', local: 'na', demoData: 'planned', simulated: 'na' },
  },
  {
    slug: 'leadspace',
    number: '03',
    name: 'Leadspace',
    disciplines: ['full-stack', 'backend'],
    stack: ['React', 'TypeScript', 'Supabase', 'PostgreSQL'],
    repo: 'leadspace-mvp',
    wireframe: 'pipeline',
    status: 'building',
    plan: { frontend: ['React', 'TypeScript', 'Vite', 'dnd-kit'], backend: ['Supabase', 'SQL triggers'], data: ['PostgreSQL', 'Row Level Security'] },
    deployment: { frontend: 'no', backend: 'no', local: 'na', demoData: 'planned', simulated: 'na' },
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
    plan: { frontend: ['React', 'TypeScript', 'Vite'], backend: ['Supabase'], data: ['PostgreSQL'] },
    deployment: { frontend: 'no', backend: 'no', local: 'na', demoData: 'planned', simulated: 'na' },
  },
  {
    slug: 'ledger',
    number: '05',
    name: 'Ledger',
    disciplines: ['frontend'],
    stack: ['React', 'TypeScript', 'IndexedDB', 'Recharts'],
    repo: 'ledger-finance-mvp',
    wireframe: 'finance',
    status: 'building',
    plan: { frontend: ['React', 'TypeScript', 'Vite', 'Recharts'], backend: [], data: ['IndexedDB'] },
    deployment: { frontend: 'no', backend: 'na', local: 'na', demoData: 'planned', simulated: 'na' },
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
    plan: { frontend: ['React', 'TypeScript', 'Vite'], backend: [], data: [] },
    deployment: { frontend: 'no', backend: 'na', local: 'na', demoData: 'na', simulated: 'na' },
  },
  {
    slug: 'objects',
    number: '07',
    name: 'Objects',
    disciplines: ['full-stack', 'ui-ux'],
    stack: ['React', 'TypeScript', 'Supabase', 'PostgreSQL'],
    repo: 'objects-ecommerce-mvp',
    wireframe: 'catalog',
    status: 'building',
    plan: { frontend: ['React', 'TypeScript', 'Vite'], backend: ['Supabase', 'SQL functions'], data: ['PostgreSQL', 'Row Level Security'] },
    deployment: { frontend: 'no', backend: 'no', local: 'na', demoData: 'planned', simulated: 'planned' },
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
    plan: { frontend: ['React', 'TypeScript', 'Vite'], backend: ['Supabase Auth'], data: ['PostgreSQL', 'Row Level Security'] },
    deployment: { frontend: 'no', backend: 'no', local: 'na', demoData: 'planned', simulated: 'na' },
  },
  {
    slug: 'endpoint',
    number: '09',
    name: 'Endpoint',
    disciplines: ['backend'],
    stack: ['React', 'TypeScript', 'Supabase Edge Functions', 'IndexedDB'],
    repo: 'endpoint-api-explorer',
    wireframe: 'request',
    status: 'building',
    plan: { frontend: ['React', 'TypeScript', 'Vite'], backend: ['Supabase Edge Function'], data: ['Sample data', 'IndexedDB'] },
    deployment: { frontend: 'no', backend: 'no', local: 'na', demoData: 'planned', simulated: 'na' },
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
    plan: { frontend: ['React', 'TypeScript', 'Vite', 'Recharts'], backend: [], data: ['CSV files'] },
    deployment: { frontend: 'no', backend: 'na', local: 'na', demoData: 'planned', simulated: 'na' },
  },
] as const satisfies readonly Project[]

/** One entry of `projects`, with its literal slug. */
export type ProjectEntry = (typeof projects)[number]
export type ProjectSlug = ProjectEntry['slug']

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
