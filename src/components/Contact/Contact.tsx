import { useRef } from 'react'
import { site } from '../../config/site.ts'
import { useI18n } from '../../i18n/context.ts'
import { FitLines } from '../FitLines/FitLines.tsx'
import { ContactForm } from './ContactForm.tsx'
import styles from './Contact.module.css'

export function ExternalIcon() {
  return (
    <svg className={styles.external} viewBox="0 0 10 10" aria-hidden="true" focusable="false">
      <path d="M3 1.5h5.5V7M8.5 1.5 1.5 8.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

export function Contact() {
  const { m } = useI18n()
  const sectionRef = useRef<HTMLElement>(null)
  const { email, github, linkedin } = site.links

  // Accounts are reached through buttons only: no address or handle is printed on the page.
  const accounts = [
    { name: 'GitHub', href: github },
    { name: 'LinkedIn', href: linkedin },
  ].filter((account): account is { name: string; href: string } => Boolean(account.href))

  return (
    <section ref={sectionRef} id="contact" className={styles.contact} aria-labelledby="contact-title">
      <div className="container">
        <FitLines
          as="h2"
          id="contact-title"
          text={m.contact.headline}
          wide={m.contact.wide}
          narrow={m.contact.narrow}
          breakpoint={720}
          portraitUntil={1100}
          reveal="view"
        />
        <div className={styles.layout}>
          <aside className={styles.accounts} aria-labelledby="accounts-title">
            <h3 id="accounts-title" className={styles.accountsTitle}>
              {m.contact.accounts}
            </h3>
            <ul className={styles.accountList}>
              {accounts.map((account) => (
                <li key={account.name}>
                  <a href={account.href} className={styles.account} target="_blank" rel="noreferrer">
                    <span>{m.contact.go(account.name)}</span>
                    <ExternalIcon />
                    <span className="sr-only"> {m.a11y.newTab}</span>
                  </a>
                </li>
              ))}
            </ul>
          </aside>
          <ContactForm to={email} />
        </div>
      </div>
    </section>
  )
}
