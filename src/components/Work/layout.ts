/**
 * Project grid: three equal cards per row on desktop, two on tablet, one on a phone. Every cover shares one
 * aspect ratio, so a row always lines up whatever the screenshots look like. Spans are assigned by position in
 * the (filtered) list, so a partial last row simply keeps the same card width.
 */
export type Row = readonly number[]

/** 12-column desktop: three cards of four columns. */
export const DESKTOP_ROWS: readonly Row[] = [[4, 4, 4]]
/** 6-column tablet rhythm. */
export const TABLET_ROWS: readonly Row[] = [[3, 3]]

const DESKTOP_PARTIAL: Readonly<Record<number, Row>> = { 1: [4], 2: [4, 4] }
const TABLET_PARTIAL: Readonly<Record<number, Row>> = { 1: [3] }

/** Cover aspect ratio by column span. */
export const RATIOS: Readonly<Record<number, string>> = {
  4: '16 / 10',
  3: '16 / 10',
}

export function assignSpans(count: number, rows: readonly Row[], partial: Readonly<Record<number, Row>>): number[] {
  const spans: number[] = []
  for (let index = 0; spans.length < count; index++) {
    const row = rows[index % rows.length]
    const remaining = count - spans.length
    const chosen = remaining >= row.length ? row : partial[remaining]
    if (!chosen) throw new Error(`No partial row defined for ${remaining} item(s)`)
    spans.push(...chosen)
  }
  return spans
}

export const desktopSpans = (count: number): number[] => assignSpans(count, DESKTOP_ROWS, DESKTOP_PARTIAL)
export const tabletSpans = (count: number): number[] => assignSpans(count, TABLET_ROWS, TABLET_PARTIAL)
