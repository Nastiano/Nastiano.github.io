import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { useI18n } from '../../i18n/context.ts'
import { Link } from '../../router/Link.tsx'
import { Wordmark } from '../Wordmark/Wordmark.tsx'
import { Availability, LanguageSelector, LocalTime, ThemeToggle } from './controls.tsx'
import { useNavLinks } from './navLinks.ts'
import styles from './Header.module.css'

/** Full-screen menu for small screens, built on the native modal <dialog> (focus trap and Esc included). */
export function MobileMenu() {
  const { m } = useI18n()
  const links = useNavLinks()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const onClose = () => setOpen(false)
    dialog.addEventListener('close', onClose)
    return () => dialog.removeEventListener('close', onClose)
  }, [])

  const show = () => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (typeof dialog.showModal === 'function') dialog.showModal()
    else dialog.setAttribute('open', '')
    setOpen(true)
  }

  const close = () => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (typeof dialog.close === 'function') dialog.close()
    else dialog.removeAttribute('open')
    setOpen(false)
  }

  return (
    <>
      <button
        type="button"
        className={styles.menuButton}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={show}
      >
        <span className={styles.menuLabel}>{m.a11y.menu}</span>
        <span className={styles.menuIcon} aria-hidden="true" />
      </button>
      <dialog id="site-menu" ref={dialogRef} className={styles.dialog} aria-label={m.a11y.menu}>
        <div className={styles.dialogTop}>
          <span className={styles.dialogBrand}>
            <Wordmark />
          </span>
          <button type="button" className={styles.closeButton} onClick={close}>
            {m.a11y.closeMenu}
          </button>
        </div>
        <nav aria-label={m.a11y.primaryNav} className={styles.dialogNav}>
          <ul>
            {links.map((link, index) => (
              <li key={link.href} style={{ '--i': index } as CSSProperties}>
                <Link to={link.href} className="display" onClick={close}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.dialogControls}>
          <LanguageSelector />
          <ThemeToggle />
        </div>
        <div className={styles.dialogMeta}>
          <LocalTime />
          <Availability />
        </div>
      </dialog>
    </>
  )
}
