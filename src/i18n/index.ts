import { en, type Messages } from './en.ts'
import { es } from './es.ts'

export type Lang = 'en' | 'es'
export type { Messages }

export const LANGS: readonly Lang[] = ['en', 'es']
export const LANG_STORAGE_KEY = 'ih.lang'

export const messages: Record<Lang, Messages> = { en, es }


export function readStoredLanguage(): string | null {
  try {
    return localStorage.getItem(LANG_STORAGE_KEY)
  } catch {
    return null
  }
}

export function storeLanguage(lang: Lang): void {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang)
  } catch {
    /* storage unavailable: the choice lasts for this visit only */
  }
}
