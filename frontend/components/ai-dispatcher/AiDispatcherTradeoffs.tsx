import { AD_LEAN, AD_TECH_STACK } from '@/lib/ai-dispatcher-data'
import { Icon } from './icons'
import { RevealSection } from './shared'

/**
 * §06: the projected monthly cost against the $15 budget, measured and projected facts
 * (each tagged), three trade-off cards, and the "Built with" row.
 */
export default function AiDispatcherTradeoffs() {
  const s = AD_LEAN
  const used = s.costSegments.reduce((a, seg) => a + seg.amount, 0)
  const items = AD_TECH_STACK.groups.flatMap((g) => g.items)

  return (
    <RevealSection id="tradeoffs" labelledBy="tradeoffs-heading">
      <div className="section-header">
        <p className="sec-kicker"><b>06</b>{s.eyebrow}</p>
        <h2 id="tradeoffs-heading" className="sec-title">
          Designed to run for about <span className="muted">$12 a month.</span>
        </h2>
        <p className="section-description">{s.description}</p>
      </div>

      <div className="ln-grid">
        <div className="viz-stage ln-cost">
          <p className="ev-card-sub"><span className="ev-kind">Projected</span>Monthly operating cost</p>
          <p className="ln-big">{s.costRange}<span> of a ${s.budget} budget</span></p>
          <div className="ln-bar" aria-hidden="true">
            {s.costSegments.map((seg, i) => (
              <span key={seg.label} className={`ln-seg ln-seg-${i}`} style={{ width: `${(seg.amount / s.budget) * 100}%` }} />
            ))}
            <span className="ln-seg ln-headroom" style={{ width: `${((s.budget - used) / s.budget) * 100}%` }} />
          </div>
          <ul className="ln-legend">
            {s.costSegments.map((seg, i) => (
              <li key={seg.label}><span className={`ln-key ln-seg-${i}`} />{seg.label}<strong>{seg.display}</strong></li>
            ))}
            <li><span className="ln-key ln-headroom" />Headroom at the midpoint<strong>~$3</strong></li>
          </ul>
          <div className="ln-facts">
            {s.costFacts.map((f) => (
              <div className="ln-fact" key={f.label}>
                <em className={`ev-kind${f.kind === 'Measured' ? ' ev-kind-measured' : ''}`}>{f.kind}</em>
                <strong>{f.value}</strong>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="ln-decisions">
          {s.decisions.map((d) => (
            <article className="ln-decision" key={d.title}>
              <h3>{d.title}</h3>
              <p>{d.choice}</p>
              <p className="ln-tradeoff"><span>Trade-off</span>{d.cost}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="bw">
        <p className="hiw-behind-label">Built with</p>
        <ul className="bw-list">
          {items.map((item) => (
            <li className="bw-item" key={item.id}>
              <span className="bw-icon"><Icon name={item.icon} className="hiw-tool-icon" /></span>
              <span className="bw-name">{item.name}</span>
              <span className="bw-role">{item.role}</span>
            </li>
          ))}
        </ul>
      </div>
    </RevealSection>
  )
}
