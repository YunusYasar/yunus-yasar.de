import { useEffect, useRef, useState } from 'react'
import { useScrollScene } from '../hooks/useScrollScene'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { SCATTERED_NODES, stardustHalo } from './shared6/nodeLayout'

/**
 * Szene 6 — Die Enthüllung (DESIGN.md #5, #6)
 * Wendepunkt: Knoten/Energielinien laufen auf das echte Foto zu, formieren
 * sich zum Lichtkranz. Higgsfield-Video als vollflächiger Hintergrund.
 * Foto: NUR CSS/GSAP animiert (opacity, scale, Glow) — nie generativ verändert.
 */

const STARDUST = stardustHalo()

export function Scene06Reveal() {
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const darkenRef = useRef<HTMLDivElement>(null)
  const introRef = useRef<HTMLParagraphElement>(null)
  const blurRef = useRef<HTMLDivElement>(null)
  const photoWrapRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const orbitRef = useRef<HTMLDivElement>(null)
  const headlineNameRef = useRef<HTMLHeadingElement>(null)
  const lineRefs = useRef<Array<HTMLSpanElement | null>>([])
  const missionRef = useRef<HTMLParagraphElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const connectorRefs = useRef<Array<SVGLineElement | null>>([])

  const prefersReducedMotion = useReducedMotion()
  const [videoFailed, setVideoFailed] = useState(false)

  const showVideo = !prefersReducedMotion && !videoFailed

  // Performance: Video pausieren, wenn die Szene weit außerhalb des Viewports liegt.
  useEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current
    if (!section || !video || !showVideo) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { rootMargin: '50% 0px' },
    )
    observer.observe(section)

    const handleVisibility = () => {
      if (document.hidden) video.pause()
    }
    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [showVideo])

  useScrollScene(
    sectionRef,
    (tl) => {
      const lines = lineRefs.current.filter((el): el is HTMLSpanElement => el !== null)

      // Initial-Unsichtbarkeit NUR hier (läuft nur, wenn Motion erlaubt ist —
      // ohne JS/Reduced-Motion bleibt alles in seinem sichtbaren Grundzustand).
      tl.set(introRef.current, { opacity: 0 })
      tl.set(photoWrapRef.current, { opacity: 0, scale: 0.6 })
      tl.set(blurRef.current, { opacity: 1 })
      tl.set(ringRef.current, { opacity: 0 })
      tl.set(orbitRef.current, { opacity: 0 })
      tl.set(headlineNameRef.current, { opacity: 0, y: 24 })
      tl.set(lines, { opacity: 0, y: 16 })
      tl.set(missionRef.current, { opacity: 0, y: 24 })

      // (1) Intro-Satz fadet ein und wieder aus
      tl.to(introRef.current, { opacity: 1, duration: 0.6 })
      tl.to(introRef.current, { opacity: 0, duration: 0.6 }, '+=0.5')

      // (2) Energielinien zeichnen sich von außen zur Bildmitte (gescrubbt)
      const energyLines = connectorRefs.current.filter((el): el is SVGLineElement => el !== null)
      tl.set(energyLines, { attr: { 'stroke-dashoffset': 1 } }, 0)
      tl.to(energyLines, {
        attr: { 'stroke-dashoffset': 0 },
        duration: 1.4,
        stagger: 0.06,
        ease: 'power2.inOut',
      })

      // (3) Foto erscheint: scale 0.6→1, opacity 0→1, Blur-Overlay verliert Opacity
      tl.to(photoWrapRef.current, { opacity: 1, scale: 1, duration: 1.1, ease: 'power2.out' }, '-=0.5')
      tl.to(blurRef.current, { opacity: 0, duration: 1.1 }, '<')

      // (4) Lichtkranz: Energielinien lösen sich auf, Sternenstaub + Ring erscheinen
      tl.to(svgRef.current, { opacity: 0, duration: 0.9 }, '-=0.3')
      tl.to(ringRef.current, { opacity: 1, duration: 0.8 }, '<')
      tl.to(orbitRef.current, { opacity: 1, duration: 0.8 }, '<')

      // (5) Headline + Mission-Statement
      tl.to(headlineNameRef.current, { opacity: 1, y: 0, duration: 0.7 }, '+=0.2')
      tl.to(lines, { opacity: 1, y: 0, duration: 0.6, stagger: 0.15 }, '-=0.3')
      tl.to(missionRef.current, { opacity: 1, y: 0, duration: 0.9 }, '+=0.3')

      // (6) Alles beruhigt sich, Übergang zu Szene 7 (Video/BG dunkelt ab)
      tl.to(darkenRef.current, { opacity: 1, duration: 1.2 }, '+=0.4')
    },
    { end: '+=400%' },
  )

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink"
    >
      <div className="absolute inset-0">
        {showVideo ? (
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            muted
            loop
            playsInline
            preload="none"
            onError={() => setVideoFailed(true)}
          >
            <source src="/assets/reveal-loop.webm" type="video/webm" />
            <source src="/assets/reveal-loop.mp4" type="video/mp4" />
          </video>
        ) : (
          <div className="h-full w-full bg-ink" />
        )}
      </div>

      {/* Dunkel-Overlay für Lesbarkeit, immer aktiv, kein JS nötig */}
      <div className="absolute inset-0 bg-ink/60" aria-hidden="true" />
      {/* Übergangs-Abdunklung Richtung Szene 7 — startet unsichtbar (kein JS = kein Verdunkeln) */}
      <div ref={darkenRef} className="absolute inset-0 bg-ink opacity-0" aria-hidden="true" />

      <svg
        ref={svgRef}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {SCATTERED_NODES.map((point, i) => (
          <line
            key={`line-${i}`}
            ref={(el) => {
              connectorRefs.current[i] = el
            }}
            x1={point.x}
            y1={point.y}
            x2={50}
            y2={50}
            pathLength={1}
            strokeDasharray={1}
            strokeWidth={i % 3 === 0 ? 0.5 : 0.25}
            vectorEffect="non-scaling-stroke"
            style={{
              stroke: i % 4 === 2 ? 'var(--color-violet)' : 'var(--color-mint)',
              opacity: 0.3,
            }}
          />
        ))}
      </svg>

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <p ref={introRef} className="max-w-md font-display text-2xl text-cream md:text-3xl">
          Hinter jedem Workflow…
        </p>

        <div className="relative mt-6 flex h-[min(70vw,480px)] w-[min(70vw,480px)] items-center justify-center">
          <style>{`
            @keyframes stardust-twinkle {
              0%, 100% { opacity: 0.2; transform: translate(-50%, -50%) scale(0.75); }
              50% { opacity: 1; transform: translate(-50%, -50%) scale(1.2); }
            }
          `}</style>

          {/* Sternenstaub-Kranz: viele winzige, funkelnde Partikel, langsam rotierend */}
          <div
            ref={orbitRef}
            className="absolute -inset-6 animate-spin opacity-0 [animation-duration:70s] motion-reduce:animate-none sm:-inset-10"
            aria-hidden="true"
          >
            {STARDUST.map((p, i) => (
              <span
                key={i}
                className="absolute rounded-full"
                style={{
                  left: `${p.xPct}%`,
                  top: `${p.yPct}%`,
                  width: p.size,
                  height: p.size,
                  background:
                    p.color === 'violet'
                      ? 'var(--color-violet)'
                      : p.color === 'cream'
                        ? 'var(--color-cream)'
                        : 'var(--color-mint)',
                  boxShadow: `0 0 ${p.size * 3}px ${
                    p.color === 'violet' ? 'var(--color-glow-violet)' : 'var(--color-glow-mint)'
                  }`,
                  opacity: p.baseOpacity,
                  transform: 'translate(-50%, -50%)',
                  animation: prefersReducedMotion
                    ? undefined
                    : `stardust-twinkle ${p.duration}s ease-in-out ${p.delay}s infinite`,
                }}
              />
            ))}
          </div>

          {/* rotierender Lichtkranz: conic-gradient, per mask zur Ringform */}
          <div
            ref={ringRef}
            className="absolute h-[min(64vw,440px)] w-[min(64vw,440px)] animate-spin rounded-full opacity-0 [animation-duration:24s]"
            style={{
              background:
                'conic-gradient(from 0deg, var(--color-mint), var(--color-violet), transparent 70%)',
              WebkitMask:
                'radial-gradient(closest-side, transparent 84%, black 86%, black 91%, transparent 93%)',
              mask: 'radial-gradient(closest-side, transparent 84%, black 86%, black 91%, transparent 93%)',
            }}
            aria-hidden="true"
          />

          {/* Das echte Foto — ausschließlich per opacity/scale animiert, kein Filter auf dem Bild */}
          <div
            ref={photoWrapRef}
            className="relative h-[min(60vw,420px)] w-[min(60vw,420px)] overflow-hidden rounded-full shadow-[0_0_60px_var(--color-glow-mint)]"
          >
            <img
              src="/assets/portrait-reveal.jpg"
              alt="Yunus Yasar"
              width={1000}
              height={1000}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
            {/* Unschärfe-Overlay: startet ohne JS unsichtbar (kein Blur = lesbares Foto) */}
            <div
              ref={blurRef}
              className="absolute inset-0 rounded-full bg-ink-2/70 opacity-0 backdrop-blur-xl"
              aria-hidden="true"
            />
          </div>
        </div>

        <h2 ref={headlineNameRef} className="mt-10 font-display text-4xl text-cream md:text-6xl">
          Yunus Yasar.
        </h2>
        <div className="mt-3 flex flex-col gap-1 font-mono text-sm uppercase tracking-[0.15em] text-muted md:text-base">
          {['Vibe-Coder.', 'Webentwickler.', 'Startup-Gründer.'].map((role, i) => (
            <span
              key={role}
              ref={(el) => {
                lineRefs.current[i] = el
              }}
            >
              {role}
            </span>
          ))}
        </div>
        <p ref={missionRef} className="mt-8 max-w-xl font-display text-2xl text-mint md:text-4xl">
          KI zugänglich machen. Jeder kann bauen.
        </p>
      </div>
    </section>
  )
}

export default Scene06Reveal
