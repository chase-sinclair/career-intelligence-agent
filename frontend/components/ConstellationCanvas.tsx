'use client'

import { useEffect, useRef } from 'react'

/**
 * Drifting node-and-edge constellation, tuned for warm light paper.
 *
 * Two layouts:
 * - `fullBleed` (default): fixed to the viewport behind everything. Used on `/`.
 * - `masthead`: an absolutely positioned band at the top of its positioned
 *   parent, masked so it fades into the paper. Used on `/about` and `/projects`.
 *
 * Charcoal nodes and edges, a soft green halo breathing on ~22% of nodes, a
 * cursor glow, and quiet zones: anything matching `quietZoneSelector` damps the
 * network behind it so text stays legible. Under prefers-reduced-motion the
 * network is drawn once, static, and only redrawn when something changes.
 *
 * `opacity` can change at any time (e.g. dimming once a chat starts) without
 * reseeding the nodes.
 */

export type ConstellationVariant = 'fullBleed' | 'masthead'

interface ConstellationCanvasProps {
  variant?: ConstellationVariant
  /** Overall visibility, 0 to 1. Defaults: 0.75 full-bleed, 0.65 masthead. */
  opacity?: number
  /** Elements whose boxes become reduced-activity zones. */
  quietZoneSelector?: string
  /** Height of the masthead band in px. Ignored for full-bleed. */
  mastheadHeight?: number
  /** Override the per-variant node count. */
  nodeCount?: number
  className?: string
}

interface Node {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  pulse: number
  pulseSpeed: number
  glow: number
  active: boolean
  activePhase: number
  /** Quiet-zone attenuation, cached once per frame. */
  q: number
}

type Rect = { x1: number; y1: number; x2: number; y2: number }

const INK = '18, 18, 17'
const GREEN = '63, 138, 82'

const PROFILE = {
  fullBleed: {
    opacity: 0.75, nodes: 60, edgeDist: 132, glowRadius: 152,
    edgeRest: 0.28, edgeGlow: 0.42, edgeMax: 0.62,
    nodeBase: 0.34, nodeGlow: 0.48, nodeMax: 0.88, glowGrow: 2.6,
    quietPadX: 28, quietPadY: 24, quietFeather: 95, quietFloor: 0.22,
    haloPad: 5.5,
  },
  masthead: {
    opacity: 0.65, nodes: 46, edgeDist: 130, glowRadius: 145,
    edgeRest: 0.25, edgeGlow: 0.40, edgeMax: 0.55,
    nodeBase: 0.32, nodeGlow: 0.44, nodeMax: 0.84, glowGrow: 2.4,
    quietPadX: 24, quietPadY: 18, quietFeather: 85, quietFloor: 0.18,
    haloPad: 5,
  },
} as const

const GLOW_LERP = 0.18
const smoothstep = (t: number) => t * t * (3 - 2 * t)
const rand = (min: number, max: number) => Math.random() * (max - min) + min

