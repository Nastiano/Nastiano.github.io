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

/**
 * How the published demo gets its data. Shown on cards so nobody mistakes a demo for a production service.
 * local: Supabase-ready app running on demo data in the visitor's browser (database not connected yet).
 * browser: no backend by design; data stays in the browser. static: no data at all.
 * browserApi: demo API running inside the page; its Edge Function version is not deployed.
 */
export type DataMode = 'local' | 'browser' | 'static' | 'browserApi'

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
  dataMode: DataMode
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
    status: 'live',
    dataMode: 'local',
    plan: { frontend: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'], backend: ['Supabase', 'SQL triggers'], data: ['PostgreSQL', 'Row Level Security'] },
    deployment: { frontend: 'yes', backend: 'no', local: 'na', demoData: 'yes', simulated: 'na' },
  },
  {
    slug: 'stockroom',
    number: '02',
    name: 'Stockroom',
    disciplines: ['full-stack'],
    stack: ['React', 'TypeScript', 'Supabase', 'PostgreSQL'],
    repo: 'stockroom-mvp',
    wireframe: 'table',
    status: 'live',
    dataMode: 'local',
    plan: { frontend: ['React', 'TypeScript', 'Vite'], backend: ['Supabase'], data: ['PostgreSQL', 'Row Level Security'] },
    deployment: { frontend: 'yes', backend: 'no', local: 'na', demoData: 'yes', simulated: 'na' },
  },
  {
    slug: 'leadspace',
    number: '03',
    name: 'Leadspace',
    disciplines: ['full-stack', 'backend'],
    stack: ['React', 'TypeScript', 'Supabase', 'PostgreSQL'],
    repo: 'leadspace-mvp',
    wireframe: 'pipeline',
    status: 'live',
    dataMode: 'local',
    plan: { frontend: ['React', 'TypeScript', 'Vite', 'dnd-kit'], backend: ['Supabase', 'SQL triggers'], data: ['PostgreSQL', 'Row Level Security'] },
    deployment: { frontend: 'yes', backend: 'no', local: 'na', demoData: 'yes', simulated: 'na' },
  },
  {
    slug: 'slot',
    number: '04',
    name: 'Slot',
    disciplines: ['full-stack'],
    stack: ['React', 'TypeScript', 'Supabase'],
    repo: 'slot-booking-mvp',
    wireframe: 'calendar',
    status: 'live',
    dataMode: 'local',
    plan: { frontend: ['React', 'TypeScript', 'Vite'], backend: ['Supabase'], data: ['PostgreSQL'] },
    deployment: { frontend: 'yes', backend: 'no', local: 'na', demoData: 'yes', simulated: 'na' },
  },
  {
    slug: 'ledger',
    number: '05',
    name: 'Ledger',
    disciplines: ['frontend'],
    stack: ['React', 'TypeScript', 'IndexedDB', 'Recharts'],
    repo: 'ledger-finance-mvp',
    wireframe: 'finance',
    status: 'live',
    dataMode: 'browser',
    plan: { frontend: ['React', 'TypeScript', 'Vite', 'Recharts'], backend: [], data: ['IndexedDB'] },
    deployment: { frontend: 'yes', backend: 'na', local: 'na', demoData: 'yes', simulated: 'na' },
  },
  {
    slug: 'forma',
    number: '06',
    name: 'Forma',
    disciplines: ['ui-ux', 'frontend'],
    stack: ['React', 'TypeScript', 'Design tokens'],
    repo: 'forma-design-system',
    wireframe: 'components',
    status: 'live',
    dataMode: 'static',
    plan: { frontend: ['React', 'TypeScript', 'Vite'], backend: [], data: [] },
    deployment: { frontend: 'yes', backend: 'na', local: 'na', demoData: 'na', simulated: 'na' },
  },
  {
    slug: 'objects',
    number: '07',
    name: 'Objects',
    disciplines: ['full-stack', 'ui-ux'],
    stack: ['React', 'TypeScript', 'Supabase', 'PostgreSQL'],
    repo: 'objects-ecommerce-mvp',
    wireframe: 'catalog',
    status: 'live',
    dataMode: 'local',
    plan: { frontend: ['React', 'TypeScript', 'Vite'], backend: ['Supabase', 'SQL functions'], data: ['PostgreSQL', 'Row Level Security'] },
    deployment: { frontend: 'yes', backend: 'no', local: 'na', demoData: 'yes', simulated: 'yes' },
  },
  {
    slug: 'resolve',
    number: '08',
    name: 'Resolve',
    disciplines: ['full-stack'],
    stack: ['React', 'TypeScript', 'Supabase Auth', 'Row Level Security'],
    repo: 'resolve-support-mvp',
    wireframe: 'tickets',
    status: 'live',
    dataMode: 'local',
    plan: { frontend: ['React', 'TypeScript', 'Vite'], backend: ['Supabase Auth'], data: ['PostgreSQL', 'Row Level Security'] },
    deployment: { frontend: 'yes', backend: 'no', local: 'na', demoData: 'yes', simulated: 'na' },
  },
  {
    slug: 'endpoint',
    number: '09',
    name: 'Endpoint',
    disciplines: ['backend'],
    stack: ['React', 'TypeScript', 'Supabase Edge Functions', 'IndexedDB'],
    repo: 'endpoint-api-explorer',
    wireframe: 'request',
    status: 'live',
    dataMode: 'browserApi',
    plan: { frontend: ['React', 'TypeScript', 'Vite'], backend: ['Supabase Edge Function'], data: ['Sample data', 'IndexedDB'] },
    deployment: { frontend: 'yes', backend: 'no', local: 'na', demoData: 'yes', simulated: 'na' },
  },
  {
    slug: 'pulse',
    number: '10',
    name: 'Pulse',
    disciplines: ['frontend', 'ui-ux'],
    stack: ['React', 'TypeScript', 'Recharts', 'CSV'],
    repo: 'pulse-analytics-mvp',
    wireframe: 'analytics',
    status: 'live',
    dataMode: 'browser',
    plan: { frontend: ['React', 'TypeScript', 'Vite', 'Recharts'], backend: [], data: ['CSV files'] },
    deployment: { frontend: 'yes', backend: 'na', local: 'na', demoData: 'yes', simulated: 'na' },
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
