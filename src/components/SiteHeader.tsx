import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { getLenis } from '../hooks/useLenis'

/**
 * Dezenter fixer Header (DESIGN.md #5, Nachtrag): Monogramm links (→ Anfang),
 * Kontakt-Button rechts (→ Szene 7). Blendet sich erst nach dem Cold Open ein,
 * damit die Erzählung ungestört startet. Dazu eine dünne Mint-Fortschrittslinie
 * am oberen Rand, die den Scroll-Fortschritt der Geschichte zeigt.
 */
export function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null)
  const barRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (barRef.current) {
      gsap.fromTo(
        barRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { start: 0, end: 'max', scrub: true },
        },
      )
    }

    if (headerRef.current) {
      gsap.set(headerRef.current, { autoAlpha: 0, y: -12 })
      ScrollTrigger.create({
        start: () => window.innerHeight * 0.8,
        onEnter: () =>
          gsap.to(headerRef.current, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out' }),
        onLeaveBack: () =>
          gsap.to(headerRef.current, { autoAlpha: 0, y: -12, duration: 0.3, ease: 'power2.in' }),
      })
    }
  })

  const scrollToTop = () => {
    const lenis = getLenis()
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.6 })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const scrollToKontakt = () => {
    const target = document.getElementById('kontakt')
    if (!target) return
    const lenis = getLenis()
    if (lenis) {
      lenis.scrollTo(target, { duration: 2 })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      {/* Scroll-Fortschritt: dünne Mint-Linie, von Anfang an sichtbar */}
      <div className="fixed inset-x-0 top-0 z-40 h-[2px]" aria-hidden="true">
        <div ref={barRef} className="h-full w-full origin-left bg-mint" />
      </div>

      <header
        ref={headerRef}
        className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-4 opacity-0 sm:px-10"
      >
        <button
          type="button"
          onClick={scrollToTop}
          data-cursor="hover"
          aria-label="Zurück zum Anfang"
          className="flex items-center gap-3 transition-opacity hover:opacity-80"
        >
          <img
            src="/logo.svg"
            alt=""
            aria-hidden="true"
            className="h-9 w-9 drop-shadow-[0_0_10px_var(--color-glow-mint)]"
          />
          <span className="hidden font-display text-base font-bold tracking-tight text-cream sm:block">
            Yunus Yasar
          </span>
        </button>

        <button
          type="button"
          onClick={scrollToKontakt}
          data-cursor="hover"
          className="rounded-full border border-mint/40 bg-ink/60 px-5 py-2 font-mono text-xs uppercase tracking-[0.15em] text-mint backdrop-blur-sm transition-colors hover:bg-mint hover:text-ink"
        >
          Kontakt
        </button>
      </header>
    </>
  )
}

export default SiteHeader
