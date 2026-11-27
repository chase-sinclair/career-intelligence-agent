'use client'

import { useEffect, useRef, useState } from 'react'
import {
  CAT_LABEL, CAT_ORDER, CLUSTER_HEADINGS, CLUSTER_ORDER, SKILLS, SKILL_COLOR, type SkillCat,
} from '@/lib/profile-data'
import { prefersReducedMotion, useOnceInView } from './hooks'

type VB = [number, number, number, number]
const DEFAULT_VB: VB = [20, -28, 1310, 540]
const VB_RATIO = DEFAULT_VB[2] / DEFAULT_VB[3]
const ZOOM_MS = 680

/** Same-cluster neighbours get a tinted edge; near cross-cluster pairs a faint ink one. */
const EDGES = (() => {
  const out: { x1: number; y1: number; x2: number; y2: number; color: string; op: number; a: SkillCat; b: SkillCat }[] = []
  SKILLS.forEach((a, i) => {
    SKILLS.forEach((b, j) => {
      if (j <= i) return
      const d = Math.hypot(a.cx - b.cx, a.cy - b.cy)
      const base = { x1: a.cx, y1: a.cy, x2: b.cx, y2: b.cy, a: a.cat, b: b.cat }
      if (a.cat === b.cat && d < 180) out.push({ ...base, color: SKILL_COLOR[a.cat], op: 0.22 })
      else if (d < 110) out.push({ ...base, color: 'var(--ink)', op: 0.04 })
    })
  })
  return out
})()

/** Pop-in delay per node: cluster by cluster, then node by node within it. */
const NODE_DELAY = (() => {
  const seen: Partial<Record<SkillCat, number>> = {}
  return SKILLS.map(s => {
    const within = seen[s.cat] ?? 0
    seen[s.cat] = within + 1
    return 40 + CLUSTER_ORDER.indexOf(s.cat) * 75 + within * 18
  })
})()

const COUNT_BY_CAT = CAT_ORDER.reduce((acc, c) => {
  acc[c] = SKILLS.filter(s => s.cat === c).length
  return acc
}, {} as Record<SkillCat, number>)

