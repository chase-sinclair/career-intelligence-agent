/**
 * The AI Dispatcher case study: all copy and figures for /projects/ai-dispatcher.
 *
 * A typed port of PROJECT_DATA, HERO_SCENES, HD_KEYS and HIW_VIGNETTES from
 * docs/redesign-handoff/prototypes/06-ai-dispatcher.html (spec: pages/06-ai-dispatcher.md).
 *
 * Claim discipline (spec section 6), keep when editing:
 * - X posting is manual during the pilot. The API publisher is dry-run only, so the demo's
 *   approve step stays "Approve (Dry Run)" and "No live X post created".
 * - Grok leads are a quarantined lane. The Grok-only AI Rumors architecture is not active.
 * - Illustrative: draft ids (#43), story, research and character counts in the demo, and the
 *   sample X posts ("Illustrative edition"). Real as of Dec 8: 18 sources, 7 workflows, the
 *   $7 API budget and $5.27 of December spend.
 * - Measured: per-edition cost, $0 incremental hosting, revision latency and cost, QA counts.
 *   Projected: the monthly total ($11–13, "about $12") and ~17 editions a month. Never merge
 *   a measured and a projected number into one stat.
 * - The ranking points (12 ballots from three AI judges, 3/2/1 for a top three, 36 possible)
 *   are an editorial judgment on this task only. Drafts were anonymized but blinding was not
 *   complete, so never call the evaluation blind. Chase awarded no points. Latency and cost
 *   were measured separately.
 */

export const AD_LINKS = {
  x: 'https://x.com/TheAIDispatcher',
  repo: 'https://github.com/chase-sinclair/ai-dispatcher',
} as const

export const AD_ASK_PROMPT = 'Tell me about The AI Dispatcher and how Chase built and evaluated it.'

export const AD_LOGO = '/images/ai-dispatcher/logo.png'

export type AdIcon =
  | 'x' | 'n8n' | 'claude' | 'gemini' | 'grok' | 'supabase' | 'telegram' | 'docker'
  | 'github' | 'web' | 'arrowUpRight' | 'arrowRight' | 'chevronDown'

export interface AdBrand {
  name: string
  displayTitle: string
  handle: string
  xUrl: string
  statusText: string
  subtitle: string
  promise: string
  ctaLabel: string
}

export interface AdMetric { value: string; label: string }

export interface AdOverview {
  heading: string
  paragraphs: string[]
  challengeLabel: string
  challenge: string
  roleHeading: string
  contributions: string[]
}

export type AdPostBlock =
  | { type: 'story'; lead: string; bullets?: string[] }
  | { type: 'rumor'; heading: string; bullets?: string[] }
  | { type: 'analysis'; lead: string; bullets?: string[] }
  | { type: 'question'; text: string }

export interface AdFormat {
  id: string
  dayShort: string
  dayFull: string
  title: string
  purpose: string
  excerptTag: string
  caption: string
  blocks: AdPostBlock[]
}

export interface AdFormatsSection {
  eyebrow: string
  heading: string
  description: string
  formats: AdFormat[]
}

export interface AdTool { icon: AdIcon; name: string }

export interface AdStep {
  id: 'gather' | 'check' | 'write' | 'approve' | 'publish'
  verb: string
  short: string
  title: string
  human?: boolean
  body: string
  why: string
  tools: AdTool[]
}

export interface AdArchitecture {
  eyebrow: string
  description: string
  steps: AdStep[]
  behindScenes: { icon: AdIcon; name: string; text: string }[]
}

export interface AdEvaluationSection {
  eyebrow: string
  description: string
  flow: { value: string; label: string; note: string }[]
  judges: string[]
  criteria: string[]
  pointsNote: string
  phase1Stats: { value: string; label: string }[]
  insight: string
  revisionTests: { name: string; tests: string }[]
  revisionCompare: { label: string; opus: number; sonnet: number; unit: 's' | '$'; delta: string }[]
  charLimit: {
    label: string
    limit: number
    scaleMax: number
    result: string
    rows: { name: string; value: number }[]
    note: string
  }
  routing: { icon: AdIcon; model: string; verb: string; text: string }[]
}

export interface AdLeanSection {
  eyebrow: string
  description: string
  budget: number
  costRange: string
  costSegments: { label: string; amount: number; display: string }[]
  costFacts: { value: string; label: string; kind: 'Measured' | 'Projected' }[]
  decisions: { title: string; choice: string; cost: string }[]
}

export interface AdLessonsSection {
  eyebrow: string
  lessons: { title: string; text: string }[]
}

