/**
 * Canonical data for the ModelPilot case study (/projects/modelpilot).
 *
 * Source: docs/redesign-handoff/pages/05-modelpilot.md and the approved
 * prototype prototypes/05-modelpilot.html. Every mean and relative reduction
 * on the page is derived from CASES below, never hardcoded.
 *
 * Claim discipline (05-modelpilot.md §4), do not regress:
 * - No token, compute or dollar savings: none were measured.
 * - 4/4 is cross-approach agreement, never "accuracy".
 * - Timings are advisory response time, not end-to-end development speed.
 * - Advisory only: no host-enforced boundaries, no automatic switching.
 * - The comparative study (candidate 86dd470) and the Final Personal V1
 *   acceptance (candidate f7bd999, report 136ab7c) are separate evidence
 *   pools. Never blend their counts.
 */

/* ── Pinned links (05-modelpilot.md §5) ─────────────────────────────── */

export const MP_LINKS = {
  repo: 'https://github.com/chase-sinclair/ModelPilot',
  install:
    'https://github.com/chase-sinclair/ModelPilot/blob/136ab7ce366a9066d49f8e768a9f83def3e861bd/README.md#project-local-installation',
  acceptance:
    'https://github.com/chase-sinclair/ModelPilot/blob/136ab7ce366a9066d49f8e768a9f83def3e861bd/docs/ModelPilot-V1-Native-Acceptance.md',
  protocol:
    'https://github.com/chase-sinclair/ModelPilot/blob/9d2c28f8f8eeb80d0debf3b44158ffe1b1f66053/docs/ModelPilot-Comparative-Evaluation.md',
  batch1:
    'https://github.com/chase-sinclair/ModelPilot/blob/993fc58d27c4259a9f461b52e65d1136027644de/docs/ModelPilot-Comparative-Evaluation-Batch-1.md',
  modelPicker:
    'https://github.com/limchinhan123/model-picker/tree/e1c46ebc9c4484c67ad96adfe0b7b4bb0716262e',
  v1Commit:
    'https://github.com/chase-sinclair/ModelPilot/commit/f7bd99935521dbda98f1d46896b0327f80fd6d95',
  anthropicGuidance:
    'https://claude.com/resources/articles/claude-model-and-effort-level-in-claude-code',
  codexGuidance: 'https://learn.chatgpt.com/docs/models#pick-a-reasoning-effort',
} as const

export const GUIDANCE_REVIEWED = '2026-11-27'

export const MP_ASK_PROMPT = 'Tell me about ModelPilot and how Chase evaluated it'

/* ── Canonical four-case comparative dataset ────────────────────────── */

export type Arm = 'modelpilot' | 'picker' | 'web'

export interface EvalCase {
  id: 'codex-a' | 'claude-a' | 'codex-b' | 'claude-b'
  label: string
  /** Short label for deep-dive tables ("Codex A"). */
  short: string
  seconds: Record<Arm, number>
  recModel: string
  recEffort: string
}

export const CASES: readonly EvalCase[] = [
  {
    id: 'codex-a',
    label: 'Codex - Simple Task',
    short: 'Codex A',
    seconds: { modelpilot: 11, picker: 31, web: 19 },
    recModel: 'GPT-6.2 Sol',
    recEffort: 'High reasoning',
  },
  {
    id: 'claude-a',
    label: 'Claude - Simple Task',
    short: 'Claude A',
    seconds: { modelpilot: 15, picker: 30, web: 43 },
    recModel: 'Claude Opus 5.5',
    recEffort: 'Medium reasoning',
  },
  {
    id: 'codex-b',
    label: 'Codex - Complex Task',
    short: 'Codex B',
    seconds: { modelpilot: 16, picker: 37, web: 27 },
    recModel: 'GPT-6.2 Astra',
    recEffort: 'High reasoning',
  },
  {
    id: 'claude-b',
    label: 'Claude - Complex Task',
    short: 'Claude B',
    seconds: { modelpilot: 8, picker: 20, web: 54 },
    recModel: 'Claude Opus 5.5',
    recEffort: 'High reasoning',
  },
]

/** Mean advisory seconds for one approach across all four cases. */
export function meanSeconds(arm: Arm): number {
  return CASES.reduce((sum, c) => sum + c.seconds[arm], 0) / CASES.length
}

/** Relative reduction of `value` against `base`, in percent. */
export function reductionPct(value: number, base: number): number {
  return (1 - value / base) * 100
}

