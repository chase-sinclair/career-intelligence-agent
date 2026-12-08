'use client'

import { useRef, useState } from 'react'
import { prefersReducedMotion } from '@/components/profile/hooks'
import {
  ARM_LABELS, CASES, COMP_COLUMNS, COMP_DETAILS, COMP_ROWS, COMP_STATUS_TEXT, LATENCY_SCALE_MAX,
  MP_LINKS, QUALITY_PAIRS, meanSeconds, reductionPct, type Arm, type EvalCase,
} from '@/lib/modelpilot-data'
import { ExtLink, RevealSection } from './shared'

const ARMS: readonly Arm[] = ['modelpilot', 'picker', 'web']
const BAR_CLASS: Record<Arm, string> = { modelpilot: 'is-mp', picker: 'is-picker', web: 'is-web' }
const SANS = 'var(--font-sans)'
const MONO = 'var(--font-mono)'

/** Finding 01: advisory response time on a fixed 0 to 60s scale. */
function LatencyRow() {
  const [sel, setSel] = useState<'all' | EvalCase['id']>('all')
  const isMean = sel === 'all'
  const row = CASES.find(c => c.id === sel)
  const secs = (arm: Arm) => (row ? row.seconds[arm] : meanSeconds(arm))
  const fmt = (v: number) => (isMean ? `${v.toFixed(2)}s` : `${v}s`)
  const mp = secs('modelpilot')
  const lbl = isMean ? 'Less observed mean advisory time' : 'Less observed advisory time in this case'

  return (
    <div className="eval-row" id="eval-efficiency">
      <div>
        <p className="eval-row-kicker">Finding 01 · Advisory Efficiency</p>
        <h3 className="eval-row-title">How Quickly Can You Get a Recommendation?</h3>
        <p className="ed-prose">
          ModelPilot uses concise, previously reviewed model guidance rather than researching
          model capabilities from scratch during each advisory interaction.
        </p>
        <p className="ed-prose">
          Across four matched test cases, this approach delivered the shortest reported response
          time while reaching the same primary configuration recommendations as both alternatives.
        </p>
        <p className="eval-note">
          <strong>What this measures:</strong> the time required to obtain configuration advice,
          not the time required to complete the development task. Comparator timings include
          tool overhead and observed scope deviations.
        </p>
      </div>

      <div className="viz-stage" role="group" aria-label="Advisory response time comparison">
        <div className="viz-head">
          <span className="viz-kicker"><strong>Advisory Response Time</strong> · Seconds</span>
          <select
            className="dash-select"
            aria-label="Filter response times by test case"
            value={sel}
            onChange={e => setSel(e.target.value as typeof sel)}
          >
            <option value="all">All scenarios, mean</option>
            {CASES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
        </div>

        <div className="bar-chart-wrap">
          {ARMS.map(arm => {
            const v = secs(arm)
            return (
              <div className="bar-row" key={arm}>
                <span className={`bar-arm-lbl${arm === 'modelpilot' ? ' is-mp' : ''}`}>{ARM_LABELS[arm]}</span>
                <div className="bar-track">
                  {[25, 50, 75].map(p => <span key={p} className="bar-gridline" style={{ left: `${p}%` }} />)}
                  <div className={`bar-fill ${BAR_CLASS[arm]}`} style={{ width: `${(v / LATENCY_SCALE_MAX) * 100}%` }} />
                </div>
                <span className="bar-val">{fmt(v)}</span>
              </div>
            )
          })}
          <div className="bar-axis-row" aria-hidden="true">
            <div className="bar-axis-spacer" />
            <div className="bar-axis-ticks">
              {[0, 15, 30, 45, 60].map(t => <span key={t} className={`bar-tick t${t}`}>{t}s</span>)}
            </div>
            <div />
          </div>
        </div>

        <div className="delta-pair" aria-live="polite">
          <div className="delta-tile primary">
            <div className="delta-num">{reductionPct(mp, secs('web')).toFixed(1)}%</div>
            <div className="delta-lbl">{lbl} than web-enabled advice</div>
          </div>
          <div className="delta-tile">
            <div className="delta-num">{reductionPct(mp, secs('picker')).toFixed(1)}%</div>
            <div className="delta-lbl">{lbl} than Model Picker</div>
          </div>
        </div>
      </div>
    </div>
  )
}

/** Finding 02: all three approaches agreed; the clean rubric pairings split 1 and 1. */
function AgreementRow() {
  const [sel, setSel] = useState<EvalCase['id']>('claude-a')
  const svgRef = useRef<SVGSVGElement>(null)
  const c = CASES.find(x => x.id === sel) ?? CASES[1]

  const onChange = (id: EvalCase['id']) => {
    setSel(id)
    const svg = svgRef.current
    if (!svg || prefersReducedMotion()) return
    // Replay the convergence: snap the paths back, then let them draw in.
    svg.classList.add('conv-anim')
    void svg.getBoundingClientRect()
    requestAnimationFrame(() => svg.classList.remove('conv-anim'))
  }

  return (
    <div className="eval-row" id="eval-quality">
      <div>
        <p className="eval-row-kicker">Finding 02 · Quality &amp; Consistency</p>
        <h3 className="eval-row-title">Did Faster Advice Change the Recommendation?</h3>
        <p className="ed-prose">
          Speed alone is not enough. I also evaluated whether ModelPilot recommended the same
          configuration as the alternative approaches and whether its supporting reasoning was
          useful and well-grounded.
        </p>
        <p className="ed-prose">
          <strong>All three approaches selected the same primary model and reasoning-effort
          combination in every test case.</strong>
        </p>
        <p className="ed-prose">
          Recommendations were also assessed on a 100-point rubric covering task understanding,
          suitability, evidence, eligibility, practical guidance, and conciseness. ModelPilot
          scored higher in one clean comparison and lower in the other; both approaches received
          full marks for understanding the task and selecting a suitable configuration.
        </p>
      </div>

      <div className="viz-stage" role="group" aria-label="Recommendation agreement and quality scoring">
        <div className="viz-head">
          <span className="viz-kicker"><strong>{CASES.length} of {CASES.length} Test Cases</strong> · All Three Agreed</span>
          <select
            className="dash-select"
            aria-label="Select test case to view shared recommendation"
            value={sel}
            onChange={e => onChange(e.target.value as EvalCase['id'])}
          >
            {['claude-a', 'codex-a', 'codex-b', 'claude-b'].map(id => (
              <option key={id} value={id}>{CASES.find(x => x.id === id)!.label}</option>
            ))}
          </select>
        </div>

        <svg
          ref={svgRef}
          viewBox="0 0 520 154"
          fill="none"
          role="img"
          aria-label={`Three advisory approaches converging on the same primary recommendation: ${c.recModel}, ${c.recEffort}`}
        >
          <path className="conv-path" d="M160 28 C236 28, 240 77, 296 77" stroke="var(--mp-accent)" strokeWidth="1.8" />
          <path className="conv-path" d="M160 77 H296" stroke="var(--lede)" strokeWidth="1.4" />
          <path className="conv-path" d="M160 126 C236 126, 240 77, 296 77" stroke="var(--lede)" strokeWidth="1.4" />

          <rect x="8" y="10" width="152" height="36" rx="8" fill="rgba(var(--mp-accent-rgb), 0.09)" stroke="var(--mp-accent)" strokeWidth="1.2" />
          <text x="22" y="32" fontFamily={SANS} fontSize="12.5" fontWeight="600" fill="var(--mp-accent)">ModelPilot</text>
          <rect x="8" y="59" width="152" height="36" rx="8" fill="var(--surface-solid)" stroke="var(--rule)" />
          <text x="22" y="81" fontFamily={SANS} fontSize="12.5" fontWeight="500" fill="var(--mp-prose)">Web-Enabled AI</text>
          <rect x="8" y="108" width="152" height="36" rx="8" fill="var(--surface-solid)" stroke="var(--rule)" />
          <text x="22" y="130" fontFamily={SANS} fontSize="12.5" fontWeight="500" fill="var(--mp-prose)">Model Picker</text>

          <rect x="296" y="34" width="216" height="86" rx="12" fill="var(--ink)" />
          <text x="314" y="58" fontFamily={MONO} fontSize="9.5" fill="var(--mp-term-accent)" letterSpacing="0.08em">SHARED RECOMMENDATION</text>
          <text x="314" y="83" fontFamily={SANS} fontSize="16" fontWeight="600" fill="var(--surface-solid)">{c.recModel}</text>
          <text x="314" y="104" fontFamily={MONO} fontSize="11.5" fill="var(--mp-term-soft)">{c.recEffort}</text>
        </svg>

        <div className="qual-subpanel">
          <div className="qual-subhead">
            <strong>Clean Quality Rubric Scores (0–100)</strong>
            <span>Two clean pairings · 1 win, 1 loss</span>
          </div>
          <div className="qual-grid">
            {QUALITY_PAIRS.map(q => (
              <div className="qual-card" key={q.title}>
                <div className="qual-title">{q.title}</div>
                <div className="qual-bar-row">
                  <span className="qual-arm is-mp">ModelPilot</span>
                  <div className="qual-track"><div className="qual-fill-mp" style={{ width: `${q.modelpilot}%` }} /></div>
                  <span className="qual-score is-mp">{q.modelpilot.toFixed(1)}</span>
                </div>
                <div className="qual-bar-row">
                  <span className="qual-arm">Web AI</span>
                  <div className="qual-track"><div className="qual-fill-web" style={{ width: `${q.web}%` }} /></div>
                  <span className="qual-score">{q.web.toFixed(1)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/** Finding 03: observed tool-scope adherence, with a case-level inspector. */
function ComplianceRow() {
  const [sel, setSel] = useState('mp-ca')
  const detail = COMP_DETAILS[sel]

  return (
    <div className="eval-row" id="eval-rules">
      <div>
        <p className="eval-row-kicker">Finding 03 · Tool-Scope Adherence</p>
        <h3 className="eval-row-title">Did the AI Stay Within the Defined Boundaries?</h3>
        <p className="ed-prose">
          Each approach was given specific rules about which tools and information sources it
          could access during testing. I evaluated whether the AI agents followed those
          boundaries without performing additional, unauthorized research or unrelated actions.
        </p>
        <p className="ed-prose">
          <strong>ModelPilot stayed within its assigned tool-access scope in all four observed
          cases.</strong> Observed comparator deviations included additional skill reads,
          directory inspection, or external research outside the assigned experimental scope.
        </p>
        <p className="eval-note">
          This measures observed behavior during testing, not an enforced security guarantee.
        </p>
      </div>

      <div className="viz-stage" role="group" aria-label="Compliance with evaluation rules by test case">
        <div className="viz-head">
          <span className="viz-kicker"><strong>Observed Rule Compliance</strong> · 4 Matched Cases</span>
          <span className="viz-hint">Click or hover any result</span>
        </div>

        <div className="comp-table-wrap">
          <table className="comp-table" aria-label="Case-level compliance across approaches">
            <thead>
              <tr>
                <th scope="col">Approach</th>
                {COMP_COLUMNS.map(h => <th scope="col" key={h}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {COMP_ROWS.map(r => (
                <tr key={r.approach}>
                  <th scope="row" className={`comp-approach${r.isMp ? ' is-mp' : ''}`}>{r.approach}</th>
                  {r.cells.map(cell => (
                    <td key={cell.key}>
                      <button
                        type="button"
                        className={`status-btn st-${cell.status}${sel === cell.key ? ' is-selected' : ''}`}
                        aria-pressed={sel === cell.key}
                        aria-controls="mp-comp-inspector"
                        onMouseEnter={() => setSel(cell.key)}
                        onFocus={() => setSel(cell.key)}
                        onClick={() => setSel(cell.key)}
                      >
                        {COMP_STATUS_TEXT[cell.status]}
                      </button>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="comp-callout-44">
          <strong>4/4</strong>
          <span>ModelPilot stayed within its assigned boundaries in every observed test case.</span>
        </div>

        <div className="comp-inspector" id="mp-comp-inspector" aria-live="polite">
          <strong>{detail.head}:</strong> {detail.body}
        </div>
      </div>
    </div>
  )
}

/** §05: comparative evaluation, three findings, limits, and the deep-dive handoff. */
export default function ModelPilotEvaluation({ onOpenDeepDive }: { onOpenDeepDive: () => void }) {
  return (
    <RevealSection id="evaluation">
      <p className="sec-kicker"><b>05</b>Comparative Evaluation</p>
      <h2 className="sec-title">Evaluating <span className="muted">ModelPilot</span></h2>

      <div style={{ marginTop: 16, maxWidth: '70ch' }}>
        <p className="ed-prose">
          I compared ModelPilot against two alternative ways of obtaining model and reasoning
          recommendations to assess response time, recommendation quality, and adherence to the
          defined evaluation rules.
        </p>
      </div>

      <div className="arm-cards" role="list" aria-label="Evaluated approaches">
        <article className="arm-card is-mp" role="listitem">
          <h3 className="arm-card-name">ModelPilot</h3>
          <p className="arm-card-desc">Uses reviewed model intelligence already available through the installed skill.</p>
        </article>
        <article className="arm-card" role="listitem">
          <h3 className="arm-card-name">Web-Enabled AI Advice</h3>
          <p className="arm-card-desc">The AI agent researches official model documentation online before making a recommendation.</p>
        </article>
        <article className="arm-card" role="listitem">
          <h3 className="arm-card-name">
            <ExtLink href={MP_LINKS.modelPicker} className="ed-link-inline" style={{ color: 'var(--ink)' }}>Model Picker ↗</ExtLink>
          </h3>
          <p className="arm-card-desc">
            An existing open-source skill that recommends configurations using predefined task classifications and model mappings.
          </p>
        </article>
      </div>

      <div className="eval-scenarios" role="list" aria-label="Evaluation test scenarios">
        <div className="eval-scen-card" role="listitem">
          <p className="eval-scen-kicker">Scenario A · Simple Task</p>
          <h3 className="eval-scen-title">Straightforward Implementation</h3>
          <p className="eval-scen-desc">Fix a known software bug with clearly defined requirements and existing tests.</p>
          <p className="eval-scen-obj"><strong>Objective:</strong> Identify when less reasoning may be sufficient.</p>
        </div>
        <div className="eval-scen-card" role="listitem">
          <p className="eval-scen-kicker">Scenario B · Complex Task</p>
          <h3 className="eval-scen-title">Complex System Investigation</h3>
          <p className="eval-scen-desc">Investigate why a dashboard displays outdated data despite previous attempted fixes.</p>
          <p className="eval-scen-obj"><strong>Objective:</strong> Identify when deeper reasoning may be necessary.</p>
        </div>
      </div>

      <div
        className="eval-design-strip"
        role="img"
        aria-label="Comparative evaluation design: 2 development scenarios times 2 AI environments times 3 advisory approaches equals 12 recommendations"
      >
        <p className="eval-design-kicker">Comparative Evaluation Design</p>
        <div className="eval-design-eq">
          <div><div className="eval-design-num">2</div><div className="eval-design-lbl">Development scenarios</div></div>
          <span className="eval-design-op" aria-hidden="true">×</span>
          <div><div className="eval-design-num">2</div><div className="eval-design-lbl">AI environments</div></div>
          <span className="eval-design-op" aria-hidden="true">×</span>
          <div><div className="eval-design-num">3</div><div className="eval-design-lbl">Advisory approaches</div></div>
          <span className="eval-design-op" aria-hidden="true">=</span>
          <div><div className="eval-design-num accent">12</div><div className="eval-design-lbl">Recommendations</div></div>
        </div>
      </div>

      <LatencyRow />
      <AgreementRow />
      <ComplianceRow />

      <aside className="limits-box" aria-label="Study limitations">
        Exploratory evaluation across four matched cases, using single-run timings and unblinded
        scoring. Downstream software quality, inference-compute savings, and subscription savings
        were not measured.
      </aside>

      <button type="button" className="deep-dive-cta" onClick={onOpenDeepDive}>
        <span>Explore the full evaluation methodology and test results</span>
        <span aria-hidden="true">↓</span>
      </button>
    </RevealSection>
  )
}
