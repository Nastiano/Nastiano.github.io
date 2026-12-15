/**
 * Editorial grid rhythm. Spans are assigned by position in the (filtered) list, so every
 * filter result still fills complete rows with varied proportions.
 */
export type Row = readonly number[]

/** 12-column desktop rhythm: wide + narrow, square + landscape, three portraits, landscape + square, full-bleed. */
export const DESKTOP_ROWS: readonly Row[] = [[8, 4], [5, 7], [4, 4, 4], [7, 5], [12]]
/** 6-column tablet rhythm. */
export const TABLET_ROWS: readonly Row[] = [[6], [3, 3]]

const DESKTOP_PARTIAL: Readonly<Record<number, Row>> = { 1: [12], 2: [7, 5] }
const TABLET_PARTIAL: Readonly<Record<number, Row>> = { 1: [6] }

/** Cover aspect ratio by column span. */
export const RATIOS: Readonly<Record<number, string>> = {
  12: '21 / 9',
  8: '16 / 10',
  7: '3 / 2',
  6: '16 / 10',
  5: '1 / 1',
  4: '4 / 5',
  3: '4 / 5',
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
