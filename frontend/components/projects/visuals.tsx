import Image from 'next/image'
import { ABILITIES } from '@/lib/peai-book-data'
import { EXPERIMENTS } from '@/lib/eval-lab-data'

/**
 * The preview well for each project. Two real captures where they read well
 * on paper (DealLens's Airtable dashboard, the live PEAI chat homepage); the
 * rest are schematic plates drawn on tokens. Every plate is illustrative
 * except the AI Evaluation Lab's, which draws the featured study's scored
 * result straight from lib/eval-lab-data.ts. No other number here is a result, and the classes (`pl-*`, `t-*`, `ln-*`) are
 * defined in projects-css.ts so the plates carry no colour literals.
 *
 * Replace an entry with an `img` once a real screenshot exists.
 */

const VB = '0 0 520 240'

function Plate({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <svg viewBox={VB} preserveAspectRatio="xMidYMid meet" role="img" aria-label={label}>
      {children}
    </svg>
  )
}

function KbAgentPlate() {
  return (
    <Plate label="KB Agent: a watched corpus indexed for hybrid search, answering in a Slack thread">
      <rect className="pl-card" x="22" y="26" width="136" height="188" rx="10" />
      <text className="t-mono t-lede" x="36" y="48" fontSize="9" letterSpacing="0.08em">WATCHED CORPUS</text>
      <rect className="pl-chip" x="34" y="62" width="112" height="26" rx="6" />
      <text className="t-mono t-ink" x="44" y="79" fontSize="9.5">past_perf.pdf</text>
      <rect className="pl-chip" x="34" y="96" width="112" height="26" rx="6" />
      <text className="t-mono t-ink" x="44" y="113" fontSize="9.5">win_themes.md</text>
      <rect className="pl-green-box" x="34" y="130" width="112" height="26" rx="6" />
      <text className="t-mono t-green" x="44" y="147" fontSize="9.5">Dense + sparse</text>
      <text className="t-mono t-muted" x="36" y="196" fontSize="9">RRF k=60 · MCP</text>

      <path className="ln-ink" d="M158 120 H192" strokeWidth="1.2" strokeDasharray="3 3" />

      <rect className="pl-card-strong" x="194" y="26" width="304" height="188" rx="10" />
      <rect className="pl-dark" x="194" y="26" width="304" height="30" rx="10" />
      <rect className="pl-dark" x="194" y="46" width="304" height="10" />
      <text className="t-mono t-paper" x="210" y="45" fontSize="9.5">#proposal-ops · draft</text>
      <text className="t-sans t-ink" x="210" y="78" fontSize="11.5" fontWeight="600">KB Agent</text>
      <text className="t-mono t-lede" x="272" y="78" fontSize="9">cited answer</text>
      <line className="ln-ink-strong" x1="210" y1="96" x2="474" y2="96" strokeWidth="3" strokeLinecap="round" />
      <line className="ln-ink" x1="210" y1="110" x2="444" y2="110" strokeWidth="3" strokeLinecap="round" />
      <rect className="pl-warn-box" x="210" y="124" width="144" height="22" rx="5" />
      <text className="t-mono t-warn" x="220" y="138" fontSize="9.5" fontWeight="600">[EVIDENCE MISSING]</text>
      <rect className="pl-green-chip" x="210" y="160" width="66" height="20" rx="10" />
      <text className="t-mono t-green" x="243" y="173" fontSize="9" textAnchor="middle">Cited [1][2]</text>
      <rect className="pl-chip" x="284" y="160" width="94" height="20" rx="10" />
      <text className="t-mono t-muted" x="331" y="173" fontSize="9" textAnchor="middle">6 workflows</text>
    </Plate>
  )
}

