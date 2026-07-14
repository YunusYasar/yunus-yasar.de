/**
 * Szene 4 — Das Werk / Portfolio (DESIGN.md #5)
 * Gestapelte Deck-Galerie: 8 echte Projekte als Browser-Mockups mit
 * Live-Screenshots. Beim Scrollen schiebt sich die jeweils nächste Karte von
 * unten mit leichter Rotation über die vorige, die vorige dimmt ab. Ein fixer
 * Info-Block (Desktop: links, Mobile: oben) wechselt Titel/URL/Tag per
 * Opacity-Crossfade, ein Mono-Zähler „01 / 08" läuft mit.
 *
 * Ohne JS (prefers-reduced-motion) bleiben Karten und Info-Blöcke im
 * normalen Dokumentenfluss (lesbare, gestapelte Liste) — die Umschaltung auf
 * absolute Positionierung passiert ausschließlich per gsap.set innerhalb der
 * Timeline-Factory, die bei reduced motion nie aufgerufen wird.
 */
import { useRef } from 'react'
import { gsap } from '../lib/gsap'
import { useScrollScene } from '../hooks/useScrollScene'

interface Project {
  title: string
  url: string
  href: string
  tag: string
  img: string
  alt: string
}

const PROJECTS: Project[] = [
  {
    title: 'Social Media Assistant',
    url: 'social-media-assistant.de',
    href: 'https://social-media-assistant.de',
    tag: 'SaaS · KI-Automatisierung',
    img: '/portfolio/sma.webp',
    alt: 'Screenshot der Social Media Assistant Website',
  },
  {
    title: 'MY Sanierung',
    url: 'my-sanierung.de',
    href: 'https://my-sanierung.de',
    tag: 'Handwerk · Website',
    img: '/portfolio/my-sanierung.webp',
    alt: 'Screenshot der MY Sanierung Website',
  },
  {
    title: 'Luxury Taxi Munich',
    url: 'luxury-taxi-munich.com',
    href: 'https://luxury-taxi-munich.com',
    tag: 'Taxi & Mietwagen · Buchung',
    img: '/portfolio/luxury-taxi.webp',
    alt: 'Screenshot der Luxury Taxi Munich Website',
  },
  {
    title: 'Lundh Reinigung',
    url: 'lundh-reinigung.de',
    href: 'https://lundh-reinigung.de',
    tag: 'Gebäudereinigung · Website',
    img: '/portfolio/lundh.webp',
    alt: 'Screenshot der Lundh Reinigung Website',
  },
  {
    title: 'Friseurbedarf Ince',
    url: 'friseurbedarf-ince.de',
    href: 'https://friseurbedarf-ince.de',
    tag: 'Handel · Lieferservice',
    img: '/portfolio/friseurbedarf-ince.webp',
    alt: 'Screenshot der Friseurbedarf Ince Website',
  },
  {
    title: 'Taxi Me & You',
    url: 'taximeandyou.eu',
    href: 'https://taximeandyou.eu',
    tag: 'Taxi & Mietwagen · Buchung',
    img: '/portfolio/taximeandyou.webp',
    alt: 'Screenshot der Taxi Me & You Website',
  },
  {
    title: 'Easy Clean GmbH',
    url: 'easy-clean.de',
    href: 'https://easy-clean.de',
    tag: 'Gebäudereinigung · Website',
    img: '/portfolio/easy-clean.webp',
    alt: 'Screenshot der Easy Clean GmbH Website',
  },
  {
    title: 'AVA Hotels',
    url: 'avahotels.de',
    href: 'https://avahotels.de',
    tag: 'Hotellerie · Website',
    img: '/portfolio/avahotels.webp',
    alt: 'Screenshot der AVA Hotels Website',
  },
]

// Alternierende Rotation ±2–4deg für die jeweils einlaufende Karte.
// Wird zyklisch angewendet, damit ein neues Projekt in PROJECTS nicht stillschweigend
// ohne Rotation einläuft (rotate: undefined).
const ENTRY_ROTATIONS = [3, -3, 4, -2, 3, -4]
const entryRotation = (i: number) => ENTRY_ROTATIONS[(i - 1) % ENTRY_ROTATIONS.length]

// Der Zähler („01 / 08") folgt der Länge von PROJECTS — nie wieder eine hart
// verdrahtete Gesamtzahl, die beim nächsten Projekt falsch wird.
const TOTAL = String(PROJECTS.length).padStart(2, '0')