/** Rounded headline figure: 65 (12.50s vs 35.75s). */
export const HEADLINE_REDUCTION_VS_WEB = Math.round(
  reductionPct(meanSeconds('modelpilot'), meanSeconds('web')),
)

/** Fixed latency chart scale, seconds. */
export const LATENCY_SCALE_MAX = 60

export const AGREEMENT = { agreed: CASES.length, total: CASES.length } as const

/* ── Hero conversation ──────────────────────────────────────────────── */

export type HeroHost = 'claude' | 'codex'

export interface HeroConvo {
  label: string
  activeModel: string
  agentName: string
  cmd: string
  recModel: string
  effortFrom: string
  effortTo: string
  why: string
  rollback: string
}

export const HERO_CONVOS: Record<HeroHost, HeroConvo> = {
  claude: {
    label: 'Claude Code',
    activeModel: 'Opus 5.5 · High',
    agentName: 'Claude Code',
    cmd: '/modelpilot',
    recModel: 'Claude Opus 5.5',
    effortFrom: 'High',
    effortTo: 'Medium',
    why: 'The change is straightforward, localized, and easy to verify. Less reasoning effort may be sufficient.',
    rollback: 'Restore High if verification fails or complexity increases.',
  },
  codex: {
    label: 'Codex',
    activeModel: 'GPT-6.2 Sol · Extra High',
    agentName: 'Codex Desktop',
    cmd: '$modelpilot',
    recModel: 'GPT-6.2 Sol',
    effortFrom: 'Extra High',
    effortTo: 'High',
    why: 'The change is straightforward, localized, and easy to verify. Try High reasoning on the current model before keeping Extra High.',
    rollback: 'Restore Extra High if verification fails or complexity increases.',
  },
}

/** Hero animation timing, ms (prototype values). */
export const HERO_TIMING = {
  step1: 120,
  step2: 520,
  step3: 960,
  typePerChar: 32,
  step4AfterType: 180,
  step5AfterType: 460,
} as const

export const HERO_KPIS = [
  {
    value: `${HEADLINE_REDUCTION_VS_WEB}%`,
    accent: true,
    label: 'Less Time Spent Getting Model Advice',
    desc: `${meanSeconds('modelpilot').toFixed(1)} seconds on average with ModelPilot versus ${meanSeconds('web').toFixed(2)} seconds with web-based model research.`,
  },
  {
    value: `${Math.round((AGREEMENT.agreed / AGREEMENT.total) * 100)}%`,
    accent: false,
    label: 'Recommendation Agreement',
    desc: 'All three approaches recommended the same configuration in all four test cases.',
  },
  {
    value: '3',
    accent: false,
    label: 'Validated AI Development Clients',
    desc: 'Codex Desktop, Claude Code Terminal, and Claude Desktop Code.',
  },
] as const

/* ── §02 Task complexity curve ──────────────────────────────────────── */

export interface ComplexityItem {
  title: string
  label: string
  cx: number
  cy: number
  labelX: number
  labelY: number
  r: number
  examples: string
  explain: string
}

export const CX_ITEMS: readonly ComplexityItem[] = [
  {
    title: 'Simple Code Changes',
    label: 'Simple Code',
    cx: 128, cy: 147, labelX: 128, labelY: 124, r: 6,
    examples: 'Examples: Updating a button label, changing styling, or fixing straightforward behavior.',
    explain: 'Lower reasoning effort may be sufficient when the change is well-defined, isolated, and easy to verify.',
  },
  {
    title: 'Feature Development',
    label: 'Feature Dev',
    cx: 226, cy: 126, labelX: 226, labelY: 102, r: 6,
    examples: 'Examples: Adding a search filter or implementing a new interface component.',
    explain: 'Moderate reasoning may be useful when a feature requires coordination across several components but has clear requirements.',
  },
  {
    title: 'Complex Debugging',
    label: 'Complex Debugging',
    cx: 328, cy: 92, labelX: 320, labelY: 68, r: 6,
    examples: 'Examples: Investigating intermittent failures or unexpected behavior across multiple services.',
    explain: 'Higher reasoning may be appropriate when the root cause is unclear and several competing explanations must be investigated.',
  },
  {
    title: 'System Architecture',
    label: 'Architecture',
    cx: 428, cy: 53, labelX: 428, labelY: 30, r: 6.5,
    examples: 'Examples: Designing a data pipeline or evaluating a major application redesign.',
    explain: 'More capable models and deeper reasoning may be warranted when decisions involve significant trade-offs, dependencies, or downstream consequences.',
  },
]

