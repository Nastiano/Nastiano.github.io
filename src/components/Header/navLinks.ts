import { useI18n } from '../../i18n/context.ts'
import { pathFor } from '../../router/routes.ts'

export interface NavLink {
  href: string
  label: string
}

export function useNavLinks(): NavLink[] {
  const { m, lang } = useI18n()
  const home = pathFor(lang, { name: 'home' })
  return [
    { href: `${home}#work`, label: m.nav.work },
    { href: `${home}#about`, label: m.nav.about },
    { href: `${home}#toolkit`, label: m.nav.toolkit },
    { href: `${home}#contact`, label: m.nav.contact },
  ]
}
