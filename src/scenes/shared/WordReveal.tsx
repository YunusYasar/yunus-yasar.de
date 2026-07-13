import type { RefObject } from 'react'

interface WordRevealProps {
  text: string
  /** Sammelt alle Wort-<span>s in Reihenfolge für GSAP-Targeting (stagger). */
  wordRefs: RefObject<HTMLSpanElement[]>
  className?: string
  wordClassName?: string
}

/**
 * Zerlegt `text` in einzelne Wort-<span>s für ein Wort-für-Wort-Reveal
 * (DESIGN.md Szene 2, „Der Funke"). Der Initialzustand (gedimmte Opacity)
 * wird bewusst NICHT hier per Tailwind-Klasse gesetzt, sondern von der
 * aufrufenden Timeline-Factory per `gsap.set` — so bleibt der Text bei
 * `prefers-reduced-motion` (kein Timeline-Aufbau) sofort voll lesbar.
 */
export function WordReveal({ text, wordRefs, className = '', wordClassName = '' }: WordRevealProps) {
  const words = text.split(' ')

  return (
    <p className={className}>
      {words.map((word, index) => (
        <span
          key={`${index}-${word}`}
          ref={(el) => {
            if (el) wordRefs.current[index] = el
          }}
          className={`inline-block ${wordClassName}`}
        >
          {word}
          {index < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </p>
  )
}

export default WordReveal
