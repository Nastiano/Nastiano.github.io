import { useEffect, useRef, useState } from 'react'
import { useI18n } from '../../i18n/context.ts'
import { cx } from '../../lib/hooks.ts'
import { Link } from '../../router/Link.tsx'
import { pathFor } from '../../router/routes.ts'
import { SpecOverlay } from '../../spec/SpecOverlay.tsx'
import { Wordmark } from '../Wordmark/Wordmark.tsx'
import { Availability, InspectToggle, LanguageSelector, LocalTime, ThemeToggle } from './controls.tsx'
import { MobileMenu } from './MobileMenu.tsx'
import { useNavLinks } from './navLinks.ts'
import styles from './Header.module.css'

export function Header() {
  const { m, lang } = useI18n()
  const links = useNavLinks()
  const ref = useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = useState(false)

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
          <Link to={pathFor(lang, { name: 'home' })} className={styles.home} aria-label={m.a11y.home}>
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
                  <Link to={link.href} className={cx(styles.navLink, 'link')}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className={styles.controls}>
            <LanguageSelector />
            <InspectToggle />
            <ThemeToggle />
          </div>
          <MobileMenu />
        </div>
      </div>
      <SpecOverlay target={ref} name="<Header />" detail="sticky" inside />
    </header>
  )
}
