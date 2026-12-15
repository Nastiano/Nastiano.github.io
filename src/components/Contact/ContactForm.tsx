import { useId, useState, type ChangeEvent, type FormEvent } from 'react'
import { useI18n } from '../../i18n/context.ts'
import {
  buildMailto,
  MIN_MESSAGE_LENGTH,
  validateContact,
  type ContactError,
  type ContactField,
  type ContactValues,
} from '../../lib/contact.ts'
import { openMailto } from '../../lib/mailto.ts'
import { cx } from '../../lib/hooks.ts'
import styles from './Contact.module.css'

const FIELDS: readonly ContactField[] = ['name', 'email', 'message']
const EMPTY: ContactValues = { name: '', email: '', message: '' }

/**
 * Validated contact form. There is no server: a valid message is handed to the visitor's email app
 * through a mailto: link. Until the site has an address (`to` is null) the form is shown disabled,
 * with the reason, rather than pretending to send.
 */
export function ContactForm({ to }: { to: string | null }) {
  const { m } = useI18n()
  const id = useId()
  const [values, setValues] = useState<ContactValues>(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<ContactField, ContactError>>>({})
  const [attempted, setAttempted] = useState(false)
  const [handedOff, setHandedOff] = useState(false)
  const fieldId = (field: ContactField) => `${id}-${field}`
  const errorId = (field: ContactField) => `${id}-${field}-error`

  const update = (field: ContactField) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [field]: event.target.value }
    setValues(next)
    setHandedOff(false)
    // Once the visitor has tried to send, errors update as they type and clear as soon as fixed.
    if (attempted) setErrors(validateContact(next))
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!to) return
    const found = validateContact(values)
    setAttempted(true)
    setErrors(found)
    const firstInvalid = FIELDS.find((field) => found[field])
    if (firstInvalid) {
      document.getElementById(fieldId(firstInvalid))?.focus()
      setHandedOff(false)
      return
    }
    openMailto(buildMailto(to, m.form.subject(values.name.trim()), values))
    setHandedOff(true)
  }

  const invalidCount = FIELDS.filter((field) => errors[field]).length
  const describedBy = (field: ContactField, extra?: string) =>
    [errors[field] ? errorId(field) : null, extra].filter(Boolean).join(' ') || undefined

  return (
    <form className={styles.form} onSubmit={submit} noValidate aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`} className={styles.formTitle}>
        {m.form.title}
      </h3>
      {!to && <p className={styles.formNote}>{m.form.unavailable}</p>}
      <fieldset className={styles.fieldset} disabled={!to}>
        <div className={styles.fieldRow}>
          <Field
            label={m.form.name}
            id={fieldId('name')}
            error={errors.name && m.form.errors[errors.name]}
            errorId={errorId('name')}
          >
            <input
              id={fieldId('name')}
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={update('name')}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={describedBy('name')}
            />
          </Field>
          <Field
            label={m.form.email}
            id={fieldId('email')}
            error={errors.email && m.form.errors[errors.email]}
            errorId={errorId('email')}
          >
            <input
              id={fieldId('email')}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              spellCheck={false}
              value={values.email}
              onChange={update('email')}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={describedBy('email')}
            />
          </Field>
        </div>
        <Field
          label={m.form.message}
          id={fieldId('message')}
          error={errors.message && m.form.errors[errors.message]}
          errorId={errorId('message')}
        >
          <textarea
            id={fieldId('message')}
            name="message"
            rows={6}
            value={values.message}
            onChange={update('message')}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={describedBy('message', `${id}-count`)}
          />
          <span id={`${id}-count`} className={styles.count} data-short={values.message.trim().length < MIN_MESSAGE_LENGTH}>
            {values.message.trim().length}/{MIN_MESSAGE_LENGTH}
          </span>
        </Field>
        <div className={styles.formActions}>
          <button type="submit" className={styles.submit}>
            {m.form.submit}
          </button>
          <output className={cx(styles.formStatus, invalidCount > 0 && styles.formStatusError)} aria-live="polite">
            {invalidCount > 0 ? m.form.summary : handedOff && to ? `${m.form.handoff} ${m.form.fallback(to)}` : ''}
          </output>
        </div>
      </fieldset>
    </form>
  )
}

interface FieldProps {
  label: string
  id: string
  error?: string
  errorId: string
  children: React.ReactNode
}

function Field({ label, id, error, errorId, children }: FieldProps) {
  return (
    <div className={styles.field} data-invalid={error ? true : undefined}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      {children}
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  )
}
