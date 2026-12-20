import type { ReactNode } from 'react'

/** Small generic line icons (24px grid). Decorative: the text next to them carries the meaning. */
function Icon({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  )
}

type Props = { className?: string }

export const PinIcon = ({ className }: Props) => (
  <Icon className={className}>
    <path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 0 0-13 0C5.5 15.4 12 21 12 21Z" />
    <circle cx="12" cy="10" r="2.3" />
  </Icon>
)

export const ArrowUpIcon = ({ className }: Props) => (
  <Icon className={className}>
    <path d="M12 19V5M6 11l6-6 6 6" />
  </Icon>
)

export const GlobeIcon = ({ className }: Props) => (
  <Icon className={className}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M3.5 12h17M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5Z" />
  </Icon>
)

export const CubeIcon = ({ className }: Props) => (
  <Icon className={className}>
    <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
    <path d="m4 7.5 8 4.5 8-4.5M12 12v9" />
  </Icon>
)

export const BrushIcon = ({ className }: Props) => (
  <Icon className={className}>
    <path d="M18.5 3.5a2.1 2.1 0 0 1 3 3L12 16l-3-3 9.5-9.5Z" />
    <path d="M9 13c-2.5 0-4 1.6-4 3.5 0 1.2-.7 2.2-1.5 3 3 .8 7-.2 7-3.5" />
  </Icon>
)

export const LayersIcon = ({ className }: Props) => (
  <Icon className={className}>
    <path d="m12 3 9 5-9 5-9-5 9-5Z" />
    <path d="m3 12.5 9 5 9-5M3 16.5l9 5 9-5" />
  </Icon>
)

export const ShieldIcon = ({ className }: Props) => (
  <Icon className={className}>
    <path d="M12 3 5 6v5.5c0 4.3 2.9 7.6 7 9.5 4.1-1.9 7-5.2 7-9.5V6l-7-3Z" />
    <path d="m9 12 2.2 2.2L15.2 10" />
  </Icon>
)

export const LockIcon = ({ className }: Props) => (
  <Icon className={className}>
    <rect x="5" y="10.5" width="14" height="10" rx="2" />
    <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5v2.5" />
  </Icon>
)

export const LayoutIcon = ({ className }: Props) => (
  <Icon className={className}>
    <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
    <path d="M3.5 9.5h17M9.5 9.5v10" />
  </Icon>
)

export const SparkIcon = ({ className }: Props) => (
  <Icon className={className}>
    <path d="M12 3.5 13.9 10l6.6 2-6.6 2L12 20.5 10.1 14 3.5 12l6.6-2L12 3.5Z" />
  </Icon>
)
