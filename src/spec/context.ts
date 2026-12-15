import { createContext, useContext } from 'react'

export interface SpecState {
  enabled: boolean
  toggle: () => void
}

export const SpecContext = createContext<SpecState>({ enabled: false, toggle: () => {} })

export const useSpec = (): SpecState => useContext(SpecContext)
