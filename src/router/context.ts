import { createContext, useContext } from 'react'
import type { RouteLocation } from './routes.ts'

export interface NavigateOptions {
  replace?: boolean
}

export interface RouterState {
  location: RouteLocation
  navigate: (to: string, options?: NavigateOptions) => void
}

export const RouterContext = createContext<RouterState | null>(null)

export function useRouter(): RouterState {
  const context = useContext(RouterContext)
  if (!context) throw new Error('useRouter must be used inside <RouterProvider>')
  return context
}
