import type { EvaluationScores, EvidenceSnippet, EvidenceSufficiency } from '@/lib/types'

/** Suggested questions, shown four at a time and cycled every 8 seconds. */
export const SUGGESTED: { tag: string; q: string }[] = [
  { tag: 'Production', q: 'What AI systems has Chase built in production?' },
  { tag: 'Evals', q: 'How does Chase approach LLM evaluation?' },
  { tag: 'Experience', q: 'What does Chase do at Booz Allen Hamilton?' },
  { tag: 'Roles', q: 'What kind of roles is Chase looking for?' },
  { tag: 'Agents', q: 'What has Chase shipped with LangGraph?' },
  { tag: 'RAG', q: 'How does Chase handle hallucination in RAG systems?' },
  { tag: 'Cloud & Data', q: 'Which cloud and data platforms has Chase worked with?' },
  { tag: 'Leadership', q: 'Has Chase led or mentored other engineers?' },
]

export const SUGGEST_CYCLE_MS = 8000

/**
 * Pipeline stages shown while a request is in flight. Deliberately free of
 * corpus counts: a hardcoded figure would be stale after the next ingestion,
 * and no public endpoint returns a chunk count.
 */
export const STAGES = [
  'Embedding query',
  'Searching the knowledge base',
  'Scoring relevance',
  'Re-ranking top candidates',
  'Checking evidence gate',
  'Grounding claims against sources',
  'Drafting answer',
]
export const STAGE_MS = 620
export const TRACE_ROW_MS = 140
export const TRACE_HOLD_MS = 280
export const TYPE_TOKEN_MS = 18

/**
 * Follow-up questions are derived client-side from the question just asked.
 * Returning them from /chat would need a backend change, which this redesign
 * rules out. Keyed on topic; every entry is a question, never an assertion.
 */
const FOLLOW_UPS: { match: RegExp; questions: string[] }[] = [
  { match: /\brag\b|retriev|vector|chunk|embed/i, questions: [
    'How does Chase evaluate retrieval quality?',
    'Which vector databases has Chase used in production?',
    'How does Chase handle follow-up questions in a RAG system?',
  ] },
  { match: /eval|score|ground|hallucinat|judge|quality/i, questions: [
    'What does the evidence gate actually check?',
    'How does Chase catch unsupported claims in an answer?',
    'What AI systems has Chase built in production?',
  ] },
  { match: /agent|langgraph|orchestrat|multi-?agent|workflow/i, questions: [
    'How does Chase design state in a LangGraph workflow?',
    'What multi-agent systems has Chase designed?',
    'How does Chase decide when an agent should stop?',
  ] },
  { match: /role|hiring|looking|opportunit|job|career goal/i, questions: [
    'What is Chase working on right now?',
    'What AI systems has Chase built in production?',
    'Has Chase led or mentored other engineers?',
  ] },
  { match: /booz|bah|client|federal|consult|experience|work/i, questions: [
    'What did Chase deliver for federal clients?',
    'Has Chase led or mentored other engineers?',
    'What has Chase built outside of client work?',
  ] },
  { match: /cloud|aws|data|pipeline|snowflake|databricks|etl|sql/i, questions: [
    'Which cloud platforms has Chase deployed on?',
    'How does Chase structure a data pipeline?',
    'What AI systems has Chase built in production?',
  ] },
  { match: /publish|book|author|cert|degree|education/i, questions: [
    'What has Chase published or co-authored?',
    'Which certifications has Chase earned?',
    'What did Chase study at Virginia Tech?',
  ] },
]

const FOLLOW_UPS_DEFAULT = [
  'What AI systems has Chase built in production?',
  'How does Chase approach LLM evaluation?',
  'What kind of roles is Chase looking for?',
]

export function followUpsFor(question: string): string[] {
  const hit = FOLLOW_UPS.find(f => f.match.test(question))
  const picked = hit ? hit.questions : FOLLOW_UPS_DEFAULT
  return picked.filter(q => q.toLowerCase() !== question.trim().toLowerCase()).slice(0, 3)
}

// ── Session log read by /diagnostics ─────────────────────────────────────────

export const SESSION_STORAGE_KEY = 'career-architect-answer-quality-session'

export interface SessionQualityEntry {
  id: string
  question: string
  answer: string
  sources: string[]
  evidence_snippets: EvidenceSnippet[]
  scores: EvaluationScores
  evidence_sufficiency: EvidenceSufficiency
  processingTime: number
  createdAt: string
}

export function saveSessionEntry(entry: SessionQualityEntry) {
  if (typeof window === 'undefined') return
  try {
    const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY)
    const existing: SessionQualityEntry[] = raw ? JSON.parse(raw) : []
    existing.push(entry)
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(existing))
  } catch {
    /* storage full or blocked: the chat still works, diagnostics just misses it */
  }
}