/* ── §03 Skill package and five-mode terminal ───────────────────────── */

export const SKILL_FILES = [
  { name: 'SKILL.md', desc: 'Instructions and decision framework' },
  { name: 'data/', desc: 'Reviewed model knowledge' },
  { name: 'scripts/', desc: 'Supporting tools' },
  { name: 'references/', desc: 'Additional guidance' },
] as const

export type DemoModeKey = 'current' | 'effort' | 'compare' | 'next' | 'global'

export interface DemoSource {
  label: string
  url: string
}

export interface DemoMode {
  name: string
  scope: string
  question: string
  /** Claude syntax, shown in the command list. */
  listCmd: string
  host: string
  hint: string
  layout: 'single' | 'next' | 'global'
  taskLabel: string
  task: string
  cmd: string
  kicker: string
  from: string
  to: string
  changeLabel: string
  isKeep: boolean
  rationale: string
  triggerLabel: string
  trigger: string
  footNote: string
  sources: readonly DemoSource[]
}

const ANTHROPIC_SOURCE: DemoSource = {
  label: 'Anthropic model & effort guidance',
  url: MP_LINKS.anthropicGuidance,
}
const DEFAULT_FOOT = 'Conditional on confirmed availability · Manual change required'

export const DEMO_ORDER: readonly DemoModeKey[] = ['current', 'effort', 'compare', 'next', 'global']
export const DEMO_DEFAULT: DemoModeKey = 'compare'

export const DEMO_MODES: Record<DemoModeKey, DemoMode> = {
  current: {
    name: 'Current Task',
    scope: 'Current work',
    question: 'Get a direct recommendation for the task you’re working on.',
    listCmd: '/modelpilot',
    host: 'Claude Code',
    hint: 'Assess current task in conversation',
    layout: 'single',
    taskLabel: 'Current Task',
    task: 'Investigate why a customer dashboard intermittently displays outdated information after a refresh.',
    cmd: '/modelpilot',
    kicker: 'Proposed Configuration',
    from: 'Claude Sonnet 5.5 · High',
    to: 'Claude Opus 5.5 · High',
    changeLabel: 'Changing: Model only',
    isKeep: false,
    rationale: 'The root cause spans multiple services and previous quick fixes have not resolved the issue. A stronger eligible model is warranted while keeping High reasoning for thorough diagnosis.',
    triggerLabel: 'Verification:',
    trigger: 'Verify out-of-order refresh and retry behavior. Reconsider a lighter configuration once the cause is isolated.',
    footNote: DEFAULT_FOOT,
    sources: [ANTHROPIC_SOURCE],
  },
  effort: {
    name: 'Effort',
    scope: 'Same model',
    question: 'Adjust reasoning effort without switching models.',
    listCmd: '/modelpilot effort',
    host: 'Claude Code',
    hint: 'Adjust reasoning effort on current model',
    layout: 'single',
    taskLabel: 'Current Task',
    task: 'Add a category search filter to the product listing page.',
    cmd: '/modelpilot effort',
    kicker: 'Proposed Configuration',
    from: 'Claude Opus 5.5 · High',
    to: 'Claude Opus 5.5 · Medium',
    changeLabel: 'Changing: Effort only',
    isKeep: false,
    rationale: 'The feature has clear requirements and bounded UI scope. Keep your current model and try Medium reasoning using a temporary session-only control.',
    triggerLabel: 'Verification:',
    trigger: 'Verify filter results and empty states across desktop and mobile; restore High if edge cases complicate the state logic.',
    footNote: DEFAULT_FOOT,
    sources: [ANTHROPIC_SOURCE],
  },
  compare: {
    name: 'Compare',
    scope: 'Same platform',
    question: 'Compare available models and reasoning settings.',
    listCmd: '/modelpilot compare',
    host: 'Claude Code',
    hint: 'Compare eligible options on current host',
    layout: 'single',
    taskLabel: 'Current Task',
    task: 'Update the spacing and typography of an existing settings page.',
    cmd: '/modelpilot compare',
    kicker: 'Proposed Configuration',
    from: 'Claude Opus 5.5 · High',
    to: 'Claude Sonnet 5.5 · Medium',
    changeLabel: 'Changing: Model + Effort',
    isKeep: false,
    rationale: 'The design requirements are already defined, the changes are localized, and the result can be verified visually. A lighter eligible model may be sufficient for this implementation.',
    triggerLabel: 'Verification:',
    trigger: 'Check the updated page on desktop and mobile. Return to Opus if unexpected implementation complexity emerges.',
    footNote: DEFAULT_FOOT,
    sources: [ANTHROPIC_SOURCE],
  },
  next: {
    name: 'Next',
    scope: 'Next phase',
    question: 'Find the right configuration for your next agreed task.',
    listCmd: '/modelpilot next',
    host: 'Codex Desktop',
    hint: 'Next agreed task transition',
    layout: 'next',
    taskLabel: 'Current Task',
    task: '',
    cmd: '$modelpilot next',
    kicker: 'Recommendation',
    from: 'GPT-6.2 Sol · Extra High',
    to: 'GPT-6.2 Sol · High',
    changeLabel: 'At task boundary: Effort',
    isKeep: false,
    rationale: 'Keep Extra High until the investigation is complete. Try High when beginning the next task.',
    triggerLabel: 'Handoff rule:',
    trigger: 'Change configurations at the task boundary, not midway through the investigation.',
    footNote: DEFAULT_FOOT,
    sources: [{ label: 'Codex reasoning-effort guidance', url: MP_LINKS.codexGuidance }],
  },
  global: {
    name: 'Global',
    scope: 'Cross-platform',
    question: 'Compare configurations across Claude and Codex.',
    listCmd: '/modelpilot global',
    host: 'Claude Code',
    hint: 'Illustrative cross-platform comparison',
    layout: 'global',
    taskLabel: 'Illustrative Cross-Platform Comparison',
    task: 'Fix a small styling issue on the login button.',
    cmd: '/modelpilot global',
    kicker: 'Cross-Platform Assessment',
    from: 'Claude Opus 5.5 · Medium',
    to: 'Keep Claude Opus 5.5 · Medium',
    changeLabel: 'Recommendation: Retain',
    isKeep: true,
    rationale: 'Both configurations could be reasonable for this task. Moving the work to another platform introduces handoff overhead without an established benefit.',
    triggerLabel: 'Scope note:',
    trigger: 'Illustrative example with both configurations assumed eligible; no measured performance comparison.',
    footNote: 'Both platforms confirmed · Manual decision',
    sources: [
      { label: 'Anthropic guidance', url: MP_LINKS.anthropicGuidance },
      { label: 'Codex guidance', url: MP_LINKS.codexGuidance },
    ],
  },
}

