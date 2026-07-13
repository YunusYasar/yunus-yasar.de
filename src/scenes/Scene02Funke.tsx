import { useRef } from 'react'
import { gsap } from '../lib/gsap'
import { useScrollScene } from '../hooks/useScrollScene'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { WordReveal } from './shared/WordReveal'

interface GraphNode {
  id: string
  x: number
  y: number
  shape: 'circle' | 'rect'
  label?: string
}

interface GraphEdge {
  from: string
  to: string
}

const NODES: GraphNode[] = [
  { id: 'start', x: 600, y: 400, shape: 'circle' },
  { id: 'a', x: 430, y: 260, shape: 'circle' },
  { id: 'b', x: 600, y: 180, shape: 'circle' },
  { id: 'c', x: 770, y: 260, shape: 'circle' },
  { id: 'd', x: 430, y: 540, shape: 'circle' },
  { id: 'e', x: 770, y: 540, shape: 'circle' },
  { id: 'trigger', x: 230, y: 160, shape: 'rect', label: 'Trigger' },
  { id: 'agent', x: 600, y: 60, shape: 'rect', label: 'Agent' },
  { id: 'email', x: 970, y: 160, shape: 'rect', label: 'E-Mail' },
  { id: 'post', x: 270, y: 660, shape: 'rect', label: 'Post' },
  { id: 'done', x: 930, y: 660, shape: 'rect', label: 'Done' },
]

const EDGES: GraphEdge[] = [
  { from: 'start', to: 'a' },
  { from: 'start', to: 'b' },
  { from: 'start', to: 'c' },
  { from: 'start', to: 'd' },
  { from: 'start', to: 'e' },
  { from: 'a', to: 'trigger' },
  { from: 'b', to: 'agent' },
  { from: 'c', to: 'email' },
  { from: 'd', to: 'post' },
  { from: 'e', to: 'done' },
]

const RECT_W = 128
const RECT_H = 56

function getNode(id: string): GraphNode {
  const node = NODES.find((n) => n.id === id)
  if (!node) throw new Error(`Unbekannter Graph-Knoten: ${id}`)
  return node
}

const PARAGRAPH =
  'Was wäre, wenn eine Maschine den langweiligen Teil erledigt? Ein Gedanke. Ein Workflow. Der Anfang von allem.'

/**
 * Szene 2 — Der Funke (DESIGN.md #5)
 * Aus dem Startknoten wachsen beim Scrollen Verbindungslinien, die sich zu
 * einem kleinen Workflow-Graphen verzweigen (SVG, stroke-dasharray/-offset,
 * gescrubbt). Überlagerte Text-Choreografie: Headline + Wort-für-Wort-Reveal.
 */
export function Scene02Funke() {
  const sectionRef = useRef<HTMLElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const wordRefs = useRef<HTMLSpanElement[]>([])
  const lineRefs = useRef<Array<SVGPathElement | null>>([])
  const pulseRefs = useRef<Array<SVGPathElement | null>>([])
  const nodeRefs = useRef<Record<string, SVGGElement | null>>({})

  const prefersReducedMotion = useReducedMotion()

  useScrollScene(
    sectionRef,
    (tl) => {
      const lines = lineRefs.current.filter((el): el is SVGPathElement => el !== null)
      const words = wordRefs.current.filter((el): el is HTMLSpanElement => el !== null)
      const nodes = Object.values(nodeRefs.current).filter((el): el is SVGGElement => el !== null)
      const startNode = nodeRefs.current.start

      gsap.set(headlineRef.current, { opacity: 0, y: 24 })
      gsap.set(words, { opacity: 0.15 })
      gsap.set(lines, { strokeDashoffset: 1 })
      gsap.set(nodes, { opacity: 0, scale: 0.5, transformOrigin: '50% 50%' })
      if (startNode) gsap.set(startNode, { opacity: 1, scale: 1 })

      tl.to(headlineRef.current, { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, 0).to(
        words,
        { opacity: 1, duration: 0.4, stagger: 0.12, ease: 'none' },
        0.6,
      )

      EDGES.forEach((edge, index) => {
        const start = 1.4 + index * 0.55
        const line = lineRefs.current[index]
        const pulse = pulseRefs.current[index]
        const targetNode = nodeRefs.current[edge.to]

        if (line) tl.to(line, { strokeDashoffset: 0, duration: 0.5, ease: 'power1.inOut' }, start)
        if (targetNode) {
          tl.to(targetNode, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.7)' }, start + 0.25)
        }
        if (pulse) tl.to(pulse, { opacity: 1, duration: 0.3, ease: 'none' }, start + 0.35)
      })
    },
    { end: '+=300%' },
  )

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink"
    >
      <style>{`
        @keyframes edge-flow {
          from { stroke-dashoffset: 0; }
          to { stroke-dashoffset: -1; }
        }
      `}</style>

      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-10 px-6 lg:flex-row lg:gap-4">
        <div className="z-10 max-w-md lg:flex-1">
          <h2
            ref={headlineRef}
            className="font-display text-5xl font-bold tracking-tight text-cream sm:text-6xl lg:text-7xl"
          >
            Der Funke.
          </h2>
          <WordReveal
            text={PARAGRAPH}
            wordRefs={wordRefs}
            className="mt-6 text-lg text-muted sm:text-xl"
            wordClassName="text-cream"
          />
        </div>

        <div className="relative w-full lg:flex-1">
          <svg viewBox="0 0 1200 800" className="h-full w-full" aria-hidden="true">
            {EDGES.map((edge, index) => {
              const from = getNode(edge.from)
              const to = getNode(edge.to)
              const d = `M ${from.x} ${from.y} L ${to.x} ${to.y}`
              return (
                <g key={`${edge.from}-${edge.to}`}>
                  <path
                    ref={(el) => {
                      lineRefs.current[index] = el
                    }}
                    d={d}
                    pathLength={1}
                    fill="none"
                    className="stroke-mint/40"
                    strokeWidth={2}
                    strokeDasharray={1}
                  />
                  <path
                    ref={(el) => {
                      pulseRefs.current[index] = el
                    }}
                    d={d}
                    pathLength={1}
                    fill="none"
                    className="stroke-mint"
                    strokeWidth={2}
                    strokeDasharray="0.05 0.95"
                    style={
                      prefersReducedMotion
                        ? undefined
                        : { animation: 'edge-flow 1.8s linear infinite' }
                    }
                  />
                </g>
              )
            })}

            {NODES.map((node) => (
              <g
                key={node.id}
                ref={(el) => {
                  nodeRefs.current[node.id] = el
                }}
                style={{ filter: 'drop-shadow(0 0 8px var(--color-glow-mint))' }}
              >
                {node.shape === 'circle' ? (
                  <circle cx={node.x} cy={node.y} r={node.id === 'start' ? 16 : 10} className="fill-mint" />
                ) : (
                  <>
                    <rect
                      x={node.x - RECT_W / 2}
                      y={node.y - RECT_H / 2}
                      width={RECT_W}
                      height={RECT_H}
                      rx={12}
                      className="fill-ink-2 stroke-mint/60"
                      strokeWidth={1.5}
                    />
                    <text
                      x={node.x}
                      y={node.y}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="fill-cream font-mono text-[16px] uppercase tracking-[0.1em]"
                    >
                      {node.label}
                    </text>
                  </>
                )}
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  )
}

export default Scene02Funke
