import { useEffect, useRef, useState } from 'react'
import { useI18n } from '../../i18n/context.ts'
import { cx } from '../../lib/hooks.ts'
import { Link } from '../../router/Link.tsx'
import { normalisePath, pathFor } from '../../router/routes.ts'
import { scrollToTop } from '../../lib/scroll.ts'
import { Wordmark } from '../Wordmark/Wordmark.tsx'
import { Availability, LanguageSelector, LocalTime, ThemeToggle } from './controls.tsx'
import { MobileMenu } from './MobileMenu.tsx'
import { useNavLinks } from './navLinks.ts'
import { useActiveSection } from './useActiveSection.ts'
import styles from './Header.module.css'

const SECTION_IDS = ['work', 'about', 'toolkit', 'contact'] as const

export function Header() {
  const { m, lang } = useI18n()
  const links = useNavLinks()
  const ref = useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(SECTION_IDS)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header ref={ref} className={styles.header} data-scrolled={scrolled}>
      <div className={cx('container', styles.bar)}>
        <div className={styles.start}>
          <Link
            to={pathFor(lang, { name: 'home' })}
            className={styles.home}
            aria-label={m.a11y.home}
            onClick={(event) => {
              // Already on the home page: the name scrolls back to the top instead of doing nothing.
              if (normalisePath(window.location.pathname) !== normalisePath(pathFor(lang, { name: 'home' }))) return
              event.preventDefault()
              scrollToTop()
              if (window.location.hash) window.history.replaceState(null, '', window.location.pathname + window.location.search)
            }}
          >
            <Wordmark />
          </Link>
          <div className={styles.status}>
            <LocalTime />
            <Availability />
          </div>
        </div>
        <div className={styles.end}>
          <nav aria-label={m.a11y.primaryNav} className={styles.nav}>
            <ul>
              {links.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className={cx(styles.navLink, 'link')} aria-current={active === link.href.split('#')[1] ? 'location' : undefined}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className={styles.controls}>
            <LanguageSelector />
            <ThemeToggle />
          </div>
          <MobileMenu />
        </div>
      </div>
    </header>
  )
}
