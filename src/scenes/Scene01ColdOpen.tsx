import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { useScrollScene } from '../hooks/useScrollScene'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { TerminalCursor, typeToProgress } from './shared/TerminalText'

const TYPED_LINE = 'Es begann mit einem einzigen Workflow.'

/**
 * Szene 1 — Cold Open (DESIGN.md #5)
 * Komplett dunkel. Ein einzelner Orb (Mint-Knoten) pulsiert unabhängig vom
 * Scroll und folgt träge dem Cursor. Terminal-Typing an den Scroll-Fortschritt
 * gekoppelt: „Es begann mit einem einzigen Workflow.", danach
 * „> automatisierung.init()". Am Szenenende skaliert der Orb leicht hoch,
 * der Scroll-Hint fadet aus.
 */
export function Scene01ColdOpen() {
  const sectionRef = useRef<HTMLElement>(null)
  const orbRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)
  const typedRef = useRef<HTMLSpanElement>(null)
  const initLineRef = useRef<HTMLDivElement>(null)
  const hintRef = useRef<HTMLDivElement>(null)

  const prefersReducedMotion = useReducedMotion()

  useScrollScene(
    sectionRef,
    (tl) => {
      const typing = { progress: 0 }

      gsap.set(labelRef.current, { opacity: 0, y: 12 })
      gsap.set(initLineRef.current, { opacity: 0, y: 8 })
      if (typedRef.current) typedRef.current.textContent = ''

      tl.to(labelRef.current, { opacity: 1, y: 0, duration: 1, ease: 'power2.out' })
        .to(
          typing,
          {
            progress: 1,
            duration: 3,
            ease: 'none',
            onUpdate: () => typeToProgress(typedRef.current, TYPED_LINE, typing.progress),
          },
          '+=0.1',
        )
        .to(initLineRef.current, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '+=0.2')
        .to(orbRef.current, { scale: 1.15, duration: 1.2, ease: 'power2.out' }, '+=0.4')
        .to(hintRef.current, { opacity: 0, duration: 0.6, ease: 'power2.out' }, '<')
    },
    { end: '+=250%' },
  )

  // Träger Cursor-Parallax für den Orb (DESIGN.md #5) — unabhängig von der
  // Scroll-Timeline, nur bei pointer:fine, respektiert reduced-motion.
  useEffect(() => {
    if (prefersReducedMotion) return
    if (typeof window === 'undefined' || !window.matchMedia) return
    if (!window.matchMedia('(pointer: fine)').matches) return

    const orb = orbRef.current
    if (!orb) return

    const moveX = gsap.quickTo(orb, 'x', { duration: 0.8, ease: 'power3.out' })
    const moveY = gsap.quickTo(orb, 'y', { duration: 0.8, ease: 'power3.out' })

    const handlePointerMove = (event: PointerEvent) => {
      const relX = event.clientX / window.innerWidth - 0.5
      const relY = event.clientY / window.innerHeight - 0.5
      moveX(relX * 40)
      moveY(relY * 40)
    }

    window.addEventListener('pointermove', handlePointerMove)
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [prefersReducedMotion])

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink"
    >
      <style>{`
        @keyframes orb-breathe {
          0%, 100% {
            transform: scale(1);
            filter: brightness(1) drop-shadow(0 0 30px var(--color-glow-mint));
          }
          50% {
            transform: scale(1.06);
            filter: brightness(1.2) drop-shadow(0 0 55px var(--color-glow-mint));
          }
        }
      `}</style>

      <img
        src="/assets/bg-nebula.webp"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-40"
      />

      <div ref={orbRef} className="relative z-10 h-[180px] w-[180px]">
        <div
          className="h-full w-full"
          style={prefersReducedMotion ? undefined : { animation: 'orb-breathe 5s ease-in-out infinite' }}
        >
          <img
            src="/assets/orb-avatar.webp"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-contain"
            style={{
              // Radiale Maske statt mix-blend: der Filter des Wrappers isoliert
              // den Blend-Kontext, daher würde screen-Blending hier nicht greifen.
              maskImage: 'radial-gradient(circle, black 52%, transparent 71%)',
              WebkitMaskImage: 'radial-gradient(circle, black 52%, transparent 71%)',
            }}
          />
        </div>
      </div>

      <div className="absolute inset-x-0 top-1/2 z-20 flex -translate-y-1/2 flex-col items-center gap-4 px-6 text-center">
        <span ref={labelRef} className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
          Szene 01 — Der Anfang
        </span>

        <div className="font-mono text-base text-mint sm:text-lg">
          <span>{'> '}</span>
          <span ref={typedRef}>{TYPED_LINE}</span>
          <TerminalCursor />
        </div>

        <div ref={initLineRef} className="font-mono text-sm text-muted">
          {'> automatisierung.init()'}
        </div>
      </div>

      <div
        ref={hintRef}
        className="absolute bottom-10 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted"
      >
        <span>Scroll um zu beginnen</span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          className="animate-bounce text-mint motion-reduce:animate-none"
          aria-hidden="true"
        >
          <path
            d="M2 5L8 11L14 5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </section>
  )
}

export default Scene01ColdOpen
