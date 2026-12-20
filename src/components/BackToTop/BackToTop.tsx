import { useEffect, useState } from 'react'
import { useI18n } from '../../i18n/context.ts'
import { scrollToTop } from '../../lib/scroll.ts'
import styles from './BackToTop.module.css'

/** A small button that appears once the visitor has scrolled past the first screen and returns them to the top. */
export function BackToTop() {
  const { m } = useI18n()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight * 1.2)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <button
      type="button"
      className={styles.button}
      data-visible={visible}
      onClick={() => {
        scrollToTop()
        if (window.location.hash) window.history.replaceState(null, '', window.location.pathname + window.location.search)
      }}
      aria-label={m.footer.backToTop}
      tabIndex={visible ? 0 : -1}
      aria-hidden={visible ? undefined : true}
    >
      <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    </button>
  )
}