export function Scene04Portfolio() {
  const sectionRef = useRef<HTMLElement>(null)
  const deckRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const infoRefs = useRef<(HTMLDivElement | null)[]>([])
  const counterRef = useRef<HTMLSpanElement>(null)

  useScrollScene(
    sectionRef,
    (timeline) => {
      const cards = cardRefs.current.filter((el): el is HTMLAnchorElement => el !== null)
      const infos = infoRefs.current.filter((el): el is HTMLDivElement => el !== null)
      if (cards.length !== PROJECTS.length || infos.length !== PROJECTS.length) return

      // Deck-Höhe an der ersten Karte verankern, bevor auf absolute
      // Stapelung umgeschaltet wird — verhindert Kollaps des Containers.
      if (deckRef.current) {
        gsap.set(deckRef.current, { height: cards[0].offsetHeight })
      }

      gsap.set(cards, {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        transformOrigin: 'center center',
        filter: 'brightness(1)',
      })
      // Höhe des Info-Blocks VOR dem absolute-Umschalten reservieren, sonst
      // kollabiert er (mobil) und die Karten überlappen den Text.
      const infoParent = infos[0].parentElement
      const maxInfoHeight = Math.max(...infos.map((el) => el.offsetHeight))
      if (infoParent) gsap.set(infoParent, { height: maxInfoHeight })

      gsap.set(infos, { position: 'absolute', top: 0, left: 0, right: 0 })
      gsap.set(infos, { autoAlpha: 0 })
      gsap.set(infos[0], { autoAlpha: 1 })

      cards.forEach((card, i) => {
        gsap.set(card, { zIndex: i + 1 })
        if (i > 0) {
          gsap.set(card, { yPercent: 130, scale: 0.95, rotate: entryRotation(i) })
        }
      })

      if (counterRef.current) counterRef.current.textContent = `01 / ${TOTAL}`
      let lastIndex = 0

      for (let i = 1; i < PROJECTS.length; i += 1) {
        const start = i - 1
        timeline
          .to(cards[i - 1], { scale: 0.92, yPercent: -6, filter: 'brightness(0.5)', duration: 1 }, start)
          .to(cards[i], { yPercent: 0, scale: 1, rotate: 0, duration: 1 }, start)
          .to(infos[i - 1], { autoAlpha: 0, duration: 0.4 }, start)
          .to(infos[i], { autoAlpha: 1, duration: 0.4 }, start + 0.3)
      }

      timeline.eventCallback('onUpdate', () => {
        const progress = timeline.progress()
        const index = Math.min(PROJECTS.length - 1, Math.floor(progress * PROJECTS.length))
        if (index !== lastIndex) {
          lastIndex = index
          if (counterRef.current) {
            counterRef.current.textContent = `${String(index + 1).padStart(2, '0')} / ${TOTAL}`
          }
        }
      })
    },
    // Scrollstrecke pro Kartenwechsel konstant halten (~83vh), statt einer festen
    // Gesamtlänge: sonst wird jeder Wechsel hektischer, sobald ein Projekt dazukommt.
    { end: `+=${(PROJECTS.length - 1) * 83}%` },
  )

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden bg-ink px-6 py-24 lg:px-16"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 text-center lg:text-left">
        <h2 className="font-display text-4xl text-cream sm:text-5xl lg:text-6xl">
          Projekte.
        </h2>
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-col gap-10 lg:mt-20 lg:flex-row lg:items-center lg:gap-20">
        <div className="relative w-full lg:w-72 lg:shrink-0">
          {PROJECTS.map((project, i) => (
            <div
              key={project.url}
              ref={(el) => {
                infoRefs.current[i] = el
              }}
              className="flex flex-col gap-3 border-b border-white/10 py-6 lg:border-0 lg:py-0"
            >
              <h3 className="font-display text-2xl text-cream sm:text-3xl">{project.title}</h3>
              <span className="font-mono text-sm text-mint">{project.url}</span>
              <span className="font-mono text-xs uppercase tracking-[0.15em] text-violet">
                {project.tag}
              </span>
            </div>
          ))}
        </div>

        <div ref={deckRef} className="relative w-full flex-1">
          {PROJECTS.map((project, i) => (
            <a
              key={project.url}
              ref={(el) => {
                cardRefs.current[i] = el
              }}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              className="mb-8 block w-full overflow-hidden rounded-xl border border-white/10 bg-ink-2 shadow-2xl shadow-black/50 last:mb-0"
            >
              <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/70" />
                <span className="flex-1 truncate text-center font-mono text-[11px] text-muted">
                  {project.url}
                </span>
              </div>
              <img src={project.img} alt={project.alt} loading="lazy" className="block h-auto w-full" />
            </a>
          ))}
        </div>
      </div>

      <span
        ref={counterRef}
        className="pointer-events-none absolute right-6 bottom-8 font-mono text-xs uppercase tracking-[0.2em] text-muted lg:right-16"
      >
        01 / {TOTAL}
      </span>
    </section>
  )
}

export default Scene04Portfolio
