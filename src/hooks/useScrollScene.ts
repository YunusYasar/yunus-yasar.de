import type { RefObject } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/gsap'
import { useReducedMotion } from './useReducedMotion'

type TimelineFactory = (timeline: gsap.core.Timeline) => void

interface UseScrollSceneOptions {
  /** ScrollTrigger `end`, z.B. '+=200%'. */
  end?: string | number
  /** Zusätzliche Dependencies für useGSAP. */
  deps?: unknown[]
}

/**
 * Erzeugt eine gepinnte, gescrubbte ScrollTrigger-Timeline für eine Szene.
 * DESIGN.md #4: „Scroll = Timeline." Jede Szene ist gepinnt, Fortschritt
 * steuert die interne Choreografie, alles ist umkehrbar (scrub).
 *
 * Bei prefers-reduced-motion wird kein Pin/Scrub erzeugt — Inhalte bleiben
 * statisch gestapelt (Fades only, DESIGN.md #4).
 */
export function useScrollScene(
  ref: RefObject<HTMLElement | null>,
  buildTimeline: TimelineFactory,
  { end = '+=200%', deps = [] }: UseScrollSceneOptions = {},
) {
  const prefersReducedMotion = useReducedMotion()

  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion) return

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: ref.current,
          pin: true,
          scrub: 1,
          start: 'top top',
          end,
        },
      })

      buildTimeline(timeline)
    },
    { scope: ref, dependencies: [prefersReducedMotion, end, ...deps] },
  )
}
