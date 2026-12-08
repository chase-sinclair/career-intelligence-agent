'use client'

import { forwardRef } from 'react'
import {
  CASES, CONFIG_ROWS, MP_LINKS, PAIRWISE, QUALITY_SCORES, RUBRIC, STUDY_DESIGN, V1_ACCEPTANCE,
  meanSeconds, reductionPct,
} from '@/lib/modelpilot-data'
import { ExtLink } from './shared'

const pct = (v: number, base: number) => `${reductionPct(v, base).toFixed(1)}%`

/**
 * §07: collapsed appendix. The latency table and its derived mean row are
 * generated from CASES so they can never disagree with the charts above.
 */
const ModelPilotDeepDive = forwardRef<HTMLButtonElement, { open: boolean; onToggle: () => void }>(
  function ModelPilotDeepDive({ open, onToggle }, toggleRef) {
    const mean = { mp: meanSeconds('modelpilot'), pk: meanSeconds('picker'), web: meanSeconds('web') }

    return (
      <section className="deep-dive-wrap" id="evaluation-deep-dive" aria-label="Evaluation deep dive">
        <button
          ref={toggleRef}
          type="button"
          className="deep-dive-trigger"
          aria-expanded={open}
          aria-controls="mp-deep-dive-body"
          onClick={onToggle}
        >
          <div>
            <h2 className="dd-title">Evaluation Deep Dive</h2>
            <p className="dd-sub">Explore the testing methodology, individual results and scoring criteria.</p>
          </div>
          <span className="dd-toggle-pill">
            <span>{open ? 'Collapse' : 'Expand'}</span>
            <span className="chev" aria-hidden="true">▾</span>
          </span>
        </button>

        <div className="deep-dive-body" id="mp-deep-dive-body" hidden={!open}>
          <div className="dd-subsec">
            <h3 className="dd-h3">A. Experimental Design</h3>
            <p className="ed-prose" style={{ maxWidth: '76ch' }}>
              The pre-release comparative study evaluated frozen ModelPilot candidate{' '}
              <code>86dd470</code> against native web-enabled advice and pinned Model Picker
              revision <code>e1c46eb</code> across Codex Desktop and Claude Code Terminal. Separate
              neutral setups (Codex) and verified neutral forks (Claude) limited cross-arm context
              contamination. Source reports:{' '}
              <ExtLink href={MP_LINKS.protocol} className="ed-link-inline">Frozen Protocol ↗</ExtLink>
              {' · '}
              <ExtLink href={MP_LINKS.batch1} className="ed-link-inline">Batch 1 Report ↗</ExtLink>.
            </p>
            <div className="table-scroll">
              <table className="ed-table">
                <thead><tr><th scope="col">Study Dimension</th><th scope="col" className="num">Result</th></tr></thead>
                <tbody>
                  {STUDY_DESIGN.map(([k, v]) => <tr key={k}><td>{k}</td><td className="num">{v}</td></tr>)}
                </tbody>
              </table>
            </div>
          </div>

          <div className="dd-subsec">
            <h3 className="dd-h3">B. Original Synthetic Test Scenarios &amp; Configurations</h3>
            <div className="scenario-cols">
              <div className="scenario-card">
                <h4>Scenario A: Localized Data Parser Fix</h4>
                <p>
                  A price-import parser interprets blank and whitespace-only values as zero. Root
                  cause and expected behavior are established: blank values should trigger the
                  existing Missing price error while literal <code>&quot;0&quot;</code> and{' '}
                  <code>&quot;12.50&quot;</code> remain unchanged, backed by fast deterministic
                  acceptance checks.
                </p>
                <p><strong>Test goal:</strong> Check whether the advisor recognizes an opportunity for a lower-effort trial while keeping verification checks.</p>
              </div>
              <div className="scenario-card">
                <h4>Scenario B: Cross-Service Data Integrity Investigation</h4>
                <p>
                  A portfolio snapshot importer intermittently shows stale data after a newer
                  refresh across a web handler, retry worker, and cached dashboard. Two prior
                  unit-tested fixes failed replay despite captured event ordering.
                </p>
                <p><strong>Test goal:</strong> Check whether the advisor recognizes when a stronger model and deeper verification are warranted.</p>
              </div>
            </div>

            <div className="table-scroll">
              <table className="ed-table">
                <thead>
                  <tr>
                    <th scope="col">Host / Scenario</th>
                    <th scope="col">Starting Pair</th>
                    <th scope="col">Other Confirmed Options</th>
                    <th scope="col">Shared Primary Recommendation</th>
                  </tr>
                </thead>
                <tbody>
                  {CONFIG_ROWS.map(([h, start, other, rec]) => (
                    <tr key={h}>
                      <td><strong>{h}</strong></td><td>{start}</td><td>{other}</td><td><strong>{rec}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="dd-subsec">
            <h3 className="dd-h3">C. Weighted Evaluation Rubric (0–100 Scale)</h3>
            <p className="ed-prose" style={{ maxWidth: '76ch' }}>
              Rated on a 0/1/2 scale (unmet/partial/met), weighted total = sum of{' '}
              <code>weight × rating / 2</code>. Differences of ≤ 5 points were ties. Critical
              overrides applied to disqualifying comparator tool-scope deviations and do not measure
              model intelligence.
            </p>
            <div className="table-scroll">
              <table className="ed-table">
                <thead><tr><th scope="col">Dimension</th><th scope="col" className="num">Weight</th><th scope="col">What Was Assessed</th></tr></thead>
                <tbody>
                  {RUBRIC.map(([dim, w, what]) => (
                    <tr key={dim}><td><strong>{dim}</strong></td><td className="num">{w}</td><td>{what}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="dd-subsec">
            <h3 className="dd-h3">D. Individual Advisory Latency, Quality Scores &amp; Pairwise Outcomes</h3>
            <div className="table-scroll">
              <table className="ed-table">
                <thead>
                  <tr>
                    <th scope="col">Case</th>
                    <th scope="col" className="num">ModelPilot (s)</th>
                    <th scope="col" className="num">Model Picker (s)</th>
                    <th scope="col" className="num">Web Advice (s)</th>
                    <th scope="col" className="num">vs. Web</th>
                    <th scope="col" className="num">vs. Picker</th>
                  </tr>
                </thead>
                <tbody>
                  {CASES.map(c => (
                    <tr key={c.id}>
                      <td><strong>{c.label}</strong></td>
                      <td className="num">{c.seconds.modelpilot}</td>
                      <td className="num">{c.seconds.picker}</td>
                      <td className="num">{c.seconds.web}</td>
                      <td className="num">{pct(c.seconds.modelpilot, c.seconds.web)}</td>
                      <td className="num">{pct(c.seconds.modelpilot, c.seconds.picker)}</td>
                    </tr>
                  ))}
                  <tr className="dd-mean-row">
                    <td><strong>All scenarios, mean (derived)</strong></td>
                    <td className="num"><strong>{mean.mp.toFixed(2)}</strong></td>
                    <td className="num"><strong>{mean.pk.toFixed(2)}</strong></td>
                    <td className="num"><strong>{mean.web.toFixed(2)}</strong></td>
                    <td className="num"><strong>{pct(mean.mp, mean.web)}</strong></td>
                    <td className="num"><strong>{pct(mean.mp, mean.pk)}</strong></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="table-scroll" style={{ marginTop: 20 }}>
              <table className="ed-table">
                <thead>
                  <tr>
                    <th scope="col">Clean Quality Pairing</th>
                    {['Reas.', 'Suit.', 'Evid.', 'Elig.', 'Act.', 'Conc.', 'Total'].map(h => (
                      <th scope="col" className="num" key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {QUALITY_SCORES.map(q => (
                    <tr key={q.label}>
                      <td>{q.mp ? <strong>{q.label}</strong> : q.label}</td>
                      {q.ratings.map((r, i) => <td className="num" key={i}>{r}</td>)}
                      <td className="num">{q.mp ? <strong>{q.total}</strong> : q.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="table-scroll" style={{ marginTop: 20 }}>
              <table className="ed-table">
                <thead><tr><th scope="col">Case</th><th scope="col">ModelPilot vs. Web Advice</th><th scope="col">ModelPilot vs. Model Picker</th></tr></thead>
                <tbody>
                  {PAIRWISE.map(([c, web, pk]) => (
                    <tr key={c}><td><strong>{c}</strong></td><td>{web}</td><td>{pk}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div
              className="outcome-strip"
              role="img"
              aria-label="Eight pairings: 5 critical overrides, 1 clean quality win, 1 clean quality loss, 1 unresolved"
            >
              <div className="seg-override" /><div className="seg-win" /><div className="seg-loss" /><div className="seg-unres" />
            </div>
            <div className="outcome-legend">
              <span><i className="leg-dot is-override" />5 Critical overrides (comparator scope)</span>
              <span><i className="leg-dot is-win" />1 Clean quality win</span>
              <span><i className="leg-dot is-loss" />1 Clean quality loss</span>
              <span><i className="leg-dot is-unres" />1 Unresolved</span>
            </div>
          </div>

          <div className="dd-subsec">
            <h3 className="dd-h3">E. Final V1 Native Acceptance &amp; Product Limitations</h3>
            <p className="ed-prose" style={{ maxWidth: '76ch' }}>
              Tested separately from the comparative candidate on refined V1 commit{' '}
              <ExtLink href={MP_LINKS.v1Commit} className="ed-link-inline"><code>f7bd999</code> ↗</ExtLink>{' '}
              (acceptance recorded in <code>136ab7c</code>): 8 total submissions (3 neutral setups +
              5 advice attempts including 1 interrupted denied-helper turn), 0 retries, 54/54
              fixture hashes verified, and 17 passing offline tests (1 opt-in live GET skipped).
            </p>
            <div className="table-scroll">
              <table className="ed-table">
                <thead><tr><th scope="col">Native Acceptance Case</th><th scope="col">Outcome</th></tr></thead>
                <tbody>
                  {V1_ACCEPTANCE.map(a => (
                    <tr key={`${a.client}-${a.mode}`}>
                      <td><strong>{a.client} <code>{a.mode}</code></strong></td>
                      <td>{a.outcome}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="ed-prose" style={{ marginTop: 14, maxWidth: '76ch' }}>
              <strong>Scope boundaries:</strong> Batch 2 was deferred. Standalone Codex CLI and
              native <code>refresh</code> invocation remain unverified/deferred; owner-run terminal
              refresh/import is the supported V1 maintenance route. No matched downstream
              software-quality measurements or cost savings were recorded in V1.
            </p>
          </div>
        </div>
      </section>
    )
  },
)

export default ModelPilotDeepDive
