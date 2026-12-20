import { site } from '../../config/site.ts'
import { useI18n } from '../../i18n/context.ts'
import { cx } from '../../lib/hooks.ts'
import { ExternalIcon } from '../Contact/Contact.tsx'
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
          <p>{m.footer.place}</p>
          <a href={site.links.github} className={cx('link', styles.link)} target="_blank" rel="noreferrer">
            GitHub
            <ExternalIcon />
            <span className="sr-only"> {m.a11y.newTab}</span>
          </a>
          <a
            href="#top"
            className={cx('link', styles.link)}
            onClick={(event) => {
              event.preventDefault()
              scrollToTop()
              if (window.location.hash) window.history.replaceState(null, '', window.location.pathname + window.location.search)
            }}
          >
            {m.footer.backToTop}
          </a>
          <LanguageSelector className={styles.lang} />
        </div>
      </div>
    </footer>
  )
}