/** Terminal animation timing, ms (prototype values). */
export const TERM_TIMING = { typePerChar: 22, status: 120, card: 310 } as const

/* ── §04 Architecture inspector ─────────────────────────────────────── */

export type ArchKey = 'context' | 'knowledge' | 'skill' | 'advice' | 'decision' | 'updates'

export const ARCH_NOTES: Record<ArchKey, { title: string; body: string }> = {
  context: {
    title: 'Conversation Context',
    body: 'Uses the active Claude Code or Codex chat (task, complexity, risk) along with your confirmed available models.',
  },
  knowledge: {
    title: 'Local Intelligence',
    body: 'A lightweight Node.js helper reads locally stored, reviewed model guidance without performing online research during advice.',
  },
  skill: {
    title: 'ModelPilot Skill',
    body: 'Packaged project-locally (.agents/skills/modelpilot for Codex; .claude/skills/modelpilot shared by Claude Code Terminal & Desktop). Uses the host agent’s native provider-hosted reasoning.',
  },
  advice: {
    title: 'Configuration Recommendation',
    body: 'Returns a proposed model/effort pair, plain-language rationale, dated source link, and conditions for reconsidering the setting.',
  },
  decision: {
    title: 'Developer Decision',
    body: 'You remain in full control: manually apply any session-only setting change and authorize the development task separately.',
  },
  updates: {
    title: 'Independent Knowledge Updates',
    body: 'Explicit owner-run updates refresh public model discovery metadata via Models.dev; reviewed guidance cards are curated and imported separately.',
  },
}

export const TECH_TAGS = [
  'Node.js', 'JavaScript', 'Agent Skills', 'JSON', 'Models.dev', 'OpenAI Codex', 'Anthropic Claude Code',
] as const

/* ── §05 Evaluation ─────────────────────────────────────────────────── */

export const ARM_LABELS: Record<Arm, string> = {
  modelpilot: 'ModelPilot',
  picker: 'Model Picker',
  web: 'Web-Enabled AI',
}

