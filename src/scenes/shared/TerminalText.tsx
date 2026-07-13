/**
 * Terminal-Bausteine für Szene 1 (DESIGN.md #5, Cold Open).
 * Reine Darstellungs-/Utility-Helfer — die eigentliche Scroll-Choreografie
 * lebt in der jeweiligen Szenen-Timeline-Factory (useScrollScene).
 */

/** Blinkender Block-Cursor „▌" am Ende einer Terminal-Zeile. */
export function TerminalCursor({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`animate-pulse text-mint motion-reduce:animate-none ${className}`}
    >
      ▌
    </span>
  )
}

/**
 * Schreibt `fullText` bis zu einem Zeichen-Index, der dem Scroll-Fortschritt
 * (0–1) entspricht, in `el.textContent`. Wird aus dem `onUpdate` eines
 * gescrubbten GSAP-Tweens heraus aufgerufen (Zeichen-für-Zeichen-Typing).
 */
export function typeToProgress(el: HTMLElement | null, fullText: string, progress: number) {
  if (!el) return
  const clamped = progress < 0 ? 0 : progress > 1 ? 1 : progress
  const chars = Math.round(clamped * fullText.length)
  el.textContent = fullText.slice(0, chars)
}