/** Illustrative: a researched draft waiting for approval in the Telegram bot. */
function AiDispatcherPlate() {
  return (
    <Plate label="The AI Dispatcher: a draft from the research pipeline waiting for approval in a Telegram bot">
      <rect className="pl-card" x="22" y="26" width="150" height="188" rx="10" />
      <text className="t-mono t-lede" x="36" y="48" fontSize="9" letterSpacing="0.08em">RESEARCH · n8n</text>
      <rect className="pl-chip" x="34" y="62" width="126" height="26" rx="6" />
      <text className="t-mono t-ink" x="44" y="79" fontSize="9.5">18 direct sources</text>
      <rect className="pl-chip" x="34" y="96" width="126" height="26" rx="6" />
      <text className="t-mono t-ink" x="44" y="113" fontSize="9.5">Claims → evidence</text>
      <rect className="pl-green-box" x="34" y="130" width="126" height="26" rx="6" />
      <text className="t-mono t-green" x="44" y="147" fontSize="9.5">QA passed ✓</text>
      <text className="t-mono t-muted" x="36" y="196" fontSize="9">Opus drafts · Sonnet revises</text>

      <path className="ln-ink" d="M172 120 H200" strokeWidth="1.2" strokeDasharray="3 3" />

      <rect className="pl-card-strong" x="202" y="26" width="296" height="188" rx="10" />
      <rect className="pl-dark" x="202" y="26" width="296" height="30" rx="10" />
      <rect className="pl-dark" x="202" y="46" width="296" height="10" />
      <text className="t-mono t-paper" x="218" y="45" fontSize="9.5">Dispatcher Editorial Bot</text>
      <text className="t-sans t-ink" x="218" y="80" fontSize="11.5" fontWeight="600">Draft #43 · v2</text>
      <text className="t-mono t-lede" x="306" y="80" fontSize="9">illustrative</text>
      <line className="ln-ink-strong" x1="218" y1="98" x2="478" y2="98" strokeWidth="3" strokeLinecap="round" />
      <line className="ln-ink" x1="218" y1="112" x2="446" y2="112" strokeWidth="3" strokeLinecap="round" />
      <rect className="pl-green-chip" x="218" y="134" width="124" height="24" rx="6" />
      <text className="t-mono t-green" x="280" y="150" fontSize="9" textAnchor="middle">Approve (Dry Run)</text>
      <rect className="pl-chip" x="350" y="134" width="128" height="24" rx="6" />
      <text className="t-mono t-muted" x="414" y="150" fontSize="9" textAnchor="middle">Request changes</text>
      <rect className="pl-chip" x="218" y="166" width="124" height="24" rx="6" />
      <text className="t-mono t-muted" x="280" y="182" fontSize="9" textAnchor="middle">View sources</text>
      <rect className="pl-chip" x="350" y="166" width="128" height="24" rx="6" />
      <text className="t-mono t-muted" x="414" y="182" fontSize="9" textAnchor="middle">Reject</text>
    </Plate>
  )
}

