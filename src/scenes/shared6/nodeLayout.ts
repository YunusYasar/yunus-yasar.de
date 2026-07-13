/**
 * Layout-Daten für den Knoten-Konvergenz-Effekt in Szene 6 (DESIGN.md #5).
 * ~12 Knoten, verstreut über den Screen (viewBox 0–100), laufen beim Scrollen
 * zu einem Kreis um die Fotoposition zusammen.
 */

export interface NodePoint {
  x: number
  y: number
}

export const NODE_COUNT = 12

/** Verstreute Startpositionen in einem 0–100-Koordinatensystem (viewBox). */
export const SCATTERED_NODES: NodePoint[] = [
  { x: 8, y: 15 },
  { x: 92, y: 10 },
  { x: 50, y: 4 },
  { x: 12, y: 42 },
  { x: 88, y: 38 },
  { x: 4, y: 70 },
  { x: 96, y: 66 },
  { x: 22, y: 92 },
  { x: 78, y: 90 },
  { x: 50, y: 97 },
  { x: 28, y: 6 },
  { x: 70, y: 10 },
]

/** Zielpositionen auf einem Kreis um den Fotomittelpunkt (gleichmäßig verteilt). */
export function targetRingNodes(radius = 30, centerX = 50, centerY = 50): NodePoint[] {
  return Array.from({ length: NODE_COUNT }, (_, index) => {
    const angle = (index / NODE_COUNT) * Math.PI * 2
    return {
      x: centerX + Math.cos(angle) * radius,
      y: centerY + Math.sin(angle) * radius,
    }
  })
}

export interface StardustParticle {
  /** Position in % des Halo-Containers. */
  xPct: number
  yPct: number
  /** Durchmesser in px. */
  size: number
  /** Twinkle-Verzögerung/-Dauer in s. */
  delay: number
  duration: number
  color: 'mint' | 'violet' | 'cream'
  baseOpacity: number
}

/** Deterministische Pseudo-Zufallszahl (stabil über Re-Renders, kein Math.random). */
function pseudoRandom(index: number, salt: number): number {
  const v = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453
  return v - Math.floor(v)
}

/**
 * „Sternenstaub"-Kranz um das Foto: viele winzige, unregelmäßig verteilte
 * Lichtpartikel auf einem Ring (statt weniger großer Punkte).
 */
export function stardustHalo(count = 44, radiusPct = 46, jitterPct = 4): StardustParticle[] {
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2 + (pseudoRandom(i, 1) - 0.5) * 0.25
    const radius = radiusPct + (pseudoRandom(i, 2) - 0.5) * 2 * jitterPct
    return {
      xPct: 50 + Math.cos(angle) * radius,
      yPct: 50 + Math.sin(angle) * radius,
      size: 1.5 + pseudoRandom(i, 3) * 2.5,
      delay: pseudoRandom(i, 4) * 4,
      duration: 2.5 + pseudoRandom(i, 5) * 3,
      color: i % 7 === 3 ? 'violet' : i % 3 === 0 ? 'cream' : 'mint',
      baseOpacity: 0.5 + pseudoRandom(i, 6) * 0.5,
    }
  })
}
