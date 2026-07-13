import { useEffect, useRef, useState } from 'react'
import { useScrollScene } from '../hooks/useScrollScene'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { SCATTERED_NODES, targetRingNodes } from './shared6/nodeLayout'

/**
 * Szene 6 — Die Enthüllung (DESIGN.md #5, #6)
 * Wendepunkt: Knoten/Energielinien laufen auf das echte Foto zu, formieren
 * sich zum Lichtkranz. Higgsfield-Video als vollflächiger Hintergrund.
 * Foto: NUR CSS/GSAP animiert (opacity, scale, Glow) — nie generativ verändert.
 */

const RING_TARGETS = targetRingNodes()

export function Scene06Reveal() {
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const darkenRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)
  const introRef = useRef<HTMLParagraphElement>(null)
  const blurRef = useRef<HTMLDivElement>(null)
  const photoWrapRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const orbitRef = useRef<HTMLDivElement>(null)
  const headlineNameRef = useRef<HTMLHeadingElement>(null)
  const lineRefs = useRef<Array<HTMLSpanElement | null>>([])
  const missionRef = useRef<HTMLParagraphElement>(null)
  const circleRefs = useRef<Array<SVGCircleElement | null>>([])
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
      tl.set(labelRef.current, { opacity: 0, y: 12 })
      tl.set(introRef.current, { opacity: 0 })
      tl.set(photoWrapRef.current, { opacity: 0, scale: 0.6 })
      tl.set(blurRef.current, { opacity: 1 })
      tl.set(ringRef.current, { opacity: 0 })
      tl.set(orbitRef.current, { opacity: 0 })
      tl.set(headlineNameRef.current, { opacity: 0, y: 24 })
      tl.set(lines, { opacity: 0, y: 16 })
      tl.set(missionRef.current, { opacity: 0, y: 24 })

      // (1) Mono-Label + Intro-Satz fadet ein und wieder aus
      tl.to(labelRef.current, { opacity: 1, y: 0, duration: 0.6 })
      tl.to(introRef.current, { opacity: 1, duration: 0.6 }, '<0.1')
      tl.to(introRef.current, { opacity: 0, duration: 0.6 }, '+=0.5')
      tl.to(labelRef.current, { opacity: 0, duration: 0.4 }, '<')

      // (2) Knoten + Verbindungslinien laufen zur Bildmitte zusammen (gescrubbt)
      SCATTERED_NODES.forEach((start, i) => {
        const target = RING_TARGETS[i]
        const proxy = { x: start.x, y: start.y }
        const circle = circleRefs.current[i]
        const line = connectorRefs.current[i]

        tl.to(
          proxy,
          {
            x: target.x,
            y: target.y,
            duration: 1.4,
            ease: 'power2.inOut',
            onUpdate: () => {
              circle?.setAttribute('cx', proxy.x.toFixed(2))
              circle?.setAttribute('cy', proxy.y.toFixed(2))
              line?.setAttribute('x1', proxy.x.toFixed(2))
              line?.setAttribute('y1', proxy.y.toFixed(2))
            },
          },
          '<',
        )
      })

      // (3) Foto erscheint: scale 0.6→1, opacity 0→1, Blur-Overlay verliert Opacity
      tl.to(photoWrapRef.current, { opacity: 1, scale: 1, duration: 1.1, ease: 'power2.out' }, '-=0.5')
      tl.to(blurRef.current, { opacity: 0, duration: 1.1 }, '<')

      // (4) Lichtkranz: rotierender Ring + feine Orbits um das Foto
      tl.to(ringRef.current, { opacity: 1, duration: 0.8 }, '-=0.3')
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
            autoPlay
            muted
            loop
            playsInline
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
            strokeWidth={0.25}
            vectorEffect="non-scaling-stroke"
            style={{ stroke: 'var(--color-mint)', opacity: 0.25 }}
          />
        ))}
        {SCATTERED_NODES.map((point, i) => (
          <circle
            key={`node-${i}`}
            ref={(el) => {
              circleRefs.current[i] = el
            }}
            cx={point.x}
            cy={point.y}
            r={1.1}
            style={{ fill: i % 2 === 0 ? 'var(--color-mint)' : 'var(--color-violet)' }}
          />
        ))}
      </svg>

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <span ref={labelRef} className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
          Szene 06 — Die Enthüllung
        </span>
        <p ref={introRef} className="mt-6 max-w-md font-display text-2xl text-cream md:text-3xl">
          Hinter jedem Workflow…
        </p>

        <div className="relative mt-6 flex h-[min(70vw,480px)] w-[min(70vw,480px)] items-center justify-center">
          {/* feine SVG-Orbits: kleine Lichtpunkte, langsam rotierend */}
          <div
            ref={orbitRef}
            className="absolute inset-0 animate-spin opacity-0 [animation-duration:34s]"
            aria-hidden="true"
          >
            <span className="absolute top-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-mint" />
            <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-violet" />
            <span className="absolute top-1/2 left-0 h-1 w-1 -translate-y-1/2 rounded-full bg-mint" />
            <span className="absolute top-1/2 right-0 h-1 w-1 -translate-y-1/2 rounded-full bg-violet" />
          </div>

          {/* rotierender Lichtkranz: conic-gradient, per mask zur Ringform */}
          <div
            ref={ringRef}
            className="absolute h-[min(64vw,440px)] w-[min(64vw,440px)] animate-spin rounded-full opacity-0 [animation-duration:24s]"
            style={{
              background:
                'conic-gradient(from 0deg, var(--color-mint), var(--color-violet), transparent 70%)',
              WebkitMask:
                'radial-gradient(closest-side, transparent 76%, black 78%, black 92%, transparent 94%)',
              mask: 'radial-gradient(closest-side, transparent 76%, black 78%, black 92%, transparent 94%)',
            }}
            aria-hidden="true"
          />

          {/* Das echte Foto — ausschließlich per opacity/scale animiert, kein Filter auf dem Bild */}
          <div
            ref={photoWrapRef}
            className="relative h-[min(60vw,420px)] w-[min(60vw,420px)] overflow-hidden rounded-full shadow-[0_0_60px_var(--color-glow-mint)]"
          >
            <img
              src="/portrait-anzug-studio.jpeg"
              alt="Yunus Yasar"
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
