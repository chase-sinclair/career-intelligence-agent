import { AD_OVERVIEW } from '@/lib/ai-dispatcher-data'
import { Check } from './icons'
import { RevealSection } from './shared'

/** §02: why I built it, the product challenge, and what I owned. */
export default function AiDispatcherOverview() {
  const o = AD_OVERVIEW
  const [lead, ...rest] = o.paragraphs
  return (
    <RevealSection id="overview" labelledBy="overview-heading">
      <p className="sec-kicker"><b>02</b>Overview</p>
      <h2 id="overview-heading" className="sec-title">
        Why I <span className="muted">built it</span>
      </h2>
      <div className="ov-top">
        <p className="ov-lead">{lead}</p>
        <div className="ov-story">
          {rest.map((text) => <p className="ed-prose" key={text}>{text}</p>)}
        </div>
      </div>
      <div className="ov-challenge">
        <span className="ov-challenge-label">{o.challengeLabel}</span>
        <p className="ov-challenge-text">{o.challenge}</p>
      </div>
      <div className="ov-own">
        <h3 className="ov-own-label">{o.roleHeading}</h3>
        <ul className="ov-own-list">
          {o.contributions.map((item) => (
            <li className="ov-own-item" key={item}>
              <span className="ov-own-check" aria-hidden="true"><Check /></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </RevealSection>
  )
}
