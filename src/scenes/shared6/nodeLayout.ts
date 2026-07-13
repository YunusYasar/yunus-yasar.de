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