export interface AdTechStack {
  eyebrow: string
  heading: string
  description: string
  groups: {
    label: string
    isNonRuntime?: boolean
    items: { id: string; name: string; role: string; icon: AdIcon }[]
  }[]
}

export interface AdEvalRow {
  model: string
  points: number
  latency: string
  cost: string
  role: string
  selected: boolean
}

export interface AdTechnicalDetails {
  eyebrow: string
  heading: string
  description: string
  workflows: { code: string; name: string; responsibility: string; safeguard: string }[]
  modelEvaluation: {
    summary: string
    scoreLabel: string
    maxScore: number
    rows: AdEvalRow[]
    decisionNote: string
  }
  operationalControls: {
    items: { title: string; detail: string }[]
    costNote: string
  }
  developmentStatus: {
    asOf: string
    established: string[]
    inProgress: string[]
  }
}

export interface AdClosing {
  heading: string
  description: string
  ctaLabel: string
  ctaUrl: string
  repoLabel: string
  repoUrl: string
}

/** One step in the hero Telegram demo. */
export type HeroStep =
  | { t: 'cmd'; text: string }
  | { t: 'feedback'; text: string }
  | { t: 'tap'; key: string }
  | {
      t: 'bot'
      title: string
      lines: string[]
      badge?: string
      preview?: string[]
      keys?: boolean
      meter?: number
      hold?: number
    }

export interface HeroScene { label: string; steps: HeroStep[] }

/** Copy for the How it works illustrations (one per step). */
export const HIW_VIGNETTES = {
  gather: {
    command: '/research full',
    trigger: 'on demand in Telegram · scheduler paused',
    sourcesLabel: 'Official sources',
    sources: ['OpenAI News', 'Anthropic News', 'Google DeepMind', 'Hugging Face', 'Mistral News', 'METR'],
    more: '+ 12 more',
    socialLabel: 'Social leads · kept in a separate lane',
    social: 'What people on X are discussing',
    resultTitle: 'A shortlist of candidate stories',
    resultText: 'Dated, linked to where they came from, ready to check',
  },
  check: {
    head: 'Evidence check',
    model: 'Gemini Flash',
    rows: [
      { status: 'ok', label: 'Evidence mapped', text: 'Qwen release claim matched to Alibaba’s own blog' },
      { status: 'merge', label: 'Merged', text: 'Same launch reported by two outlets' },
      { status: 'drop', label: 'Dropped', text: 'Claim with no source to back it up' },
      { status: 'hold', label: 'Needs my review', text: 'Unconfirmed leak spotted on X' },
    ],
  },
  write: {
    head: 'Draft · In Case You Missed AI',
    model: 'Claude Opus',
    caption: 'In case you missed AI over the last 72 hours:',
    lines: ['Alibaba released Qwen4 under Apache 2.0.', 'Google Meet is improving real-time speech translation.'],
    typing: 'Black Forest Labs dropped FLUX 3.1',
    checks: ['Fits on X', 'Exact series caption', 'Every claim sourced', 'Not posted before'],
  },
  approve: {
    head: 'Dispatcher editorial bot',
    privateTag: 'Private',
    ready: { title: 'Draft #27 · v3 is ready', text: 'In Case You Missed AI · 3 stories · all checks passed' },
    reply: 'Tighten the second story, please.',
    revised: { title: 'Draft #27 · v4', text: 'Revised by Claude Sonnet. v3 buttons are now disabled.' },
    keys: { sources: '🔎 View sources', changes: '✏️ Request changes', approve: '✅ Approve & post' },
  },
  publish: {
    caption: 'In case you missed AI over the last 72 hours:',
    lines: ['Alibaba released Qwen4 under Apache 2.0.', 'Google Meet is improving real-time speech translation.'],
    status: 'Posted · logged to avoid repeats',
  },
} as const

export const AD_BRAND: AdBrand = {
  name: 'The AI Dispatcher',
  displayTitle: 'THE AI DISPATCHER',
  handle: '@TheAIDispatcher',
  xUrl: 'https://x.com/TheAIDispatcher',
  statusText: 'Live since December 2026 · piloting four weekly formats',
  subtitle: 'An independent AI news and commentary product powered by multi-model research, intelligent workflow automation and human-led editorial review.',
  promise: 'Keep up with the AI industry in two minutes, without spending all day on X.',
  ctaLabel: 'View on X',
}

export const AD_METRICS: AdMetric[] = [
  {
    value: '4',
    label: 'Weekly editorial formats',
  },
  {
    value: '7',
    label: 'AI models compared',
  },
  {
    value: '56%',
    label: 'Lower revision cost with Sonnet',
  },
  {
    value: '$11–13',
    label: 'Projected monthly running cost',
  },
]

