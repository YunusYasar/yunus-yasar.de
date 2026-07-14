import { useRef } from 'react'
import { gsap } from '../lib/gsap'
import { useScrollScene } from '../hooks/useScrollScene'
import { useReducedMotion } from '../hooks/useReducedMotion'
import {
  IconAgent,
  IconDevice,
  IconGlobe,
  IconPipeline,
  IconTerminal,
  type IconComponent,
} from './shared/icons'

interface StackCard {
  kicker: string
  title: string
  body: string
  Icon: IconComponent
  /** Individuelle Higgsfield-Textur pro Karte (einheitlicher Stil, eigenes Motiv). */
  bg: string
}

const CARDS: StackCard[] = [
  {
    kicker: 'Werkzeug 01',
    title: 'Claude Code',
    body: 'KI-gestützte Entwicklung direkt im Terminal. Mein wichtigstes Werkzeug.',
    Icon: IconTerminal,
    bg: '/assets/card-terminal.webp',
  },
  {
    kicker: 'Werkzeug 02',
    title: 'KI-Agenten',
    body: 'Autonome Helfer, die Aufgaben nicht nur anfangen, sondern zu Ende denken.',
    Icon: IconAgent,
    bg: '/assets/card-agents.webp',
  },
  {
    kicker: 'Werkzeug 03',
    title: 'Websites',
    body: 'Schnelle, präzise Web-Erlebnisse. Von der Idee bis zum Deploy.',
    Icon: IconGlobe,
    bg: '/assets/card-web.webp',
  },
  {
    kicker: 'Werkzeug 04',
    title: 'Apps',
    body: 'Vom Prototyp zum Produkt. Mobile-first, ohne Umwege.',
    Icon: IconDevice,
    bg: '/assets/card-apps.webp',
  },
  {
    kicker: 'Werkzeug 05',
    title: 'Automatisierungs-Pipelines',
    body: 'Daten fließen, Posts erscheinen, Systeme arbeiten — während du schläfst.',
    Icon: IconPipeline,
    bg: '/assets/card-pipeline.webp',
  },
]

/**
 * Szene 3 — Der Stack (DESIGN.md #5)
 * Horizontales Förderband aus fünf Werkzeug-Karten. Karten leuchten
 * sequenziell auf, wenn sie beim Scrollen die Bildmitte passieren.
 */
export function Scene03Stack() {
  const sectionRef = useRef<HTMLElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<Array<HTMLDivElement | null>>([])

  const prefersReducedMotion = useReducedMotion()

  useScrollScene(
    sectionRef,
    (tl) => {
      const total = 10
      const cards = cardRefs.current.filter((el): el is HTMLDivElement => el !== null)

      gsap.set(headlineRef.current, { opacity: 0, y: 24 })
      gsap.set(trackRef.current, { xPercent: 100 })
      gsap.set(cards, {
        boxShadow: '0 0 0px 0px rgba(0,229,160,0)',
        borderColor: 'rgba(0,229,160,0.2)',
      })

      tl.to(headlineRef.current, { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, 0.1)
        .to(trackRef.current, { xPercent: -100, duration: total, ease: 'none' }, 0)

      cards.forEach((card, index) => {
        const center = (total * (index + 0.5)) / cards.length
        const half = (total / cards.length) * 0.32

        tl.to(
          card,
          {
            boxShadow: '0 0 60px 8px var(--color-glow-mint)',
            borderColor: 'rgba(0,229,160,0.9)',
            duration: half,
            ease: 'power1.inOut',
          },
          center - half,
        ).to(
          card,
          {
            boxShadow: '0 0 0px 0px rgba(0,229,160,0)',
            borderColor: 'rgba(0,229,160,0.2)',
            duration: half,
            ease: 'power1.inOut',
          },
          center,
        )
      })
    },
    { end: '+=350%' },
  )

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-ink"
    >
      <img
        src="/assets/bg-dataflow.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover opacity-25"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 lg:px-16">
        <h2
          ref={headlineRef}
          className="font-display text-4xl text-cream sm:text-5xl lg:text-6xl"
        >
          Was ich baue.
        </h2>
      </div>

      <div
        className={`relative z-10 mt-14 w-full ${prefersReducedMotion ? 'overflow-x-auto' : 'overflow-hidden'}`}
      >
        <div ref={trackRef} className="flex w-max gap-8 px-6 sm:px-10">
          {CARDS.map((card, index) => (
            <div
              key={card.title}
              ref={(el) => {
                cardRefs.current[index] = el
              }}
              data-cursor="hover"
              className="relative flex aspect-[3/4] w-[320px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-mint/20 bg-cover bg-center p-6"
              style={{ backgroundImage: `url('${card.bg}')` }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                  {card.kicker}
                </span>
                <card.Icon className="h-6 w-6 text-mint" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-cream">{card.title}</h3>
                <p className="mt-2 text-sm text-muted">{card.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Scene03Stack
