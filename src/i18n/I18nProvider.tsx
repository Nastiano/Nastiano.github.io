import { useCallback, useEffect, useMemo, type ReactNode } from 'react'
import { useRouter } from '../router/context.ts'
import { pathFor } from '../router/routes.ts'
import { I18nContext } from './context.ts'
import { messages, storeLanguage, type Lang } from './index.ts'

export function I18nProvider({ children }: { children: ReactNode }) {
  const { location, navigate } = useRouter()
  const { lang, route, hash } = location

  const setLang = useCallback(
    (next: Lang) => {
      storeLanguage(next)
      if (next !== lang) navigate(`${pathFor(next, route)}${hash}`)
    },
    [lang, route, hash, navigate],
  )

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo(() => ({ lang, m: messages[lang], setLang }), [lang, setLang])
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