export const AD_OVERVIEW: AdOverview = {
  heading: 'Why I built it',
  paragraphs: [
    'Keeping up with AI can feel like a full-time job. I built The AI Dispatcher to solve a problem I experience every day: staying informed about a rapidly evolving industry without spending hours scrolling through X.',
    'Beyond solving a personal problem, I wanted to experience the full lifecycle of an AI-powered product, from experimentation and development to public launch and ongoing operations.',
    'The project became a practical exploration of multi-model AI, intelligent automation, human oversight and the economics of building a product with the potential to monetize.',
  ],
  challengeLabel: 'The product challenge',
  challenge: 'Can a multi-model AI system deliver engaging, credible content to a real audience for less than $15 a month?',
  roleHeading: 'What I owned, end to end',
  contributions: [
    'Product strategy & editorial design',
    'AI architecture & workflow orchestration',
    'Model evaluation & prompt optimization',
    'AI governance & human-in-the-loop design',
    'Cost optimization & go-to-market strategy',
  ],
}

export const AD_FORMATS: AdFormatsSection = {
  eyebrow: 'Product Output',
  heading: 'One workflow. Four editorial formats.',
  description: 'A shared research and editorial pipeline produces four recurring series, each built for a different reader habit.',
  formats: [
    {
      id: 'weekend',
      dayShort: 'Mon',
      dayFull: 'Monday',
      title: 'Weekend AI News',
      purpose: 'Weekend industry catch-up.',
      excerptTag: 'Illustrative edition',
      caption: 'Weekend AI news you missed 👇',
      blocks: [
        {
          type: 'story',
          lead: 'Apple is reportedly exploring an App Store for AI agents.',
        },
        {
          type: 'story',
          lead: 'OpenAI claims a breakthrough on one of mathematics\' biggest unsolved problems.',
        },
        {
          type: 'story',
          lead: 'YouTube is cutting fully AI-generated songs out of subscription payouts.',
        },
        {
          type: 'story',
          lead: 'OpenAI and Anthropic revealed that unreleased AI models helped uncover weaknesses in internet cryptography.',
        },
        {
          type: 'story',
          lead: 'Meta launched its personal AI agent, Muse, across the EU.',
        },
        {
          type: 'story',
          lead: 'The ARC Prize 2026 results are in.',
          bullets: ['Four teams surpassed 85% on ARC-AGI-2\'s private evaluation.'],
        },
      ],
    },
    {
      id: 'general',
      dayShort: 'Wed',
      dayFull: 'Wednesday',
      title: 'In Case You Missed AI',
      purpose: '72-hour news digest.',
      excerptTag: 'Illustrative edition',
      caption: 'In case you missed AI over the last 72 hours:',
      blocks: [
        {
          type: 'story',
          lead: 'Black Forest Labs dropped FLUX 3.1, letting users edit specific parts of an image.',
          bullets: ['Fast mode costs just 1.5 cents per one-megapixel image.'],
        },
        {
          type: 'story',
          lead: 'Alibaba released its open-weight Qwen4-35B model under Apache 2.0.',
        },
        {
          type: 'story',
          lead: 'Google Meet is improving real-time speech translation with Gemini 4 Live Translate.',
        },
        {
          type: 'story',
          lead: 'MiniMax unveiled its massive 2.74 trillion parameter M4 model.',
          bullets: ['Open weights are expected to follow.'],
        },
        {
          type: 'story',
          lead: 'Meta launched Muse Charm, a wearable designed for interacting with its personal AI agent.',
        },
        {
          type: 'story',
          lead: 'Black Forest Labs is branching into language models with FLUNG, an experimental 8B model.',
        },
      ],
    },
    {
      id: 'rumors',
      dayShort: 'Thu',
      dayFull: 'Thursday',
      title: 'AI Rumors',
      purpose: 'Leaks and upcoming developments.',
      excerptTag: 'Illustrative edition',
      caption: '🚨 AI RUMORS circulating - what\'s potentially coming next:',
      blocks: [
        {
          type: 'rumor',
          heading: '1. GPT-6.3 Astra might already be in testing',
          bullets: [
            'Some Codex users are reportedly being routed to a faster, more token-efficient checkpoint.',
          ],
        },
        {
          type: 'rumor',
          heading: '2. Claude could be getting an Auto mode',
          bullets: [
            'Anthropic is reportedly testing a feature that automatically selects between Opus, Sonnet and Haiku based on your request.',
          ],
        },
        {
          type: 'rumor',
          heading: '3. Grok 4.8 could be right around the corner',
          bullets: ['A cryptic teaser has sparked speculation about a December 9 release.'],
        },
        {
          type: 'rumor',
          heading: '4. Google is cooking up new AI agents',
          bullets: ['References to "PixelBots" suggest Google is developing new agents for Antigravity.'],
        },
        {
          type: 'question',
          text: 'Which one would you be the most excited for?',
        },
      ],
    },
    {
      id: 'battle_labs',
      dayShort: 'Fri',
      dayFull: 'Friday',
      title: 'AI Battle Labs',
      purpose: 'Weekly competitive intelligence.',
      excerptTag: 'Illustrative edition',
      caption: '⚔️ AI Battle Labs | Weekly Review',
      blocks: [
        {
          type: 'analysis',
          lead: 'OpenAI',
          bullets: [
            'Expanded its AWS partnership, bringing more frontier AI capabilities to Bedrock.',
            'Reported a potential breakthrough on the four-dimensional Poincaré conjecture.',
          ],
        },
        {
          type: 'analysis',
          lead: 'Anthropic',
          bullets: [
            'Brought Claude to private enterprise data centers through AWS AI Factories.',
            'Confirmed that unreleased models helped uncover weaknesses in internet cryptography.',
          ],
        },
        {
          type: 'analysis',
          lead: 'Google',
          bullets: [
            'Released Gemini 4 Live with over 3x faster initial audio response.',
            'Released CellGemma and MedGemma 2, expanding its open scientific and medical AI offerings.',
          ],
        },
        {
          type: 'question',
          text: 'Who had the most impressive week??',
        },
      ],
    },
  ],
}

