import { IMPROVEMENTS, MP_LINKS, V1_KPIS } from '@/lib/modelpilot-data'
import { ExtLink, RevealSection } from './shared'

/**
 * §06: Final Personal V1. These counts come from the separate native
 * acceptance pool (f7bd999 / 136ab7c), never from the comparative study.
 */
export default function ModelPilotValidation() {
  return (
    <RevealSection id="validation">
      <p className="sec-kicker"><b>06</b>Product Validation</p>
      <h2 className="sec-title">From Prototype <span className="muted">to Validated Skill</span></h2>

      <p className="ed-prose" style={{ marginTop: 14, maxWidth: '68ch' }}>
        Findings from the comparative evaluation were used to improve the skill&rsquo;s
        recommendations, evidence citations, and guidance for changing AI configurations. The
        refined product was subsequently tested across three native AI development clients.
      </p>

      <div className="improve-grid" role="list" aria-label="Key product refinements">
        {IMPROVEMENTS.map(i => (
          <div className="improve-cell" role="listitem" key={i.title}>
            <h3 className="improve-title">{i.title}</h3>
            <p className="improve-desc">{i.desc}</p>
          </div>
        ))}
      </div>

      <div className="val-kpis-3" role="list" aria-label="Final V1 acceptance metrics">
        {V1_KPIS.map(k => (
          <div className="val-card" role="listitem" key={k.label}>
            <div className={`val-num${k.accent ? ' accent' : ''}`}>{k.value}</div>
            <div className="val-lbl">{k.label}</div>
            <div className="val-sub">{k.sub}</div>
          </div>
        ))}
      </div>
      <p className="kpi-footnote">
        Metrics reflect final V1 helper-backed native acceptance testing, conducted separately from
        the earlier comparative evaluation.
      </p>

      <p className="ed-prose" style={{ marginTop: 22, maxWidth: '68ch' }}>
        By bringing structured model and reasoning guidance directly into everyday coding sessions,
        ModelPilot gives solo developers and engineering teams a practical way to use token budgets
        and AI resources more intentionally, reserving deeper compute for complex work without
        breaking their workflow.
      </p>

      <div className="hero-actions" style={{ marginTop: 18 }}>
        <ExtLink href={MP_LINKS.acceptance} className="cta-ghost-pill">Native Acceptance Report ↗</ExtLink>
      </div>
    </RevealSection>
  )
}