function categoryViewBox(cat: SkillCat): VB {
  const list = SKILLS.filter(s => s.cat === cat)
  const padX = 90, padY = 75
  let x1 = Math.min(...list.map(s => s.cx - s.size)) - padX
  const x2 = Math.max(...list.map(s => s.cx + s.size)) + padX
  let y1 = Math.min(...list.map(s => s.cy - s.size)) - padY
  const y2 = Math.max(...list.map(s => s.cy + s.size)) + padY + 20
  let w = x2 - x1, h = y2 - y1
  if (w / h > VB_RATIO) { const nH = w / VB_RATIO; y1 = (y1 + y2) / 2 - nH / 2; h = nH }
  else { const nW = h * VB_RATIO; x1 = (x1 + x2) / 2 - nW / 2; w = nW }
  return [x1, y1, w, h]
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

type View = 'graph' | 'list'
type Phase = 'idle' | 'out' | 'in'

export default function Skills() {
  const [view, setView] = useState<View>('graph')
  const [shown, setShown] = useState<View>('graph')
  const [phase, setPhase] = useState<Phase>('idle')
  const [focus, setFocus] = useState<SkillCat | null>(null)
  const [hover, setHover] = useState<number | null>(null)

  const { ref: graphRef, fired: entered } = useOnceInView<HTMLDivElement>(0.22)
  const svgRef = useRef<SVGSVGElement>(null)
  const nodeRefs = useRef<(SVGGElement | null)[]>([])
  const vbRef = useRef<VB>([...DEFAULT_VB])

  // Graph ↔ List cross-fade: fade the outgoing pane, swap, fade the new one in.
  useEffect(() => {
    if (view === shown) return
    if (prefersReducedMotion()) { setShown(view); return }
    setPhase('out')
    // A timer, not rAF, clears the fade-in so a backgrounded tab can never
    // leave the incoming pane stuck at opacity 0.
    let inId = 0
    const id = window.setTimeout(() => {
      setShown(view)
      setPhase('in')
      inId = window.setTimeout(() => setPhase('idle'), 34)
    }, 160)
    return () => { clearTimeout(id); clearTimeout(inId) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view])

  // Zoom: tween the viewBox toward the focused cluster (or back out).
  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    const target = focus ? categoryViewBox(focus) : DEFAULT_VB
    if (prefersReducedMotion()) {
      vbRef.current = [...target]
      svg.setAttribute('viewBox', target.join(' '))
      return
    }
    const start = [...vbRef.current] as VB
    const t0 = performance.now()
    let raf = 0
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / ZOOM_MS)
      const e = easeInOut(p)
      vbRef.current = start.map((v, i) => v + (target[i] - v) * e) as VB
      svg.setAttribute('viewBox', vbRef.current.join(' '))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [focus])

  // Gentle drift, only while the graph is on screen and motion is allowed.
  useEffect(() => {
    const svg = svgRef.current
    if (!svg || shown !== 'graph' || prefersReducedMotion()) return
    let visible = false
    let raf = 0
    let t = 0
    const tick = () => {
      t += 0.005
      nodeRefs.current.forEach((g, i) => {
        if (!g) return
        const s = SKILLS[i]
        g.setAttribute('transform', `translate(${s.cx + Math.sin(t + i) * 1.15} ${s.cy + Math.cos(t + i * 0.7) * 1.15})`)
      })
      if (visible) raf = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(([entry]) => {
      const was = visible
      visible = entry.isIntersecting
      if (visible && !was) raf = requestAnimationFrame(tick)
      if (!visible) cancelAnimationFrame(raf)
    })
    io.observe(svg)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [shown])

  const toggleFocus = (cat: SkillCat) => setFocus(f => (f === cat ? null : cat))

  const info = hover !== null
    ? null
    : focus ? `Focused on ${CAT_LABEL[focus]}` : 'Hover a node · click a cluster to focus'

  const paneClass = (pane: View) => (shown === pane && phase !== 'idle' ? ' swapping' : '')

  return (
    <section id="sec-skills" className="ed-section reveal">
      <div className="ed-section-head">
        <div>
          <p className="ed-sec-num"><b>03</b>Technical Skills</p>
          <h2 className="ed-sec-title">Stack <span className="muted">&amp; capabilities</span></h2>
        </div>
        <div className="seg-toggle" role="group" aria-label="Skills view">
          {(['graph', 'list'] as View[]).map(v => (
            <button key={v} type="button" className={`seg-btn${view === v ? ' active' : ''}`}
              aria-pressed={view === v} onClick={() => setView(v)}>
              {v === 'graph' ? 'Graph' : 'List'}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={graphRef}
        className={`viz-stage sk-stage sk-view-pane${entered ? ' entered' : ''}${focus ? ' focused' : ''}${paneClass('graph')}`}
        style={{ display: shown === 'graph' ? 'block' : 'none' }}
      >
        <div className="stage-bar" style={{ marginBottom: 4 }}>
          <span className="sk-count">{SKILLS.length} Skills · {CAT_ORDER.length} Clusters</span>
          <span className="sk-info" aria-live="polite">
            {hover !== null
              ? <><strong style={{ color: SKILL_COLOR[SKILLS[hover].cat] }}>{SKILLS[hover].name}</strong> · {CAT_LABEL[SKILLS[hover].cat].toUpperCase()}</>
              : info}
          </span>
        </div>

        <div className="sk-svg-wrap">
          <div className={`sk-focus-overlay${focus ? ' show' : ''}`} aria-hidden="true">
            <p className="sk-focus-k">Focused on</p>
            <p className="sk-focus-title" style={{ color: focus ? SKILL_COLOR[focus] : undefined }}>
              {focus ? CAT_LABEL[focus] : ''}
            </p>
            <p className="sk-focus-count">{focus ? `${COUNT_BY_CAT[focus]} skills` : ''}</p>
          </div>
          <svg
            ref={svgRef}
            className="sk-svg"
            viewBox={DEFAULT_VB.join(' ')}
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label={`Skills graph: ${SKILLS.length} skills in ${CAT_ORDER.length} clusters. The List view shows the same skills as text.`}
          >
            <g className="sk-edges-group">
              {EDGES.map((e, k) => {
                const on = !focus || (e.a === focus && e.b === focus)
                return (
                  <line key={k} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} strokeWidth="0.7"
                    style={{ stroke: e.color, strokeOpacity: on ? e.op : 0 }} />
                )
              })}
            </g>

            {CLUSTER_HEADINGS.map((ch, idx) => (
              <text
                key={ch.cat}
                className="sk-cluster-label"
                x={ch.x}
                y={ch.y}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="600"
                letterSpacing="0.14em"
                style={{ fill: SKILL_COLOR[ch.cat], fontFamily: 'var(--font-mono)', transitionDelay: entered ? `${140 + idx * 65}ms` : '0ms' }}
                onClick={() => setFocus(ch.cat)}
              >
                {CAT_LABEL[ch.cat].toUpperCase()}
              </text>
            ))}

            {SKILLS.map((s, i) => {
              const dim = !!focus && s.cat !== focus
              const color = SKILL_COLOR[s.cat]
              return (
                <g
                  key={s.name}
                  ref={el => { nodeRefs.current[i] = el }}
                  className={`sk-node${hover === i ? ' hover' : ''}`}
                  transform={`translate(${s.cx} ${s.cy})`}
                  style={{ opacity: dim ? 0.07 : 1, pointerEvents: dim ? 'none' : 'auto' }}
                  onMouseEnter={() => setHover(i)}
                  onMouseLeave={() => setHover(h => (h === i ? null : h))}
                  onClick={() => toggleFocus(s.cat)}
                >
                  <g className="sk-node-in" style={{ transitionDelay: `${NODE_DELAY[i]}ms` }}>
                    <circle className="sk-halo" r={s.size + 6} style={{ fill: color }} />
                    <circle className="sk-dot" r={s.size / 2} strokeWidth="1.2"
                      style={{ fill: color, stroke: color, strokeOpacity: 0.88 }} />
                    <text x="0" y={s.size / 2 + 15} textAnchor="middle" fontSize="11.5"
                      style={{ fontFamily: 'var(--font-mono)' }}>
                      {s.name}
                    </text>
                  </g>
                </g>
              )
            })}
          </svg>
        </div>

        <div className="sk-cat-row">
          {CAT_ORDER.map(cat => {
            const active = focus === cat
            return (
              <button
                key={cat}
                type="button"
                className={`sk-cat-btn${active ? ' active' : ''}`}
                aria-pressed={active}
                style={active ? { background: SKILL_COLOR[cat], borderColor: SKILL_COLOR[cat] } : undefined}
                onClick={() => toggleFocus(cat)}
              >
                <span className="sk-cat-dot" style={{ background: SKILL_COLOR[cat] }} />
                <span>{CAT_LABEL[cat]}</span>
              </button>
            )
          })}
          {focus && (
            <button type="button" className="sk-cat-btn reset" onClick={() => setFocus(null)}>✕ Reset</button>
          )}
        </div>
      </div>

      <div
        className={`sk-list-grid sk-view-pane${paneClass('list')}`}
        style={{ display: shown === 'list' ? 'grid' : 'none' }}
      >
        {CAT_ORDER.map(cat => (
          <div key={cat}>
            <div className="sk-list-head">
              <span className="sk-cat-dot" style={{ background: SKILL_COLOR[cat] }} />
              <span>{CAT_LABEL[cat]}</span>
              <span className="n">{COUNT_BY_CAT[cat]}</span>
            </div>
            <ul className="sk-list-items">
              {SKILLS.filter(s => s.cat === cat).map(s => <li key={s.name}>{s.name}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
