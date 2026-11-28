'use client'

import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { chat as sendChat } from '@/lib/api'
import type { EvidenceSnippet } from '@/lib/types'
import { DECK_GOTO_EVENT, DECK_ID, type DeckTarget } from '@/components/TopPillNav'
import AnswerMarkdown, { answerBody, answerPlainText } from '@/components/ask/AnswerMarkdown'
import QualityDrawer, { type TurnEvidence } from '@/components/ask/QualityDrawer'
import {
  STAGES, STAGE_MS, SUGGESTED, SUGGEST_CYCLE_MS, TRACE_HOLD_MS, TRACE_ROW_MS, TYPE_TOKEN_MS,
  followUpsFor, saveSessionEntry,
} from '@/components/ask/ask-data'

/**
 * Ask About Chase: the live RAG interface, shared by `/#ask` (inside the home
 * scroll deck) and `/knowledge-base` (standalone).
 *
 * Calls POST /chat through lib/api, logs every answered turn to sessionStorage
 * for /diagnostics, renders answers as light Markdown with clickable [n]
 * citations, and keeps a Quality & Evidence drawer per turn.
 */

type Verdict = 'verified' | 'flagged' | 'blocked'

interface UserMsg { id: string; role: 'user'; content: string }
interface AiMsg {
  id: string
  role: 'assistant'
  question: string
  raw: string
  body: string
  evidence: TurnEvidence
  verdict: Verdict
  error?: boolean
}
type Msg = UserMsg | AiMsg

interface Pending { phase: 'thinking' | 'tracing'; rows: EvidenceSnippet[] }

const sleep = (ms: number) => new Promise<void>(r => setTimeout(r, ms))
const uid = (s: string) => `${Date.now()}-${Math.random().toString(36).slice(2, 7)}-${s}`

function verdictOf(raw: { evidence: TurnEvidence }): Verdict {
  const s = raw.evidence
  if (s.sufficiency && !s.sufficiency.should_answer) return 'blocked'
  if (s.scores?.unsupported_claim) return 'flagged'
  return 'verified'
}

const VERDICT_TEXT: Record<Verdict, string> = {
  verified: 'all claims verified',
  flagged: 'unsupported claim flagged',
  blocked: 'evidence insufficient',
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return
  } catch {
    /* fall through to the textarea path */
  }
  const ta = document.createElement('textarea')
  ta.value = text
  ta.style.position = 'fixed'
  ta.style.opacity = '0'
  document.body.appendChild(ta)
  ta.select()
  try { document.execCommand('copy') } catch { /* nothing else to try */ }
  document.body.removeChild(ta)
}

/** Adds `.in` one frame after mount so CSS transitions play from the hidden state. */
function useArrived() {
  const [arrived, setArrived] = useState(false)
  useEffect(() => {
    let id2 = 0
    const id = requestAnimationFrame(() => { id2 = requestAnimationFrame(() => setArrived(true)) })
    return () => { cancelAnimationFrame(id); cancelAnimationFrame(id2) }
  }, [])
  return arrived
}

// ── Pieces ───────────────────────────────────────────────────────────────────

function ArrowRight({ size = 11 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

function ArrowUpRight({ size = 11 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <path d="M7 17L17 7M7 7h10v10" />
    </svg>
  )
}

function TraceRows({ rows }: { rows: EvidenceSnippet[] }) {
  return (
    <div className="trace-list">
      {rows.map((r, i) => (
        <div key={`${r.citation_index}-${i}`} className="trace-row">
          <span className="cite-badge">[{r.citation_index}]</span>
          <span className="trace-src">{r.source}</span>
        </div>
      ))}
    </div>
  )
}

function TraceToggle({ msg }: { msg: AiMsg }) {
  const [open, setOpen] = useState(false)
  const n = msg.evidence.snippets.length
  return (
    <div className="trace-col">
      <button
        type="button"
        className="trace-toggle-btn"
        aria-expanded={open}
        onClick={() => setOpen(v => !v)}
      >
        <span className={`trace-dot ${msg.verdict}`} aria-hidden="true" />
        <span>
          {/* /chat returns only the chunks the answer cites, so "cited", not "retrieved". */}
          {n === 0 ? 'No sources cited' : `${n} source${n === 1 ? '' : 's'} cited`}
          {' · '}
          {VERDICT_TEXT[msg.verdict]}
        </span>
        <svg className="trace-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {open && <TraceRows rows={msg.evidence.snippets} />}
    </div>
  )
}

function AnswerFooter({ msg, onInspect }: { msg: AiMsg; onInspect: () => void }) {
  const arrived = useArrived()
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const id = window.setTimeout(() => setCopied(false), 1800)
    return () => clearTimeout(id)
  }, [copied])
  return (
    <div className={`msg-ai-footer${arrived ? ' visible' : ''}`}>
      <button
        type="button"
        className="msg-action-btn"
        onClick={async () => { await copyText(answerPlainText(msg.raw)); setCopied(true) }}
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="9" y="9" width="13" height="13" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
        <span aria-live="polite">{copied ? 'Copied ✓' : 'Copy'}</span>
      </button>
      {msg.evidence.snippets.length > 0 && (
        <>
          <span className="msg-action-sep" aria-hidden="true">·</span>
          <button type="button" className="msg-action-btn" onClick={onInspect}>
            <span>Inspect sources</span>
            <ArrowRight />
          </button>
        </>
      )}
    </div>
  )
}

