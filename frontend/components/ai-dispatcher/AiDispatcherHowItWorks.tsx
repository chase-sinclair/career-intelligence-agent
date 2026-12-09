'use client'

import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { prefersReducedMotion } from '@/components/profile/hooks'
import { AD_ARCHITECTURE, HIW_VIGNETTES as V, type AdStep } from '@/lib/ai-dispatcher-data'
import { Check, Icon } from './icons'
import { XPostHeader } from './AiDispatcherFormats'
import { JumpLink, moStagger, onFirstView, RevealSection } from './shared'

const PANEL_ITEMS =
  '.hiw-copy > *, .hiw-vig > *, .hiw-claims li, .hiw-qa li, .hiw-tg-body > *, .hiw-chip-cloud > *, .x-post-content > *'

function Vignette({ id }: { id: AdStep['id'] }) {
  switch (id) {
    case 'gather':
      return (
        <div className="hiw-vig hiw-vig-gather">
          <div className="hiw-trigger">
            <span className="hiw-trigger-cmd">{V.gather.command}</span>
            <span>{V.gather.trigger}</span>
          </div>
          <p className="hiw-vig-label">{V.gather.sourcesLabel}</p>
          <div className="hiw-chip-cloud">
            {V.gather.sources.map((s) => <span className="hiw-chip" key={s}>{s}</span>)}
            <span className="hiw-chip hiw-chip-more">{V.gather.more}</span>
          </div>
          <p className="hiw-vig-label">{V.gather.socialLabel}</p>
          <div className="hiw-chip-cloud">
            <span className="hiw-chip hiw-chip-dashed"><Icon name="grok" className="hiw-chip-icon" />{V.gather.social}</span>
          </div>
          <div className="hiw-result-card">
            <strong>{V.gather.resultTitle}</strong>
            <span>{V.gather.resultText}</span>
          </div>
        </div>
      )
    case 'check':
      return (
        <div className="hiw-vig hiw-vig-check">
          <div className="hiw-panel-card">
            <div className="hiw-panel-card-head">
              <span>{V.check.head}</span>
              <span className="hiw-mini-tag"><Icon name="gemini" className="hiw-chip-icon" />{V.check.model}</span>
            </div>
            <ul className="hiw-claims">
              {V.check.rows.map((r) => (
                <li className={`hiw-claim hiw-claim-${r.status}`} key={r.status}>
                  <span className="hiw-claim-text">{r.text}</span>
                  <span className="hiw-claim-status">{r.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )
    case 'write':
      return (
        <div className="hiw-vig hiw-vig-write">
          <div className="hiw-panel-card hiw-draft">
            <div className="hiw-panel-card-head">
              <span>{V.write.head}</span>
              <span className="hiw-mini-tag"><Icon name="claude" className="hiw-chip-icon" />{V.write.model}</span>
            </div>
            <p className="hiw-draft-caption">{V.write.caption}</p>
            {V.write.lines.map((l) => <p className="hiw-draft-line" key={l}>{l}</p>)}
            <p className="hiw-draft-line hiw-typing">{V.write.typing}<span className="hiw-caret" aria-hidden="true" /></p>
          </div>
          <ul className="hiw-qa">
            {V.write.checks.map((c) => <li key={c}><Check />{c}</li>)}
          </ul>
        </div>
      )
    case 'approve':
      return (
        <div className="hiw-vig hiw-vig-approve">
          <div className="hiw-tg">
            <div className="hiw-tg-head">
              <Icon name="telegram" className="hiw-chip-icon" />
              <span>{V.approve.head}</span>
              <span className="hiw-tg-private">{V.approve.privateTag}</span>
            </div>
            <div className="hiw-tg-body">
              <div className="hiw-bubble hiw-bubble-bot">
                <strong>{V.approve.ready.title}</strong>
                <span>{V.approve.ready.text}</span>
              </div>
              <div className="hiw-bubble hiw-bubble-me">{V.approve.reply}</div>
              <div className="hiw-bubble hiw-bubble-bot">
                <strong>{V.approve.revised.title}</strong>
                <span>{V.approve.revised.text}</span>
              </div>
              <div className="hiw-tg-keys">
                <span className="hiw-tg-key hiw-tg-key-wide">{V.approve.keys.sources}</span>
                <span className="hiw-tg-key">{V.approve.keys.changes}</span>
                <span className="hiw-tg-key hiw-tg-key-go">{V.approve.keys.approve}</span>
              </div>
            </div>
          </div>
        </div>
      )
    case 'publish':
      return (
        <div className="hiw-vig hiw-vig-publish">
          <article className="hiw-x-card" aria-label="Example published post">
            <XPostHeader avatarAlt="" />
            <div className="x-post-body">
              <p className="x-caption">{V.publish.caption}</p>
              <div className="x-post-content">
                {V.publish.lines.map((l) => <p className="x-lead-line" key={l}>{l}</p>)}
              </div>
            </div>
            <div className="hiw-x-foot">
              <span className="hiw-x-live"><span className="st-dot" aria-hidden="true" />{V.publish.status}</span>
            </div>
          </article>
        </div>
      )
  }
}

/**
 * §04: the five-step walkthrough. A step rail (tablist, roving tabindex, ←/→) drives one
 * panel of copy plus an illustration. The panel's entry stagger plays the first time the
 * section is seen and on each change after that; it never resets a step the visitor already
 * picked (the prototype's go(current) fix).
 */
export default function AiDispatcherHowItWorks() {
  const { eyebrow, description, steps } = AD_ARCHITECTURE
  const total = steps.length
  const [current, setCurrent] = useState(0)
  const shell = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const seen = useRef(false)
  const [swapKey, setSwapKey] = useState(0)

  const animatePanel = () => {
    const el = panel.current
    if (!el) return
    if (typeof Element.prototype.animate === 'function' && !prefersReducedMotion()) {
      moStagger(Array.from(el.querySelectorAll(PANEL_ITEMS)), { step: 45, distance: 6, duration: 440 })
    } else {
      setSwapKey((k) => k + 1)
    }
  }

  // First view: play the entry for whichever step is current, without resetting it.
  useEffect(() => {
    const el = shell.current
    if (!el || !('IntersectionObserver' in window)) { seen.current = true; return }
    return onFirstView(el, () => { seen.current = true; animatePanel() }, 0.3)
  }, [])

  // Later changes animate in as soon as the new panel is in the DOM.
  useLayoutEffect(() => {
    if (seen.current) animatePanel()
  }, [current])

  const go = (index: number, focus = false) => {
    if (index < 0 || index >= total) return
    seen.current = true
    setCurrent(index)
    if (focus) tabs.current[index]?.focus()
  }

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(Math.min(current + 1, total - 1), true) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(Math.max(current - 1, 0), true) }
  }

  const step = steps[current]
  const next = current === total - 1 ? 0 : current + 1

  return (
    <RevealSection id="architecture" labelledBy="architecture-heading">
      <div className="section-header">
        <p className="sec-kicker"><b>04</b>{eyebrow}</p>
        <h2 id="architecture-heading" className="sec-title">
          From headline <span className="muted">to published post.</span>
        </h2>
        <p className="section-description">{description}</p>
      </div>

      <div className="viz-stage hiw-shell" ref={shell}>
        <div className="hiw-steps" role="tablist" aria-label="Steps in the publishing workflow">
          <div className="hiw-track" aria-hidden="true">
            <span className="hiw-track-fill" style={{ transform: `scaleX(${total > 1 ? current / (total - 1) : 1})` }} />
          </div>
          {steps.map((s, i) => (
            <button
              key={s.id}
              ref={(el) => { tabs.current[i] = el }}
              type="button"
              className={`hiw-step${i === current ? ' is-active' : ''}${i <= current ? ' is-done' : ''}${s.human ? ' hiw-step-human' : ''}`}
              role="tab"
              id={`hiw-tab-${s.id}`}
              aria-controls="hiw-panel"
              aria-selected={i === current}
              tabIndex={i === current ? 0 : -1}
              onClick={() => go(i)}
              onKeyDown={onKey}
            >
              <span className="hiw-dot"><span className="hiw-dot-num">{i + 1}</span></span>
              <span className="hiw-step-verb">{s.verb}{s.human && <span className="hiw-you">You</span>}</span>
              <span className="hiw-step-short">{s.short}</span>
            </button>
          ))}
        </div>

        <div
          ref={panel}
          className={`hiw-panel${swapKey % 2 ? ' is-swapping' : ''}`}
          id="hiw-panel"
          role="tabpanel"
          aria-live="polite"
          aria-labelledby={`hiw-tab-${step.id}`}
        >
          <div className="hiw-panel-grid" key={`${step.id}-${swapKey}`}>
            <div className="hiw-copy">
              <p className="hiw-step-count">
                Step {current + 1} of {total}
                {step.human && <span className="hiw-human-tag">Human step</span>}
              </p>
              <h3 className="hiw-step-title">{step.title}</h3>
              <p className="hiw-step-body">{step.body}</p>
              <p className="hiw-why"><span>Why it matters</span>{step.why}</p>
              <div className="hiw-tools">
                {step.tools.map((t) => (
                  <span className="hiw-tool" key={t.name}><Icon name={t.icon} className="hiw-tool-icon" />{t.name}</span>
                ))}
              </div>
              <div className="hiw-nav">
                <button
                  type="button"
                  className="hiw-nav-btn"
                  disabled={current === 0}
                  aria-label="Previous step"
                  onClick={() => go(current - 1)}
                >
                  ←
                </button>
                <button type="button" className="hiw-nav-btn hiw-nav-next" onClick={() => go(next)}>
                  {current === total - 1 ? '↺ Start again' : `Next: ${steps[next].verb} →`}
                </button>
              </div>
            </div>
            <div className="hiw-visual"><Vignette id={step.id} /></div>
          </div>
        </div>

        <div className="hiw-behind">
          <span className="hiw-behind-note">
            Every step runs as an n8n workflow. Supabase stores the permitted evidence and operational records:
            drafts, approvals and costs.
          </span>
          <JumpLink to="technical-details" className="hiw-deep-link">Full technical breakdown ↓</JumpLink>
        </div>
      </div>
    </RevealSection>
  )
}
