import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ContactForm } from '../../src/components/Contact/ContactForm.tsx'
import { I18nProvider } from '../../src/i18n/I18nProvider.tsx'
import { openMailto } from '../../src/lib/mailto.ts'
import { RouterProvider } from '../../src/router/RouterProvider.tsx'

vi.mock('../../src/lib/mailto.ts', () => ({ openMailto: vi.fn() }))

function renderForm(to: string | null) {
  return render(
    <RouterProvider>
      <I18nProvider>
        <ContactForm to={to} />
      </I18nProvider>
    </RouterProvider>,
  )
}

describe('contact form', () => {
  beforeEach(() => vi.mocked(openMailto).mockClear())

  it('marks every missing field, focuses the first one and sends nothing', async () => {
    const user = userEvent.setup()
    renderForm('hello@example.com')
    await user.click(screen.getByRole('button', { name: 'Write the email' }))

    const name = screen.getByLabelText('Name')
    expect(document.activeElement).toBe(name)
    expect(name.getAttribute('aria-invalid')).toBe('true')
    expect(screen.getByText('Enter your name.')).toBeTruthy()
    expect(screen.getByText('Enter your email address.')).toBeTruthy()
    expect(screen.getByText('Write a message.')).toBeTruthy()
    expect(screen.getByText('Check the fields marked below.')).toBeTruthy()
    expect(openMailto).not.toHaveBeenCalled()
  })

  it('explains how to fix an invalid email and clears errors as they are fixed', async () => {
    const user = userEvent.setup()
    renderForm('hello@example.com')
    await user.type(screen.getByLabelText('Name'), 'Ada')
    await user.type(screen.getByLabelText('Your email'), 'ada@example')
    await user.type(screen.getByLabelText('Message'), 'Too short')
    await user.click(screen.getByRole('button', { name: 'Write the email' }))

    expect(screen.getByText('Enter an email address like name@example.com.')).toBeTruthy()
    expect(screen.getByText('Write at least 20 characters.')).toBeTruthy()
    expect(document.activeElement).toBe(screen.getByLabelText('Your email'))

    await user.type(screen.getByLabelText('Your email'), '.com')
    expect(screen.queryByText('Enter an email address like name@example.com.')).toBeNull()
  })

  it('hands a valid message to the email app with subject and reply address', async () => {
    const user = userEvent.setup()
    renderForm('hello@example.com')
    await user.type(screen.getByLabelText('Name'), 'Ada Lovelace')
    await user.type(screen.getByLabelText('Your email'), 'ada@example.com')
    await user.type(screen.getByLabelText('Message'), 'I would like to talk about a project.')
    await user.click(screen.getByRole('button', { name: 'Write the email' }))

    expect(openMailto).toHaveBeenCalledTimes(1)
    const url = vi.mocked(openMailto).mock.calls[0][0]
    expect(url.startsWith('mailto:hello@example.com?subject=Portfolio%20contact%20from%20Ada%20Lovelace&body=')).toBe(true)
    expect(decodeURIComponent(url.split('&body=')[1])).toBe(
      'I would like to talk about a project.\n\nAda Lovelace <ada@example.com>',
    )
    expect(screen.getByText(/Your email app should open now/)).toBeTruthy()
    expect(screen.getByText(/write to hello@example\.com/)).toBeTruthy()
  })

  it('is disabled, with the reason shown, when the site has no address', async () => {
    const user = userEvent.setup()
    renderForm(null)
    expect(screen.getByText('The form opens your email app once an address is added to the site.')).toBeTruthy()
    const submit = screen.getByRole('button', { name: 'Write the email' })
    expect(submit.matches(':disabled')).toBe(true)
    await user.click(submit)
    expect(openMailto).not.toHaveBeenCalled()
  })
})