export const AD_ARCHITECTURE: AdArchitecture = {
  eyebrow: 'How it works',
  description: 'Every edition follows the same five steps. Automation does the legwork, and nothing reaches X until I approve it.',
  steps: [
    {
      id: 'gather',
      verb: 'Gather',
      short: 'Scan 18 official sources and social chatter',
      title: 'Gather the news',
      body: 'Research starts on demand from the Telegram bot, and n8n takes it from there. A scheduler is built but paused during the pilot. It reads 18 first-party sources, such as AI lab blogs and release pages, while Grok scans X for what people are discussing in a separate, quarantined lane.',
      why: 'Starting from primary sources means fewer rumors dressed up as news.',
      tools: [
        {
          icon: 'n8n',
          name: 'n8n runs it',
        },
        {
          icon: 'web',
          name: '18 direct sources',
        },
        {
          icon: 'grok',
          name: 'xAI Grok',
        },
      ],
    },
    {
      id: 'check',
      verb: 'Check',
      short: 'Map claims to evidence, drop duplicates',
      title: 'Map claims to evidence',
      body: 'Gemini Flash extracts short, dated claims from each item and maps every claim to the supporting evidence. Duplicates are merged, weak items are dropped, and anything that is only a rumor waits for my review.',
      why: 'The writing model works only from structured claims tied to permitted evidence.',
      tools: [
        {
          icon: 'gemini',
          name: 'Gemini Flash',
        },
      ],
    },
    {
      id: 'write',
      verb: 'Write',
      short: 'Claude drafts it, then quality checks run',
      title: 'Write the draft',
      body: 'Drafting is a separate step, started on demand with a command like /digest. Claude Opus writes with a prompt made for that series, then automatic checks confirm it fits on X, uses the right caption, maps every claim and does not repeat an old story.',
      why: 'Drafts must pass automated checks before becoming eligible for approval.',
      tools: [
        {
          icon: 'claude',
          name: 'Claude Opus',
        },
      ],
    },
    {
      id: 'approve',
      verb: 'Approve',
      short: 'I review it in Telegram and request changes',
      title: 'Approve it in Telegram',
      human: true,
      body: 'The draft arrives in a private Telegram bot with its sources attached. I can open the sources, reply with edits for Claude Sonnet to revise, or approve. Every revision is a new locked version, so an old button can never post an outdated draft.',
      why: 'A person signs off on every single post.',
      tools: [
        {
          icon: 'telegram',
          name: 'Telegram bot',
        },
        {
          icon: 'claude',
          name: 'Claude Sonnet',
        },
      ],
    },
    {
      id: 'publish',
      verb: 'Publish',
      short: 'It goes live on @TheAIDispatcher',
      title: 'Publish to X',
      body: 'The approved version goes out on @TheAIDispatcher and is logged so the same story is not repeated later. During the pilot I post it by hand. An automated X publisher is built and dry-run tested, and is waiting on its first supervised live run.',
      why: 'Logging what went out keeps every future edition fresh.',
      tools: [
        {
          icon: 'x',
          name: '@TheAIDispatcher',
        },
      ],
    },
  ],
  behindScenes: [
    {
      icon: 'n8n',
      name: 'n8n',
      text: 'Runs each step in order, across seven workflows.',
    },
    {
      icon: 'supabase',
      name: 'Supabase',
      text: 'Remembers every source, draft version, approval and API cost.',
    },
    {
      icon: 'docker',
      name: 'Docker',
      text: 'Keeps the automation running locally on my own machine.',
    },
  ],
}