function FollowUps({ questions, onAsk }: { questions: string[]; onAsk: (q: string) => void }) {
  const arrived = useArrived()
  return (
    <div className="followup-strip">
      <span className={`followup-label${arrived ? ' in' : ''}`} style={{ transitionDelay: '90ms' }}>
        Follow up
      </span>
      <div className="followup-row">
        {questions.map((q, i) => (
          <button
            key={q}
            type="button"
            className={`followup-chip${arrived ? ' in' : ''}`}
            style={{ transitionDelay: arrived ? `${90 + (i + 1) * 95}ms` : '0ms' }}
            onClick={() => onAsk(q)}
          >
            <span>{q}</span>
            <ArrowRight />
          </button>
        ))}
      </div>
    </div>
  )
}

// ── Component ────────────────────────────────────────────────────────────────

export interface AskAboutChaseProps {
  /** Shows the "↑ Overview" return button and wires deck events. */
  inDeck?: boolean
  /** False while the panel is scrolled out of view; closes the drawer. */
  inView?: boolean
  onOverview?: () => void
  /** Reports whether a conversation is running, so the host can dim its canvas. */
  onStartedChange?: (started: boolean) => void
  /** h2 under the home hero's h1; h1 when this is the page, as on /knowledge-base. */
  headingLevel?: 'h1' | 'h2'
}

