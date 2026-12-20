import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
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
    expect(screen.getByRole('heading', { level: 2, name: 'Proyectos Seleccionados' })).toBeTruthy()
    expect(screen.getAllByRole('link', { name: /^Ir a la demo/ })).toHaveLength(15)
  })

  it('links every card to its own live demo and repository, with a real screenshot', () => {
    render(<App />)
    const repos = ['taskflow-mvp', 'stockroom-mvp', 'leadspace-mvp', 'slot-booking-mvp', 'ledger-finance-mvp', 'forma-design-system', 'objects-ecommerce-mvp', 'resolve-support-mvp', 'endpoint-api-explorer', 'pulse-analytics-mvp', 'statusly-api-monitor', 'focus-productivity-timer', 'jsonlab-developer-toolkit', 'splitmini-expense-splitter', 'linkly-url-shortener']
    const cards = screen.getAllByRole('article')
    expect(cards).toHaveLength(15)
    cards.forEach((card, i) => {
      const demo = within(card).getByRole('link', { name: /^Go to demo/ })
      expect(demo.getAttribute('href')).toBe(`https://nastiano.github.io/${repos[i]}/`)
      expect(demo.getAttribute('target')).toBe('_blank')
      expect(within(card).getByRole('link', { name: /^View source/ }).getAttribute('href')).toBe(`https://github.com/Nastiano/${repos[i]}`)
      const img = within(card).getByRole('img')
      expect(img.getAttribute('alt')).toMatch(/^Screenshot of the .+ demo$/)
      expect(img.getAttribute('src')).toMatch(/\/images\/projects\/[a-z]+-preview\.webp$/)
    })
  })

  it('filters projects and announces how many are shown', async () => {
    const user = userEvent.setup()
    render(<App />)
    expect(screen.getAllByRole('article')).toHaveLength(15)

    const backend = screen.getByRole('button', { name: /^Backend/ })
    await user.click(backend)

    expect(backend.getAttribute('aria-pressed')).toBe('true')
    expect(screen.getAllByRole('article')).toHaveLength(5)
    expect(screen.getByText('Showing 5 of 15 projects')).toBeTruthy()
    expect(screen.getByRole('heading', { level: 3, name: /Endpoint/ })).toBeTruthy()
  })

  it('switches theme and stores the explicit choice', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getAllByRole('button', { name: 'Switch to dark theme' })[0])

    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(localStorage.getItem('ih.theme')).toBe('dark')
  })

  it('has no Inspect control and ignores the old I shortcut', async () => {
    const user = userEvent.setup()
    render(<App />)
    expect(screen.queryByRole('button', { name: /inspect/i })).toBeNull()
    await user.keyboard('i')
    expect(document.documentElement.dataset.inspect).toBeUndefined()
  })

  it('shows the contact details provided and the education details', () => {
    render(<App />)
    const contact = within(document.getElementById('contact') as HTMLElement)
    expect(contact.queryByText('To be added')).toBeNull()
    expect(contact.getByRole('link', { name: /^Go to GitHub/ }).getAttribute('href')).toBe('https://github.com/Nastiano')
    // The address is never printed on the page: accounts are reached through buttons only.
    expect(contact.queryByText(/ignacio\.hormazaval@usm\.cl/)).toBeNull()
    expect(contact.queryByRole('link', { name: /usm\.cl/ })).toBeNull()
    expect(contact.getByRole('link', { name: /^Go to LinkedIn/ }).getAttribute('href')).toBe(
      'https://www.linkedin.com/in/ignacio-hormazabal-9048b9282',
    )

    const about = within(document.getElementById('about') as HTMLElement)
    expect(about.getByText('Ingeniería en Informática')).toBeTruthy()
    expect(about.getByText('Computer Engineering / Informatics Engineering')).toBeTruthy()
    expect(about.getByText('Universidad Técnica Federico Santa María')).toBeTruthy()
    expect(about.getByText('2026')).toBeTruthy()
    expect(about.queryByText('To be added')).toBeNull()
    expect(document.body.textContent).not.toMatch(/Computer Science|student|master|certified/i)
  })

  it('enables the contact form now that the site has an address', () => {
    render(<App />)
    expect(screen.queryByText('The form opens your email app once an address is added to the site.')).toBeNull()
    expect(screen.getByRole('button', { name: 'Write the email' }).matches(':disabled')).toBe(false)
    expect(screen.getByLabelText('Name').matches(':disabled')).toBe(false)
  })

  it('renders every home section in order', () => {
    render(<App />)
    const ids = [...document.querySelectorAll('main > section[id]')].map((section) => section.id)
    expect(ids).toEqual(['work', 'about', 'toolkit', 'process', 'beyond', 'contact'])
    expect(screen.getByRole('heading', { level: 2, name: 'Development process' })).toBeTruthy()
    expect(screen.queryByText(/Placeholder until a real image/)).toBeNull()
  })

  it('scrolls to the top when the name is pressed on the home page, and offers a back-to-top button', async () => {
    const user = userEvent.setup()
    const scrollTo = vi.fn()
    window.scrollTo = scrollTo as unknown as typeof window.scrollTo
    render(<App />)
    await user.click(screen.getAllByRole('link', { name: /home|inicio/i })[0])
    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ top: 0 }))
    expect(window.location.pathname).toBe('/')
    expect(document.querySelector('button[data-visible]')).not.toBeNull()
  })
})