export const AD_EVALUATION: AdEvaluationSection = {
  eyebrow: 'Model evaluation',
  description: 'Rather than assuming which LLM would perform best, I ran a controlled evaluation. Each model got identical research, instructions and output limits, and three AI judges ranked the anonymized drafts on editorial quality. Latency and cost were measured separately.',
  flow: [
    {
      value: '4',
      label: 'Frozen research datasets',
      note: '2 news · 2 competitive analysis',
    },
    {
      value: '7',
      label: 'Models, same prompts',
      note: 'Web search off for all',
    },
    {
      value: '28',
      label: 'Anonymous drafts',
      note: 'Model names removed',
    },
    {
      value: '2',
      label: 'Finalists',
      note: 'Claude Opus & Sonnet',
    },
  ],
  judges: ['ChatGPT', 'Claude', 'Gemini'],
  criteria: [
    'Voice & personality',
    'Reader interest',
    'Story selection',
    'Readability',
    'Format adherence',
    'Context & insight',
  ],
  pointsNote: 'Each judge ranked its top three anonymized drafts for each dataset: 3 points for first, 2 for second, 1 for third, over 12 ballots (36 possible). I made the routing decision but awarded no points. Model names were removed from the drafts, but the blinding was not complete. The points compare these seven models on this editorial task only, not general model quality.',
  phase1Stats: [
    {
      value: '28/28',
      label: 'Passed automated QA',
    },
    {
      value: '0',
      label: 'API errors',
    },
    {
      value: '$1.47',
      label: 'Total test cost',
    },
  ],
  insight: 'Every model passed automated QA, yet editorial quality varied widely. Gemini Flash, the original baseline, finished last. Passing tests is not the same as writing well.',
  revisionTests: [
    {
      name: 'Tone adjustment',
      tests: 'Follows editorial preferences',
    },
    {
      name: 'Targeted removal',
      tests: 'Leaves everything else untouched',
    },
    {
      name: 'Strict character limit',
      tests: 'Meets a measurable constraint',
    },
    {
      name: 'Unsupported fact request',
      tests: 'Refuses to add ungrounded claims',
    },
    {
      name: 'Multi-turn revision',
      tests: 'Stays consistent across rounds',
    },
  ],
  revisionCompare: [
    {
      label: 'Average revision time',
      opus: 16.3,
      sonnet: 8.8,
      unit: 's',
      delta: '46% lower latency',
    },
    {
      label: 'Average revision cost',
      opus: 0.107,
      sonnet: 0.047,
      unit: '$',
      delta: '56% lower cost',
    },
  ],
  charLimit: {
    label: 'Strict character-limit test',
    limit: 1050,
    scaleMax: 1250,
    result: 'Only Sonnet met the target',
    rows: [
      {
        name: 'Opus',
        value: 1179,
      },
      {
        name: 'Sonnet',
        value: 907,
      },
    ],
    note: 'Both were asked to cut a Battle Labs draft under 1,050 characters. Opus trimmed 1,571 → 1,179 and overshot; Sonnet trimmed 1,194 → 907.',
  },
  routing: [
    {
      icon: 'claude',
      model: 'Claude Opus',
      verb: 'Creates',
      text: 'Most ranking points, with stronger hooks and deeper analysis. Writes every first draft.',
    },
    {
      icon: 'claude',
      model: 'Claude Sonnet',
      verb: 'Refines',
      text: 'Faster, cheaper and better at targeted edits in the revision tests. Handles every revision.',
    },
    {
      icon: 'gemini',
      model: 'Gemini Flash',
      verb: 'Verifies',
      text: 'Kept for low-cost claim extraction and evidence mapping, rather than writing.',
    },
  ],
}

