import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { App } from '../../src/App.tsx'

describe('home page', () => {
  it('exposes the headline as one accessible sentence', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: 'Designing interfaces. Engineering solutions.' })).toBeTruthy()
  })

  it('switches to Spanish without reloading and remembers the choice', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getAllByRole('button', { name: 'Spanish' })[0])

    expect(window.location.pathname).toBe('/es/')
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

  it('labels placeholders instead of inventing contact or education details', () => {
    render(<App />)
    const contact = within(document.getElementById('contact') as HTMLElement)
    expect(contact.getAllByText('To be added')).toHaveLength(2)
    expect(contact.getByRole('link', { name: /github\.com\/Nastiano/ })).toBeTruthy()

    const about = within(document.getElementById('about') as HTMLElement)
    expect(about.getByText('Graduated')).toBeTruthy()
    expect(about.getAllByText('To be added')).toHaveLength(2)
  })

  it('keeps the contact form disabled, with the reason, until an address exists', () => {
    render(<App />)
    expect(screen.getByText('The form opens your email app once an address is added to the site.')).toBeTruthy()
    // Disabled through its <fieldset>, so the whole form is inert.
    expect(screen.getByRole('button', { name: 'Write the email' }).matches(':disabled')).toBe(true)
    expect(screen.getByLabelText('Name').matches(':disabled')).toBe(true)
  })

  it('renders every home section in order', () => {
    render(<App />)
    const ids = [...document.querySelectorAll('main > section[id]')].map((section) => section.id)
    expect(ids).toEqual(['work', 'about', 'toolkit', 'process', 'beyond', 'contact'])
    expect(screen.getByRole('heading', { level: 2, name: 'Development process' })).toBeTruthy()
    expect(screen.getAllByText('Placeholder until a real image is added')).toHaveLength(4)
  })
})
