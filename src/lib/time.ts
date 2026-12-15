/** Formats a time zone's current offset as "UTC−3" (true minus sign), or "UTC" at zero. */
export function utcOffsetLabel(date: Date, timeZone: string): string {
  const part = new Intl.DateTimeFormat('en-US', { timeZone, timeZoneName: 'shortOffset' })
    .formatToParts(date)
    .find((p) => p.type === 'timeZoneName')?.value
  const offset = part?.match(/^GMT([+-]\d{1,2}(?::\d{2})?)?$/)?.[1]
  // ICU builds differ: zero can come back as "GMT", "GMT+0" or "GMT-0".
  if (!offset || /^[+-]0(?::00)?$/.test(offset)) return 'UTC'
  return `UTC${offset.replace('-', '−')}`
}

export function formatClock(date: Date, timeZone: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, { timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(date)
}

/** Milliseconds until the next whole minute. */
export const msToNextMinute = (now: number): number => 60_000 - (now % 60_000)
