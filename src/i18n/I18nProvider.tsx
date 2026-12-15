import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { I18nContext } from './context.ts'
import { detectLanguage, messages, readStoredLanguage, storeLanguage, type Lang } from './index.ts'

function initialLanguage(): Lang {
  if (typeof navigator === 'undefined') return 'en'
  return detectLanguage(readStoredLanguage(), navigator.languages ?? [navigator.language])
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLanguage)

  const setLang = useCallback((next: Lang) => {
    storeLanguage(next)
    setLangState(next)
  }, [])

  // Keep the document language, title and description in sync without reloading.
  useEffect(() => {
    const m = messages[lang]
    document.documentElement.lang = lang
    document.title = m.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', m.meta.description)
  }, [lang])

  const value = useMemo(() => ({ lang, m: messages[lang], setLang }), [lang, setLang])
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

