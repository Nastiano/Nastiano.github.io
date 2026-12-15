import { render, screen, within, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { App } from '../../src/App.tsx'

const at = (path: string) => window.history.replaceState(null, '', path)
const canonical = () => document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.getAttribute('href')

describe('routing', () => {
  it('opens a case study from its card without reloading, then pages through projects', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('link', { name: 'Taskflow' }))

    expect(window.location.pathname).toBe('/work/taskflow/')
    expect(screen.getByRole('heading', { level: 1, name: 'Taskflow' })).toBeTruthy()
    expect(document.title).toBe('Taskflow — Project management | Ignacio Hormazabal')
    expect(canonical()).toBe('https://nastiano.github.io/work/taskflow/')
    expect(screen.getAllByText('Documented when this project is built.').length).toBeGreaterThan(0)

    await user.click(screen.getByRole('link', { name: /Next project/ }))
    expect(window.location.pathname).toBe('/work/stockroom/')
    expect(screen.getByRole('heading', { level: 1, name: 'Stockroom' })).toBeTruthy()
  })

  it('returns to the previous page with the browser back button', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('link', { name: 'Slot' }))
    expect(screen.getByRole('heading', { level: 1, name: 'Slot' })).toBeTruthy()

    window.history.back()
    await waitFor(() => expect(window.location.pathname).toBe('/'))
    expect(screen.getByRole('heading', { level: 1, name: 'Designing interfaces. Engineering solutions.' })).toBeTruthy()
  })

  it('serves a Spanish case study and switches language on the same page', async () => {
    at('/es/work/slot/')
    const user = userEvent.setup()
    render(<App />)
    expect(document.documentElement.lang).toBe('es')
    expect(screen.getByRole('link', { name: /Todo el trabajo/ })).toBeTruthy()
    expect(document.title).toBe('Slot — Sistema de reservas | Ignacio Hormazabal')

    await user.click(screen.getAllByRole('button', { name: 'Inglés' })[0])
    expect(window.location.pathname).toBe('/work/slot/')
    expect(document.documentElement.lang).toBe('en')
    expect(screen.getByRole('link', { name: /All work/ })).toBeTruthy()
  })

  it('shows an honest deployment status and the real demo and source links', () => {
    at('/work/ledger/')
    render(<App />)
    expect(screen.getByText('Deployment status')).toBeTruthy()
    expect(screen.getAllByText('Not applicable').length).toBeGreaterThan(0)
    expect(screen.getAllByText('No backend · data stays in your browser').length).toBeGreaterThan(0)
    const head = within(screen.getByRole('heading', { level: 1 }).closest('header') as HTMLElement)
    expect(head.getByRole('link', { name: /^Go to demo/ }).getAttribute('href')).toBe('https://nastiano.github.io/ledger-finance-mvp/')
    expect(head.getByRole('link', { name: /^View source/ }).getAttribute('href')).toBe('https://github.com/Nastiano/ledger-finance-mvp')
    expect(screen.getByRole('link', { name: /nastiano\.github\.io\/ledger-finance-mvp\// }).getAttribute('href')).toBe('https://nastiano.github.io/ledger-finance-mvp/')
    expect(screen.getByRole('link', { name: /github\.com\/Nastiano\/ledger-finance-mvp/ }).getAttribute('href')).toBe('https://github.com/Nastiano/ledger-finance-mvp')
  })

  it('renders a not-found page that search engines skip', async () => {
    at('/es/no-existe/')
    const user = userEvent.setup()
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: 'Aquí no hay nada.' })).toBeTruthy()
    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex')
    expect(canonical()).toBeUndefined()

    await user.click(screen.getByRole('link', { name: 'Ir a la página de inicio' }))
    expect(window.location.pathname).toBe('/es/')
    expect(document.head.querySelector('meta[name="robots"]')).toBeNull()
  })

  it('links the footer to the brand board', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('link', { name: 'Design spec' }))
    expect(window.location.pathname).toBe('/brand/')
    expect(screen.getByRole('heading', { level: 1, name: /Brand board/ })).toBeTruthy()
  })
})
