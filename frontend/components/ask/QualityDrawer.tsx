'use client'

import { useEffect, useRef } from 'react'
import type { EvaluationScores, EvidenceSnippet, EvidenceSufficiency } from '@/lib/types'

/** Everything the drawer shows for one answered turn. */
export interface TurnEvidence {
  snippets: EvidenceSnippet[]
  scores?: EvaluationScores
  sufficiency?: EvidenceSufficiency
}

function ScoreBar({ label, value }: { label: string; value: number }) {
  const pct = Math.round(Math.max(0, Math.min(1, value)) * 100)
  return (
    <div className="qd-score">
      <div className="qd-score-head">
        <span>{label}</span>
        <span className="qd-score-val">{pct}%</span>
      </div>
      <div className="qd-track"><div className="qd-fill" style={{ width: `${pct}%` }} /></div>
    </div>
  )
}

export default function QualityDrawer({
  open,
  onClose,
  turn,
  highlight,
  flashing,
}: {
  open: boolean
  onClose: () => void
  /** Turn whose evidence is shown; null before the first answer. */
  turn: TurnEvidence | null
  /** Citation index to scroll to and highlight, with a nonce so the same
   *  index can be re-triggered. */
  highlight: { index: number; nonce: number } | null
  /** Indices currently landing during the retrieval trace. */
  flashing: number[]
}) {
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!highlight || !open) return
    const card = listRef.current?.querySelector<HTMLElement>(`[data-src-idx="${highlight.index}"]`)
    if (!card) return
    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    card.classList.add('highlight')
    const id = window.setTimeout(() => card.classList.remove('highlight'), 1400)
    return () => clearTimeout(id)
  }, [highlight, open])

  const suff = turn?.sufficiency
  const passed = suff?.should_answer ?? true
  const scores = turn?.scores

  return (
    <aside
      className={`quality-drawer${open ? ' open' : ''}`}
      aria-label="Answer quality and evidence"
      aria-hidden={!open}
    >
      <div className="qd-section qd-head">
        <p className="qd-eyebrow qd-title">Quality &amp; Evidence</p>
        <button type="button" className="qd-close" onClick={onClose} aria-label="Close panel">×</button>
      </div>

      <div className="qd-section">
        <div className="qd-row">
          <p className="qd-eyebrow">Evidence Check</p>
          {suff && (
            <span className={passed ? 'pass-pill' : 'neutral-pill'}>{passed ? 'Pass' : 'Insufficient'}</span>
          )}
        </div>
        {suff ? (
          <>
            <ScoreBar label="Relevance" value={suff.relevance} />
            <ScoreBar label="Coverage" value={suff.coverage} />
            <ScoreBar label="Source Quality" value={suff.source_quality} />
            {suff.conflict_flag && (
              <p className="qd-note">Conflicting information detected in sources</p>
            )}
          </>
        ) : (
          <p className="qd-empty">Ask a question to inspect retrieval scores.</p>
        )}
      </div>

      <div className="qd-section">
        <p className="qd-eyebrow qd-gap">Answer Quality</p>
        {!suff ? (
          <p className="qd-empty">Groundedness and completeness appear after generation.</p>
        ) : !passed ? (
          <p className="qd-empty">Not evaluated. The evidence gate blocked generation.</p>
        ) : scores ? (
          <>
            <ScoreBar label="Groundedness" value={scores.groundedness} />
            <ScoreBar label="Completeness" value={scores.completeness} />
            <div className="qd-row qd-claims">
              <span>Unsupported claims</span>
              {scores.unsupported_claim
                ? <span className="flag-pill">Flagged</span>
                : <span className="pass-pill">None</span>}
            </div>
          </>
        ) : null}
      </div>

      <div className="qd-sources" ref={listRef}>
        <p className="qd-eyebrow">Evidence Sources</p>
        {turn && turn.snippets.length > 0 ? (
          turn.snippets.map(s => (
            <div
              key={s.citation_index}
              data-src-idx={s.citation_index}
              className={`src-card${flashing.includes(s.citation_index) ? ' highlight' : ''}`}
            >
              <div className="src-card-head">
                <span className="cite-badge">[{s.citation_index}]</span>
                <span className="src-card-file">{s.source}</span>
              </div>
              <p className="src-card-text">{s.text}</p>
            </div>
          ))
        ) : (
          <p className="qd-empty">Cited passages will appear here.</p>
        )}
      </div>
    </aside>
  )
}
