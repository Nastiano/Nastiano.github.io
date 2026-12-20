import { site } from '../../config/site.ts'
import { useI18n } from '../../i18n/context.ts'
import { cx } from '../../lib/hooks.ts'
import { ArrowUpIcon, GlobeIcon, PinIcon } from '../Icons/Icons.tsx'
import { LanguageSelector } from '../Header/controls.tsx'
import { scrollToTop } from '../../lib/scroll.ts'
import styles from './Footer.module.css'

export function Footer() {
  const { m } = useI18n()
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.row}>
          <p>
            © {site.year} {site.owner}
          </p>
          <p className={styles.place}>
            <PinIcon className={styles.icon} />
            {m.footer.place}
          </p>
          <a
            href="#top"
            className={cx('link', styles.link)}
            onClick={(event) => {
              event.preventDefault()
              scrollToTop()
              if (window.location.hash) window.history.replaceState(null, '', window.location.pathname + window.location.search)
            }}
          >
            <ArrowUpIcon className={styles.icon} />
            {m.footer.backToTop}
          </a>
          <div className={styles.lang}>
            <GlobeIcon className={styles.icon} />
            <LanguageSelector />
          </div>
        </div>
      </div>
    </footer>
  )
}
