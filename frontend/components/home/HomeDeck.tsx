'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import ConstellationCanvas from '@/components/ConstellationCanvas'
import AskAboutChase from '@/components/AskAboutChase'
import { ASK_ID, DECK_ID, scrollDeckTo } from '@/components/TopPillNav'

/**
 * `/`: a two-panel vertical scroll-snap deck. #overview is the editorial hero,
 * #ask is the live Ask About Chase interface. One full-bleed constellation sits
 * behind both and dims once a conversation is running on the Ask panel.
 */

const HEADLINE = ['LEAD', 'DATA', 'SCIENTIST']

const LEDE: { t: string; em?: boolean }[] = [
  { t: 'Chase' }, { t: 'Sinclair' }, { t: 'is' }, { t: 'a' },
  { t: 'data', em: true }, { t: 'scientist', em: true }, { t: 'and' },
  { t: 'data', em: true }, { t: 'engineer', em: true },
  { t: 'building' }, { t: 'production' }, { t: 'analytics,' },
  { t: 'RAG' }, { t: 'pipelines,' }, { t: 'and' }, { t: 'agentic' },
  { t: 'systems' }, { t: 'end-to-end.' },
]

const EXPERTISE = [
  'RAG & Evaluation', 'Production LLMs',
  'Multi-Agent Systems', 'Data Modernization',
  'AWS & Snowflake', 'Full-Stack AI Apps',
]

const CANVAS_OPACITY = 0.75
const CANVAS_DIM = 0.18

const delay = (ms: number) => ({ transitionDelay: `${ms}ms` }) as CSSProperties

// Effects that measure layout before paint, without the SSR warning.
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