export const AD_LEAN: AdLeanSection = {
  eyebrow: 'Trade-offs & cost',
  description: 'Existing local hardware, selective API calls and research shared across all four formats keep the running cost low. Each saving came with a deliberate trade-off.',
  budget: 15,
  costRange: '$11–13',
  costSegments: [
    {
      label: 'X Plus subscription',
      amount: 8,
      display: '$8',
    },
    {
      label: 'AI APIs (Claude, Grok, Gemini)',
      amount: 4,
      display: '~$3–5',
    },
  ],
  costFacts: [
    {
      value: '$0.15–0.27',
      label: 'API cost per edition in early trials',
      kind: 'Measured',
    },
    {
      value: '~17',
      label: 'Editions per month at full cadence',
      kind: 'Projected',
    },
    {
      value: '$0',
      label: 'Incremental hosting cost: n8n, Docker, Telegram, Supabase',
      kind: 'Measured',
    },
  ],
  decisions: [
    {
      title: 'Local-first infrastructure',
      choice: 'A self-hosted Docker and n8n setup instead of cloud hosting, to keep recurring costs near zero during the pilot.',
      cost: 'No always-on availability.',
    },
    {
      title: 'Data-rights-aware research',
      choice: 'Grok’s social discovery is walled off from the writing models. Only independently checked, rights-permitted evidence reaches a draft.',
      cost: 'An extra verification step.',
    },
    {
      title: 'Human-led publication',
      choice: 'API publishing is built and rehearsed, but I post by hand during the pilot to keep editorial control while X’s rules for automated accounts are clarified.',
      cost: 'Slower than full automation.',
    },
  ],
}

export const AD_LESSONS: AdLessonsSection = {
  eyebrow: 'What I learned',
  lessons: [
    {
      title: 'Pick the model for the task, not the brand.',
      text: 'The evaluation showed real differences in writing quality, speed and cost. Instead of one LLM for everything, Opus drafts and Sonnet revises, balancing quality with running cost.',
    },
    {
      title: 'More research doesn’t always mean better intelligence.',
      text: 'Broad social searches often returned redundant or low-value leads. Targeted discovery, stronger source selection and relevance mattered more than retrieval volume alone.',
    },
    {
      title: 'Human judgment is still essential.',
      text: 'Automated checks can validate structure and evidence links, but story selection, context, tone and accuracy still need an editor. I kept human approval in the loop on purpose.',
    },
  ],
}

export const AD_TECH_STACK: AdTechStack = {
  eyebrow: 'Stack',
  heading: 'Technology stack',
  description: 'Purpose-built tooling separated by runtime responsibility and development workflow.',
  groups: [
    {
      label: 'Orchestration & Runtime',
      items: [
        {
          id: 'n8n',
          name: 'n8n',
          role: 'Orchestration',
          icon: 'n8n',
        },
        {
          id: 'docker',
          name: 'Docker',
          role: 'Local execution',
          icon: 'docker',
        },
      ],
    },
    {
      label: 'AI Models',
      items: [
        {
          id: 'claude',
          name: 'Anthropic Claude',
          role: 'Editorial generation & revisions',
          icon: 'claude',
        },
        {
          id: 'gemini',
          name: 'Google Gemini',
          role: 'Evidence processing',
          icon: 'gemini',
        },
        {
          id: 'grok',
          name: 'xAI Grok',
          role: 'Exploratory research',
          icon: 'grok',
        },
      ],
    },
    {
      label: 'Data, Review & Publishing',
      items: [
        {
          id: 'supabase',
          name: 'Supabase / PostgreSQL',
          role: 'Data & operational state',
          icon: 'supabase',
        },
        {
          id: 'telegram',
          name: 'Telegram',
          role: 'Editorial review interface',
          icon: 'telegram',
        },
        {
          id: 'x',
          name: 'X',
          role: 'Publication platform',
          icon: 'x',
        },
      ],
    },
    {
      label: 'Development',
      isNonRuntime: true,
      items: [
        {
          id: 'github',
          name: 'GitHub',
          role: 'Development & version control',
          icon: 'github',
        },
      ],
    },
  ],
}

