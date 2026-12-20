import { describe, expect, it } from 'vitest'
import { RATIOS, desktopSpans, tabletSpans } from '../../src/components/Work/layout.ts'
import { FILTERS, countByFilter, filterProjects, projects } from '../../src/data/projects.ts'

describe('grid rhythm', () => {
  it('lays out all fifteen projects as five rows of three equal cards', () => {
    expect(desktopSpans(15)).toEqual(Array(15).fill(4))
    expect(tabletSpans(15)).toEqual(Array(15).fill(3))
  })

  it('keeps the card width when the last row is not full', () => {
    expect(desktopSpans(7)).toEqual(Array(7).fill(4))
    expect(desktopSpans(1)).toEqual([4])
  })

  it('never overfills a row for any filter result', () => {
    for (let count = 1; count <= 15; count++) {
      for (const [spans, columns] of [[desktopSpans(count), 12], [tabletSpans(count), 6]] as const) {
        expect(spans).toHaveLength(count)
        let sum = 0
        for (const span of spans) {
          sum += span
          if (sum === columns) sum = 0
          expect(sum).toBeLessThan(columns)
        }
      }
    }
  })

  it('has an aspect ratio for every span it uses', () => {
    for (let count = 1; count <= 15; count++) {
      for (const span of [...desktopSpans(count), ...tabletSpans(count)]) expect(RATIOS[span]).toBeTruthy()
    }
  })
})

describe('project filters', () => {
  it('counts each discipline', () => {
    expect(countByFilter(projects)).toEqual({ all: 15, frontend: 5, backend: 5, 'full-stack': 9, 'ui-ux': 4 })
  })

  it('returns only projects tagged with the chosen discipline', () => {
    for (const filter of FILTERS.filter((value) => value !== 'all')) {
      for (const project of filterProjects(projects, filter)) expect(project.disciplines).toContain(filter)
    }
  })

  it('numbers the fifteen projects 01 to 15 in order', () => {
    expect(projects.map((project) => project.number)).toEqual(['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14', '15'])
  })
})