export default function HomeDeck() {
  const [entered, setEntered] = useState(false)
  const [ratio, setRatio] = useState(0)
  const [chatStarted, setChatStarted] = useState(false)
  const deckRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)

  // Fit LEAD DATA SCIENTIST to the container width: measure at 100px, scale.
  useIsoLayoutEffect(() => {
    const title = titleRef.current
    if (!title) return
    const fit = () => {
      const wrap = title.parentElement
      if (!wrap) return
      if (window.innerWidth <= 680) {
        title.style.fontSize = ''
        return
      }
      title.style.fontSize = '100px'
      const natural = title.scrollWidth
      const target = wrap.clientWidth
      if (natural > 0 && target > 0) {
        title.style.fontSize = `${Math.min(220, Math.max(36, (target / natural) * 100)).toFixed(2)}px`
      }
    }
    fit()
    document.fonts?.ready.then(fit).catch(() => {})
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  // Land on the Ask panel for /#ask and for ?q= tie-in links.
  useIsoLayoutEffect(() => {
    const deck = deckRef.current
    if (!deck) return
    const wantsAsk =
      window.location.hash === `#${ASK_ID}` ||
      new URLSearchParams(window.location.search).has('q')
    if (wantsAsk) {
      deck.style.scrollBehavior = 'auto'
      deck.scrollTop = deck.clientHeight
      deck.style.scrollBehavior = ''
    }
  }, [])

  useEffect(() => {
    const id = window.setTimeout(() => requestAnimationFrame(() => setEntered(true)), 60)
    return () => clearTimeout(id)
  }, [])

  useEffect(() => {
    const deck = deckRef.current
    if (!deck) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => setRatio(deck.scrollTop / Math.max(deck.clientHeight, 1)))
    }
    onScroll()
    deck.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      deck.removeEventListener('scroll', onScroll)
    }
  }, [])

  // Keep the URL on the panel in view, so a reload or a shared link lands there.
  // Next keeps router state in history.state, so it is passed through untouched.
  const onAskPanelNow = ratio > 0.45
  useEffect(() => {
    if (!entered) return
    const want = onAskPanelNow ? `#${ASK_ID}` : ''
    if (window.location.hash === want) return
    const url = window.location.pathname + window.location.search + want
    window.history.replaceState(window.history.state, '', url)
  }, [onAskPanelNow, entered])

  const onStartedChange = useCallback((s: boolean) => setChatStarted(s), [])
  const goOverview = useCallback(() => { scrollDeckTo('overview') }, [])

  const opacity = chatStarted && onAskPanelNow ? CANVAS_OPACITY * CANVAS_DIM : CANVAS_OPACITY

  return (
    <div id={DECK_ID} ref={deckRef} className={`home-deck${entered ? ' entered' : ''}`}>
      <ConstellationCanvas opacity={opacity} />

      <section id="overview" className="deck-panel ov-panel" aria-label="Overview">
        <div className="ov-top-spacer" />

        <div className="ov-headline-wrap">
          <h1 ref={titleRef} className="ov-big" data-quiet-zone aria-label="Lead Data Scientist">
            {HEADLINE.map(w => (
              <span key={w} className="ov-wd" aria-hidden="true">
                <span className="ov-ws"><span className="ov-wi">{w}</span></span>
              </span>
            ))}
          </h1>

          <div className="ov-subrow ov-hr" style={delay(220)}>
            <div className="ov-contact">
              <a className="ov-link" href="mailto:chase.sinclair.work@gmail.com">
                <span className="ov-link-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2.2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <span className="ov-link-text">chase.sinclair.work@gmail.com</span>
              </a>
              <a className="ov-link" href="https://www.linkedin.com/in/chase-sinclair" target="_blank" rel="noreferrer">
                <span className="ov-link-icon" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M5.2 3.6A2.2 2.2 0 1 1 .8 3.6a2.2 2.2 0 0 1 4.4 0zM1 8.2h4v13.3H1V8.2zm7.1 0h3.84v1.82h.05c.54-1.01 1.85-2.08 3.81-2.08 4.07 0 4.82 2.68 4.82 6.17v7.39h-4v-6.55c0-1.56-.03-3.57-2.18-3.57-2.18 0-2.51 1.7-2.51 3.46v6.66h-4V8.2z" />
                  </svg>
                </span>
                <span className="ov-link-text">LinkedIn</span>
              </a>
              <a className="ov-link" href="https://github.com/chasesinclair23" target="_blank" rel="noreferrer">
                <span className="ov-link-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.06-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22 0 1.61-.01 2.9-.01 3.29 0 .32.22.7.83.58C20.56 22.3 24 17.8 24 12.5 24 5.87 18.63.5 12 .5z" />
                  </svg>
                </span>
                <span className="ov-link-text">GitHub</span>
              </a>
            </div>
            <div className="ov-tag">
              AND DATA ENGINEER,<br />
              BUILDING IN PRODUCTION
            </div>
          </div>
        </div>

        <div className="ov-lede-row">
          <p className="ov-lede" data-quiet-zone>
            {LEDE.map((tok, i) => {
              const Tag = tok.em ? 'em' : 'span'
              return (
                <span key={i}>
                  <Tag className="ov-w" style={delay(260 + i * 32)}>{tok.t}</Tag>
                  {i < LEDE.length - 1 ? ' ' : ''}
                </span>
              )
            })}
          </p>

          <div className="ov-expertise ov-hr" style={delay(320)}>
            <span className="ov-label">Expertise</span>
            <ul>
              {EXPERTISE.map(x => <li key={x}>{x}</li>)}
            </ul>
          </div>
        </div>

        <div className="ov-cue ov-hr" style={delay(420)}>
          <button type="button" className="ov-cue-btn" onClick={() => scrollDeckTo('ask')}>
            <span>Ask about Chase</span>
            <span className="ov-cue-arrow" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M19 12l-7 7-7-7" />
              </svg>
            </span>
          </button>
        </div>
      </section>

      <section id={ASK_ID} className="deck-panel ask-panel" aria-label="Ask About Chase">
        <AskAboutChase
          inDeck
          inView={ratio >= 0.88}
          onOverview={goOverview}
          onStartedChange={onStartedChange}
        />
      </section>

      <style jsx global>{`
        .home-deck {
          position: relative;
          height: 100vh;
          height: 100dvh;
          overflow-y: auto;
          overflow-x: hidden;
          scroll-snap-type: y mandatory;
          scroll-behavior: smooth;
          overscroll-behavior: none;
          scrollbar-width: none;
        }
        .home-deck::-webkit-scrollbar { display: none; }
        .home-deck .deck-panel {
          position: relative;
          z-index: 1;
          height: 100vh;
          height: 100dvh;
          min-height: 620px;
          scroll-snap-align: start;
          scroll-snap-stop: always;
        }

        /* ── Overview ── */
        .home-deck .ov-panel {
          display: flex;
          flex-direction: column;
          padding: 0 var(--gutter);
          overflow: hidden;
        }
        .home-deck .ov-top-spacer { height: clamp(84px, 14vh, 152px); flex-shrink: 0; }
        .home-deck .ov-headline-wrap { width: 100%; }
        .home-deck .ov-big {
          display: inline-flex;
          justify-content: flex-start;
          align-items: baseline;
          gap: 0.21em;
          white-space: nowrap;
          margin: 0;
          font-size: clamp(36px, calc((100vw - 2 * var(--gutter)) * 0.095), 185px);
          font-weight: 500;
          line-height: 0.9;
          letter-spacing: -0.045em;
          text-transform: uppercase;
          color: var(--ink);
        }
        .home-deck .ov-ws {
          display: inline-block;
          clip-path: inset(-0.12em -0.25em 0);
          overflow: hidden;
          vertical-align: bottom;
        }
        .home-deck .ov-wi {
          display: inline-block;
          transform: translateY(105%);
          transition: transform 850ms cubic-bezier(.19, 1, .22, 1);
        }
        .home-deck.entered .ov-wi { transform: translateY(0); }
        .home-deck .ov-wd:nth-child(2) .ov-wi { transition-delay: 80ms; }
        .home-deck .ov-wd:nth-child(3) .ov-wi { transition-delay: 160ms; }

        .home-deck .ov-subrow {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 24px;
          margin-top: clamp(14px, 2.2vh, 24px);
        }
        .home-deck .ov-contact {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 7px;
        }
        .home-deck .ov-link {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          font-size: 15px;
          line-height: 1.4;
          color: var(--muted);
          text-decoration: none;
          transition: color 180ms ease;
        }
        .home-deck .ov-link-icon {
          width: 16px;
          height: 16px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .home-deck .ov-link svg { display: block; opacity: 0.78; transition: opacity 180ms ease; }
        .home-deck .ov-link-text { position: relative; }
        .home-deck .ov-link-text::after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          bottom: -2px;
          height: 1px;
          background: var(--ink);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 240ms var(--ease-micro);
        }
        .home-deck .ov-link:hover,
        .home-deck .ov-link:focus-visible { color: var(--ink); outline: none; }
        .home-deck .ov-link:hover svg { opacity: 1; }
        .home-deck .ov-link:hover .ov-link-text::after,
        .home-deck .ov-link:focus-visible .ov-link-text::after { transform: scaleX(1); }
        .home-deck .ov-tag {
          font-size: 13.5px;
          font-weight: 500;
          line-height: 1.45;
          letter-spacing: 0.015em;
          text-transform: uppercase;
          text-align: right;
          color: var(--ink);
        }

        .home-deck .ov-lede-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 40px;
          margin-top: auto;
          padding-top: clamp(28px, 6vh, 72px);
          padding-bottom: clamp(20px, 4vh, 42px);
        }
        .home-deck .ov-lede {
          margin: 0;
          font-size: clamp(22px, 2.95vw, 44px);
          font-weight: 400;
          line-height: 1.18;
          letter-spacing: -0.03em;
          max-width: 27ch;
          color: var(--lede);
        }
        .home-deck .ov-lede em { font-style: normal; color: var(--ink); }
        .home-deck .ov-w {
          display: inline-block;
          opacity: 0;
          filter: blur(4px);
          transform: translateY(0.14em);
          transition:
            opacity 800ms cubic-bezier(.19, 1, .22, 1),
            filter 800ms cubic-bezier(.19, 1, .22, 1),
            transform 800ms cubic-bezier(.19, 1, .22, 1);
        }
        .home-deck.entered .ov-w { opacity: 1; filter: blur(0); transform: translateY(0); }

        .home-deck .ov-expertise { min-width: 300px; width: min(360px, 34vw); flex-shrink: 0; }
        .home-deck .ov-label {
          display: block;
          font-size: 11.5px;
          font-weight: 500;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: var(--muted);
          padding-bottom: 8px;
          margin-bottom: 4px;
          border-bottom: 1px solid var(--rule);
        }
        .home-deck .ov-expertise ul {
          display: grid;
          grid-template-columns: 1fr 1fr;
          column-gap: 24px;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .home-deck .ov-expertise li {
          font-size: 14.5px;
          font-weight: 500;
          line-height: 1.35;
          color: var(--ink);
          padding: 7px 0;
          border-bottom: 1px solid var(--rule-soft);
        }

        .home-deck .ov-hr {
          opacity: 0;
          transform: translateY(-6px);
          transition: opacity 550ms var(--ease-micro), transform 550ms var(--ease-micro);
        }
        .home-deck.entered .ov-hr { opacity: 1; transform: translateY(0); }

        .home-deck .ov-cue {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 8px 0 22px;
          flex-shrink: 0;
        }
        .home-deck .ov-cue-btn {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 9px 18px 9px 20px;
          border-radius: 99px;
          border: 1px solid var(--rule);
          background: rgba(var(--paper-rgb), 0.78);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          color: var(--ink);
          font-family: var(--font-sans);
          font-size: 14px;
          font-weight: 500;
          letter-spacing: -0.01em;
          cursor: pointer;
          transition:
            background 220ms ease,
            border-color 220ms ease,
            color 220ms ease,
            transform 220ms var(--ease-micro),
            box-shadow 220ms ease;
        }
        .home-deck .ov-cue-btn:hover,
        .home-deck .ov-cue-btn:focus-visible {
          background: var(--ink);
          color: var(--paper);
          border-color: var(--ink);
          transform: translateY(2px);
          box-shadow: 0 8px 24px rgba(var(--ink-rgb), 0.12);
          outline: none;
        }
        .home-deck .ov-cue-arrow { display: inline-flex; animation: ovNudge 2s ease-in-out infinite; }
        .home-deck .ov-cue-btn:hover .ov-cue-arrow { animation: none; transform: translateY(2px); }
        @keyframes ovNudge {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(3px); }
        }

        /* ── Ask panel ── */
        .home-deck .ask-panel {
          display: flex;
          flex-direction: column;
          border-top: 1px solid rgba(var(--ink-rgb), 0.08);
          overflow: hidden;
        }

        @media (max-width: 960px) {
          .home-deck .ov-lede-row { flex-direction: column; align-items: flex-start; gap: 24px; }
          .home-deck .ov-expertise { width: 100%; min-width: 0; max-width: 440px; }
        }
        @media (max-width: 720px) {
          .home-deck .ov-subrow { flex-direction: column; gap: 12px; }
          .home-deck .ov-tag { text-align: left; }
        }
        @media (max-width: 680px) {
          .home-deck .ov-big {
            display: flex;
            flex-wrap: wrap;
            white-space: normal;
            gap: 0.14em 0.24em;
            font-size: clamp(38px, 11.5vw, 58px);
            line-height: 0.94;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .home-deck { scroll-behavior: auto; }
          .home-deck .ov-wi,
          .home-deck .ov-w,
          .home-deck .ov-hr { transition: none; }
          .home-deck .ov-cue-arrow { animation: none; }
        }
      `}</style>
    </div>
  )
}
