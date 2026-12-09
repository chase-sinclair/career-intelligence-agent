import { Fragment } from 'react'
import { AD_EVALUATION, AD_TECHNICAL } from '@/lib/ai-dispatcher-data'
import { Icon } from './icons'
import { RevealSection } from './shared'

const fmt = (v: number, unit: 's' | '$') => (unit === '$' ? `$${v.toFixed(3)}` : `${v}${unit}`)

/**
 * §05: blind editorial evaluation (phase 1), Opus vs Sonnet on revisions (phase 2), and the
 * resulting model routing. The `.ev-kind` tags (Blind judgment, Measured separately,
 * Measured) are claim labels from the spec and must stay visible.
 */
export default function AiDispatcherEvaluation() {
  const s = AD_EVALUATION
  const { maxScore, rows } = AD_TECHNICAL.modelEvaluation
  const cl = s.charLimit
  const clPct = (v: number) => `${Math.min(100, (v / cl.scaleMax) * 100).toFixed(1)}%`

  return (
    <RevealSection id="evaluation" labelledBy="evaluation-heading">
      <div className="section-header">
        <p className="sec-kicker"><b>05</b>{s.eyebrow}</p>
        <h2 id="evaluation-heading" className="sec-title">
          Chosen by blind test, <span className="muted">not by brand.</span>
        </h2>
        <p className="section-description">{s.description}</p>
      </div>

      <div className="viz-stage ev-shell">
        <div className="ev-phase">
          <p className="ev-phase-label"><span>Phase 1</span>Blind editorial evaluation</p>
          <div className="ev-flow">
            {s.flow.map((step, i) => (
              <Fragment key={step.label}>
                <div className={`ev-flow-step${i === s.flow.length - 1 ? ' is-final' : ''}`}>
                  <span className="ev-flow-val">{step.value}</span>
                  <span className="ev-flow-label">{step.label}</span>
                  <span className="ev-flow-note">{step.note}</span>
                </div>
                {i < s.flow.length - 1 && (
                  <span className="ev-flow-arrow" aria-hidden="true"><Icon name="arrowRight" className="ev-arrow-svg" /></span>
                )}
              </Fragment>
            ))}
          </div>
          <div className="ev-method">
            <p><span>Blind judges</span>{s.judges.map((j) => <b key={j}>{j}</b>)}</p>
            <p><span>Criteria</span>{s.criteria.map((c) => <i key={c}>{c}</i>)}</p>
          </div>
        </div>

        <div className="ev-grid">
          <div className="ev-card">
            <p className="ev-card-title">Blind editorial review</p>
            <p className="ev-card-sub"><span className="ev-kind">Blind judgment</span>Aggregate blind editorial review points</p>
            <div className="ev-bars">
              {rows.map((row) => (
                <div className={`ev-bar-row${row.selected ? ' is-selected' : ''}`} key={row.model}>
                  <span className="ev-bar-name">{row.model}</span>
                  <span className="ev-bar-track">
                    <span className="ev-bar-fill" style={{ width: `${Math.round((row.points / maxScore) * 100)}%` }} />
                  </span>
                  <span className="ev-bar-pts">{row.points}</span>
                </div>
              ))}
            </div>
            <p className="ev-points-note">{s.pointsNote}</p>
          </div>
          <div className="ev-side">
            <p className="ev-measured">
              <span className="ev-kind ev-kind-measured">Measured separately</span>Automated QA, reliability and cost
            </p>
            <div className="ev-stats">
              {s.phase1Stats.map((st) => (
                <div className="ev-stat" key={st.label}><strong>{st.value}</strong><span>{st.label}</span></div>
              ))}
            </div>
            <p className="ev-insight"><span>Key finding</span>{s.insight}</p>
          </div>
        </div>

        <div className="ev-phase ev-phase-2">
          <p className="ev-phase-label"><span>Phase 2</span>Opus vs. Sonnet on revisions · 14/14 passed QA</p>
          <div className="ev-grid ev-grid-2">
            <div className="ev-card">
              <p className="ev-card-title">Five revision scenarios</p>
              <p className="ev-card-sub">Fresh research, realistic editorial feedback</p>
              <ul className="ev-tests">
                {s.revisionTests.map((t) => <li key={t.name}><strong>{t.name}</strong><span>{t.tests}</span></li>)}
              </ul>
              <p className="ev-tests-note">
                Both models handled first drafts and revisions: 14 outputs, all of which passed first-pass QA.
              </p>
            </div>
            <div className="ev-card">
              <p className="ev-card-title">Interactive revision performance</p>
              <p className="ev-card-sub">
                <span className="ev-kind ev-kind-measured">Measured</span>Claude Sonnet compared with Claude Opus
              </p>
              {s.revisionCompare.map((c) => (
                <div className="ev-compare" key={c.label}>
                  <div className="ev-compare-head">
                    <span>{c.label}</span>
                    <strong>{c.delta}</strong>
                  </div>
                  <div className="ev-compare-row">
                    <span className="ev-compare-name">Opus</span>
                    <span className="ev-bar-track"><span className="ev-bar-fill ev-fill-muted" style={{ width: '100%' }} /></span>
                    <span className="ev-compare-val">{fmt(c.opus, c.unit)}</span>
                  </div>
                  <div className="ev-compare-row">
                    <span className="ev-compare-name">Sonnet</span>
                    <span className="ev-bar-track">
                      <span className="ev-bar-fill" style={{ width: `${Math.round((c.sonnet / c.opus) * 100)}%` }} />
                    </span>
                    <span className="ev-compare-val">{fmt(c.sonnet, c.unit)}</span>
                  </div>
                </div>
              ))}
              <div className="ev-compare ev-limit">
                <div className="ev-compare-head">
                  <span>{cl.label}</span>
                  <strong>{cl.result}</strong>
                </div>
                <div className="ev-limit-rows">
                  {cl.rows.map((r) => (
                    <div className="ev-compare-row" key={r.name}>
                      <span className="ev-compare-name">{r.name}</span>
                      <span className="ev-bar-track ev-limit-track">
                        <span className={`ev-bar-fill${r.value > cl.limit ? ' ev-fill-muted' : ''}`} style={{ width: clPct(r.value) }} />
                      </span>
                      <span className="ev-compare-val">{r.value.toLocaleString('en-US')}</span>
                    </div>
                  ))}
                  <span
                    className="ev-limit-line"
                    style={{ left: `calc(64px + (100% - 128px) * ${(cl.limit / cl.scaleMax).toFixed(3)})` }}
                    aria-hidden="true"
                  >
                    <span>{cl.limit.toLocaleString('en-US')} limit</span>
                  </span>
                </div>
                <p className="ev-limit-note">{cl.note}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="ev-routing">
          <p className="ev-phase-label"><span>Result</span>Each model gets the job it does best</p>
          <div className="ev-routes">
            {s.routing.map((r) => (
              <div className="ev-route" key={r.model}>
                <span className="ev-route-icon"><Icon name={r.icon} className="hiw-tool-icon" /></span>
                <div>
                  <p className="ev-route-head"><strong>{r.model}</strong> {r.verb}</p>
                  <p className="ev-route-text">{r.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </RevealSection>
  )
}
