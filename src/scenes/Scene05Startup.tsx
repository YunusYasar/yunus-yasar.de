/**
 * Szene 5 — Das Startup (DESIGN.md #5)
 * Eigener, hervorgehobener Bereich für Social Media Assistant
 * (www.social-media-assistant.de). Hero (Label/Headline/Subline) blendet ein,
 * 3 Feature-Zeilen erscheinen gestaffelt synchron zu einem gescrubbt
 * gezeichneten Workflow-SVG (Foto → KI → Instagram/Facebook), CTA führt zum
 * Produkt.
 */
import { useRef } from 'react'
import { gsap } from '../lib/gsap'
import { useScrollScene } from '../hooks/useScrollScene'

const FEATURES = [
  { number: '01', text: 'Content-Erstellung mit KI, im Stil des Betriebs' },
  { number: '02', text: 'Automatische Planung & Veröffentlichung' },
  { number: '03', text: 'Freigabe in Sekunden, direkt per WhatsApp' },
]

const NODES = [
  { label: 'Foto', x: 60, y: 100 },
  { label: 'KI', x: 200, y: 55 },
  { label: 'Instagram/Facebook', x: 340, y: 100 },
]

export function Scene05Startup() {
  const sectionRef = useRef<HTMLElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const featureRefs = useRef<(HTMLDivElement | null)[]>([])
  const nodeRefs = useRef<(SVGGElement | null)[]>([])
  const pathRefs = useRef<(SVGPathElement | null)[]>([])

  useScrollScene(
    sectionRef,
    (timeline) => {
      const features = featureRefs.current.filter((el): el is HTMLDivElement => el !== null)
      const nodes = nodeRefs.current.filter((el): el is SVGGElement => el !== null)
      const paths = pathRefs.current.filter((el): el is SVGPathElement => el !== null)
      if (!heroRef.current || features.length !== FEATURES.length || nodes.length !== NODES.length || paths.length !== 2) {
        return
      }

      gsap.set(heroRef.current, { autoAlpha: 0, y: 24 })
      gsap.set(features, { autoAlpha: 0, y: 24 })
      gsap.set(nodes, { autoAlpha: 0, scale: 0.8, transformOrigin: 'center center' })

      paths.forEach((path) => {
        const length = path.getTotalLength()
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length })
      })

      timeline
        .to(heroRef.current, { autoAlpha: 1, y: 0, duration: 1 }, 0)
        .to(nodes[0], { autoAlpha: 1, scale: 1, duration: 0.6 }, 0.4)
        .to(paths[0], { strokeDashoffset: 0, duration: 1 }, 0.8)
        .to(nodes[1], { autoAlpha: 1, scale: 1, duration: 0.6 }, 1.6)
        .to(features[0], { autoAlpha: 1, y: 0, duration: 0.8 }, 1.6)
        .to(paths[1], { strokeDashoffset: 0, duration: 1 }, 2.0)
        .to(nodes[2], { autoAlpha: 1, scale: 1, duration: 0.6 }, 2.8)
        .to(features[1], { autoAlpha: 1, y: 0, duration: 0.8 }, 2.8)
        .to(features[2], { autoAlpha: 1, y: 0, duration: 0.8 }, 3.4)
    },
    { end: '+=250%' },
  )

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-ink px-6 py-24 lg:px-16"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(124,92,255,0.22),_transparent_60%)]" />

      <div className="relative mx-auto grid w-full max-w-6xl gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div ref={heroRef} className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              Szene 05 — Das Startup
            </span>
            <h2 className="font-display text-4xl text-cream sm:text-5xl lg:text-6xl">
              Social Media Assistant.
            </h2>
            <p className="max-w-xl text-base text-muted sm:text-lg">
              Mein Startup: KI-Agenten übernehmen Social Media für lokale Betriebe — Posts, Reels
              und Karussells, erstellt, geplant und veröffentlicht. Freigabe per WhatsApp.
            </p>
          </div>

          <div className="flex flex-col gap-5">
            {FEATURES.map((feature, i) => (
              <div
                key={feature.number}
                ref={(el) => {
                  featureRefs.current[i] = el
                }}
                className="flex items-baseline gap-4"
              >
                <span className="font-mono text-sm text-mint">{feature.number} —</span>
                <span className="text-base text-cream sm:text-lg">{feature.text}</span>
              </div>
            ))}
          </div>

          <a
            href="https://www.social-media-assistant.de"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hover"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-mint px-8 py-4 font-mono text-sm uppercase tracking-[0.1em] text-ink shadow-[0_0_50px_10px_var(--color-glow-mint)] transition-transform hover:scale-105"
          >
            social-media-assistant.de besuchen →
          </a>
        </div>

        <svg
          viewBox="0 0 400 200"
          className="mx-auto w-full max-w-md"
          role="img"
          aria-label="Workflow: Foto wird von KI verarbeitet und auf Instagram und Facebook veröffentlicht"
        >
          <path
            ref={(el) => {
              pathRefs.current[0] = el
            }}
            d={`M ${NODES[0].x + 30} ${NODES[0].y} C ${NODES[0].x + 80} ${NODES[1].y}, ${NODES[1].x - 80} ${NODES[1].y}, ${NODES[1].x - 30} ${NODES[1].y}`}
            fill="none"
            stroke="var(--color-mint)"
            strokeWidth={2}
          />
          <path
            ref={(el) => {
              pathRefs.current[1] = el
            }}
            d={`M ${NODES[1].x + 30} ${NODES[1].y} C ${NODES[1].x + 80} ${NODES[2].y}, ${NODES[2].x - 80} ${NODES[2].y}, ${NODES[2].x - 30} ${NODES[2].y}`}
            fill="none"
            stroke="var(--color-violet)"
            strokeWidth={2}
          />
          {NODES.map((node, i) => (
            <g
              key={node.label}
              ref={(el) => {
                nodeRefs.current[i] = el
              }}
            >
              <circle
                cx={node.x}
                cy={node.y}
                r={30}
                fill="var(--color-ink-2)"
                stroke="var(--color-mint)"
                strokeWidth={1.5}
              />
              <text
                x={node.x}
                y={node.y + 50}
                textAnchor="middle"
                className="font-mono text-[11px] uppercase tracking-[0.1em]"
                fill="var(--color-cream)"
              >
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </section>
  )
}

export default Scene05Startup
