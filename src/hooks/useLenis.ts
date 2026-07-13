import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { useReducedMotion } from './useReducedMotion'

/** Aktive Lenis-Instanz für programmatisches Scrollen (z.B. Header-Buttons). */
let activeLenis: Lenis | null = null

export function getLenis(): Lenis | null {
  return activeLenis
}

/**
 * Initialisiert Lenis für sanftes Scrollen und koppelt es an den GSAP-Ticker,
 * damit ScrollTrigger auf jeden Lenis-Frame reagiert (DESIGN.md #4, #7).
 * Wird einmal zentral (z.B. in App) aufgerufen.
 */
export function useLenis() {
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion) return

    const lenis = new Lenis({
      lerp: 0.1,
    })
    activeLenis = lenis

    lenis.on('scroll', ScrollTrigger.update)

    const onTick = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(onTick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(onTick)
      lenis.destroy()
      activeLenis = null
    }
  }, [prefersReducedMotion])
}