function ModelPilotPlate() {
  // Option B, Native Terminal Spotlight (05-modelpilot.md §3). The one dark
  // plate on the index: the product lives inside a terminal.
  return (
    <Plate label="ModelPilot dark native coding terminal spotlight showing Claude Opus 5.5 High to Medium trial">
      <rect className="mp-bg" width="520" height="240" />
      <rect className="mp-chrome" width="520" height="32" />
      <line className="mp-hair" x1="0" y1="32" x2="520" y2="32" />
      {[18, 30, 42].map(cx => <circle key={cx} className="mp-dot" cx={cx} cy="16" r="3.5" />)}
      <text className="t-mono mp-t-muted" x="60" y="20" fontSize="9.5">ModelPilot · Claude Code / Codex</text>
      <rect className="mp-badge" x="412" y="8" width="92" height="17" rx="99" />
      <text className="t-mono mp-t-accent-strong" x="458" y="19.5" textAnchor="middle" fontSize="8.5">AGENT SKILL</text>

      <rect className="mp-cmd" x="24" y="46" width="472" height="28" rx="7" />
      <text className="t-mono mp-t-accent" x="36" y="64" fontSize="11.5">&gt;</text>
      <text className="t-mono t-paper" x="52" y="64" fontSize="11.5">/modelpilot</text>
      <text className="t-mono mp-t-green" x="482" y="63" textAnchor="end" fontSize="9">✓ Local guidance loaded</text>

      <rect className="mp-panel" x="24" y="86" width="472" height="134" rx="10" />
      <text className="t-mono mp-t-accent" x="40" y="106" fontSize="8.5" letterSpacing="0.09em">MODELPILOT · RECOMMENDATION</text>
      <text className="t-sans mp-t-white" x="40" y="126" fontSize="15.5" fontWeight="600">Claude Opus 5.5</text>

      <rect className="mp-tile" x="40" y="138" width="198" height="52" rx="8" />
      <text className="t-sans mp-t-muted" x="54" y="156" fontSize="9.5">Current effort</text>
      <text className="t-sans mp-t-dim" x="54" y="179" fontSize="18" fontWeight="600">High</text>

      <text className="t-mono mp-t-accent" x="260" y="169" textAnchor="middle" fontSize="15">→</text>

      <rect className="mp-tile-rec" x="282" y="138" width="198" height="52" rx="8" />
      <text className="t-sans mp-t-accent-soft" x="296" y="156" fontSize="9.5">Recommended trial</text>
      <text className="t-sans mp-t-accent-bright" x="296" y="179" fontSize="18" fontWeight="600">Medium</text>

      <text className="t-sans mp-t-muted" x="40" y="209" fontSize="9.8">
        Straightforward, localized change: lower effort may be sufficient · Restore High if checks fail
      </text>
    </Plate>
  )
}

function VenturePlate() {
  return (
    <Plate label="AI Venture Architect: a clarity gate feeding parallel agents into synthesis and scoring">
      <rect className="pl-dark" x="26" y="88" width="96" height="64" rx="9" />
      <text className="t-sans t-paper" x="74" y="116" fontSize="11.5" fontWeight="600" textAnchor="middle">Clarity Gate</text>
      <text className="t-mono t-soft" x="74" y="134" fontSize="8.5" textAnchor="middle">ask if vague</text>
      <path className="ln-ink" d="M122 108 C150 108, 152 66, 178 66" strokeWidth="1.2" />
      <path className="ln-ink" d="M122 132 C150 132, 152 174, 178 174" strokeWidth="1.2" />
      <rect className="pl-card-strong" x="178" y="38" width="136" height="56" rx="9" />
      <text className="t-sans t-ink" x="192" y="62" fontSize="11.5" fontWeight="600">Market Agent</text>
      <text className="t-mono t-muted" x="192" y="79" fontSize="9">Tavily web research</text>
      <rect className="pl-card-strong" x="178" y="146" width="136" height="56" rx="9" />
      <text className="t-sans t-ink" x="192" y="170" fontSize="11.5" fontWeight="600">Architect Agent</text>
      <text className="t-mono t-muted" x="192" y="187" fontSize="9">Stack and feasibility</text>
      <text className="t-mono t-green" x="246" y="124" fontSize="9" textAnchor="middle">asyncio.gather</text>
      <path className="ln-green" d="M314 66 C340 66, 342 108, 368 108" strokeWidth="1.3" />
      <path className="ln-green" d="M314 174 C340 174, 342 132, 368 132" strokeWidth="1.3" />
      <rect className="pl-green-box" x="368" y="76" width="124" height="88" rx="10" />
      <text className="t-sans t-ink" x="430" y="106" fontSize="12" fontWeight="600" textAnchor="middle">Synthesis +</text>
      <text className="t-sans t-ink" x="430" y="124" fontSize="12" fontWeight="600" textAnchor="middle">Rubric Score</text>
      <text className="t-mono t-green" x="430" y="146" fontSize="8.5" textAnchor="middle">SSE stream</text>
    </Plate>
  )
}

