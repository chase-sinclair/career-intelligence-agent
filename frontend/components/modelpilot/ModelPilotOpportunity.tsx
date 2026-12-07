'use client'

import { useState } from 'react'
import { useOnceInView } from '@/components/profile/hooks'
import { CX_ITEMS } from '@/lib/modelpilot-data'
import { RevealSection } from './shared'

const ACCENT = 'var(--mp-accent)'
const GUIDE = { stroke: 'var(--ink)', strokeOpacity: 0.07 } as const
const AXIS_LABEL = { fontFamily: 'var(--font-mono)', fill: 'var(--lede)' } as const

/** §02: why task-appropriate configuration matters, plus the complexity curve. */
export default function ModelPilotOpportunity() {
  const [sel, setSel] = useState(0)
  const { ref, fired } = useOnceInView<HTMLElement>(0.25)
  const item = CX_ITEMS[sel]

  return (
    <RevealSection id="opportunity">
      <div className="split-2" style={{ marginTop: 0, alignItems: 'center' }}>
        <div>
          <p className="sec-kicker"><b>02</b>The Opportunity</p>
          <h2 className="sec-title" style={{ marginBottom: 18 }}>
            The Right Model <span className="muted">for the Right Task</span>
          </h2>
          <p className="ed-prose">
            AI-assisted development is becoming standard practice for individual developers and
            engineering teams. As frontier AI labs continually introduce new models and reasoning
            capabilities, understanding when to use each configuration becomes increasingly
            difficult.
          </p>
          <p className="ed-prose">
            A simple code change should not require the same computational resources as a complex
            system investigation. For developers managing usage limits and organizations deploying
            AI at scale, choosing task-appropriate configurations presents an opportunity to make
            better use of available AI resources.
          </p>
        </div>

        <figure
          ref={ref}
          className={`viz-stage${fired ? ' curve-active' : ''}`}
          style={{ margin: 0, padding: '16px 18px 14px' }}
        >
          <div className="viz-head" style={{ marginBottom: 8, paddingBottom: 9 }}>
            <span className="viz-kicker"><strong>Reasoning Requirements by Task</strong></span>
            <span className="viz-hint">Hover or click any point</span>
          </div>

          <svg
            viewBox="0 0 490 198"
            fill="none"
            role="group"
            aria-label="Conceptual curve illustrating how reasoning requirements generally rise from Low to Moderate to High with task complexity and risk across four example tasks"
          >
            {[46, 98, 148].map(y => (
              <line key={y} x1="80" y1={y} x2="462" y2={y} style={GUIDE} strokeDasharray="3 4" />
            ))}
            <text x="72" y="49" textAnchor="end" fontSize="8.5" style={AXIS_LABEL}>High</text>
            <text x="72" y="101" textAnchor="end" fontSize="8.5" style={AXIS_LABEL}>Moderate</text>
            <text x="72" y="151" textAnchor="end" fontSize="8.5" style={AXIS_LABEL}>Low</text>

            <line x1="80" y1="164" x2="462" y2="164" style={{ stroke: 'var(--ink)', strokeOpacity: 0.3 }} strokeWidth="1.2" />
            <line x1="80" y1="164" x2="80" y2="18" style={{ stroke: 'var(--ink)', strokeOpacity: 0.3 }} strokeWidth="1.2" />
            <polygon points="462,160 470,164 462,168" style={{ fill: 'var(--ink)', fillOpacity: 0.4 }} />
            <polygon points="76,18 80,10 84,18" style={{ fill: 'var(--ink)', fillOpacity: 0.4 }} />

            <text x="272" y="187" textAnchor="middle" fontSize="9.5" letterSpacing="0.06em"
              style={{ fontFamily: 'var(--font-mono)', fill: 'var(--muted)' }}>
              TASK COMPLEXITY &amp; RISK →
            </text>
            <text x="13" y="92" textAnchor="middle" fontSize="9" letterSpacing="0.06em" transform="rotate(-90 13 92)"
              style={{ fontFamily: 'var(--font-mono)', fill: 'var(--muted)' }}>
              REASONING NEEDS →
            </text>

            <path
              className="curve-band"
              d="M104 146 C198 134, 308 94, 444 28 L444 66 C314 124, 206 154, 104 160 Z"
              style={{ fill: 'rgba(var(--mp-accent-rgb), 0.08)' }}
            />
            <path
              className="curve-path"
              d="M104 152 C202 142, 312 106, 444 46"
              style={{ stroke: ACCENT }}
              strokeWidth="2"
              strokeLinecap="round"
            />

            {CX_ITEMS.map((c, i) => (
              <g
                key={c.title}
                className={`cx-node${sel === i ? ' is-selected' : ''}`}
                tabIndex={0}
                role="button"
                aria-label={c.title}
                aria-pressed={sel === i}
                style={{ transitionDelay: `${180 + i * 200}ms` }}
                onMouseEnter={() => setSel(i)}
                onFocus={() => setSel(i)}
                onClick={() => setSel(i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(i) }
                }}
              >
                <circle className="cx-ring" cx={c.cx} cy={c.cy} r="13" fill="rgba(var(--mp-accent-rgb), 0.14)" />
                <circle className="cx-dot" cx={c.cx} cy={c.cy} r={c.r}
                  fill="var(--surface-solid)" stroke={ACCENT} strokeWidth="2" />
                <text className="cx-lbl" x={c.labelX} y={c.labelY} textAnchor="middle" fontSize="11.5"
                  fontFamily="var(--font-sans)" fill="var(--mp-prose)">
                  {c.label}
                </text>
              </g>
            ))}
          </svg>

          <div className="cx-inspector" aria-live="polite">
            <div className="cx-ins-head">
              <span className="cx-ins-title">{item.title}</span>
              <span className="cx-ins-step">Example {sel + 1} of {CX_ITEMS.length}</span>
            </div>
            <p className="cx-ins-examples">{item.examples}</p>
            <p className="cx-ins-explain">{item.explain}</p>
          </div>
        </figure>
      </div>
    </RevealSection>
  )
}
