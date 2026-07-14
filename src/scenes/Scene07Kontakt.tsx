import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/gsap'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { ContactForm } from './shared6/ContactForm'

/**
 * Szene 7 — Kontakt / CTA (DESIGN.md #5, #7)
 * Ruhiger Abschluss, kein Pin (Formular soll frei nutzbar bleiben — kein
 * Scroll-Scrubbing während der Eingabe). Einfache Enter-Animation beim
 * Erreichen der Szene statt gescrubbter Pin-Timeline.
 */
export function Scene07Kontakt() {
  const sectionRef = useRef<HTMLElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const sublineRef = useRef<HTMLParagraphElement>(null)
  const formWrapRef = useRef<HTMLDivElement>(null)
  const footerRef = useRef<HTMLDivElement>(null)

  const prefersReducedMotion = useReducedMotion()

  useGSAP(
    () => {
      if (!sectionRef.current || prefersReducedMotion) return

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      })

      tl.set(
        [headlineRef.current, sublineRef.current, formWrapRef.current, footerRef.current],
        { opacity: 0, y: 24 },
      )

      tl.to(headlineRef.current, { opacity: 1, y: 0, duration: 0.6 })
      tl.to(sublineRef.current, { opacity: 1, y: 0, duration: 0.6 }, '-=0.3')
      tl.to(formWrapRef.current, { opacity: 1, y: 0, duration: 0.6 }, '-=0.3')
      tl.to(footerRef.current, { opacity: 1, y: 0, duration: 0.5 }, '-=0.2')
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  )

  return (
    <section
      id="kontakt"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col items-center justify-center gap-16 bg-ink/80 px-6 py-24"
    >
      <div className="flex w-full max-w-xl flex-col items-center text-center">
        <h2 ref={headlineRef} className="font-display text-4xl text-cream md:text-6xl">
          Lass uns etwas bauen.
        </h2>
        <p ref={sublineRef} className="mt-6 max-w-md text-base text-muted md:text-lg">
          Ob Website, App oder Automatisierung — erzähl mir, was dich aufhält. Ich melde mich
          innerhalb von 24 Stunden.
        </p>
      </div>

      <div ref={formWrapRef} className="w-full max-w-md">
        <ContactForm />
      </div>

      <div ref={footerRef} className="flex w-full max-w-xl flex-col items-center gap-3 text-center">
        <img src="/logo.png" alt="YY — Yunus Yasar" width={240} height={157} className="h-12 w-auto" />
        <p className="font-mono text-xs text-muted">
          © 2026 Yunus Yasar — handgebaut &amp; KI-beschleunigt
        </p>

        {/* Einstieg in die statischen Inhaltsseiten: der Scroll-Onepager selbst
            trägt kaum Text, diese Seiten sind das, was Google und AI-Crawler lesen. */}
        <nav
          aria-label="Weitere Seiten"
          className="flex flex-wrap justify-center gap-x-4 font-mono text-xs uppercase tracking-[0.1em] text-muted"
        >
          <a
            href="/leistungen.html"
            data-cursor="hover"
            className="inline-flex min-h-[44px] items-center px-1 transition-colors hover:text-mint"
          >
            Leistungen
          </a>
          <a
            href="/projekte.html"
            data-cursor="hover"
            className="inline-flex min-h-[44px] items-center px-1 transition-colors hover:text-mint"
          >
            Projekte
          </a>
          <a
            href="/ueber-mich.html"
            data-cursor="hover"
            className="inline-flex min-h-[44px] items-center px-1 transition-colors hover:text-mint"
          >
            Über mich
          </a>
        </nav>

        {/* rel="me" verknüpft die Profile mit dieser Person — zusammen mit sameAs
            im JSON-LD ist das das Signal, an dem Google und AI-Systeme die Entität
            "Yunus Yasar" verifizieren. */}
        <div className="flex flex-wrap justify-center gap-x-4 font-mono text-xs uppercase tracking-[0.1em] text-muted">
          <a
            href="https://www.linkedin.com/in/yunus-yasar/"
            target="_blank"
            rel="noopener noreferrer me"
            data-cursor="hover"
            className="inline-flex min-h-[44px] items-center px-1 transition-colors hover:text-mint"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/YunusYasar"
            target="_blank"
            rel="noopener noreferrer me"
            data-cursor="hover"
            className="inline-flex min-h-[44px] items-center px-1 transition-colors hover:text-mint"
          >
            GitHub
          </a>
          <a
            href="https://www.social-media-assistant.de"
            target="_blank"
            rel="noreferrer"
            data-cursor="hover"
            className="inline-flex min-h-[44px] items-center px-1 transition-colors hover:text-mint"
          >
            Social Media Assistant
          </a>
          <a
            href="mailto:kontakt@yunus-yasar.de"
            data-cursor="hover"
            className="inline-flex min-h-[44px] items-center px-1 transition-colors hover:text-mint"
          >
            kontakt@yunus-yasar.de
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-x-4 font-mono text-xs uppercase tracking-[0.1em] text-muted">
          <a
            href="/impressum.html"
            data-cursor="hover"
            className="inline-flex min-h-[44px] items-center px-1 transition-colors hover:text-mint"
          >
            Impressum
          </a>
          <a
            href="/datenschutz.html"
            data-cursor="hover"
            className="inline-flex min-h-[44px] items-center px-1 transition-colors hover:text-mint"
          >
            Datenschutz
          </a>
        </div>
      </div>
    </section>
  )
}

export default Scene07Kontakt
