'use client'

import { useEffect, useState } from 'react'
import { prefersReducedMotion, useOnceInView } from '@/components/profile/hooks'
import {
  DEMO_DEFAULT, DEMO_MODES, DEMO_ORDER, GUIDANCE_REVIEWED, SKILL_FILES, TERM_TIMING as T,
  type DemoModeKey,
} from '@/lib/modelpilot-data'
import { RevealSection } from './shared'

const ICON = {
  width: 17, height: 17, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
  strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round',
} as const
const CMD_ICON = { ...ICON, width: 14, height: 14, strokeWidth: 2 } as const

const CMD_ICONS: Record<DemoModeKey, JSX.Element> = {
  current: <svg {...CMD_ICON}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /></svg>,
  effort: (
    <svg {...CMD_ICON}>
      <line x1="4" y1="21" x2="4" y2="14" /><line x1="4" y1="10" x2="4" y2="3" />
      <line x1="12" y1="21" x2="12" y2="12" /><line x1="12" y1="8" x2="12" y2="3" />
      <line x1="20" y1="21" x2="20" y2="16" /><line x1="20" y1="12" x2="20" y2="3" />
      <line x1="1" y1="14" x2="7" y2="14" /><line x1="9" y1="8" x2="15" y2="8" />
      <line x1="17" y1="16" x2="23" y2="16" />
    </svg>
  ),
  compare: (
    <svg {...CMD_ICON}>
      <polyline points="17 1 21 5 17 9" /><path d="M3 11V9a4 4 0 0 1 4-4h14" />
      <polyline points="7 23 3 19 7 15" /><path d="M21 13v2a4 4 0 0 1-4 4H3" />
    </svg>
  ),
  next: <svg {...CMD_ICON}><polygon points="5 4 15 12 5 20 5 4" /><line x1="19" y1="5" x2="19" y2="19" /></svg>,
  global: (
    <svg {...CMD_ICON}>
      <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
}

/** §03 part A: what an agent skill is, as a two-row equation with a package drawer. */
function SkillsEquation() {
  const [open, setOpen] = useState(false)
  const [lit, setLit] = useState<'agent' | 'result' | null>(null)
  const { ref, fired } = useOnceInView<HTMLDivElement>(0.35)

  useEffect(() => {
    if (!fired || prefersReducedMotion()) return
    setLit('agent')
    const a = window.setTimeout(() => setLit('result'), 450)
    const b = window.setTimeout(() => setLit(null), 1100)
    return () => { clearTimeout(a); clearTimeout(b) }
  }, [fired])

  return (
    <div className="viz-stage" ref={ref}>
      <div className="skills-eq-2row">
        <div className="skills-eq-top">
          <div className={`eq-card${lit === 'agent' ? ' is-lit' : ''}`}>
            <div className="eq-card-head">
              <span className="eq-icon" aria-hidden="true">
                <svg {...ICON}><polyline points="4 17 10 11 4 5" /><line x1="12" y1="19" x2="20" y2="19" /></svg>
              </span>
              <div>
                <div className="eq-kicker">1 · Existing Agent</div>
                <div className="eq-title">Claude Code / Codex</div>
              </div>
            </div>
            <div className="eq-sub">General-purpose agent with your active chat context</div>
          </div>

          <div className="eq-op" aria-hidden="true">+</div>

          <button
            type="button"
            className="eq-card is-skill"
            aria-expanded={open}
            aria-controls="mp-skill-drawer"
            onClick={() => setOpen(o => !o)}
          >
            <div className="eq-card-head">
              <span className="eq-icon" aria-hidden="true">
                <svg {...ICON}>
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                  <line x1="12" y1="22.08" x2="12" y2="12" />
                </svg>
              </span>
              <div>
                <div className="eq-kicker">2 · Installed Skill</div>
                <div className="eq-title">ModelPilot Skill</div>
              </div>
            </div>
            <div className="eq-sub">
              <span>{open ? 'Hide package' : 'Inspect package'}</span>
              <span aria-hidden="true">{open ? '▴' : '▾'}</span>
            </div>
          </button>
        </div>

        <div className="skills-eq-bot">
          <div className="eq-op" aria-hidden="true">=</div>
          <div className={`eq-card is-result${lit === 'result' ? ' is-lit' : ''}`}>
            <div className="eq-card-head" style={{ marginBottom: 3 }}>
              <span className="eq-icon" aria-hidden="true">
                <svg {...ICON}>
                  <circle cx="12" cy="12" r="10" />
                  <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                </svg>
              </span>
              <div>
                <div className="eq-kicker">3 · Gained Capability</div>
                <div className="eq-title">Configuration Advisor</div>
              </div>
            </div>
            <div className="eq-sub">Task-aware model &amp; reasoning recommendations directly inside your workflow</div>
          </div>
        </div>
      </div>

      <div className="skill-drawer" id="mp-skill-drawer" hidden={!open}>
        {SKILL_FILES.map(f => (
          <div className="skill-file-row" key={f.name}>
            <span className="skill-file-name">{f.name}</span>
            <span className="skill-file-desc">{f.desc}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/** §03 part B: the five commands, each driving the contained terminal. */
function CommandWorkbench() {
  const [mode, setMode] = useState<DemoModeKey>(DEMO_DEFAULT)
  const [run, setRun] = useState(0)
  const [typed, setTyped] = useState(DEMO_MODES[DEMO_DEFAULT].cmd.length)
  const [blink, setBlink] = useState(false)
  const [statusOn, setStatusOn] = useState(true)
  const [cardOn, setCardOn] = useState(true)
  const [announce, setAnnounce] = useState('')
  const d = DEMO_MODES[mode]

  useEffect(() => {
    const m = DEMO_MODES[mode]
    const settle = () => {
      setTyped(m.cmd.length); setBlink(false); setStatusOn(true); setCardOn(true)
    }
    if (run === 0) { settle(); return }
    if (prefersReducedMotion()) {
      settle()
      setAnnounce(`${m.name} example loaded: ${m.from} to ${m.to}`)
      return
    }
    setTyped(0); setBlink(true); setStatusOn(false); setCardOn(false)

    const timers: number[] = []
    const at = (ms: number, fn: () => void) => { timers.push(window.setTimeout(fn, ms)) }
    for (let i = 0; i <= m.cmd.length; i++) at(i * T.typePerChar, () => setTyped(i))
    const end = (m.cmd.length + 1) * T.typePerChar
    at(end, () => setBlink(false))
    at(end + T.status, () => setStatusOn(true))
    at(end + T.card, () => {
      setCardOn(true)
      setAnnounce(`${m.name} example loaded: ${m.from} to ${m.to}`)
    })
    return () => timers.forEach(clearTimeout)
  }, [mode, run])

  const pick = (k: DemoModeKey) => { setMode(k); setRun(r => r + 1) }
  const isNext = d.layout === 'next'
  const isGlobal = d.layout === 'global'

  return (
    <div className="terminal-wrap" id="in-action">
      <div className="in-action-head">
        <div>
          <h3 className="sub-title">ModelPilot in Action</h3>
          <p className="ed-prose" style={{ maxWidth: '66ch' }}>
            ModelPilot uses the conversation already taking place inside Claude Code or Codex to
            recommend a suitable model and reasoning configuration.
          </p>
        </div>
        <span className="term-disclaimer">Illustrative demo · not a live inference session</span>
      </div>

      <div className="action-split">
        <div className="cmd-guide">
          <div className="cmd-guide-head">
            <h4>Five ways to use ModelPilot</h4>
            <p>Select a command to explore an example.</p>
          </div>
          <div className="cmd-list" role="tablist" aria-label="Select ModelPilot command">
            {DEMO_ORDER.map(k => {
              const m = DEMO_MODES[k]
              return (
                <button
                  key={k}
                  type="button"
                  className="cmd-row"
                  role="tab"
                  id={`mp-tab-${k}`}
                  aria-selected={mode === k}
                  aria-controls="mp-term-panel"
                  onClick={() => pick(k)}
                >
                  <span className="cmd-icon" aria-hidden="true">{CMD_ICONS[k]}</span>
                  <span>
                    <span className="cmd-name-line">
                      <span className="cmd-name">{m.name}</span>
                      <span className="cmd-scope">{m.scope}</span>
                    </span>
                    <span className="cmd-q">{m.question}</span>
                    <span className="cmd-code">{m.listCmd}</span>
                  </span>
                  <span className="cmd-chev" aria-hidden="true">›</span>
                </button>
              )
            })}
          </div>
          <p className="cmd-footnote">
            Claude syntax shown. Codex uses the native <code>$modelpilot</code> skill selector with the same qualifiers.
          </p>
        </div>

        <div className="terminal-shell" role="tabpanel" id="mp-term-panel" aria-labelledby={`mp-tab-${mode}`}>
          <div className="term-chrome">
            <div className="hc-dots" aria-hidden="true"><span /><span /><span /></div>
            <span className="term-title">ModelPilot / {d.host}</span>
            <span className="term-title">{d.hint}</span>
          </div>

          <div className="term-body">
            {!isNext && (
              <div className="term-queued">
                <div className="term-queued-lbl">{d.taskLabel}</div>
                <div className="term-queued-text">{d.task}</div>
              </div>
            )}
            {isNext && (
              <div className="term-queued">
                <div className="term-next-grid">
                  <div className="term-subcard">
                    <div className="term-sc-lbl">Current Task</div>
                    <div className="term-sc-title">Investigate a complex system issue</div>
                    <div className="term-sc-meta">Sol · Extra High</div>
                  </div>
                  <div className="term-subcard is-focus">
                    <div className="term-sc-lbl">Next Agreed Task</div>
                    <div className="term-sc-title">Fix checkout header alignment</div>
                    <div className="term-sc-meta">Sol · High</div>
                  </div>
                </div>
              </div>
            )}

            <div className="term-cmd-line">
              <span className="hc-cmd-prompt" aria-hidden="true">&gt;</span>
              <span>{d.cmd.slice(0, typed)}</span>
              <span className={`hc-cursor${blink ? ' blink' : ''}`} aria-hidden="true" />
            </div>

            <div className={`term-status${statusOn ? ' show' : ''}`}>
              ✓ Reviewed model guidance loaded · Advisory only
            </div>

            <div className={`term-rec-card${cardOn ? ' show' : ''}`}>
              <div className="term-rec-head">
                <span className="term-rec-kicker">{d.kicker}</span>
                <span className={`term-change-badge${d.isKeep ? ' is-keep' : ''}`}>{d.changeLabel}</span>
              </div>

              {!isNext && !isGlobal && (
                <div className="term-rec-pair">
                  <span className="term-pair-from">{d.from}</span>
                  <span className="term-pair-arrow" aria-hidden="true">→</span>
                  <span className="term-pair-to">{d.to}</span>
                </div>
              )}

              {isGlobal && (
                <div className="term-global-grid" style={{ marginBottom: 12 }}>
                  <div className="term-subcard is-focus">
                    <div className="term-sc-lbl">Current Platform</div>
                    <div className="term-sc-title">Claude Code</div>
                    <div className="term-sc-meta">Opus 5.5 · Medium</div>
                    <div className="term-sc-note is-retain">Recommended: retain</div>
                  </div>
                  <div className="term-subcard">
                    <div className="term-sc-lbl">Alternative</div>
                    <div className="term-sc-title">Codex</div>
                    <div className="term-sc-meta">GPT-6.2 Sol · High</div>
                    <div className="term-sc-note">Requires context transfer</div>
                  </div>
                </div>
              )}

              <p className="term-rec-detail">{d.rationale}</p>
              <p className="term-rec-trigger"><strong>{d.triggerLabel}</strong> {d.trigger}</p>
            </div>

            <div className={`term-foot${cardOn ? ' show' : ''}`}>
              <span>{d.footNote}</span>
              <span>
                Sources:{' '}
                {d.sources.map((s, i) => (
                  <span key={s.url}>
                    {i > 0 && ' · '}
                    <a href={s.url} target="_blank" rel="noopener noreferrer">{s.label} ↗</a>
                  </span>
                ))}
                {' '}· Reviewed {GUIDANCE_REVIEWED}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="sr-only" aria-live="polite">{announce}</div>
    </div>
  )
}

/** §03: agent skills, then ModelPilot in action. */
export default function ModelPilotSkills() {
  return (
    <RevealSection id="agent-skills">
      <div className="split-2" style={{ marginTop: 0, alignItems: 'start' }}>
        <div>
          <p className="sec-kicker"><b>03</b>Agent Skills &amp; Product</p>
          <h2 className="sec-title" style={{ marginBottom: 18 }}>
            <span className="muted">Beyond Prompting:</span> Agent Skills
          </h2>
          <p className="ed-prose">
            Agent skills package specialized instructions, knowledge, and tools into reusable
            capabilities that AI agents can access when needed.
          </p>
          <p className="ed-prose">
            I see skills as an underutilized opportunity to reduce repetitive prompting, capture
            expertise, and standardize AI-assisted workflows across individuals and organizations.
            ModelPilot applies this approach to configuring the AI agent itself.
          </p>
        </div>
        <SkillsEquation />
      </div>
      <CommandWorkbench />
    </RevealSection>
  )
}
