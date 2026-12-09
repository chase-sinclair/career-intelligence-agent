import Link from 'next/link'
import { askHref } from '@/lib/profile-data'
import { AD_ASK_PROMPT, AD_CLOSING } from '@/lib/ai-dispatcher-data'
import { Icon } from './icons'
import { ExtLink, RevealSection } from './shared'

/** Closing: follow on X or read the code, then back to the index or ask about the project. */
export default function AiDispatcherClosing() {
  const c = AD_CLOSING
  return (
    <RevealSection id="closing" labelledBy="closing-heading" className="closing-section">
      <div className="closing-box">
        <div className="closing-copy">
          <h2 id="closing-heading" className="closing-heading">
            Follow the product <span className="muted">in real time.</span>
          </h2>
          <p className="closing-description">{c.description}</p>
        </div>
        <div className="closing-actions">
          <ExtLink href={c.ctaUrl} className="cta-dark-pill">
            <Icon name="x" className="btn-icon" />
            <span>{c.ctaLabel}</span>
            <Icon name="arrowUpRight" className="btn-arrow" />
          </ExtLink>
          <ExtLink href={c.repoUrl} className="cta-ghost-pill">
            <Icon name="github" className="btn-icon" />
            <span>{c.repoLabel}</span>
            <Icon name="arrowUpRight" className="btn-arrow" />
          </ExtLink>
        </div>
      </div>

      <footer className="case-footer" aria-label="Portfolio navigation">
        <Link href="/projects" className="crumb-back">← Back to Projects</Link>
        <Link href={askHref(AD_ASK_PROMPT)} className="cta-ghost-pill">Ask About The AI Dispatcher ↗</Link>
      </footer>
    </RevealSection>
  )
}
