import { createContext, useContext } from 'react'
import type { Lang, Messages } from './index.ts'

export interface I18nState {
  lang: Lang
  m: Messages
  setLang: (lang: Lang) => void
}

export const I18nContext = createContext<I18nState | null>(null)

export function useI18n(): I18nState {
  const context = useContext(I18nContext)
  if (!context) throw new Error('useI18n must be used inside <I18nProvider>')
  return context
}
