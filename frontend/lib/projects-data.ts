/**
 * Display config for the /projects split index.
 *
 * Content of record stays in `lib/project-details.ts`: summaries, headline
 * stats and featured stacks are read from PROJECT_DETAILS so the index and the
 * case studies cannot drift. This file only holds what the index alone needs:
 * order, filter group, status, row copy, pipeline nodes, proof line, CTA label
 * and the Ask prompt. Visuals are mapped in `components/projects/visuals.tsx`.
 */

import { PROJECT_DETAILS, type ProjectStat } from '@/lib/project-details'
import { DEAL_LENS_REPO } from '@/lib/deallens-data'
import { BOOK } from '@/lib/peai-book-data'
import { REPO_URL } from '@/lib/eval-lab-data'
import { MP_LINKS } from '@/lib/modelpilot-data'

export type ProjectTier = 'featured' | 'selected'
export type FilterGroup = 'agents-rag' | 'fullstack-auto' | 'evaluation' | 'published'
export type StatusDot = 'filled' | 'hollow' | 'none'

interface ProjectConfig {
  slug: string
  tier: ProjectTier
  group: FilterGroup
  title: string
  descriptor: string
  category: string
  tagline: string
  statusLabel: string
  statusDot: StatusDot
  /** Optional chip tint. `accent` is the ModelPilot slate-blue. */
  statusTone?: 'accent'
  /** Featured only: the five step "How it runs" strip. */
  nodes?: string[]
  /** Selected only: the one line architecture and proof callout. */
  proof?: string
  /** Selected only. Featured stacks come from PROJECT_DETAILS tags. */
  stack?: string[]
  /** Featured only. Selected summaries come from PROJECT_DETAILS. */
  summary?: string
  ctaLabel: string
  askPrompt: string
  source?: { label: string; href: string; kind: 'repo' | 'publication' }
}

export interface Project extends Required<Pick<ProjectConfig,
  'slug' | 'tier' | 'group' | 'title' | 'descriptor' | 'category' | 'tagline' |
  'statusLabel' | 'statusDot' | 'ctaLabel' | 'askPrompt'>> {
  index: string
  summary: string
  stats: ProjectStat[]
  stack: string[]
  nodes?: string[]
  proof?: string
  statusTone?: ProjectConfig['statusTone']
  source?: ProjectConfig['source']
}

/** Page prose carries no em dashes; the overlay copy in PROJECT_DETAILS does. */
const prose = (s: string) => s.replace(/\s+—\s+/g, ', ')

