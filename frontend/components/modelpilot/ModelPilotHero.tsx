'use client'

import { useEffect, useState } from 'react'
import { prefersReducedMotion } from '@/components/profile/hooks'
import {
  HERO_CONVOS, HERO_KPIS, HERO_TIMING as T, MP_LINKS, type HeroHost,
} from '@/lib/modelpilot-data'
import { ExtLink, JumpLink } from './shared'

const HOSTS: HeroHost[] = ['claude', 'codex']

const JUMPS = [
  { to: 'opportunity', n: '02', label: 'The Opportunity' },
  { to: 'agent-skills', n: '03', label: 'Agent Skills & Demo' },
  { to: 'architecture', n: '04', label: 'Architecture' },
  { to: 'evaluation', n: '05', label: 'Evaluation' },
  { to: 'validation', n: '06', label: 'Validation' },
] as const

/**
 * §01: copy, CTAs and the contained dark conversation that walks through
 * discuss, advise, decide. Under reduced motion it renders settled.
 */
export default function ModelPilotHero({ onOpenDeepDive }: { onOpenDeepDive: () => void }) {
  const [host, setHost] = useState<HeroHost>('claude')
  const [run, setRun] = useState(0)
  const [step, setStep] = useState(0)
  const [typed, setTyped] = useState(0)
  const [blink, setBlink] = useState(false)
  const [pulse, setPulse] = useState(false)
  const d = HERO_CONVOS[host]

  useEffect(() => {
    const convo = HERO_CONVOS[host]
    setPulse(false)
    if (prefersReducedMotion()) {
      setStep(5)
      setTyped(convo.cmd.length)
      setBlink(false)
      return
    }
    setStep(0)
    setTyped(0)
    setBlink(false)

    const timers: number[] = []
    const at = (ms: number, fn: () => void) => { timers.push(window.setTimeout(fn, ms)) }

    at(T.step1, () => setStep(1))
    at(T.step2, () => setStep(2))
    at(T.step3, () => {
      setStep(3)
      setBlink(true)
      for (let i = 0; i <= convo.cmd.length; i++) at(i * T.typePerChar, () => setTyped(i))
      const end = (convo.cmd.length + 1) * T.typePerChar
      at(end, () => setBlink(false))
      at(end + T.step4AfterType, () => setStep(4))
      at(end + T.step5AfterType, () => { setStep(5); setPulse(true) })
    })
    return () => timers.forEach(clearTimeout)
  }, [host, run])

  const play = (h: HeroHost) => { setHost(h); setRun(r => r + 1) }
  const msg = (n: number) => `hc-msg${step >= n ? ' show' : ''}`

  return (
    <section aria-label="ModelPilot overview" id="hero">
      <div className="hero-grid">
        <div>
          <h1 className="hero-title">ModelPilot</h1>
          <p className="hero-subtitle">An AI Agent Skill for Claude Code &amp; Codex</p>
          <p className="hero-lead">
            Install ModelPilot directly into your AI development environment to receive
            context-aware model and reasoning-effort recommendations, helping you allocate AI
            resources more efficiently based on the task at hand.
          </p>
          <div className="hero-actions">
            <ExtLink href={MP_LINKS.install} className="cta-dark-pill">Get the Skill ↗</ExtLink>
            <ExtLink href={MP_LINKS.repo} className="cta-ghost-pill">View GitHub ↗</ExtLink>
            <JumpLink to="evaluation" className="cta-ghost-pill">Explore Evaluation ↓</JumpLink>
          </div>
        </div>

        <div className="hero-chat-shell" role="group" aria-label="Animated ModelPilot usage demonstration">
          <div className="hc-top">
            <div className="hc-left">
              <div className="hc-dots" aria-hidden="true"><span /><span /><span /></div>
              <div className="hc-host-switch" role="group" aria-label="Switch coding client example">
                {HOSTS.map(h => (
                  <button
                    key={h}
                    type="button"
                    className="hc-host-btn"
                    aria-pressed={host === h}
                    onClick={() => play(h)}
                  >
                    {HERO_CONVOS[h].label}
                  </button>
                ))}
              </div>
            </div>
            <div className="hc-right">
              <span className="hc-active-model">{d.activeModel}</span>
              <button
                type="button"
                className="hc-replay-btn"
                title="Replay conversation animation"
                onClick={() => setRun(r => r + 1)}
              >
                ↻ Replay
              </button>
            </div>
          </div>

          <div className="hc-body">
            <div className={msg(1)}>
              <div className="hc-role is-dev">Developer</div>
              <div className="hc-bubble-dev">
                I&rsquo;d like to update the mobile navigation so the menu closes automatically when
                someone selects a page. Let&rsquo;s discuss the change before implementing it.
              </div>
            </div>

            <div className={msg(2)}>
              <div className="hc-role">{d.agentName}</div>
              <div className="hc-bubble-agent">
                This should be a straightforward update to the existing navigation. We&rsquo;ll verify
                that the menu works correctly on desktop and mobile.
              </div>
            </div>

            <div className={msg(3)}>
              <div className="hc-role is-dev">Developer · Invoke Skill</div>
              <div className="hc-cmd-row">
                <span className="hc-cmd-prompt" aria-hidden="true">&gt;</span>
                <span>{d.cmd.slice(0, typed)}</span>
                <span className={`hc-cursor${blink ? ' blink' : ''}`} aria-hidden="true" />
              </div>
            </div>

            <div className={msg(4)}>
              <div className="hc-status">✓ Reviewed model guidance loaded from installed skill</div>
            </div>

            <div className={msg(5)}>
              <div className="hc-role is-mp">ModelPilot · Recommendation</div>
              <div className="hc-rec-box">
                <div className="hc-rec-model">{d.recModel}</div>
                <div className="hc-effort-compare">
                  <div className="hc-effort-tile">
                    <div className="hc-effort-lbl">Current effort</div>
                    <div className="hc-effort-val">{d.effortFrom}</div>
                  </div>
                  <div className="hc-effort-arr" aria-hidden="true">→</div>
                  <div className={`hc-effort-tile is-rec${pulse ? ' pulse-highlight' : ''}`}>
                    <div className="hc-effort-lbl">Recommended trial</div>
                    <div className="hc-effort-val">{d.effortTo}</div>
                  </div>
                </div>
                <p className="hc-rec-why">{d.why}</p>
                <p className="hc-rec-rollback">{d.rollback}</p>
              </div>
            </div>
          </div>

          <div className="hc-foot">
            <span className="manual-tag">Advisory only · Developer applies setting manually</span>
            <span>Illustrative demonstration · not a recorded transcript</span>
          </div>
        </div>
      </div>

      <div className="kpi-strip" role="group" aria-label="Key project highlights">
        {HERO_KPIS.map(k => (
          <div className="kpi-cell" key={k.label}>
            <div className={`kpi-val${k.accent ? ' accent' : ''}`}>{k.value}</div>
            <div className="kpi-lbl">{k.label}</div>
            <p className="kpi-desc">{k.desc}</p>
          </div>
        ))}
      </div>
      <p className="kpi-footnote">
        Results from an exploratory four-case comparison and subsequent native product validation.
      </p>

      <nav className="jump-bar" aria-label="Page sections">
        <div className="jump-links">
          {JUMPS.map(j => (
            <JumpLink key={j.to} to={j.to} className="jump-link"><b>{j.n}</b>{j.label}</JumpLink>
          ))}
          <JumpLink to="evaluation-deep-dive" className="jump-link" onJump={onOpenDeepDive}>
            <b>+</b>Deep Dive
          </JumpLink>
        </div>
      </nav>
    </section>
  )
}
