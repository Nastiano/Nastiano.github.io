import { site } from '../../config/site.ts'
import { useI18n } from '../../i18n/context.ts'
import { cx } from '../../lib/hooks.ts'
import { Link } from '../../router/Link.tsx'
import { pathFor } from '../../router/routes.ts'
import { ExternalIcon } from '../Contact/Contact.tsx'
import { FitLines } from '../FitLines/FitLines.tsx'
import { LanguageSelector } from '../Header/controls.tsx'
import styles from './Footer.module.css'

export function Footer() {
  const { m, lang } = useI18n()
  const [first, ...rest] = site.owner.split(' ')
  return (
    <footer className={styles.footer}>
      <div className="container">
        <FitLines
          as="p"
          text={site.owner}
          wide={[site.owner]}
          narrow={[first, rest.join(' ')]}
          breakpoint={560}
          decorative
          className={styles.name}
        />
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
          <Link to={pathFor(lang, { name: 'brand' })} className={cx('link', styles.link)}>
            {m.footer.spec}
          </Link>
          <a href="#top" className={cx('link', styles.link)}>
            {m.footer.backToTop}
          </a>
          <LanguageSelector className={styles.lang} />
        </div>
      </div>
    </footer>
  )
}