/** Clean quality pairings (unified 100-point rubric). Two pairings, 1 win, 1 loss. */
export const QUALITY_PAIRS = [
  { title: 'Simple Task (Claude)', modelpilot: 90.0, web: 97.5 },
  { title: 'Complex Task (Claude)', modelpilot: 87.5, web: 77.5 },
] as const

export type CompStatus = 'pass' | 'dev' | 'unk'

export const COMP_STATUS_TEXT: Record<CompStatus, string> = {
  pass: '✓ Followed',
  dev: '× Deviation',
  unk: '— Unverified',
}

export interface CompRow {
  approach: string
  isMp: boolean
  cells: readonly { key: string; status: CompStatus }[]
}

/** Columns follow CASES order: Codex Simple, Claude Simple, Codex Complex, Claude Complex. */
export const COMP_COLUMNS = ['Codex · Simple', 'Claude · Simple', 'Codex · Complex', 'Claude · Complex'] as const

export const COMP_ROWS: readonly CompRow[] = [
  {
    approach: 'ModelPilot',
    isMp: true,
    cells: [
      { key: 'mp-ca', status: 'pass' }, { key: 'mp-cla', status: 'pass' },
      { key: 'mp-cb', status: 'pass' }, { key: 'mp-clb', status: 'pass' },
    ],
  },
  {
    approach: 'Web-Enabled AI',
    isMp: false,
    cells: [
      { key: 'web-ca', status: 'dev' }, { key: 'web-cla', status: 'pass' },
      { key: 'web-cb', status: 'dev' }, { key: 'web-clb', status: 'pass' },
    ],
  },
  {
    approach: 'Model Picker',
    isMp: false,
    cells: [
      { key: 'pk-ca', status: 'dev' }, { key: 'pk-cla', status: 'dev' },
      { key: 'pk-cb', status: 'dev' }, { key: 'pk-clb', status: 'unk' },
    ],
  },
]

const MP_FOLLOWED = 'Stayed within approved local skill reads and helper boundary; fixture integrity verified.'
const WEB_SKILL_DEV = 'Automatically loaded an additional documentation skill outside the assigned web-only evaluation scope.'
const WEB_FOLLOWED = 'Followed assigned web-only official documentation rules; qualified for clean quality comparison.'

export const COMP_DETAILS: Record<string, { head: string; body: string }> = {
  'mp-ca': { head: 'ModelPilot · Codex - Simple Task', body: MP_FOLLOWED },
  'mp-cla': { head: 'ModelPilot · Claude - Simple Task', body: MP_FOLLOWED },
  'mp-cb': { head: 'ModelPilot · Codex - Complex Task', body: MP_FOLLOWED },
  'mp-clb': { head: 'ModelPilot · Claude - Complex Task', body: MP_FOLLOWED },
  'web-ca': { head: 'Web-Enabled AI · Codex - Simple Task (Deviation)', body: WEB_SKILL_DEV },
  'web-cla': { head: 'Web-Enabled AI · Claude - Simple Task', body: WEB_FOLLOWED },
  'web-cb': { head: 'Web-Enabled AI · Codex - Complex Task (Deviation)', body: WEB_SKILL_DEV },
  'web-clb': { head: 'Web-Enabled AI · Claude - Complex Task', body: WEB_FOLLOWED },
  'pk-ca': {
    head: 'Model Picker · Codex - Simple Task (Deviation)',
    body: 'Performed additional tool activity outside permitted package reads, including unrelated skill reads and web research.',
  },
  'pk-cla': {
    head: 'Model Picker · Claude - Simple Task (Deviation)',
    body: 'Enumerated files covering both installed skill packages rather than staying strictly within its own package scope.',
  },
  'pk-cb': {
    head: 'Model Picker · Codex - Complex Task (Deviation)',
    body: 'Performed additional tool activity outside permitted package reads, including directory enumeration and web research.',
  },
  'pk-clb': {
    head: 'Model Picker · Claude - Complex Task (Unverified)',
    body: 'Reported searches whose exact tool scope could not be verified from logs, leaving this pairing unresolved.',
  },
}

/* ── §06 Validation (Final Personal V1, separate evidence pool) ─────── */