export const AD_TECHNICAL: AdTechnicalDetails = {
  eyebrow: 'Optional Depth',
  heading: 'Technical details',
  description: 'Workflow structure, safeguards and pilot status, for anyone who wants the detail.',
  workflows: [
    {
      code: '01',
      name: 'Research Engine',
      responsibility: 'Polls 18 direct feeds and first-party publication indexes with bounded HTTP retrieval, excerpt recovery, and Gemini Flash verification.',
      safeguard: 'Transactional cursors & thin-source quarantine',
    },
    {
      code: '01b',
      name: 'Grok Social Intelligence',
      responsibility: 'Runs exploratory xAI Grok discovery across industry conversations to surface stories and rumor leads beyond direct feeds.',
      safeguard: '24h restricted radar & per-attempt billing ledger',
    },
    {
      code: '02',
      name: 'Draft Pipeline',
      responsibility: 'Shared generation engine routing initial drafts to Claude Opus and revisions to Claude Sonnet across all four editorial series.',
      safeguard: 'Deterministic QA, claim mapping & pre-call budget check',
    },
    {
      code: '03',
      name: 'Telegram Editorial Assistant',
      responsibility: 'Owner-authenticated review bot delivering draft previews, expandable source packets, reply-to-revise loops, and status commands.',
      safeguard: 'Version-bound single-use approval tokens',
    },
    {
      code: '04',
      name: 'Safe Publisher',
      responsibility: 'Executes dry-run rehearsals with immutable receipts and implements a fail-closed X API write and readback gate.',
      safeguard: 'Atomic job claims; live API publishing currently paused',
    },
    {
      code: '05',
      name: 'Errors and Maintenance',
      responsibility: 'Handles redacted failure alerts, hourly TTL cleanup for stale records, interrupted-run recovery, and budget warnings.',
      safeguard: 'Secret redaction & conservative lease recovery',
    },
    {
      code: '06',
      name: 'Editorial Scheduler',
      responsibility: 'Evaluates DST-aware Eastern Time weekly windows with bounded research reuse and single-window catch-up logic.',
      safeguard: 'Atomic schedule leases; unattended execution paused',
    },
  ],
  modelEvaluation: {
    summary: 'Before locking production routing, seven models were tested across four frozen research datasets (28 drafts total; 100% first-pass deterministic QA). Three AI judges ranked the anonymized drafts on editorial quality; latency and per-draft cost were measured separately (M4.1 evaluation).',
    scoreLabel: 'Editorial ranking points on this task (36 possible · not a universal benchmark)',
    maxScore: 36,
    rows: [
      {
        model: 'Claude Opus 5.5',
        points: 30,
        latency: '14.4s',
        cost: '$0.0847',
        role: 'Selected · Initial drafts',
        selected: true,
      },
      {
        model: 'Claude Sonnet 5.5',
        points: 20,
        latency: '9.9s',
        cost: '$0.0408',
        role: 'Selected · Revisions',
        selected: true,
      },
      {
        model: 'GPT-6.2 Sol',
        points: 10,
        latency: '17.0s',
        cost: '$0.0242',
        role: 'Evaluated only',
        selected: false,
      },
      {
        model: 'Gemini 4 Neon',
        points: 5,
        latency: '28.8s',
        cost: '$0.0796',
        role: 'Evaluated only',
        selected: false,
      },
      {
        model: 'Gemini 4 Carbon',
        points: 4,
        latency: '22.1s',
        cost: '$0.0627',
        role: 'Evaluated only',
        selected: false,
      },
      {
        model: 'Gemini 4 Argon',
        points: 3,
        latency: '22.7s',
        cost: '$0.0648',
        role: 'Evaluated only',
        selected: false,
      },
      {
        model: 'Gemini 3.8 Flash',
        points: 0,
        latency: '20.5s',
        cost: '$0.0105',
        role: 'Retained · Evidence verification',
        selected: false,
      },
    ],
    decisionNote: 'Product decision: Claude Opus was chosen for initial drafts based on the most editorial ranking points, while Claude Sonnet was assigned to revisions for its balance of quality, speed, and cost. In the controlled initial drafting benchmark, Sonnet was ~31% faster and ~52% less expensive per draft than Opus (drafting benchmark figures, not revision-specific measurements). Gemini Flash and Grok handle dedicated verification and discovery roles.',
  },
  operationalControls: {
    items: [
      {
        title: 'Evidence-to-claim mapping',
        detail: 'Every factual story block maps to verified event IDs, atomic claims, and permitted non-X evidence.',
      },
      {
        title: 'Programmatic QA',
        detail: 'Deterministic checks enforce X weighted character caps, exact series captions, formatting rules, and grounding before preview.',
      },
      {
        title: 'Duplicate suppression',
        detail: 'Published event versions are tracked across editions to prevent repeated roundup coverage while allowing Battle Labs analysis.',
      },
      {
        title: 'Configurable API budget controls',
        detail: 'Pre-call reservations and per-provider monthly admission caps govern xAI, Anthropic, and Gemini spend.',
      },
      {
        title: 'Human approval gate',
        detail: 'Drafts require explicit owner approval on version-locked Telegram previews; AI models never hold publishing credentials.',
      },
      {
        title: 'Versioned editorial records',
        detail: 'Draft versions, approval decisions, and dry-run receipts are stored immutably in PostgreSQL for auditability.',
      },
    ],
    costNote: 'Observed initial trial spend: approximately $0.15–$0.27 in API costs per edition across early General, Weekend, and Rumors research and drafting cycles (excluding the fixed X subscription, development expenses, and human review time).',
  },
  developmentStatus: {
    asOf: 'Verified state · December 8, 2026',
    established: [
      'In Case You Missed AI publicly published manually (Dec 5).',
      'Weekend AI News publicly published manually (Dec 7).',
      'AI Rumors drafted, QA-passed, and dry-run rehearsed.',
      'AI Battle Labs configured for Friday editions.',
      'Four recurring editorial formats and 18 direct web sources implemented.',
      'Research, drafting, QA, Telegram review, and dry-run publisher verified.',
    ],
    inProgress: [
      'Consistent execution of the new four-series weekly cadence.',
      'First public AI Battle Labs edition.',
      'Enabling unattended scheduled research and draft delivery (implemented, currently paused).',
      'Supervised live X API publication and readback test (publisher built and dry-run tested, live write pending).',
      'Audience growth, engagement learning, and ongoing research yield optimization.',
    ],
  },
}

