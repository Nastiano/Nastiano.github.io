import { describe, expect, it } from 'vitest'
import { RATIOS, desktopSpans, tabletSpans } from '../../src/components/Work/layout.ts'
import { FILTERS, countByFilter, filterProjects, projects } from '../../src/data/projects.ts'

/** Splits spans into rows of `columns` and fails if any row is not exactly full. */
function rows(spans: number[], columns: number): number[][] {
  const result: number[][] = []
  let current: number[] = []
  let sum = 0
  for (const span of spans) {
    current.push(span)
    sum += span
    if (sum === columns) {
      result.push(current)
      current = []
      sum = 0
    }
    expect(sum).toBeLessThan(columns)
  }
  expect(current).toEqual([])
  return result
}

describe('grid rhythm', () => {
  it('lays out all ten projects in the editorial sequence', () => {
    expect(desktopSpans(10)).toEqual([8, 4, 5, 7, 4, 4, 4, 7, 5, 12])
  })

  it('fills complete rows for every possible filter result', () => {
    for (let count = 1; count <= 10; count++) {
      rows(desktopSpans(count), 12)
      rows(tabletSpans(count), 6)
    }
  })

  it('has an aspect ratio for every span it uses', () => {
    for (let count = 1; count <= 10; count++) {
      for (const span of [...desktopSpans(count), ...tabletSpans(count)]) expect(RATIOS[span]).toBeTruthy()
    }
  })
})

describe('project filters', () => {
  it('counts each discipline', () => {
    expect(countByFilter(projects)).toEqual({ all: 10, frontend: 3, backend: 3, 'full-stack': 6, 'ui-ux': 3 })
  })

  it('returns only projects tagged with the chosen discipline', () => {
    for (const filter of FILTERS.filter((value) => value !== 'all')) {
      for (const project of filterProjects(projects, filter)) expect(project.disciplines).toContain(filter)
    }
  })

  it('numbers the ten projects 01 to 10 in order', () => {
    expect(projects.map((project) => project.number)).toEqual(['01', '02', '03', '04', '05', '06', '07', '08', '09', '10'])
  })
})
