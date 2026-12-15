import { Footer } from '../components/Footer/Footer.tsx'
import { Header } from '../components/Header/Header.tsx'
import { useI18n } from '../i18n/context.ts'
import { cx } from '../lib/hooks.ts'
import { Link } from '../router/Link.tsx'
import { pathFor } from '../router/routes.ts'
import styles from './NotFound.module.css'

export function NotFound() {
  const { m, lang } = useI18n()
  return (
    <>
      <a className="skip-link" href="#content">
        {m.a11y.skip}
      </a>
      <Header />
      <main id="content" tabIndex={-1} className={cx('container', styles.page)}>
        <p className={styles.code}>404</p>
        <h1 className={styles.title}>{m.notFound.heading}</h1>
        <p className={styles.body}>{m.notFound.body}</p>
        <Link to={pathFor(lang, { name: 'home' })} className={styles.home}>
          {m.notFound.home}
        </Link>
      </main>
      <Footer />
    </>
  )
}
