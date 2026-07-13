import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  color: string
}

const PARTICLE_COUNT = 80
const LINK_DISTANCE = 140
const MOUSE_RADIUS = 160
const COLORS = ['rgba(0, 229, 160, 0.6)', 'rgba(124, 92, 255, 0.6)']
const LINE_COLOR = 'rgba(0, 229, 160, 0.12)'
const MOUSE_LINE_COLOR = 'rgba(124, 92, 255, 0.25)'

/**
 * Durchgehender Partikel-/Knoten-Hintergrund (DESIGN.md #4, #5 Szene 2/3).
 * Fixed, fullscreen, reagiert subtil auf die Maus. Bei prefers-reduced-motion
 * werden statische Punkte ohne Animation gezeigt.
 */
export function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let particles: Particle[] = []
    let animationFrame = 0
    let running = true

    const mouse = { x: -9999, y: -9999, active: false }

    const createParticles = () => {
      particles = Array.from({ length: PARTICLE_COUNT }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 1.5 + 1,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      }))
    }

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height)
      for (const particle of particles) {
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        ctx.fillStyle = particle.color
        ctx.fill()
      }
    }

    const step = () => {
      if (!running) return

      ctx.clearRect(0, 0, width, height)

      for (const particle of particles) {
        particle.x += particle.vx
        particle.y += particle.vy

        if (particle.x < 0 || particle.x > width) particle.vx *= -1
        if (particle.y < 0 || particle.y > height) particle.vy *= -1

        if (mouse.active) {
          const dx = particle.x - mouse.x
          const dy = particle.y - mouse.y
          const dist = Math.hypot(dx, dy)
          if (dist < MOUSE_RADIUS && dist > 0) {
            const force = (MOUSE_RADIUS - dist) / MOUSE_RADIUS
            particle.x += (dx / dist) * force * 0.6
            particle.y += (dy / dist) * force * 0.6
          }
        }

        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        ctx.fillStyle = particle.color
        ctx.fill()
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i]
          const b = particles[j]
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist < LINK_DISTANCE) {
            ctx.beginPath()
            ctx.strokeStyle = LINE_COLOR
            ctx.lineWidth = 1
            ctx.globalAlpha = 1 - dist / LINK_DISTANCE
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
            ctx.globalAlpha = 1
          }
        }

        if (mouse.active) {
          const particle = particles[i]
          const dist = Math.hypot(particle.x - mouse.x, particle.y - mouse.y)
          if (dist < MOUSE_RADIUS) {
            ctx.beginPath()
            ctx.strokeStyle = MOUSE_LINE_COLOR
            ctx.lineWidth = 1
            ctx.globalAlpha = 1 - dist / MOUSE_RADIUS
            ctx.moveTo(particle.x, particle.y)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.stroke()
            ctx.globalAlpha = 1
          }
        }
      }

      animationFrame = requestAnimationFrame(step)
    }

    const handlePointerMove = (event: PointerEvent) => {
      mouse.x = event.clientX
      mouse.y = event.clientY
      mouse.active = true
    }

    const handlePointerLeave = () => {
      mouse.active = false
    }

    const handleVisibility = () => {
      if (document.hidden) {
        running = false
        cancelAnimationFrame(animationFrame)
      } else if (!prefersReducedMotion) {
        running = true
        animationFrame = requestAnimationFrame(step)
      }
    }

    resize()
    createParticles()
    window.addEventListener('resize', resize)

    if (prefersReducedMotion) {
      drawStatic()
    } else {
      window.addEventListener('pointermove', handlePointerMove)
      window.addEventListener('pointerleave', handlePointerLeave)
      document.addEventListener('visibilitychange', handleVisibility)
      animationFrame = requestAnimationFrame(step)
    }

    return () => {
      running = false
      cancelAnimationFrame(animationFrame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerleave', handlePointerLeave)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [prefersReducedMotion])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    />
  )
}

export default ParticleField
