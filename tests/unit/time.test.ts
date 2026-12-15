import { describe, expect, it } from 'vitest'
import { formatClock, msToNextMinute, utcOffsetLabel } from '../../src/lib/time.ts'

describe('local time in Chile', () => {
  it('uses UTC−3 in the southern summer and UTC−4 in winter', () => {
    expect(utcOffsetLabel(new Date('2026-01-15T12:00:00Z'), 'America/Santiago')).toBe('UTC−3')
    expect(utcOffsetLabel(new Date('2026-07-15T12:00:00Z'), 'America/Santiago')).toBe('UTC−4')
  })

  it('labels zero offset as plain UTC', () => {
    expect(utcOffsetLabel(new Date('2026-01-15T12:00:00Z'), 'UTC')).toBe('UTC')
  })

  it('formats a 24-hour clock in the target zone', () => {
    expect(formatClock(new Date('2026-01-15T12:05:00Z'), 'America/Santiago', 'en-US')).toBe('09:05')
  })

  it('schedules the next tick on the minute boundary', () => {
    expect(msToNextMinute(60_000 * 5 + 15_000)).toBe(45_000)
  })
})