export default function ConstellationCanvas({
  variant = 'fullBleed',
  opacity,
  quietZoneSelector = '[data-quiet-zone]',
  mastheadHeight = 520,
  nodeCount,
  className,
}: ConstellationCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const cfg = PROFILE[variant]
  const opacityRef = useRef(opacity ?? cfg.opacity)
  // Lets the opacity effect ask a static (reduced-motion) canvas to repaint.
  const repaintRef = useRef<() => void>(() => {})

  useEffect(() => {
    opacityRef.current = opacity ?? cfg.opacity
    repaintRef.current()
  }, [opacity, cfg.opacity])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const count = nodeCount ?? cfg.nodes
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reduceMotion = motionQuery.matches
    let nodes: Node[] = []
    let quiet: Rect[] = []
    let width = 0
    let height = 0
    let t = 0
    let raf = 0
    let visible = true
    const mouse = { x: -9999, y: -9999 }

    function size() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas!.offsetWidth || window.innerWidth
      height = canvas!.offsetHeight || (variant === 'masthead' ? mastheadHeight : window.innerHeight)
      canvas!.width = Math.floor(width * dpr)
      canvas!.height = Math.floor(height * dpr)
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function seed() {
      nodes = Array.from({ length: count }, () => ({
        x: rand(0, width),
        y: rand(0, height),
        vx: rand(-0.32, 0.32),
        vy: rand(-0.32, 0.32),
        r: rand(0.9, 2.2),
        pulse: rand(0, Math.PI * 2),
        pulseSpeed: rand(0.35, 0.9),
        glow: 0,
        active: Math.random() < 0.22,
        activePhase: rand(0, Math.PI * 2),
        q: 1,
      }))
    }

    /** Quiet zones in canvas space. Measured against the canvas's own rect, so
     *  it is correct for a fixed canvas over a scrolling page and for a canvas
     *  that scrolls with its content alike. */
    function measureQuiet() {
      const c = canvas!.getBoundingClientRect()
      quiet = Array.from(document.querySelectorAll(quietZoneSelector))
        .map(el => el.getBoundingClientRect())
        .filter(r => r.width > 0 && r.height > 0)
        .map(r => ({
          x1: r.left - c.left - cfg.quietPadX,
          y1: r.top - c.top - cfg.quietPadY,
          x2: r.right - c.left + cfg.quietPadX,
          y2: r.bottom - c.top + cfg.quietPadY,
        }))
    }

    function quietFactor(x: number, y: number) {
      let factor = 1
      for (const z of quiet) {
        const dx = Math.max(z.x1 - x, 0, x - z.x2)
        const dy = Math.max(z.y1 - y, 0, y - z.y2)
        if (dx >= cfg.quietFeather || dy >= cfg.quietFeather) continue
        const d = Math.hypot(dx, dy)
        if (d >= cfg.quietFeather) continue
        const f = cfg.quietFloor + (1 - cfg.quietFloor) * smoothstep(d / cfg.quietFeather)
        if (f < factor) factor = f
      }
      return factor
    }

    function frame() {
      ctx!.clearRect(0, 0, width, height)
      const op = opacityRef.current
      if (op <= 0.005) return

      if (!reduceMotion) {
        for (const n of nodes) {
          n.x += n.vx
          n.y += n.vy
          if (n.x < 0) { n.x = 0; n.vx = Math.abs(n.vx) }
          if (n.x > width) { n.x = width; n.vx = -Math.abs(n.vx) }
          if (n.y < 0) { n.y = 0; n.vy = Math.abs(n.vy) }
          if (n.y > height) { n.y = height; n.vy = -Math.abs(n.vy) }
        }
        t += 0.018
      }

      for (const n of nodes) {
        const d = Math.hypot(n.x - mouse.x, n.y - mouse.y)
        const target = smoothstep(d < cfg.glowRadius ? 1 - d / cfg.glowRadius : 0)
        n.glow = reduceMotion ? target : n.glow + (target - n.glow) * GLOW_LERP
        n.q = quiet.length ? quietFactor(n.x, n.y) : 1
      }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d >= cfg.edgeDist) continue
          const g = Math.max(a.glow, b.glow)
          const alpha =
            Math.min(cfg.edgeMax, (1 - d / cfg.edgeDist) * cfg.edgeRest + g * cfg.edgeGlow) *
            Math.min(a.q, b.q) * op
          if (alpha < 0.004) continue
          ctx!.beginPath()
          ctx!.moveTo(a.x, a.y)
          ctx!.lineTo(b.x, b.y)
          ctx!.strokeStyle = `rgba(${INK}, ${alpha.toFixed(3)})`
          ctx!.lineWidth = 0.6 + g * 0.85
          ctx!.stroke()
        }
      }

      for (const n of nodes) {
        const p = reduceMotion ? 0.5 : 0.5 + 0.5 * Math.sin(t * n.pulseSpeed + n.pulse)
        const r = n.r * (0.78 + 0.35 * p) + n.glow * cfg.glowGrow
        const alpha = Math.min(cfg.nodeMax, cfg.nodeBase + 0.28 * p + n.glow * cfg.nodeGlow) * n.q * op

        if (n.active) {
          const breathe = reduceMotion ? 0.5 : 0.5 + 0.5 * Math.sin(t * 0.6 + n.activePhase)
          ctx!.beginPath()
          ctx!.arc(n.x, n.y, r + cfg.haloPad, 0, Math.PI * 2)
          ctx!.fillStyle = `rgba(${GREEN}, ${((0.06 + 0.06 * breathe) * n.q * op).toFixed(3)})`
          ctx!.fill()
        }

        if (n.glow > 0.05) {
          ctx!.beginPath()
          ctx!.arc(n.x, n.y, r + 6.5, 0, Math.PI * 2)
          ctx!.fillStyle = `rgba(${INK}, ${(n.glow * 0.12 * n.q * op).toFixed(3)})`
          ctx!.fill()
        }

        ctx!.beginPath()
        ctx!.arc(n.x, n.y, r, 0, Math.PI * 2)
        ctx!.fillStyle = `rgba(${INK}, ${alpha.toFixed(3)})`
        ctx!.fill()
      }
    }

    function loop() {
      frame()
      raf = requestAnimationFrame(loop)
    }

    /** Single coalesced frame for the static (reduced-motion) path. */
    let staticPending = false
    function repaint() {
      if (!reduceMotion || staticPending) return
      staticPending = true
      requestAnimationFrame(() => {
        staticPending = false
        frame()
      })
    }
    repaintRef.current = repaint

    function start() {
      cancelAnimationFrame(raf)
      if (reduceMotion) {
        // Paint synchronously: rAF never fires in a background tab, which
        // would leave a reduced-motion page blank until it is focused.
        frame()
      } else if (visible) {
        raf = requestAnimationFrame(loop)
      }
    }

    // ── Events ──────────────────────────────────────────────────────────────
    const onMouseMove = (e: MouseEvent) => {
      const c = canvas.getBoundingClientRect()
      const x = e.clientX - c.left
      const y = e.clientY - c.top
      const inside = x >= 0 && x <= c.width && y >= 0 && y <= c.height
      mouse.x = inside ? x : -9999
      mouse.y = inside ? y : -9999
      repaint()
    }
    const onMouseLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
      repaint()
    }

    let measurePending = false
    const scheduleMeasure = () => {
      if (measurePending) return
      measurePending = true
      requestAnimationFrame(() => {
        measurePending = false
        measureQuiet()
        repaint()
      })
    }

    const onResize = () => {
      size()
      seed()
      measureQuiet()
      start()
    }

    const onMotionChange = () => {
      reduceMotion = motionQuery.matches
      start()
    }

    window.addEventListener('mousemove', onMouseMove)
    document.documentElement.addEventListener('mouseleave', onMouseLeave)
    window.addEventListener('resize', onResize)
    // Capture so scrolls inside inner scrollers (the home deck, h-screen
    // mains) also move the quiet zones.
    window.addEventListener('scroll', scheduleMeasure, { passive: true, capture: true })
    motionQuery.addEventListener('change', onMotionChange)

    // Quiet-zone elements reflow on font load and during entrance motion.
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleMeasure) : null
    document.querySelectorAll(quietZoneSelector).forEach(el => ro?.observe(el))
    const settle = [300, 900, 1800].map(ms => window.setTimeout(scheduleMeasure, ms))
    // Zones can also appear, move or disappear with page state (a chat
    // starting). Rects for a handful of elements are cheap to re-read.
    const poll = window.setInterval(scheduleMeasure, 1000)

    // Stop drawing while the canvas is off screen (a masthead scrolled away).
    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(([entry]) => {
            const was = visible
            visible = entry.isIntersecting
            if (visible && !was) start()
            if (!visible) cancelAnimationFrame(raf)
          })
        : null
    io?.observe(canvas)

    size()
    seed()
    measureQuiet()
    start()

    return () => {
      cancelAnimationFrame(raf)
      repaintRef.current = () => {}
      window.removeEventListener('mousemove', onMouseMove)
      document.documentElement.removeEventListener('mouseleave', onMouseLeave)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('scroll', scheduleMeasure, { capture: true } as EventListenerOptions)
      motionQuery.removeEventListener('change', onMotionChange)
      ro?.disconnect()
      io?.disconnect()
      settle.forEach(clearTimeout)
      clearInterval(poll)
    }
  }, [variant, quietZoneSelector, mastheadHeight, nodeCount, cfg])

  if (variant === 'masthead') {
    return (
      <div
        aria-hidden="true"
        className={className}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: mastheadHeight,
          pointerEvents: 'none',
          zIndex: 0,
          overflow: 'hidden',
          maskImage: 'linear-gradient(to bottom, #000 0%, #000 58%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, #000 58%, transparent 100%)',
        }}
      >
        <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: '100%' }} />
      </div>
    )
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  )
}