const CONFIG: ProjectConfig[] = [
  {
    slug: 'kb-agent',
    tier: 'featured',
    group: 'agents-rag',
    title: 'KB Agent',
    descriptor: 'Proposal Intelligence Platform',
    category: 'Agentic RAG',
    tagline: 'Turns a watched local or OneDrive folder tree into a hybrid indexed proposal intelligence system in Slack.',
    statusLabel: 'Working prototype',
    statusDot: 'hollow',
    summary:
      'Proposal teams spend hours finding what the firm has already written. Retrieval merges a dense vector query and a BM25 style sparse query with Reciprocal Rank Fusion at k=60, implemented in application code after a serialization bug in the vector database client broke its server side fusion path. Drafting is the workflow that earns the architecture: it marks every requirement the corpus cannot support [EVIDENCE MISSING] inline rather than writing around the gap.',
    nodes: [
      'Folder tree ingestion',
      'Hybrid indexing',
      'RRF merge in app code',
      'MCP tool dispatch',
      'Cited answer in Slack',
    ],
    ctaLabel: 'Read the case study',
    askPrompt: 'Walk me through how Chase built KB Agent, and why the RRF merge runs in application code.',
  },
  {
    slug: 'deallens',
    tier: 'featured',
    group: 'fullstack-auto',
    title: 'DealLens',
    descriptor: 'Automated Private Equity Deal Screening',
    category: 'AI Automation',
    tagline: 'Private equity CIM intake, from a PDF drop to an Airtable deal record, risk flags, an IC memo and a Slack alert.',
    statusLabel: 'Working prototype',
    statusDot: 'hollow',
    summary:
      'PDF.co extracts document text, while an OpenAI model uses a defined JSON schema to structure financials, score the opportunity, and flag missing information. Three independently triggered Zapier workflows populate seven linked Airtable tables, generate Google Docs memos and Slack alerts, and create diligence questions and investment criteria. It was tested end to end on three synthetic CIMs.',
    nodes: [
      'CIM intake trigger',
      'Structured extraction',
      'Airtable records, 7 tables',
      'Diligence and criteria Zaps',
      'IC memo and Slack alert',
    ],
    ctaLabel: 'Walk through the pipeline',
    askPrompt: 'How does the DealLens workflow automate first pass private equity CIM review?',
    source: { label: 'Source', href: DEAL_LENS_REPO, kind: 'repo' },
  },
  {
    slug: 'ai-evaluation-lab',
    tier: 'featured',
    group: 'evaluation',
    title: 'AI Evaluation Lab',
    descriptor: 'Three Controlled AI Experiments',
    category: 'Evaluation Research',
    tagline: 'Controlled experiments that measure whether an AI design choice actually helps, graded by code on identical cases.',
    statusLabel: 'Complete',
    statusDot: 'none',
    summary:
      'Curated business definitions raised a finance SQL assistant from 1 to 18 correct decisions out of 36. With those definitions, a budget model beat a premium model given only the schema in every GPT and Claude draw, at 23 to 29% of the estimated inference cost. In a recovery study, written rules matched the AI on all 24 simulated failures.',
    proof: 'Frozen, cost-capped request sets run once with no retries, sealed, and graded offline in a read-only DuckDB sandbox',
    ctaLabel: 'See the scorecard',
    askPrompt: 'What did Chase learn from the AI Evaluation Lab experiments?',
    source: { label: 'Source', href: REPO_URL, kind: 'repo' },
  },
  {
    slug: 'modelpilot',
    tier: 'selected',
    group: 'agents-rag',
    title: 'ModelPilot',
    descriptor: 'An AI Agent Skill for Claude Code & Codex',
    category: 'AI Developer Tool',
    tagline: 'Recommends a task-appropriate model and reasoning effort from inside the coding session.',
    statusLabel: 'Personal V1',
    statusDot: 'none',
    statusTone: 'accent',
    proof: 'Matched 4-case comparative study (12.50s vs 35.75s mean) · 17 offline tests · 3 native clients validated',
    stack: ['Agent Skills', 'Node.js', 'JavaScript', 'Claude Code', 'Codex'],
    ctaLabel: 'Explore case study',
    askPrompt: 'Tell me about ModelPilot, how it works as an agent skill, and what the comparative evaluation showed.',
    source: { label: 'Source', href: MP_LINKS.repo, kind: 'repo' },
  },
  {
    slug: 'oss-dependency-risk-agent',
    tier: 'selected',
    group: 'agents-rag',
    title: 'OSS Dependency Risk Agent',
    descriptor: 'Lakehouse pipeline and five node risk agent',
    category: 'AI + Data Eng',
    tagline: 'Scores open source projects daily across seven health signals and writes actionable risk assessments.',
    statusLabel: 'Daily pipeline',
    statusDot: 'none',
    proof: 'Lakehouse pipeline (S3, PySpark, Delta Lake, dbt) feeding a five node agent over 705 repos',
    stack: ['LangGraph', 'Databricks', 'Pinecone', 'Claude Sonnet', 'Next.js'],
    ctaLabel: 'Read the case study',
    askPrompt: 'Explain the lakehouse and LangGraph architecture behind the OSS Dependency Risk Agent.',
  },
  {
    slug: 'peai-chat-assistant',
    tier: 'selected',
    group: 'agents-rag',
    title: 'PEAI Chat Assistant',
    descriptor: 'Two pass production RAG chatbot',
    category: 'RAG System',
    tagline: 'Production RAG chatbot on aioperatingpartners.ai, grounded in proprietary PE content.',
    statusLabel: 'Live',
    statusDot: 'filled',
    proof: 'Two pass retrieval enforces book first sourcing with page level citations, live for real users',
    stack: ['RAG', 'Two-Pass Routing', 'Python', 'Flask', 'Pinecone Assistant'],
    ctaLabel: 'Read the case study',
    askPrompt: 'How does the PEAI Chat Assistant enforce book first source prioritization?',
  },
  {
    slug: 'rentalshield-nyc',
    tier: 'selected',
    group: 'fullstack-auto',
    title: 'RentalShield NYC',
    descriptor: 'Multimodal rental scam screener',
    category: 'Full-Stack AI',
    tagline: 'Rental scam screening for Manhattan apartment seekers, with explainable risk scoring.',
    statusLabel: 'Production-ready',
    statusDot: 'none',
    proof: 'Seven service pipeline: multimodal screenshot analysis, rent comparison, broker license checks',
    stack: ['Next.js', 'AWS Bedrock', 'Claude 3.5', 'MCP', 'TypeScript'],
    ctaLabel: 'Read the case study',
    askPrompt: 'How does RentalShield NYC score apartment listings for scam risk?',
  },
  {
    slug: 'ai-venture-architect',
    tier: 'selected',
    group: 'agents-rag',
    title: 'AI Venture Architect',
    descriptor: 'Parallel multi-agent idea evaluator',
    category: 'Multi-Agent',
    tagline: 'Turns a rough AI product idea into a full market, technical, and opportunity analysis.',
    statusLabel: 'Full-stack build',
    statusDot: 'none',
    proof: 'Clarity gate, parallel analysis agents, and scoring kept deterministic and out of the model',
    stack: ['LangGraph', 'FastAPI', 'AWS Bedrock', 'Tavily', 'SSE'],
    ctaLabel: 'Read the case study',
    askPrompt: 'How does AI Venture Architect combine parallel agents with deterministic scoring?',
  },
  {
    slug: 'career-radar',
    tier: 'selected',
    group: 'fullstack-auto',
    title: 'Career Radar',
    descriptor: 'Labor market intelligence app',
    category: 'Full-Stack AI',
    tagline: 'Ingests real job postings and surfaces structured intelligence on how AI is reshaping roles.',
    statusLabel: 'Data product',
    statusDot: 'none',
    proof: 'About 1,000 real postings normalized automatically, with rankings never left to generation',
    stack: ['Next.js', 'Supabase', 'n8n', 'OpenAI', 'TypeScript'],
    ctaLabel: 'Read the case study',
    askPrompt: 'How does Career Radar normalize job postings and keep its AI narrative grounded?',
  },
  {
    slug: 'peai-book-ml-model-matrix',
    tier: 'selected',
    group: 'published',
    title: 'ML Model Matrix',
    descriptor: `Appendix 1 · ${BOOK.title}`,
    category: 'Published Work',
    tagline: 'A framework mapping business problems to ML model types, published in The Private Equity AI Operating Partner.',
    statusLabel: `Published ${BOOK.year}`,
    statusDot: 'none',
    proof: 'Authored the model selection matrix (Appendix 1) and served as a peer reviewer on the book',
    stack: ['AI Strategy', 'Framework Design', 'Published 2026'],
    ctaLabel: 'How the framework works',
    askPrompt: 'What is the ML model selection matrix Chase authored for The Private Equity AI Operating Partner?',
    source: { label: 'Published book', href: BOOK.url, kind: 'publication' },
  },
]

export const PROJECTS: Project[] = CONFIG.map((c, i) => {
  const d = PROJECT_DETAILS[c.slug]
  return {
    ...c,
    index: String(i + 1).padStart(2, '0'),
    summary: prose(c.summary ?? d?.summary ?? c.tagline),
    stats: d?.stats ?? [],
    stack: c.stack ?? d?.tags ?? [],
  }
})

export const PROJECT_COUNT = PROJECTS.length

export type FilterId = 'all' | 'featured' | FilterGroup

export const FILTERS: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'featured', label: 'Featured' },
  { id: 'agents-rag', label: 'Agents & RAG' },
  { id: 'fullstack-auto', label: 'Full-Stack & Auto' },
  { id: 'evaluation', label: 'Evaluation' },
  { id: 'published', label: 'Published' },
]

export function filterProjects(id: FilterId): Project[] {
  if (id === 'all') return PROJECTS
  if (id === 'featured') return PROJECTS.filter(p => p.tier === 'featured')
  return PROJECTS.filter(p => p.group === id)
}
