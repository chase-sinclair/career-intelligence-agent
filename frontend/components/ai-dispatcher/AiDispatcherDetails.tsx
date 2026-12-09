import type { ReactNode } from 'react'
import { AD_TECHNICAL } from '@/lib/ai-dispatcher-data'
import { Icon } from './icons'
import { RevealSection } from './shared'

function Workflows() {
  return (
    <div className="wf-schematic" role="list">
      {AD_TECHNICAL.workflows.map((wf) => (
        <div className="wf-row" role="listitem" key={wf.code}>
          <div className="wf-id-col">
            <span className="wf-code">{wf.code}</span>
            <span className="wf-name">{wf.name}</span>
          </div>
          <p className="wf-desc">{wf.responsibility}</p>
          <span className="wf-safeguard">{wf.safeguard}</span>
        </div>
      ))}
    </div>
  )
}

function ModelEval() {
  const { summary, scoreLabel, maxScore, rows, decisionNote } = AD_TECHNICAL.modelEvaluation
  return (
    <>
      <p className="accordion-lead">{summary}</p>
      <div className="eval-chart">
        <div className="eval-chart-caption">{scoreLabel}</div>
        <div className="eval-rows">
          {rows.map((row) => {
            const pct = Math.round((row.points / maxScore) * 100)
            return (
              <div className={`eval-row${row.selected ? ' is-selected' : ''}`} key={row.model}>
                <div className="eval-model-col">
                  <span className="eval-model-name">{row.model}</span>
                  <span className="eval-model-role">{row.role}</span>
                </div>
                <div className="eval-bar-col">
                  <div className="eval-bar-track" aria-hidden="true">
                    <div className="eval-bar-fill" style={{ width: `${Math.max(pct, row.points > 0 ? 4 : 0)}%` }} />
                  </div>
                  <span className="eval-points">{row.points} pts</span>
                </div>
                <div className="eval-stats-col">
                  <span className="eval-stat"><span>Avg latency</span><strong>{row.latency}</strong></span>
                  <span className="eval-stat"><span>Avg / draft</span><strong>{row.cost}</strong></span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
      <p className="accordion-footnote">{decisionNote}</p>
    </>
  )
}

function Controls() {
  const { items, costNote } = AD_TECHNICAL.operationalControls
  return (
    <>
      <div className="controls-grid">
        {items.map((item) => (
          <div className="control-item" key={item.title}>
            <h4 className="control-title">{item.title}</h4>
            <p className="control-detail">{item.detail}</p>
          </div>
        ))}
      </div>
      <p className="cost-note">{costNote}</p>
    </>
  )
}

function DevStatus() {
  const { asOf, established, inProgress } = AD_TECHNICAL.developmentStatus
  return (
    <>
      <p className="status-asof">{asOf}</p>
      <div className="status-columns">
        <div className="status-col">
          <h4 className="status-col-heading">Established</h4>
          <ul className="status-list status-list-done">{established.map((i) => <li key={i}>{i}</li>)}</ul>
        </div>
        <div className="status-col">
          <h4 className="status-col-heading">Active Pilot &amp; Pending</h4>
          <ul className="status-list status-list-pending">{inProgress.map((i) => <li key={i}>{i}</li>)}</ul>
        </div>
      </div>
    </>
  )
}

const PANELS: { id: string; title: string; meta: string; body: ReactNode }[] = [
  { id: 'workflows', title: 'Inside the seven n8n workflows', meta: '01 – 06 schematic', body: <Workflows /> },
  { id: 'model-evaluation', title: 'Model evaluation results', meta: 'M4.1 · points, latency and cost', body: <ModelEval /> },
  { id: 'controls', title: 'Operational controls & safeguards', meta: 'QA · budget · auditability', body: <Controls /> },
  { id: 'status', title: 'Current development status', meta: 'Pilot vs. pending', body: <DevStatus /> },
]

/**
 * Technical details: optional depth in native <details> accordions, so focus stays on the
 * summary and they work without JS.
 */
export default function AiDispatcherDetails() {
  const t = AD_TECHNICAL
  return (
    <RevealSection id="technical-details" labelledBy="details-heading">
      <div className="section-header">
        <p className="sec-kicker"><b>+</b>{t.eyebrow}</p>
        <h2 id="details-heading" className="sec-title">
          Technical <span className="muted">details</span>
        </h2>
        <p className="section-description">{t.description}</p>
      </div>
      <div className="accordion-group">
        {PANELS.map((panel) => (
          <details className="accordion-item" key={panel.id}>
            <summary className="accordion-trigger">
              <span className="accordion-trigger-main">
                <span className="accordion-title">{panel.title}</span>
                <span className="accordion-meta">{panel.meta}</span>
              </span>
              <span className="dd-toggle-pill" aria-hidden="true">
                <span className="dd-toggle-open">Expand</span>
                <span className="dd-toggle-close">Collapse</span>
                <Icon name="chevronDown" className="accordion-chevron" />
              </span>
            </summary>
            <div className="accordion-body">{panel.body}</div>
          </details>
        ))}
      </div>
    </RevealSection>
  )
}