export default function AskAboutChase({
  inDeck = false,
  inView = true,
  onOverview,
  onStartedChange,
  headingLevel = 'h2',
}: AskAboutChaseProps) {
  const Heading = headingLevel
  const [messages, setMessages] = useState<Msg[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [started, setStarted] = useState(false)
  const [pending, setPending] = useState<Pending | null>(null)
  const [stageIdx, setStageIdx] = useState(0)

  const [typingId, setTypingId] = useState<string | null>(null)
  const [typedTokens, setTypedTokens] = useState(0)

  const [drawerOpen, setDrawerOpen] = useState(false)
  const [drawerTurn, setDrawerTurn] = useState<TurnEvidence | null>(null)
  const [highlight, setHighlight] = useState<{ index: number; nonce: number } | null>(null)
  const [flashing, setFlashing] = useState<number[]>([])
  const autoOpenedRef = useRef(false)

  const [suggestOffset, setSuggestOffset] = useState(0)
  const [suggestOut, setSuggestOut] = useState(false)
  const [suggestArrived, setSuggestArrived] = useState(false)
  const [suggestEpoch, setSuggestEpoch] = useState(0)
  const [spinning, setSpinning] = useState(false)

  const threadRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const aliveRef = useRef(true)
  const reduceMotionRef = useRef(false)
  // Bumped by "New conversation" so an in-flight request's late steps are dropped.
  const runRef = useRef(0)

  useEffect(() => {
    aliveRef.current = true
    reduceMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return () => { aliveRef.current = false }
  }, [])

  useEffect(() => { onStartedChange?.(started) }, [started, onStartedChange])

  // ?q= from a tie-in link: prefill and focus, never send on its own.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('q')?.trim()
    if (!q) return
    setInput(q.slice(0, 500))
    inputRef.current?.focus({ preventScroll: true })
  }, [])

  // Drawer must never float over the Overview panel.
  useEffect(() => { if (!inView) setDrawerOpen(false) }, [inView])

  // Deck events from the nav pills and the Overview cue.
  useEffect(() => {
    if (!inDeck) return
    const deck = document.getElementById(DECK_ID)
    if (!deck) return
    let focusTimer = 0
    const onGoto = (e: Event) => {
      const target = (e as CustomEvent<DeckTarget>).detail
      if (target === 'overview') {
        setDrawerOpen(false)
      } else {
        clearTimeout(focusTimer)
        focusTimer = window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 520)
      }
    }
    deck.addEventListener(DECK_GOTO_EVENT, onGoto)
    return () => {
      clearTimeout(focusTimer)
      deck.removeEventListener(DECK_GOTO_EVENT, onGoto)
    }
  }, [inDeck])

  // Suggested questions: first paint, then an 8s cycle until the chat starts.
  useEffect(() => {
    const id = requestAnimationFrame(() => setSuggestArrived(true))
    return () => cancelAnimationFrame(id)
  }, [])

  const cycleSuggestions = useCallback(() => {
    setSuggestOut(true)
    window.setTimeout(() => {
      if (!aliveRef.current) return
      setSuggestOffset(o => (o + 4) % SUGGESTED.length)
      setSuggestOut(false)
    }, 260)
  }, [])

  useEffect(() => {
    if (started || loading) return
    const id = window.setInterval(cycleSuggestions, SUGGEST_CYCLE_MS)
    return () => clearInterval(id)
  }, [started, loading, cycleSuggestions, suggestEpoch])

  // Stage line holds on the last stage rather than looping.
  useEffect(() => {
    if (pending?.phase !== 'thinking') return
    const id = window.setInterval(() => setStageIdx(i => Math.min(i + 1, STAGES.length - 1)), STAGE_MS)
    return () => clearInterval(id)
  }, [pending?.phase])

  // Token typewriter.
  const typingMsg = typingId ? (messages.find(m => m.id === typingId) as AiMsg | undefined) : undefined
  const typingTokens = typingMsg ? typingMsg.body.match(/\S+\s*/g) ?? [] : []
  useEffect(() => {
    if (!typingId) return
    const total = typingTokens.length
    let n = 0
    setTypedTokens(0)
    const id = window.setInterval(() => {
      n++
      setTypedTokens(n)
      if (n >= total) {
        clearInterval(id)
        setTypingId(null)
      }
    }, TYPE_TOKEN_MS)
    return () => clearInterval(id)
    // typingTokens is derived from typingId; re-running on it would restart the type-out.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [typingId])

  // Keep the newest content in view.
  useEffect(() => {
    const el = threadRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages, pending, typedTokens, typingId])

  function resetConversation() {
    if (loading) return
    runRef.current++
    setMessages([])
    setPending(null)
    setTypingId(null)
    setStarted(false)
    setDrawerOpen(false)
    setDrawerTurn(null)
    setFlashing([])
    setHighlight(null)
    autoOpenedRef.current = false
    setSuggestEpoch(e => e + 1)
    inputRef.current?.focus({ preventScroll: true })
  }

  async function ask(text?: string) {
    const query = (text ?? input).trim()
    if (!query || loading) return
    const run = ++runRef.current
    const live = () => aliveRef.current && runRef.current === run

    setInput('')
    setStarted(true)
    setLoading(true)
    setStageIdx(0)
    setTypingId(null)
    const history = messages
      .filter(m => m.role === 'user' || !m.error)
      .map(m => ({ role: m.role, content: m.role === 'user' ? m.content : m.raw }))
    setMessages(prev => [...prev, { id: uid('u'), role: 'user', content: query }])
    setPending({ phase: 'thinking', rows: [] })

    try {
      const response = await sendChat({ query, conversation_history: history })
      if (!live()) return
      const snippets = response.evidence_snippets ?? []
      const evidence: TurnEvidence = {
        snippets,
        scores: response.scores,
        sufficiency: response.evidence_sufficiency,
      }

      // Retrieval trace: rows land one at a time, the drawer's cards with them.
      setPending({ phase: 'tracing', rows: [] })
      setDrawerTurn({ snippets: [], scores: undefined, sufficiency: undefined })
      if (!autoOpenedRef.current && inView) {
        autoOpenedRef.current = true
        setDrawerOpen(true)
      }
      const rowMs = reduceMotionRef.current ? 0 : TRACE_ROW_MS
      for (let i = 0; i < snippets.length; i++) {
        if (!live()) return
        const rows = snippets.slice(0, i + 1)
        setPending({ phase: 'tracing', rows })
        setDrawerTurn({ snippets: rows })
        const landed = snippets[i].citation_index
        setFlashing(f => [...f, landed])
        window.setTimeout(() => { if (aliveRef.current) setFlashing(f => f.filter(x => x !== landed)) }, 650)
        if (rowMs) await sleep(rowMs)
      }
      if (!reduceMotionRef.current) await sleep(TRACE_HOLD_MS)
      if (!live()) return

      const id = uid('a')
      const ai: AiMsg = {
        id,
        role: 'assistant',
        question: query,
        raw: response.answer,
        body: answerBody(response.answer),
        evidence,
        verdict: 'verified',
      }
      ai.verdict = verdictOf(ai)
      setPending(null)
      setDrawerTurn(evidence)
      setMessages(prev => [...prev, ai])
      if (!reduceMotionRef.current) setTypingId(id)

      saveSessionEntry({
        id,
        question: query,
        answer: response.answer,
        sources: response.sources,
        evidence_snippets: snippets,
        scores: response.scores,
        evidence_sufficiency: response.evidence_sufficiency,
        processingTime: 0,
        createdAt: new Date().toISOString(),
      })
    } catch {
      if (!live()) return
      setPending(null)
      setFlashing([])
      setMessages(prev => [
        ...prev,
        {
          id: uid('e'),
          role: 'assistant',
          question: query,
          raw: 'Something went wrong. Please try again.',
          body: 'Something went wrong. Please try again.',
          evidence: { snippets: [] },
          verdict: 'blocked',
          error: true,
        },
      ])
    } finally {
      if (live()) {
        setLoading(false)
        inputRef.current?.focus({ preventScroll: true })
      }
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    ask()
  }

  function showEvidence(msg: AiMsg, index?: number) {
    setDrawerTurn(msg.evidence)
    setDrawerOpen(true)
    if (index !== undefined) setHighlight({ index, nonce: Date.now() })
  }

  const suggestions = Array.from({ length: 4 }, (_, i) => SUGGESTED[(suggestOffset + i) % SUGGESTED.length])
  const lastAi = [...messages].reverse().find((m): m is AiMsg => m.role === 'assistant')

  return (
    <div className={`ask-chase${drawerOpen ? ' drawer-open' : ''}`}>
      <div className={`ask-stage${started ? ' chat' : ''}`}>
        {inDeck && onOverview && (
          <button type="button" className="back-top-btn" onClick={onOverview} title="Return to Overview">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
            <span>Overview</span>
          </button>
        )}

        <div className="ask-hero" data-quiet-zone={started ? undefined : ''} aria-hidden={started}>
          <p className="ask-hero-eyebrow">Grounded Career Intelligence</p>
          <Heading className="ask-hero-h1">
            <span className="muted">Ask About</span> Chase
          </Heading>
          <p className="ask-hero-p">
            Every answer is grounded in verified career artifacts, scored for faithfulness, and cited with source evidence.
          </p>
        </div>

        <div ref={threadRef} className="ask-thread" aria-live="polite">
          <div className="ask-thread-inner">
            {messages.map(msg => {
              if (msg.role === 'user') {
                return <div key={msg.id} className="msg-user">{msg.content}</div>
              }
              const typing = msg.id === typingId
              const text = typing ? typingTokens.slice(0, typedTokens).join('') : msg.body
              const isLast = msg.id === lastAi?.id
              return (
                <div key={msg.id} className="msg-ai-group">
                  <div className="msg-ai">
                    {!msg.error && <TraceToggle msg={msg} />}
                    <div className="msg-ai-card">
                      <p className="msg-ai-label">Career Intelligence</p>
                      <div className="msg-ai-body">
                        <AnswerMarkdown
                          text={text}
                          onCite={typing || msg.error ? undefined : n => showEvidence(msg, n)}
                        />
                      </div>
                    </div>
                    {!typing && !msg.error && (
                      <AnswerFooter msg={msg} onInspect={() => showEvidence(msg)} />
                    )}
                  </div>
                  {isLast && !typing && !loading && !msg.error && (
                    <FollowUps questions={followUpsFor(msg.question)} onAsk={q => ask(q)} />
                  )}
                </div>
              )
            })}

            {pending && (
              <div className="msg-pending">
                <div className="msg-avatar pulsing"><span className="msg-avatar-dot" /></div>
                <div className="trace-col">
                  {pending.phase === 'thinking' && (
                    <span className="stage-wrap">
                      <span key={stageIdx} className="stage-line">{STAGES[stageIdx]}…</span>
                    </span>
                  )}
                  {pending.rows.length > 0 && <TraceRows rows={pending.rows} />}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="ask-suggest" aria-hidden={started}>
          <div className="ask-index-header">
            <p className="ask-index-label">Suggested questions</p>
            <button
              type="button"
              className={`ask-shuffle-btn${spinning ? ' spinning' : ''}`}
              title="Show 4 more questions"
              tabIndex={started ? -1 : 0}
              onClick={() => {
                setSpinning(true)
                window.setTimeout(() => setSpinning(false), 340)
                cycleSuggestions()
                setSuggestEpoch(e => e + 1)
              }}
            >
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
                <path d="M21 3v5h-5" />
              </svg>
              <span>Shuffle</span>
            </button>
          </div>
          <div className="ask-index-grid">
            {suggestions.map((s, i) => (
              <button
                key={`${suggestOffset}-${s.q}`}
                type="button"
                className={`ask-index-item${suggestOut || !suggestArrived ? ' out' : ''}`}
                style={{ transitionDelay: `${i * (suggestOut ? 35 : 45)}ms` }}
                tabIndex={started ? -1 : 0}
                onClick={() => ask(s.q)}
              >
                <span className="ask-index-tag">{s.tag}</span>
                <span className="ask-index-row">
                  <span className="ask-index-q">{s.q}</span>
                  <span className="ask-index-arrow"><ArrowRight size={14} /></span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="ask-composer">
          <div className="ask-qualityrow">
            <button type="button" className="ask-reset-btn" onClick={resetConversation} disabled={loading}>
              ↺ New conversation
            </button>
            <button
              type="button"
              className={`ask-drawer-btn${drawerOpen ? ' on' : ''}`}
              onClick={() => setDrawerOpen(v => !v)}
              aria-expanded={drawerOpen}
            >
              <span>Answer Quality Check</span>
              <ArrowUpRight />
            </button>
          </div>
          <form className="ask-input-shell" onSubmit={onSubmit}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ask-input-icon" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              ref={inputRef}
              className="ask-input"
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask the career knowledge base anything…"
              autoComplete="off"
              aria-label="Ask a question about Chase"
              maxLength={500}
            />
            <button type="submit" className="ask-send-btn" disabled={loading || !input.trim()}>
              <span>Ask</span>
              <ArrowUpRight size={12} />
            </button>
          </form>
        </div>
      </div>

      <QualityDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        turn={drawerTurn}
        highlight={highlight}
        flashing={flashing}
      />

      {/* Plain style tag, as in case-study/chrome.tsx: the sheet is a module
          constant shared by two routes. Every rule is scoped under .ask-chase. */}
      <style dangerouslySetInnerHTML={{ __html: ASK_CSS }} />
    </div>
  )
}

const ASK_CSS = `
.ask-chase {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  transition: margin-right 320ms var(--ease-out);
}
@media (min-width: 1025px) {
  .ask-chase.drawer-open { margin-right: 332px; }
}

.ask-chase .ask-stage {
  position: relative;
  flex: 1;
  margin-top: 68px;
  overflow: hidden;
}

.ask-chase .back-top-btn {
  position: absolute;
  top: 16px;
  right: var(--gutter);
  z-index: 6;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 99px;
  border: 1px solid var(--rule);
  background: rgba(var(--paper-rgb), 0.85);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: var(--muted);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: color 160ms ease, border-color 160ms ease, background 160ms ease;
}
.ask-chase .back-top-btn:hover {
  color: var(--ink);
  border-color: var(--ink);
  background: var(--surface-solid);
}

/* One stage, both layouts on the same nodes, so the browser tweens between them. */
.ask-chase .ask-hero,
.ask-chase .ask-composer,
.ask-chase .ask-suggest {
  position: absolute;
  transition:
    left 760ms var(--ease-out),
    top 760ms var(--ease-out),
    width 760ms var(--ease-out),
    transform 760ms var(--ease-out),
    opacity 480ms var(--ease-out);
}

.ask-chase .ask-hero {
  left: 50%;
  top: calc(50% - 210px);
  width: min(680px, calc(100% - 48px));
  transform: translateX(-50%);
  text-align: center;
  z-index: 2;
}
.ask-chase .ask-stage.chat .ask-hero {
  opacity: 0;
  transform: translateX(-50%) translateY(-18px);
  pointer-events: none;
}
.ask-chase .ask-hero-eyebrow {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
  margin: 0 0 10px;
}
.ask-chase .ask-hero-h1 {
  margin: 0;
  font-size: clamp(34px, 4.4vw, 52px);
  font-weight: 500;
  letter-spacing: -0.04em;
  line-height: 1.04;
  color: var(--ink);
  white-space: nowrap;
}
.ask-chase .ask-hero-h1 .muted {
  color: var(--lede);
  font-weight: 400;
}
.ask-chase .ask-hero-p {
  margin: 12px auto 0;
  font-size: 15px;
  line-height: 1.55;
  color: var(--muted);
  max-width: 48ch;
}

.ask-chase .ask-thread {
  position: absolute;
  left: 0;
  right: 0;
  top: 10px;
  bottom: 108px;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 8px 24px 16px;
  opacity: 0;
  pointer-events: none;
  transition: opacity 480ms var(--ease-out) 180ms;
}
.ask-chase .ask-stage.chat .ask-thread {
  opacity: 1;
  pointer-events: auto;
}
.ask-chase .ask-thread-inner {
  width: 100%;
  max-width: 760px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 8px 0 12px;
}

.ask-chase .ask-composer {
  left: 50%;
  top: calc(50% - 54px);
  width: min(680px, calc(100% - 48px));
  transform: translateX(-50%);
  z-index: 3;
}
.ask-chase .ask-stage.chat .ask-composer {
  top: calc(100% - 102px);
  width: min(760px, calc(100% - 48px));
}
.ask-chase .ask-qualityrow {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  opacity: 0;
  max-height: 0;
  overflow: hidden;
  visibility: hidden;
  transition: opacity 350ms ease, max-height 500ms ease, visibility 0s linear 500ms;
}
.ask-chase .ask-stage.chat .ask-qualityrow {
  opacity: 1;
  max-height: 36px;
  visibility: visible;
  transition: opacity 350ms ease, max-height 500ms ease, visibility 0s;
}
.ask-chase .ask-reset-btn {
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--muted);
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 4px 2px;
  transition: color 160ms ease;
}
.ask-chase .ask-reset-btn:hover:not(:disabled) { color: var(--ink); }
.ask-chase .ask-reset-btn:disabled { opacity: 0.4; cursor: not-allowed; }
.ask-chase .ask-drawer-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 4px 10px;
  border-radius: 99px;
  border: 1px solid var(--rule);
  background: rgba(255, 255, 255, 0.8);
  color: var(--ink);
  cursor: pointer;
  transition: background 160ms ease, color 160ms ease, border-color 160ms ease;
}
.ask-chase .ask-drawer-btn:hover { border-color: var(--ink); }
.ask-chase .ask-drawer-btn.on {
  background: var(--ink);
  border-color: var(--ink);
  color: var(--paper);
}

.ask-chase .ask-input-shell {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 10px 9px 16px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.86);
  border: 1px solid var(--rule);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: 0 2px 12px rgba(var(--ink-rgb), 0.04);
  transition: border-color 180ms ease, box-shadow 180ms ease, background 180ms ease;
}
.ask-chase .ask-input-shell:focus-within {
  border-color: var(--ink);
  background: var(--surface-solid);
  box-shadow: 0 6px 24px rgba(var(--ink-rgb), 0.07);
}
.ask-chase .ask-input-icon { flex-shrink: 0; color: var(--muted); }
.ask-chase .ask-input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  font-family: var(--font-sans);
  font-size: 15px;
  color: var(--ink);
}
.ask-chase .ask-input::placeholder { color: var(--lede); }
.ask-chase .ask-send-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 11px;
  border: none;
  background: var(--ink);
  color: var(--paper);
  font-family: var(--font-sans);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  flex-shrink: 0;
  transition: opacity 160ms ease;
}
.ask-chase .ask-send-btn:hover:not(:disabled) { opacity: 0.88; }
.ask-chase .ask-send-btn:disabled { opacity: 0.32; cursor: not-allowed; }

/* Suggested questions: Editorial Hairline Index */
.ask-chase .ask-suggest {
  left: 50%;
  top: calc(50% + 34px);
  width: min(656px, calc(100% - 56px));
  transform: translateX(-50%);
  z-index: 2;
}
.ask-chase .ask-stage.chat .ask-suggest {
  opacity: 0;
  transform: translateX(-50%) translateY(18px);
  pointer-events: none;
}
.ask-chase .ask-index-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--rule);
  margin-bottom: 2px;
}
.ask-chase .ask-index-label {
  font-family: var(--font-mono);
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
  margin: 0;
}
.ask-chase .ask-shuffle-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px;
  border: none;
  background: transparent;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
  transition: color 160ms ease;
}
.ask-chase .ask-shuffle-btn:hover { color: var(--ink); }
.ask-chase .ask-shuffle-btn svg { transition: transform 320ms var(--ease-micro); }
.ask-chase .ask-shuffle-btn.spinning svg { transform: rotate(180deg); }
.ask-chase .ask-index-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  column-gap: 32px;
}
@media (max-width: 640px) {
  .ask-chase .ask-index-grid { grid-template-columns: minmax(0, 1fr); }
}
.ask-chase .ask-index-item {
  position: relative;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 5px;
  padding: 13px 6px 14px 0;
  border: none;
  border-bottom: 1px solid var(--rule-soft);
  background: transparent;
  color: var(--ink);
  font-family: var(--font-sans);
  text-align: left;
  cursor: pointer;
  transition: opacity 260ms var(--ease-out), transform 260ms var(--ease-out);
}
.ask-chase .ask-index-item::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 1px;
  background: var(--ink);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 280ms var(--ease-micro);
}
.ask-chase .ask-index-item:hover::after,
.ask-chase .ask-index-item:focus-visible::after { transform: scaleX(1); }
.ask-chase .ask-index-item:focus-visible { outline: none; }
.ask-chase .ask-index-item.out { opacity: 0; transform: translateY(-5px); }
.ask-chase .ask-index-tag {
  font-family: var(--font-mono);
  font-size: 9.5px;
  font-weight: 500;
  letter-spacing: 0.10em;
  text-transform: uppercase;
  color: var(--muted);
  transition: color 180ms ease;
}
.ask-chase .ask-index-item:hover .ask-index-tag { color: var(--ink); }
.ask-chase .ask-index-row {
  width: 100%;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 10px;
}
.ask-chase .ask-index-q {
  flex: 1;
  min-width: 0;
  font-size: 14px;
  font-weight: 450;
  line-height: 1.42;
  letter-spacing: -0.01em;
}
.ask-chase .ask-index-arrow {
  display: inline-flex;
  flex-shrink: 0;
  margin-bottom: 2px;
  color: var(--muted);
  opacity: 0.45;
  transition: color 180ms ease, opacity 180ms ease, transform 220ms var(--ease-micro);
}
.ask-chase .ask-index-item:hover .ask-index-arrow {
  color: var(--ink);
  opacity: 1;
  transform: translateX(4px);
}

/* Messages */
@keyframes askMsgIn {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}
.ask-chase .msg-user {
  align-self: flex-end;
  max-width: min(72%, 560px);
  padding: 11px 16px;
  border-radius: 18px 18px 4px 18px;
  background: var(--ink);
  color: var(--paper);
  font-size: 14px;
  line-height: 1.55;
  overflow-wrap: anywhere;
  animation: askMsgIn 260ms var(--ease-out) both;
}
.ask-chase .msg-ai-group {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.ask-chase .msg-ai {
  display: flex;
  flex-direction: column;
  gap: 10px;
  animation: askMsgIn 280ms var(--ease-out) both;
}
.ask-chase .msg-ai-card {
  padding: 2px 0 4px 18px;
  border-left: 1.5px solid var(--rule);
  font-size: 15px;
  line-height: 1.68;
  color: var(--ink);
  transition: border-color 220ms ease;
}
.ask-chase .msg-ai-card:hover { border-left-color: rgba(var(--ink-rgb), 0.42); }
.ask-chase .msg-ai-label {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
  margin: 0 0 8px;
}
.ask-chase .msg-ai-body { overflow-wrap: anywhere; }
.ask-chase .msg-ai-body p { margin: 0 0 10px; }
.ask-chase .msg-ai-body p:last-child { margin-bottom: 0; }
.ask-chase .msg-ai-body ul,
.ask-chase .msg-ai-body ol {
  margin: 8px 0 10px;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.ask-chase .msg-ai-body ul:last-child,
.ask-chase .msg-ai-body ol:last-child { margin-bottom: 2px; }
.ask-chase .msg-ai-body li {
  position: relative;
  padding-left: 16px;
  line-height: 1.58;
}
.ask-chase .msg-ai-body ul > li::before {
  content: "";
  position: absolute;
  left: 2px;
  top: 0.68em;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--muted);
}
.ask-chase .msg-ai-body ol { counter-reset: ask-ol; }
.ask-chase .msg-ai-body ol > li { counter-increment: ask-ol; padding-left: 22px; }
.ask-chase .msg-ai-body ol > li::before {
  content: counter(ask-ol) ".";
  position: absolute;
  left: 0;
  font-family: var(--font-mono);
  font-size: 0.82em;
  line-height: 1.9;
  color: var(--muted);
}
.ask-chase .msg-ai-body strong { font-weight: 600; color: var(--ink); }
.ask-chase .msg-ai-body code {
  font-family: var(--font-mono);
  font-size: 0.84em;
  padding: 1px 5px;
  border-radius: 5px;
  background: rgba(var(--ink-rgb), 0.06);
  color: var(--ink);
}
.ask-chase .cite-badge {
  display: inline-flex;
  align-items: center;
  font-family: var(--font-mono);
  font-size: 10.5px;
  line-height: 1.4;
  padding: 1px 5px;
  margin: 0 2px;
  border-radius: 5px;
  background: rgba(var(--ink-rgb), 0.06);
  color: var(--ink);
  border: 1px solid var(--rule);
  vertical-align: 1px;
  transition: background 140ms ease, color 140ms ease;
}
.ask-chase button.cite-badge { cursor: pointer; }
.ask-chase button.cite-badge:hover,
.ask-chase button.cite-badge:focus-visible {
  background: var(--ink);
  color: var(--paper);
  outline: none;
}

/* Pending turn + retrieval trace */
.ask-chase .msg-pending {
  display: flex;
  gap: 11px;
  align-items: flex-start;
  animation: askMsgIn 280ms var(--ease-out) both;
}
.ask-chase .msg-avatar {
  width: 26px;
  height: 26px;
  border-radius: 99px;
  flex-shrink: 0;
  margin-top: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(var(--ink-rgb), 0.06);
  border: 1px solid var(--rule);
}
.ask-chase .msg-avatar-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--ink);
}
.ask-chase .msg-avatar.pulsing .msg-avatar-dot { animation: askDotPulse 1.1s ease-in-out infinite; }
@keyframes askDotPulse {
  0%, 100% { transform: scale(1); opacity: 0.9; }
  50%      { transform: scale(1.5); opacity: 0.35; }
}
.ask-chase .trace-col {
  flex: 1;
  min-width: 0;
  padding-top: 2px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}
.ask-chase .stage-wrap {
  display: block;
  height: 20px;
  overflow: hidden;
  padding-top: 3px;
}
.ask-chase .stage-line {
  display: block;
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 18px;
  color: var(--muted);
  animation: askStageIn 400ms var(--ease-out) both;
}
@keyframes askStageIn {
  from { opacity: 0; transform: translateY(9px); }
  to   { opacity: 1; transform: translateY(0); }
}
.ask-chase .trace-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
  max-width: 100%;
}
.ask-chase .trace-row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  font-family: var(--font-mono);
  font-size: 11.5px;
  color: var(--muted);
  animation: askTraceIn 280ms var(--ease-out) both;
}
.ask-chase .trace-row .cite-badge { margin: 0; flex-shrink: 0; }
.ask-chase .trace-src {
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
@keyframes askTraceIn {
  from { opacity: 0; transform: translateX(-8px); }
  to   { opacity: 1; transform: translateX(0); }
}
.ask-chase .trace-toggle-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 4px 11px 4px 9px;
  border-radius: 99px;
  border: 1px solid var(--rule-soft);
  background: rgba(255, 255, 255, 0.72);
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 11px;
  cursor: pointer;
  text-align: left;
  transition: border-color 160ms ease, color 160ms ease, background 160ms ease;
}
.ask-chase .trace-toggle-btn:hover {
  border-color: var(--ink);
  color: var(--ink);
  background: var(--surface-solid);
}
.ask-chase .trace-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
  background: var(--status-green);
}
.ask-chase .trace-dot.flagged { background: var(--sk-auto); }
.ask-chase .trace-dot.blocked { background: var(--lede); }
.ask-chase .trace-chevron { flex-shrink: 0; transition: transform 220ms var(--ease-micro); }
.ask-chase .trace-toggle-btn[aria-expanded="true"] .trace-chevron { transform: rotate(180deg); }

/* Answer footer + follow-ups */
.ask-chase .msg-ai-footer {
  display: flex;
  align-items: center;
  gap: 14px;
  padding-left: 18px;
  margin-top: -2px;
  opacity: 0;
  transform: translateY(4px);
  transition: opacity 320ms var(--ease-out), transform 320ms var(--ease-out);
}
.ask-chase .msg-ai-footer.visible { opacity: 1; transform: translateY(0); }
.ask-chase .msg-action-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 0;
  border: none;
  background: transparent;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.04em;
  cursor: pointer;
  transition: color 160ms ease;
}
.ask-chase .msg-action-btn:hover { color: var(--ink); }
.ask-chase .msg-action-sep { color: var(--rule); font-size: 10px; }
.ask-chase .followup-strip { display: flex; flex-direction: column; gap: 8px; }
.ask-chase .followup-row { display: flex; flex-wrap: wrap; gap: 7px; }
.ask-chase .followup-label {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
  opacity: 0;
  transform: translateY(4px);
  transition: opacity 320ms var(--ease-out), transform 320ms var(--ease-out);
}
.ask-chase .followup-label.in { opacity: 1; transform: translateY(0); }
.ask-chase .followup-chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 13px;
  border-radius: 99px;
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid var(--rule);
  color: var(--ink);
  font-family: var(--font-sans);
  font-size: 12.5px;
  text-align: left;
  cursor: pointer;
  opacity: 0;
  transform: translateY(7px);
  filter: blur(2px);
  transition:
    opacity 420ms var(--ease-out),
    transform 420ms var(--ease-out),
    filter 420ms var(--ease-out),
    background 150ms ease,
    border-color 150ms ease,
    color 150ms ease;
}
.ask-chase .followup-chip.in { opacity: 1; transform: translateY(0); filter: blur(0); }
.ask-chase .followup-chip svg {
  flex-shrink: 0;
  opacity: 0.45;
  transition: opacity 150ms ease, transform 200ms var(--ease-micro);
}
.ask-chase .followup-chip:hover {
  background: var(--ink);
  border-color: var(--ink);
  color: var(--paper);
}
.ask-chase .followup-chip:hover svg { opacity: 1; transform: translateX(3px); }

/* Quality & Evidence drawer */
.ask-chase .quality-drawer {
  position: fixed;
  top: 72px;
  right: 12px;
  bottom: 12px;
  width: 316px;
  max-width: calc(100vw - 24px);
  z-index: 35;
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.94);
  border: 1px solid var(--rule);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  box-shadow: 0 12px 36px rgba(var(--ink-rgb), 0.08);
  transform: translateX(calc(100% + 24px));
  visibility: hidden;
  transition: transform 340ms var(--ease-out), visibility 0s linear 340ms;
  overflow: hidden;
}
.ask-chase .quality-drawer.open {
  transform: translateX(0);
  visibility: visible;
  transition: transform 340ms var(--ease-out), visibility 0s;
}
.ask-chase .qd-section {
  padding: 14px 16px;
  border-bottom: 1px solid var(--rule-soft);
}
.ask-chase .qd-head { display: flex; align-items: center; justify-content: space-between; }
.ask-chase .qd-eyebrow {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted);
  margin: 0;
}
.ask-chase .qd-title { color: var(--ink); font-weight: 600; }
.ask-chase .qd-gap { margin-bottom: 10px; }
.ask-chase .qd-close {
  background: transparent;
  border: none;
  color: var(--muted);
  cursor: pointer;
  font-size: 18px;
  line-height: 1;
  padding: 2px 6px;
}
.ask-chase .qd-close:hover { color: var(--ink); }
.ask-chase .qd-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}
.ask-chase .qd-claims { margin: 8px 0 0; font-size: 11.5px; color: var(--muted); }
.ask-chase .qd-empty { margin: 0; font-size: 12px; line-height: 1.5; color: var(--muted); }
.ask-chase .qd-note {
  margin: 8px 0 0;
  padding: 6px 8px;
  border-radius: 8px;
  border: 1px solid var(--rule);
  font-size: 11.5px;
  color: var(--ink);
}
.ask-chase .qd-score { margin-bottom: 9px; }
.ask-chase .qd-score-head {
  display: flex;
  justify-content: space-between;
  font-size: 11.5px;
  margin-bottom: 4px;
  color: var(--muted);
}
.ask-chase .qd-score-val { font-family: var(--font-mono); color: var(--ink); font-weight: 500; }
.ask-chase .qd-track {
  height: 3px;
  border-radius: 99px;
  background: rgba(var(--ink-rgb), 0.09);
  overflow: hidden;
}
.ask-chase .qd-fill {
  height: 100%;
  border-radius: 99px;
  background: var(--ink);
  transition: width 700ms var(--ease-out);
}
.ask-chase .pass-pill,
.ask-chase .neutral-pill,
.ask-chase .flag-pill {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  padding: 2px 9px;
  border-radius: 99px;
  border: 1px solid;
}
.ask-chase .pass-pill {
  background: var(--status-green-bg);
  color: var(--status-green-text);
  border-color: var(--status-green-border);
}
.ask-chase .neutral-pill {
  background: rgba(var(--ink-rgb), 0.05);
  color: var(--muted);
  border-color: var(--rule);
}
.ask-chase .flag-pill {
  background: rgba(var(--ink-rgb), 0.04);
  color: var(--sk-auto);
  border-color: var(--rule);
}
.ask-chase .qd-sources {
  flex: 1;
  overflow-y: auto;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.ask-chase .src-card {
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--paper);
  border: 1px solid var(--rule-soft);
  transition: border-color 350ms ease, background 350ms ease;
}
.ask-chase .src-card.highlight {
  border-color: var(--ink);
  background: var(--surface-solid);
}
.ask-chase .src-card-head {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 5px;
  min-width: 0;
}
.ask-chase .src-card-head .cite-badge { margin: 0; }
.ask-chase .src-card-file {
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--muted);
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ask-chase .src-card-text {
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
  color: var(--ink);
  display: -webkit-box;
  -webkit-line-clamp: 6;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* The five nav pills wrap to two rows here (16 + 36 + 8 + 36 = 96px). */
@media (max-width: 600px) {
  .ask-chase .ask-stage { margin-top: 100px; }
}
@media (max-width: 640px) {
  .ask-chase .ask-hero { top: calc(50% - 230px); }
  .ask-chase .ask-composer { top: calc(50% - 92px); }
  .ask-chase .ask-suggest { top: calc(50% - 4px); }
  .ask-chase .ask-thread { padding: 8px 16px 16px; }
  .ask-chase .msg-user { max-width: 86%; }
}

@media (prefers-reduced-motion: reduce) {
  .ask-chase *, .ask-chase *::before, .ask-chase *::after {
    animation-duration: 1ms !important;
    transition-duration: 1ms !important;
    transition-delay: 0ms !important;
  }
}
`