/** Built from the book data so the ability names stay verbatim. */
function ModelMatrixPlate() {
  const tone = ['pl-chip', 'pl-tint', 'pl-green-chip']
  const ink = ['t-body', 't-ink', 't-green']
  return (
    <Plate label="ML Model Matrix: the twelve atomic abilities, grouped by family">
      <rect className="pl-card-strong" x="26" y="22" width="468" height="196" rx="10" />
      <text className="t-mono t-ink" x="44" y="46" fontSize="9" fontWeight="600">APPENDIX 1 · MODEL SELECTION MATRIX</text>
      <text className="t-mono t-lede" x="476" y="46" fontSize="9" textAnchor="end">PERCEIVE · REASON · ACT</text>
      {ABILITIES.map((a, i) => {
        const x = 44 + (i % 4) * 110
        const y = 62 + Math.floor(i / 4) * 46
        const label = `${String(a.row).padStart(2, '0')} ${a.name}`
        return (
          <g key={a.name}>
            <rect className={tone[a.family]} x={x} y={y} width="102" height="38" rx="6" />
            <text className={`t-mono ${ink[a.family]}`} x={x + 9} y={y + 23} fontSize={label.length > 14 ? 7.4 : 8.5}>
              {label}
            </text>
          </g>
        )
      })}
    </Plate>
  )
}

/** Real scored result, drawn from the Lab data so the plate cannot drift. */
function EvalLabPlate() {
  const study = EXPERIMENTS[0]
  const x0 = 186
  const span = 270
  return (
    <Plate label={`AI Evaluation Lab, Experiment ${study.number}: ${study.measure.toLowerCase()} for four context versions`}>
      <rect className="pl-card-strong" x="26" y="22" width="468" height="196" rx="10" />
      <text className="t-mono t-ink" x="44" y="46" fontSize="9" fontWeight="600">EXPERIMENT {study.number} · FINANCE SQL</text>
      <text className="t-mono t-lede" x="476" y="46" fontSize="9" textAnchor="end">{study.measure.toUpperCase()}</text>
      {study.bars.map((b, i) => {
        const y = 66 + i * 36
        const w = Math.max(4, (b.value / b.max) * span)
        return (
          <g key={b.label}>
            <text className={`t-sans ${b.best ? 't-ink' : 't-body'}`} x="44" y={y + 15} fontSize="11" fontWeight={b.best ? 600 : 400}>{b.label}</text>
            <rect className="pl-rule" x={x0} y={y + 4} width={span} height="16" rx="4" />
            <rect className={b.best ? 'pl-bar-green' : 'pl-bar-ink-72'} x={x0} y={y + 4} width={w} height="16" rx="4" />
            <text className={`t-mono ${b.best ? 't-green' : 't-muted'}`} x={x0 + span + 8} y={y + 16} fontSize="9.5">{b.readout}</text>
          </g>
        )
      })}
    </Plate>
  )
}

function Shot({ src, alt, position }: { src: string; alt: string; position: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 1020px) 100vw, 640px"
      style={{ objectFit: 'cover', objectPosition: position }}
    />
  )
}

export function ProjectVisual({ slug }: { slug: string }) {
  switch (slug) {
    case 'kb-agent': return <KbAgentPlate />
    case 'deallens':
      return <Shot src="/images/deallens/proof/airtable-executive-dashboard.png" position="0% 0%"
        alt="DealLens executive dashboard in Airtable, with deal counts, fit scores and the deal table" />
    case 'ai-dispatcher': return <AiDispatcherPlate />
    case 'modelpilot': return <ModelPilotPlate />
    case 'peai-chat-assistant':
      return <Shot src="/peai-chat/homepage-chat.png" position="50% 38%"
        alt="The live PEAI chat on the aioperatingpartners.ai homepage" />
    case 'ai-venture-architect': return <VenturePlate />
    case 'peai-book-ml-model-matrix': return <ModelMatrixPlate />
    case 'ai-evaluation-lab': return <EvalLabPlate />
    default: return null
  }
}
