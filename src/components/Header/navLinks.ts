import { useI18n } from '../../i18n/context.ts'

export interface NavLink {
  href: string
  label: string
}

export function useNavLinks(): NavLink[] {
  const { m } = useI18n()
  return [
    { href: '#work', label: m.nav.work },
    { href: '#about', label: m.nav.about },
    { href: '#toolkit', label: m.nav.toolkit },
    { href: '#contact', label: m.nav.contact },
  ]
}
