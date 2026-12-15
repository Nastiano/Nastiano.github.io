import { describe, expect, it } from 'vitest'
import { buildMailto, validateContact } from '../../src/lib/contact.ts'

const valid = { name: 'Ada', email: 'ada@example.com', message: 'A message that is long enough.' }

describe('validateContact', () => {
  it('accepts a complete message', () => {
    expect(validateContact(valid)).toEqual({})
  })

  it('requires every field and ignores surrounding spaces', () => {
    expect(validateContact({ name: ' ', email: '', message: '   ' })).toEqual({
      name: 'nameRequired',
      email: 'emailRequired',
      message: 'messageRequired',
    })
  })

  it('rejects malformed addresses', () => {
    for (const email of ['ada', 'ada@', 'ada@example', 'ada example@x.com', '@example.com', 'ada@example.c']) {
      expect(validateContact({ ...valid, email }).email, email).toBe('emailInvalid')
    }
    expect(validateContact({ ...valid, email: ' ada.l+portfolio@mail.example.cl ' }).email).toBeUndefined()
  })

  it('asks for at least 20 characters of message', () => {
    expect(validateContact({ ...valid, message: 'x'.repeat(19) }).message).toBe('messageShort')
    expect(validateContact({ ...valid, message: 'x'.repeat(20) }).message).toBeUndefined()
  })
})

describe('buildMailto', () => {
  it('encodes the subject and body, including line breaks and symbols', () => {
    const url = buildMailto('me@example.com', 'Hi & welcome?', { ...valid, message: 'Line 1\nLine 2 = 50%' })
    expect(url).toBe(
      'mailto:me@example.com?subject=Hi%20%26%20welcome%3F&body=Line%201%0ALine%202%20%3D%2050%25%0A%0AAda%20%3Cada%40example.com%3E',
    )
  })
})
