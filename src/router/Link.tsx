import type { AnchorHTMLAttributes, MouseEvent } from 'react'
import { useRouter } from './context.ts'
import { normalisePath } from './routes.ts'

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string
}

/** An ordinary <a href> that navigates in-app on a plain left click (new tab etc. still work). */
export function Link({ to, onClick, target, children, ...rest }: LinkProps) {
  const { navigate } = useRouter()
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (event.defaultPrevented || event.button !== 0 || target) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const url = new URL(to, window.location.href)
    const samePage = url.origin === window.location.origin && normalisePath(url.pathname) === normalisePath(window.location.pathname)
    if (samePage && url.hash) return
    event.preventDefault()
    navigate(to)
  }
  return (
    <a href={to} target={target} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}
