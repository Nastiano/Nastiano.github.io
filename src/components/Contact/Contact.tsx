import { useRef } from 'react'
import { site } from '../../config/site.ts'
import { useI18n } from '../../i18n/context.ts'
import { cx } from '../../lib/hooks.ts'
import { SpecOverlay } from '../../spec/SpecOverlay.tsx'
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

interface Channel {
  label: string
  value: string | null
  href: string | null
  external: boolean
}

export function Contact() {
  const { m } = useI18n()
  const sectionRef = useRef<HTMLElement>(null)
  const { email, github, linkedin } = site.links

  const channels: Channel[] = [
    { label: m.contact.channels.email, value: email, href: email ? `mailto:${email}` : null, external: false },
    { label: m.contact.channels.github, value: github.replace(/^https:\/\//, ''), href: github, external: true },
    {
      label: m.contact.channels.linkedin,
      value: linkedin ? linkedin.replace(/^https:\/\/(www\.)?/, '') : null,
      href: linkedin,
      external: true,
    },
  ]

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
        <dl className={cx('grid', styles.channels)}>
          {channels.map((channel) => (
            <div key={channel.label} className={styles.channel}>
              <dt>{channel.label}</dt>
              <dd>
                {channel.href && channel.value ? (
                  <a
                    href={channel.href}
                    className={cx('link', styles.value)}
                    target={channel.external ? '_blank' : undefined}
                    rel={channel.external ? 'noreferrer' : undefined}
                  >
                    {channel.value}
                    {channel.external && (
                      <>
                        <ExternalIcon />
                        <span className="sr-only"> {m.a11y.newTab}</span>
                      </>
                    )}
                  </a>
                ) : (
                  <span className={styles.pending}>{m.contact.pending}</span>
                )}
              </dd>
            </div>
          ))}
        </dl>
        <ContactForm to={email} />
      </div>
      <SpecOverlay target={sectionRef} name="<Contact />" inside />
    </section>
  )
}
