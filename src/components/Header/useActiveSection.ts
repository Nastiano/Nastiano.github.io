import { useEffect, useState } from 'react'

/**
 * The id of the section that currently crosses a reading line near the top of the viewport, or null while
 * the visitor is above the first section or the sections are not on the page (case studies, 404).
 */
export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null)
  const key = ids.join('|')

  useEffect(() => {
    const sections = key
      .split('|')
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null)
    if (sections.length === 0) return

    const update = () => {
      const line = window.innerHeight * 0.35
      let current: string | null = null
      for (const section of sections) {
        const box = section.getBoundingClientRect()
        if (box.top <= line && box.bottom > line) current = section.id
      }
      // At the very bottom the last section is current even when it is too short to cross the line.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = sections[sections.length - 1].id
      setActive(current)
    }
    let frame = 0
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(() => ((frame = 0), update()))
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [key])

  return active
}
