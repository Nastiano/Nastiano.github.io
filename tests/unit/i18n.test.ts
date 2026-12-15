import { describe, expect, it } from 'vitest'
import { en } from '../../src/i18n/en.ts'
import { es } from '../../src/i18n/es.ts'
import { detectLanguage } from '../../src/i18n/index.ts'

type Shape = string | Shape[] | { [key: string]: Shape }

/** Reduces a message tree to its structure: object keys, value kinds. */
function shape(value: unknown): Shape {
  if (typeof value === 'function') return 'function'
  if (Array.isArray(value)) return ['array', ...(value.length ? [shape(value[0])] : [])] as Shape[]
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.keys(value)
        .sort()
        .map((key) => [key, shape((value as Record<string, unknown>)[key])]),
    )
  }
  return typeof value
}

function strings(value: unknown, path = ''): Array<[string, string]> {
  if (typeof value === 'string') return [[path, value]]
  if (Array.isArray(value)) return value.flatMap((item, index) => strings(item, `${path}[${index}]`))
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, item]) => strings(item, path ? `${path}.${key}` : key))
  }
  return []
}

describe('translations', () => {
  it('Spanish has exactly the same keys as English', () => {
    expect(shape(es)).toEqual(shape(en))
  })

  it('has no empty strings in either language', () => {
    for (const [path, text] of [...strings(en), ...strings(es)]) expect(text.trim(), path).not.toBe('')
  })

  it('never describes Ignacio as a student', () => {
    for (const [path, text] of [...strings(en), ...strings(es)]) {
      expect(text, path).not.toMatch(/\bstudent\b|\bestudiante\b|undergraduate/i)
    }
  })
})

describe('detectLanguage', () => {
  it('prefers a stored choice', () => {
    expect(detectLanguage('es', ['en-US'])).toBe('es')
  })

  it('follows the browser when nothing is stored', () => {
    expect(detectLanguage(null, ['es-CL', 'en'])).toBe('es')
    expect(detectLanguage(null, ['fr-FR', 'en-GB'])).toBe('en')
  })

  it('defaults to English', () => {
    expect(detectLanguage('de', ['fr-FR'])).toBe('en')
    expect(detectLanguage(null, [])).toBe('en')
  })
})
