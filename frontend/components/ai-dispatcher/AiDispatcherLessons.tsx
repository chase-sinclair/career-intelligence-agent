import { AD_LESSONS } from '@/lib/ai-dispatcher-data'
import { RevealSection } from './shared'

/** §07: three takeaways from the pilot. */
export default function AiDispatcherLessons() {
  return (
    <RevealSection id="lessons" labelledBy="lessons-heading">
      <div className="section-header">
        <p className="sec-kicker"><b>07</b>{AD_LESSONS.eyebrow}</p>
        <h2 id="lessons-heading" className="sec-title">
          Three takeaways <span className="muted">from the pilot.</span>
        </h2>
      </div>
      <div className="ls-grid">
        {AD_LESSONS.lessons.map((l, i) => (
          <article className="ls-item" key={l.title}>
            <span className="ls-num">{i + 1}</span>
            <h3>{l.title}</h3>
            <p>{l.text}</p>
          </article>
        ))}
      </div>
    </RevealSection>
  )
}
