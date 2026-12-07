'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { TRAJ, TRAJ_LEGEND, YEAR_TICKS, type MilestoneType } from '@/lib/profile-data'
import { prefersReducedMotion, useOnceInView, useSwap } from './hooks'

const W = 1000
const AXIS_Y = 266

function smoothPath(pts: [number, number][]): string {
  let d = `M${pts[0][0]},${pts[0][1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)]
    d += ` C${p1[0] + (p2[0] - p0[0]) / 6},${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6},${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]},${p2[1]}`
  }
  return d
}

const PTS = TRAJ.map(m => [m.x, m.y] as [number, number])
const VERIFIED = PTS.slice(0, 7) // EmPowerYu → Lead Data Scientist
const VERIFIED_D = smoothPath(VERIFIED)
const INTERN_D = smoothPath(PTS.slice(0, 4))
const BAH_D = smoothPath(PTS.slice(3, 7))
const PROJ_D = smoothPath(PTS.slice(6, 8)) // Lead → What's Next? (dashed)
const AREA_D = `${VERIFIED_D} L${VERIFIED[VERIFIED.length - 1][0]},${AXIS_Y} L${PTS[0][0]},${AXIS_Y} Z`

/** Draw order and timing for the three solid strokes. */
const DRAW = [
  { delay: 0, dur: 1050 },
  { delay: 100, dur: 650 },
  { delay: 480, dur: 620 },
]

function colorFor(type: MilestoneType): string {
  return type === 'bah' ? 'var(--viz-bah)'
    : type === 'next' ? 'var(--viz-next)'
      : type === 'intern' ? 'var(--viz-intern)'
        : 'var(--ink)'
}

const pad2 = (n: number) => String(n).padStart(2, '0')

export default function Trajectory() {
  const { ref: stageRef, fired } = useOnceInView<HTMLDivElement>(0.25)
  const pathRefs = useRef<(SVGPathElement | null)[]>([])
  const [drawn, setDrawn] = useState(false)
  const [reduce, setReduce] = useState(false)
  const [selected, setSelected] = useState(TRAJ.length - 1) // What's Next?
  const [shown, swapping] = useSwap(selected, 145)

  // Hide the strokes before first paint so they can draw in on reveal.
  useLayoutEffect(() => {
    const r = prefersReducedMotion()
    setReduce(r)
    if (r) return
    pathRefs.current.forEach(el => {
      if (!el) return
      const len = el.getTotalLength()
      el.style.strokeDasharray = String(len)
      el.style.strokeDashoffset = String(len)
    })
  }, [])

  useEffect(() => {
    if (!fired) return
    if (prefersReducedMotion()) { setDrawn(true); return }
    const id = requestAnimationFrame(() => {
      setDrawn(true)
      pathRefs.current.forEach((el, i) => {
        if (!el) return
        el.style.transition = `stroke-dashoffset ${DRAW[i].dur}ms cubic-bezier(.16, 1, .3, 1) ${DRAW[i].delay}ms`
        el.style.strokeDashoffset = '0'
      })
    })
    return () => cancelAnimationFrame(id)
  }, [fired])

  const sel = TRAJ[selected]
  const m = TRAJ[shown]
  const accent = colorFor(m.type)

  const legendActive = (jump: string, type: MilestoneType) =>
    jump === 'next' ? sel.id === 'next' : sel.type === type

  return (
    <section id="sec-trajectory" className="ed-section reveal">
      <div className="ed-section-head">
        <div>
          <p className="ed-sec-num"><b>01</b>Career Trajectory</p>
          <h2 className="ed-sec-title">Progression <span className="muted">&amp; what&apos;s next</span></h2>
        </div>
        <div className="traj-legend" aria-label="Trajectory highlights">
          {TRAJ_LEGEND.map(l => (
            <button
              key={l.jump}
              type="button"
              className={`traj-leg-btn${legendActive(l.jump, l.type) ? ' active' : ''}`}
              onClick={() => setSelected(TRAJ.findIndex(t => t.id === l.jump))}
            >
              <span className="leg-dot" style={{ background: colorFor(l.type) }} />
              {l.label}
            </button>
          ))}
        </div>
      </div>

      <div ref={stageRef} className={`viz-stage traj-stage${drawn ? ' drawn' : ''}`}>
        <div className="stage-bar">
          <span className="mono-note">Hover or click any milestone · the dashed line is the next chapter</span>
        </div>
        <div className="traj-canvas-scroll">
          <svg
            className="traj-svg"
            viewBox={`0 0 ${W} 296`}
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Career trajectory from internships in 2020 to Lead Data Scientist, with what's next"
          >
            <defs>
              <linearGradient id="trajFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" style={{ stopColor: 'rgba(var(--ink-rgb), 0.055)' }} />
                <stop offset="100%" style={{ stopColor: 'rgba(var(--ink-rgb), 0)' }} />
              </linearGradient>
            </defs>

            {[0, 1, 2, 3].map(g => (
              <line key={g} x1="40" x2={W - 24} y1={26 + g * 62} y2={26 + g * 62}
                style={{ stroke: 'rgba(var(--ink-rgb), 0.055)' }} strokeDasharray="2 5" />
            ))}

            <line x1="40" x2={W - 24} y1={AXIS_Y} y2={AXIS_Y} style={{ stroke: 'rgba(var(--ink-rgb), 0.12)' }} strokeWidth="1" />
            {YEAR_TICKS.map(tk => (
              <g key={tk.label}>
                <line x1={tk.x} x2={tk.x} y1={AXIS_Y} y2={AXIS_Y + 4} style={{ stroke: 'rgba(var(--ink-rgb), 0.18)' }} strokeWidth="1" />
                <text x={tk.x} y={AXIS_Y + 18} textAnchor="middle"
                  style={{ fill: tk.accent ? 'var(--viz-next)' : 'var(--lede)', fontFamily: 'var(--font-mono)' }}
                  fontSize="9.5" letterSpacing="0.06em">{tk.label}</text>
              </g>
            ))}

            <path className="traj-area" d={AREA_D} fill="url(#trajFill)" />
            <path ref={el => { pathRefs.current[0] = el }} d={VERIFIED_D} fill="none"
              style={{ stroke: 'rgba(var(--ink-rgb), 0.22)' }} strokeWidth="1.8" strokeLinecap="round" />
            <path ref={el => { pathRefs.current[1] = el }} d={INTERN_D} fill="none"
              style={{ stroke: 'var(--viz-intern)' }} strokeWidth="2.5" strokeLinecap="round" />
            <path ref={el => { pathRefs.current[2] = el }} d={BAH_D} fill="none"
              style={{ stroke: 'var(--viz-bah)' }} strokeWidth="2.5" strokeLinecap="round" />
            <path className="traj-proj-line" d={PROJ_D} fill="none"
              style={{ stroke: 'var(--viz-next)' }} strokeWidth="2.1" strokeLinecap="round" strokeDasharray="5 5" />

            {TRAJ.map((t, i) => {
              const isNext = t.type === 'next'
              const isBah = t.type === 'bah'
              const color = colorFor(t.type)
              const ringR = isNext ? 10.5 : 8.5
              const isSel = i === selected
              return (
                <g
                  key={t.id}
                  className="traj-node"
                  transform={`translate(${t.x} ${t.y})`}
                  onMouseEnter={() => setSelected(i)}
                  onClick={() => setSelected(i)}
                >
                  <g className="traj-node-inner" style={{ transitionDelay: `${120 + i * 90}ms` }}>
                    {isNext && !reduce && (
                      <circle r={ringR} fill="none" style={{ stroke: color }} strokeWidth="1.2">
                        <animate attributeName="r" from={ringR} to={ringR + 13} dur="2.4s" repeatCount="indefinite" />
                        <animate attributeName="opacity" from="0.45" to="0" dur="2.4s" repeatCount="indefinite" />
                      </circle>
                    )}
                    <circle className="traj-halo" r={ringR + 6} style={{ fill: color }} opacity={isSel ? 0.24 : 0} />
                    <circle className="traj-ring" r={ringR} style={{ fill: 'var(--surface-solid)', stroke: color }}
                      strokeWidth={isSel ? 2.2 : 1.4} />
                    <circle r={isNext ? 4.6 : 3.6} style={{ fill: color }} />
                    <text
                      x="0"
                      y={isBah ? -19 : isNext ? 29 : 27}
                      textAnchor="middle"
                      style={{ fill: t.type === 'graduation' ? 'var(--muted)' : color, fontFamily: 'var(--font-mono)' }}
                      fontSize="10.5"
                      fontWeight={isSel ? 600 : 400}
                    >
                      {t.label}
                    </text>
                  </g>
                </g>
              )
            })}
          </svg>
        </div>

        <div className="milestone-readout-bar">
          <div className="mr-top-controls">
            <p className="mr-eyebrow" style={{ color: accent }}>{m.eyebrow}</p>
            <div className="mr-stepper" aria-label="Step through milestones">
              <span className="mr-counter" aria-live="polite">{pad2(shown + 1)} / {pad2(TRAJ.length)}</span>
              <button type="button" className="mr-step-btn" aria-label="Previous milestone"
                disabled={selected === 0} onClick={() => setSelected(s => Math.max(0, s - 1))}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
              </button>
              <button type="button" className="mr-step-btn" aria-label="Next milestone"
                disabled={selected === TRAJ.length - 1} onClick={() => setSelected(s => Math.min(TRAJ.length - 1, s + 1))}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </button>
            </div>
          </div>
          <div className={`milestone-readout${swapping ? ' swapping' : ''}`}>
            <div>
              <h3 className="mr-title">{m.title}</h3>
              <p className="mr-period">{m.period}</p>
            </div>
            <div>
              <p className="mr-summary">{m.summary}</p>
              <ul className="mr-list">
                {m.bullets.map(b => <li key={b}>{b}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
