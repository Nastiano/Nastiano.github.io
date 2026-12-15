import { en, type Messages } from './en.ts'
import { es } from './es.ts'

export type Lang = 'en' | 'es'
export type { Messages }

export const LANGS: readonly Lang[] = ['en', 'es']
export const DEFAULT_LANG: Lang = 'en'
export const LANG_STORAGE_KEY = 'ih.lang'

export const messages: Record<Lang, Messages> = { en, es }

const isLang = (value: unknown): value is Lang => value === 'en' || value === 'es'

/** Stored choice first, then the browser's preferred languages, then English. */
export function detectLanguage(stored: string | null, browserLanguages: readonly string[]): Lang {
  if (isLang(stored)) return stored
  for (const tag of browserLanguages) {
    const base = tag.toLowerCase().split('-')[0]
    if (isLang(base)) return base
  }
  return DEFAULT_LANG
}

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