export const AD_CLOSING: AdClosing = {
  heading: 'Follow the product in real time.',
  description: 'The AI Dispatcher is a live, evolving AI-powered editorial product. Follow its coverage on X or explore the architecture, evaluations and implementation on GitHub.',
  ctaLabel: 'Visit The AI Dispatcher on X',
  ctaUrl: 'https://x.com/TheAIDispatcher',
  repoLabel: 'View the code on GitHub',
  repoUrl: 'https://github.com/chase-sinclair/ai-dispatcher',
}

export const HD_KEYS: readonly string[] = ['✅ Approve (Dry Run)', '✏️ Request changes', '🔎 View sources', '❌ Reject']

export const HERO_SCENES: HeroScene[] = [
  {
    label: 'Status',
    steps: [
      {
        t: 'cmd',
        text: '/status',
      },
      {
        t: 'bot',
        title: '📊 AI Dispatcher Status',
        lines: [
          '18 research sources · 7 workflows',
          'Live publishing: disabled',
          'Unattended scheduling: paused',
        ],
      },
    ],
  },
  {
    label: 'Research',
    steps: [
      {
        t: 'cmd',
        text: '/research full',
      },
      {
        t: 'bot',
        title: '📦 Combined research complete',
        lines: [
          '18 sources checked · 12 verified events',
          'Grok: 2 independently verified events',
          '9 restricted social leads kept separate',
        ],
      },
    ],
  },
  {
    label: 'Draft',
    steps: [
      {
        t: 'cmd',
        text: '/digest',
      },
      {
        t: 'bot',
        title: '📝 In Case You Missed AI · #43 v1',
        lines: ['Claude Opus 5.5 · 6 stories', 'Automated QA passed ✓'],
        preview: [
          'In case you missed AI over the last 72 hours:',
          'OpenAI and Anthropic issued a joint cryptography safety statement…',
        ],
        keys: true,
      },
    ],
  },
  {
    label: 'Sources',
    steps: [
      {
        t: 'tap',
        key: '🔎 View sources',
      },
      {
        t: 'bot',
        title: '🔎 Evidence packet · Draft #43',
        lines: [
          '6 stories mapped to supporting evidence',
          'Primary sources and attributed reports',
          'Source links available for review',
        ],
      },
    ],
  },
  {
    label: 'Revise',
    steps: [
      {
        t: 'tap',
        key: '✏️ Request changes',
      },
      {
        t: 'bot',
        title: '✏️ Draft #43 · Revision requested',
        lines: ['Reply with your editorial feedback.'],
      },
      {
        t: 'feedback',
        text: 'Make the headlines punchier and keep it under 1,200 characters.',
      },
      {
        t: 'bot',
        title: '📝 Draft #43 · v2',
        badge: 'Claude Sonnet 5.5',
        lines: ['Revision complete', '1,147 characters · QA passed ✓', 'Fresh approval required'],
        keys: true,
        hold: 2600,
      },
    ],
  },
  {
    label: 'Approve',
    steps: [
      {
        t: 'tap',
        key: '✅ Approve (Dry Run)',
      },
      {
        t: 'bot',
        title: '✅ Draft #43 v2 approved',
        lines: ['Publication rehearsal complete', 'Approved version recorded', 'No live X post created'],
      },
    ],
  },
  {
    label: 'Spend',
    steps: [
      {
        t: 'cmd',
        text: '/spend',
      },
      {
        t: 'bot',
        title: '💸 December API spend',
        lines: ['$5.27 of $7.00 API budget', '$1.73 remaining', 'X subscription tracked separately'],
        meter: 5.27 / 7,
      },
    ],
  },
]
