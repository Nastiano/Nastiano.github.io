export type ContactField = 'name' | 'email' | 'message'
export type ContactError = 'nameRequired' | 'emailRequired' | 'emailInvalid' | 'messageRequired' | 'messageShort'
export type ContactValues = Record<ContactField, string>

export const MIN_MESSAGE_LENGTH = 20
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Validates the contact form; returns one error key per invalid field, in display order. */
export function validateContact(values: ContactValues): Partial<Record<ContactField, ContactError>> {
  const errors: Partial<Record<ContactField, ContactError>> = {}
  if (!values.name.trim()) errors.name = 'nameRequired'
  const email = values.email.trim()
  if (!email) errors.email = 'emailRequired'
  else if (!EMAIL.test(email)) errors.email = 'emailInvalid'
  const message = values.message.trim()
  if (!message) errors.message = 'messageRequired'
  else if (message.length < MIN_MESSAGE_LENGTH) errors.message = 'messageShort'
  return errors
}

/** A mailto: URL with the visitor's message, so the site needs no server to send it. */
export function buildMailto(to: string, subject: string, values: ContactValues): string {
  const body = `${values.message.trim()}\n\n${values.name.trim()} <${values.email.trim()}>`
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
