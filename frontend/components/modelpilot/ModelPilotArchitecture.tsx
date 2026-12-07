'use client'

import { useState, type KeyboardEvent, type ReactNode } from 'react'
import { ARCH_NOTES, TECH_TAGS, type ArchKey } from '@/lib/modelpilot-data'
import { RevealSection } from './shared'

const ACCENT = 'var(--mp-accent)'
const TINT = 'rgba(var(--mp-accent-rgb), 0.08)'
const SANS = 'var(--font-sans)'

/** §04: local knowledge plus native reasoning, as a converging flow with an inspector. */
export default function ModelPilotArchitecture() {
  const [active, setActive] = useState<ArchKey>('context')
  const note = ARCH_NOTES[active]

  const nodeProps = (key: ArchKey) => ({
    tabIndex: 0,
    role: 'button' as const,
    'aria-label': ARCH_NOTES[key].title,
    'aria-pressed': active === key,
    onMouseEnter: () => setActive(key),
    onFocus: () => setActive(key),
    onClick: () => setActive(key),
    onKeyDown: (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActive(key) }
    },
  })
  // A render helper, not a component: a component defined here would remount
  // on every state change and drop keyboard focus.
  const node = (k: ArchKey, children: ReactNode) => (
    <g className={`arch-node${active === k ? ' is-active' : ''}`} {...nodeProps(k)}>{children}</g>
  )

  return (
    <RevealSection id="architecture">
      <div className="split-2" style={{ marginTop: 0, alignItems: 'start' }}>
        <div>
          <p className="sec-kicker"><b>04</b>System Architecture</p>
          <h2 className="sec-title" style={{ marginBottom: 18 }}>
            Local Knowledge. <span className="muted">Native AI Reasoning.</span>
          </h2>
          <p className="ed-prose">
            ModelPilot combines the AI agent&rsquo;s existing provider-hosted reasoning with a
            locally maintained knowledge base of reviewed model guidance. A lightweight Node.js
            helper retrieves this information without requiring repeated external research.
          </p>
          <div className="arch-callout">
            <p className="arch-callout-title">Built to evolve with the AI ecosystem.</p>
            <p className="ed-prose">
              ModelPilot separates its decision framework from its model knowledge, allowing
              reviewed guidance to be updated as new models and capabilities become available,
              without rebuilding the core skill.
            </p>
          </div>
          <div className="tech-tags" role="list" aria-label="Core technology stack">
            {TECH_TAGS.map(t => <span className="tech-tag" role="listitem" key={t}>{t}</span>)}
          </div>
        </div>

        <figure className="viz-stage" style={{ margin: 0 }}>
          <div className="viz-head">
            <span className="viz-kicker"><strong>Information Flow</strong> · Hover or click any block</span>
          </div>

          <svg
            viewBox="0 0 500 286"
            fill="none"
            role="group"
            aria-label="ModelPilot architecture: Conversation Context and Local Intelligence feed into the ModelPilot Skill running Native AI Reasoning, producing a Configuration Recommendation for a manual Developer Decision"
          >
            <path d="M126 68 V90 H374 V68" stroke={ACCENT} strokeWidth="1.6" fill="none" />
            <line x1="250" y1="90" x2="250" y2="108" stroke={ACCENT} strokeWidth="1.6" />
            <line x1="250" y1="164" x2="250" y2="184" stroke={ACCENT} strokeWidth="1.6" />
            <polyline points="245,179 250,185 255,179" stroke={ACCENT} strokeWidth="1.6" fill="none"
              strokeLinecap="round" strokeLinejoin="round" />
            <line x1="250" y1="226" x2="250" y2="244" stroke={ACCENT} strokeWidth="1.4" />

            {node('context', <>
              <rect x="20" y="12" width="212" height="56" rx="11" fill="var(--surface-solid)" stroke="var(--rule)" strokeWidth="1.2" />
              <text x="126" y="36" textAnchor="middle" fontFamily={SANS} fontSize="13.5" fontWeight="600" fill="var(--ink)">Conversation Context</text>
              <text x="126" y="54" textAnchor="middle" fontFamily={SANS} fontSize="11.5" fill="var(--muted)">Task · Complexity · Risk</text>
            </>)}

            {node('knowledge', <>
              <rect x="268" y="12" width="212" height="56" rx="11" fill={TINT} stroke={ACCENT} strokeWidth="1.3" />
              <text x="374" y="36" textAnchor="middle" fontFamily={SANS} fontSize="13.5" fontWeight="600" fill="var(--ink)">Local Intelligence</text>
              <text x="374" y="54" textAnchor="middle" fontFamily={SANS} fontSize="11.5" fill="var(--mp-prose)">Reviewed model guidance</text>
            </>)}

            {node('skill', <>
              <rect x="130" y="108" width="240" height="56" rx="12" fill="var(--ink)" />
              <text x="250" y="132" textAnchor="middle" fontFamily={SANS} fontSize="14.5" fontWeight="600" fill="var(--surface-solid)">ModelPilot Skill</text>
              <text x="250" y="151" textAnchor="middle" fontFamily={SANS} fontSize="11.5" fill="var(--mp-term-accent-strong)">Native AI reasoning</text>
            </>)}

            {node('advice', <>
              <rect x="130" y="186" width="240" height="40" rx="10" fill={TINT} stroke={ACCENT} strokeWidth="1.3" />
              <text x="250" y="211" textAnchor="middle" fontFamily={SANS} fontSize="13.5" fontWeight="600" fill="var(--ink)">Configuration Recommendation</text>
            </>)}

            {node('decision', <>
              <rect x="152" y="244" width="196" height="36" rx="9" fill="var(--surface-solid)" stroke="var(--rule)" strokeWidth="1.2" />
              <text x="250" y="267" textAnchor="middle" fontFamily={SANS} fontSize="13" fontWeight="500" fill="var(--ink)">Developer Decision</text>
            </>)}
          </svg>

          <div className={`arch-update-strip arch-node${active === 'updates' ? ' is-active' : ''}`} {...nodeProps('updates')}>
            <span className="arch-update-icon" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="23 4 23 10 17 10" /><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
              </svg>
            </span>
            <div>
              <strong>Independent knowledge updates</strong>
              <span>Models.dev discovery and reviewed guidance imports</span>
            </div>
          </div>

          <div className="arch-inspector" aria-live="polite">
            <strong>{note.title}</strong> {note.body}
          </div>
        </figure>
      </div>
    </RevealSection>
  )
}