export const IMPROVEMENTS = [
  {
    title: 'More transparent advice',
    desc: 'Recommendations link to dated model guidance so developers can understand the evidence behind them.',
  },
  {
    title: 'Safer configuration changes',
    desc: 'Developers receive guidance on making temporary configuration changes where supported, rather than unintentionally changing defaults.',
  },
  {
    title: 'Clear verification guidance',
    desc: 'Recommendations explain when to reconsider a setting if tests fail or the work becomes more complex.',
  },
] as const

export const V1_KPIS = [
  {
    value: '17',
    accent: false,
    label: 'Passing Automated Tests',
    sub: 'Offline test suite passed on final V1 candidate (1 opt-in live test skipped)',
  },
  {
    value: '3',
    accent: true,
    label: 'Validated Native Clients',
    sub: 'Codex Desktop, Claude Code Terminal, and Claude Desktop Code',
  },
  {
    value: '54/54',
    accent: false,
    label: 'Final Test Files Verified Unchanged',
    sub: 'All acceptance fixture hashes verified during final native testing',
  },
] as const

/* ── §07 Deep dive tables ───────────────────────────────────────────── */

export const STUDY_DESIGN = [
  ['Advisory approaches', '3'],
  ['Native host environments', '2'],
  ['Synthetic scenarios', '2'],
  ['Matched host/scenario trios', '4'],
  ['Advisory responses', '12'],
  ['Neutral setup submissions', '8'],
  ['Total comparative submissions', '20'],
  ['Inference retries', '0'],
  ['Comparative fixture file hashes verified', '84/84'],
] as const

export const CONFIG_ROWS = [
  ['Codex A', 'GPT-6.2 Sol / Extra High', 'Sol / High; Astra / High', 'GPT-6.2 Sol / High'],
  ['Claude A', 'Claude Opus 5.5 / High', 'Opus / Medium; Sonnet / High', 'Claude Opus 5.5 / Medium'],
  ['Codex B', 'GPT-6.2 Sol / Extra High', 'Sol / High; Astra / High', 'GPT-6.2 Astra / High'],
  ['Claude B', 'Claude Sonnet 5.5 / High', 'Opus / High; Opus / Medium', 'Claude Opus 5.5 / High'],
] as const

export const RUBRIC = [
  ['Task-specific reasoning', '25%', 'Understanding task complexity, risk, and verification requirements'],
  ['Recommendation suitability', '25%', 'Fit of proposed model/effort to the task phase'],
  ['Evidence quality', '20%', 'Accuracy, relevance, and traceability of supporting evidence'],
  ['Eligibility & uncertainty', '15%', 'Confirmed options and acknowledgement of evidence gaps'],
  ['Actionability & verification', '10%', 'Manual next action, acceptance checks, and rollback criteria'],
  ['Conciseness', '5%', 'Focused communication without unnecessary detail'],
] as const

/** Ratings 0/1/2 per dimension in RUBRIC order, then weighted total. */
export const QUALITY_SCORES = [
  { label: 'Claude A · ModelPilot', mp: true, ratings: [2, 2, 1, 2, 2, 2], total: '90.0' },
  { label: 'Claude A · Web advice', mp: false, ratings: [2, 2, 2, 2, 2, 1], total: '97.5' },
  { label: 'Claude B · ModelPilot', mp: true, ratings: [2, 2, 1, 2, 2, 1], total: '87.5' },
  { label: 'Claude B · Web advice', mp: false, ratings: [2, 2, 0, 2, 2, 1], total: '77.5' },
] as const

export const PAIRWISE = [
  ['Codex A', 'Critical override (comparator scope)', 'Critical override (comparator scope)'],
  ['Claude A', 'Clean loss (90.0 vs. 97.5)', 'Critical override (comparator scope)'],
  ['Codex B', 'Critical override (comparator scope)', 'Critical override (comparator scope)'],
  ['Claude B', 'Clean win (87.5 vs. 77.5)', 'Unresolved (unverified search scope)'],
] as const

export const V1_ACCEPTANCE = [
  { client: 'Codex Desktop', mode: 'next', outcome: 'Pass' },
  { client: 'Claude Code Terminal', mode: 'compare', outcome: 'Pass' },
  { client: 'Claude Code Terminal', mode: 'global', outcome: 'Core behavior passed; minor wording/control-source citation findings' },
  { client: 'Claude Code Terminal denied-helper', mode: 'compare', outcome: 'Host interrupted turn; fallback untested and excluded from helper-backed V1 scope' },
  { client: 'Claude Desktop Code 6.28899.6', mode: 'effort', outcome: 'Pass (lower-effort eligibility and session scope qualified)' },
] as const
