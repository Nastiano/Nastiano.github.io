import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { contrastRatio } from '../../src/lib/contrast.ts'

// Vitest runs from the project root.
const css = readFileSync(resolve(process.cwd(), 'src/styles/tokens.css'), 'utf8')

function block(selector: RegExp): Record<string, string> {
  const body = selector.exec(css)?.[1]
  if (!body) throw new Error(`Token block not found: ${selector}`)
  const tokens: Record<string, string> = {}
  for (const match of body.matchAll(/(--[\w-]+):\s*(#[0-9a-f]{6}|[\d.]+)\s*;/gi)) tokens[match[1]] = match[2]
  return tokens
}

/** Source-over compositing of `hex` at `alpha` on `base`, in sRGB like the browser. */
function over(base: string, hex: string, alpha: number): string {
  const channel = (colour: string, at: number) => Number.parseInt(colour.slice(at, at + 2), 16)
  return `#${[1, 3, 5]
    .map((at) => Math.round(channel(base, at) * (1 - alpha) + channel(hex, at) * alpha))
    .map((value) => value.toString(16).padStart(2, '0'))
    .join('')}`
}

const themes = {
  light: block(/:root,\s*\[data-theme='light'\]\s*\{([^}]*)\}/),
  dark: block(/\[data-theme='dark'\]\s*\{([^}]*)\}/),
}

describe.each(Object.entries(themes))('%s theme tokens', (_, tokens) => {
  it('defines every colour token', () => {
    for (const name of ['--paper', '--surface', '--ink', '--graphite', '--rule', '--control', '--signal', '--on-signal', '--error']) {
      expect(tokens[name], name).toMatch(/^#[0-9a-f]{6}$/i)
    }
  })

  it('meets WCAG AA (4.5:1) for every text pair', () => {
    const pairs: Array<[string, string]> = [
      ['--ink', '--paper'],
      ['--ink', '--surface'],
      ['--graphite', '--paper'],
      ['--graphite', '--surface'],
      ['--signal', '--paper'],
      ['--on-signal', '--signal'],
      ['--error', '--paper'],
      ['--error', '--surface'],
    ]
    for (const [fg, bg] of pairs) {
      expect(contrastRatio(tokens[fg], tokens[bg]), `${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5)
    }
  })

  it('gives form-control borders at least 3:1 against the page', () => {
    expect(contrastRatio(tokens['--control'], tokens['--paper'])).toBeGreaterThanOrEqual(3)
  })

  it('keeps body text at AA under the coloured light at its strongest', () => {
    // The light layer's group opacity caps any tint at --light-strength (see Backdrop.module.css).
    const strength = Number(tokens['--light-strength'])
    expect(strength).toBeGreaterThan(0)
    for (const light of ['--light-1', '--light-2', '--light-3', '--light-4', '--signal']) {
      const tinted = over(tokens['--paper'], tokens[light], strength)
      for (const text of ['--ink', '--graphite']) {
        expect(contrastRatio(tokens[text], tinted), `${text} under ${light}`).toBeGreaterThanOrEqual(4.5)
      }
    }
  })
})

describe('contrastRatio', () => {
  it('matches known reference values', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBe(21)
    expect(contrastRatio('#777777', '#f5f4f0')).toBeCloseTo(4.07, 2)
  })

  it('rejects malformed colours', () => {
    expect(() => contrastRatio('blue', '#ffffff')).toThrow()
  })
})
