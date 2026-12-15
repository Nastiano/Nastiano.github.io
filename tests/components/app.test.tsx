import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { App } from '../../src/App.tsx'

describe('portfolio prototype', () => {
  it('exposes the headline as one accessible sentence', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: 'Designing interfaces. Engineering solutions.' })).toBeTruthy()
  })

  it('switches to Spanish without reloading and remembers the choice', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getAllByRole('button', { name: 'Spanish' })[0])

    expect(document.documentElement.lang).toBe('es')
    expect(localStorage.getItem('ih.lang')).toBe('es')
    expect(document.title).toBe('Ignacio Hormazabal — Desarrollador de software')
    expect(screen.getByRole('heading', { level: 1, name: 'Diseño interfaces. Desarrollo soluciones.' })).toBeTruthy()
    expect(screen.getAllByRole('link', { name: 'Trabajo' }).length).toBeGreaterThan(0)
    expect(screen.queryByText('Selected work / 2026')).toBeNull()
  })

  it('filters projects and announces how many are shown', async () => {
    const user = userEvent.setup()
    render(<App />)
    expect(screen.getAllByRole('article')).toHaveLength(10)

    const backend = screen.getByRole('button', { name: /^Backend/ })
    await user.click(backend)

    expect(backend.getAttribute('aria-pressed')).toBe('true')
    expect(screen.getAllByRole('article')).toHaveLength(3)
    expect(screen.getByText('Showing 3 of 10 projects')).toBeTruthy()
    expect(screen.getByRole('heading', { level: 3, name: /Endpoint/ })).toBeTruthy()
  })

  it('switches theme and stores the explicit choice', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getAllByRole('button', { name: 'Switch to dark theme' })[0])

    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(localStorage.getItem('ih.theme')).toBe('dark')
  })

  it('reveals component specs in Inspect mode, also from the keyboard', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getAllByRole('button', { name: 'Inspect' })[0])

    expect(document.documentElement.dataset.inspect).toBe('on')
    expect(screen.getAllByText('<ProjectCard />')).toHaveLength(10)

    await user.keyboard('i')
    expect(document.documentElement.dataset.inspect).toBe('off')
    expect(screen.queryByText('<ProjectCard />')).toBeNull()
  })

  it('labels placeholders instead of inventing contact details', () => {
    render(<App />)
    expect(screen.getAllByText('To be added')).toHaveLength(2)
    expect(screen.getByRole('link', { name: /github\.com\/Nastiano/ })).toBeTruthy()
  })
})
