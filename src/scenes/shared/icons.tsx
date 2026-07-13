import type { ReactElement, SVGProps } from 'react'

export type IconComponent = (props: SVGProps<SVGSVGElement>) => ReactElement

const base: SVGProps<SVGSVGElement> = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

/** Terminal-Icon — Claude Code (DESIGN.md Szene 3). */
export function IconTerminal(props: SVGProps<SVGSVGElement>): ReactElement {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M7 9l3 3-3 3" />
      <path d="M13 15h4" />
    </svg>
  )
}

/** Agent-Icon — KI-Agenten. */
export function IconAgent(props: SVGProps<SVGSVGElement>): ReactElement {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="8" r="3" />
      <path d="M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7" />
      <circle cx="12" cy="8" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  )
}

/** Globus-Icon — Websites. */
export function IconGlobe(props: SVGProps<SVGSVGElement>): ReactElement {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.7 2.5 4 5.6 4 9s-1.3 6.5-4 9c-2.7-2.5-4-5.6-4-9s1.3-6.5 4-9z" />
    </svg>
  )
}

/** Geräte-Icon — Apps. */
export function IconDevice(props: SVGProps<SVGSVGElement>): ReactElement {
  return (
    <svg {...base} {...props}>
      <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
      <path d="M11 18h2" />
    </svg>
  )
}

/** Pipeline-Icon — Automatisierungs-Pipelines. */
export function IconPipeline(props: SVGProps<SVGSVGElement>): ReactElement {
  return (
    <svg {...base} {...props}>
      <circle cx="5" cy="7" r="2" />
      <circle cx="19" cy="17" r="2" />
      <path d="M7 7h6a4 4 0 0 1 4 4v0a4 4 0 0 0 4 4h-2" />
    </svg>
  )
}
