import { useEffect, useRef, useState } from 'react'
import { gsap } from '../lib/gsap'

/**
 * Kleiner Mint-Punkt + nachlaufender Ring (DESIGN.md #4).
 * Wächst über Elementen mit `data-cursor="hover"`.
 * Deaktiviert auf Touch-Geräten (kein feiner Zeigemechanismus).
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const fine = window.matchMedia('(pointer: fine)')
    setEnabled(fine.matches)

    const handleChange = (event: MediaQueryListEvent) => setEnabled(event.matches)
    if (fine.addEventListener) {
      fine.addEventListener('change', handleChange)
      return () => fine.removeEventListener('change', handleChange)
    }
    fine.addListener(handleChange)
    return () => fine.removeListener(handleChange)
  }, [])

  useEffect(() => {
    if (!enabled) return

    const dotTo = gsap.quickTo(dotRef.current, 'x', { duration: 0.1, ease: 'power3.out' })
    const dotToY = gsap.quickTo(dotRef.current, 'y', { duration: 0.1, ease: 'power3.out' })
    const ringTo = gsap.quickTo(ringRef.current, 'x', { duration: 0.35, ease: 'power3.out' })
    const ringToY = gsap.quickTo(ringRef.current, 'y', { duration: 0.35, ease: 'power3.out' })

    const handleMove = (event: PointerEvent) => {
      dotTo(event.clientX)
      dotToY(event.clientY)
      ringTo(event.clientX)
      ringToY(event.clientY)
    }

    const handleOver = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null
      setHovering(Boolean(target?.closest('[data-cursor="hover"]')))
    }

    window.addEventListener('pointermove', handleMove)
    window.addEventListener('pointerover', handleOver)

    return () => {
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerover', handleOver)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-50 -ml-1 -mt-1 h-2 w-2 rounded-full bg-mint mix-blend-difference"
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-50 rounded-full border border-mint transition-[width,height,margin] duration-200 ease-out mix-blend-difference"
        style={
          hovering
            ? { width: 56, height: 56, marginLeft: -28, marginTop: -28 }
            : { width: 32, height: 32, marginLeft: -16, marginTop: -16 }
        }
        aria-hidden="true"
      />
    </>
  )
}

export default CustomCursor
