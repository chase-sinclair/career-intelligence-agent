/**
 * Copy and figures for the Profile page (/about).
 *
 * Every fact here is carried over from the previous /about page; the redesign
 * only regrouped it. Chase is updating his resume, so expect this file to be
 * edited in place. Inline `**bold**` in bullets is rendered by `richText()`.
 *
 * `RESUME_URL` stays null until the updated PDF lands in `public/`. While it
 * is null, every "Resume PDF" pill on the page is hidden.
 */

export const RESUME_URL: string | null = null

export const CONTACT = {
  email: 'chase.sinclair.work@gmail.com',
  linkedin: 'https://www.linkedin.com/in/chase-sinclair',
  github: 'https://github.com/chasesinclair23',
}

/** Masthead lede, split for the word-by-word de-blur. `em` words render in ink. */
export const LEDE_WORDS: { t: string; em?: boolean }[] = [
  { t: 'Data' }, { t: 'scientist' }, { t: 'and' }, { t: 'data' }, { t: 'engineer' },
  { t: 'building' }, { t: 'production', em: true }, { t: 'analytics,', em: true },
  { t: 'RAG', em: true }, { t: 'pipelines,', em: true }, { t: 'and' },
  { t: 'agentic', em: true }, { t: 'systems,', em: true }, { t: 'with' },
  { t: 'five' }, { t: 'promotions' }, { t: 'in' }, { t: 'four' }, { t: 'years' }, { t: 'at' },
  { t: 'Booz', em: true }, { t: 'Allen', em: true }, { t: 'Hamilton.', em: true },
]

export const GLANCE: { k: string; v: string; sub: string }[] = [
  { k: 'Current', v: 'Lead Data Scientist · Booz Allen Hamilton', sub: 'Associate · Mar 2022 – Present' },
  { k: 'Education', v: 'B.S., Computational Modeling & Data Analytics', sub: 'Minor in Statistics · Virginia Tech · 2021' },
  { k: 'Location', v: 'New York, NY', sub: 'Open to NYC, SF, or remote roles' },
  { k: 'Focus', v: 'Applied AI, RAG & Data Engineering', sub: 'Production LLM systems, evaluation harnesses & cloud ETL' },
]

// ── §01 Career trajectory ───────────────────────────────────────────────────

export type MilestoneType = 'intern' | 'graduation' | 'bah' | 'next'

export interface Milestone {
  id: string
  x: number
  y: number
  type: MilestoneType
  label: string
  eyebrow: string
  title: string
  period: string
  summary: string
  bullets: string[]
}

export const TRAJ: Milestone[] = [
  { id: 'empoweryu', x: 80, y: 238, type: 'intern', label: 'EmPowerYu',
    eyebrow: 'Internship · IoT Analytics', title: 'Data Analytics Intern · EmPowerYu', period: 'May – Nov 2020 · Palo Alto, CA',
    summary: 'Evaluated smart-home IoT sensor reliability and built anomaly detection pipelines to pinpoint and mitigate sensor log errors.',
    bullets: ['Sensor event stability & reliability analysis', 'Automated anomaly detection over live IoT logs'] },
  { id: 'r42', x: 200, y: 222, type: 'intern', label: 'R42 Group',
    eyebrow: 'Internship · VC / Applied AI', title: 'AI Intern · R42 Group', period: 'Jun – Sep 2020 · Palo Alto, CA',
    summary: 'Worked in a venture-capital-adjacent AI lab enhancing predictive market models with quantitative risk overlays.',
    bullets: ['Volatility-optimized algorithmic overlay', 'Improved downside risk management & expected return'] },
  { id: 'lockheed', x: 330, y: 198, type: 'intern', label: 'Lockheed Martin',
    eyebrow: 'Internship · Defense NLP', title: 'Data Scientist Intern · Lockheed Martin', period: 'May – Aug 2021 · Bethesda, MD',
    summary: 'Built semantic search and topic modeling workflows over large technical document corpora.',
    bullets: ['k-means clustering, topic modeling & Top2Vec', 'Session log analysis to diagnose retrieval failures'] },
  { id: 'vt', x: 440, y: 170, type: 'graduation', label: 'Virginia Tech',
    eyebrow: 'Education · Class of 2021', title: 'B.S., Computational Modeling & Data Analytics', period: '2021 · Blacksburg, VA',
    summary: 'Interdisciplinary quantitative degree combining applied mathematics, statistical modeling, and computational data science.',
    bullets: ['Major: Computational Modeling & Data Analytics (CMDA)', 'Minor in Statistics'] },
  { id: 'bah-ds', x: 560, y: 138, type: 'bah', label: 'Data Scientist',
    eyebrow: 'Booz Allen Hamilton · Promotion Track', title: 'Data Scientist (Consultant)', period: 'Mar 2022 – May 2023 · McLean, VA',
    summary: 'Joined Booz Allen Hamilton delivering federal analytics and cloud data modernization for the Department of Labor.',
    bullets: ['AWS & Snowflake 3-layer ETL modernization', '20+ real-time Tableau dashboards for leadership'] },
  { id: 'bah-staff', x: 680, y: 104, type: 'bah', label: 'Staff Data Scientist',
    eyebrow: 'Booz Allen Hamilton · Promotion', title: 'Staff Data Scientist (Senior Consultant)', period: 'Jun 2023 – Aug 2024 · McLean, VA',
    summary: 'Expanded technical ownership across enterprise federal platforms, mentoring analysts and driving proposal wins.',
    bullets: ['Cut ETL pipeline runtimes from hours to minutes', 'Led major technical & past-performance proposal workstreams'] },
  { id: 'bah-lead', x: 800, y: 72, type: 'bah', label: 'Lead Data Scientist',
    eyebrow: 'Current Role · Booz Allen Hamilton', title: 'Lead Data Scientist (Associate)', period: 'Sep 2024 – Present · McLean, VA',
    summary: 'Five promotions in four years. Sole Metrics Lead for DisasterAssistance.gov (DHS/FEMA) and builder of production GenAI workflows.',
    bullets: ['100+ automated daily KPIs for 20M+ annual users', 'Deployed internal production RAG chatbot over live metrics'] },
  { id: 'next', x: 920, y: 42, type: 'next', label: "What's Next?",
    eyebrow: 'Looking Ahead', title: "What's Next?", period: 'Open to opportunities',
    summary: 'Looking for a Senior IC or Tech-Lead role at a product-driven company where I can own an applied-AI surface area end-to-end.',
    bullets: [
      'Production GenAI systems (RAG, agents, evals) at scale',
      'Small, high-trust team to both build and mentor',
      'Hybrid or remote · NYC, SF, or distributed',
      'Enterprise SaaS, fintech, dev-tools, or applied research',
    ] },
]

export const YEAR_TICKS: { x: number; label: string; accent?: boolean }[] = [
  { x: 140, label: '2020' },
  { x: 385, label: '2021' },
  { x: 560, label: '2022' },
  { x: 680, label: '2023' },
  { x: 800, label: '2024 – NOW' },
  { x: 920, label: 'NEXT →', accent: true },
]

/** Legend pills: each jumps to one milestone and lights up for its whole group. */
export const TRAJ_LEGEND: { jump: string; type: MilestoneType; label: string }[] = [
  { jump: 'lockheed', type: 'intern', label: 'Internships (2020–21)' },
  { jump: 'bah-lead', type: 'bah', label: 'Booz Allen (2022–Present)' },
  { jump: 'next', type: 'next', label: "What's Next?" },
]

// ── §02 Experience ──────────────────────────────────────────────────────────

export interface AskLink {
  ragLabel: string
  ragPrompt: string
}

export interface ClientProject extends AskLink {
  id: string
  num: string
  tabLabel: string
  title: string
  summary: string
  meta: string[]
  bullets: string[]
  /** Slot reserved for the updated resume; renders a quiet "being added" note. */
  placeholder?: boolean
}

export interface InternalGroup {
  name: string
  meta: string
  bullets: string[]
}

interface JobBase {
  id: string
  title: string
  co: string
  period: string
  loc: string
}

export interface FullTimeJob extends JobBase {
  type: 'fulltime'
  clientProjects: ClientProject[]
  internalWork: AskLink & { meta: string[]; groups: InternalGroup[] }
}

export interface InternJob extends JobBase, AskLink {
  type: 'intern'
  meta: string[]
  bullets: string[]
}

export type Job = FullTimeJob | InternJob

export const JOBS: Job[] = [
  {
    id: 'bah', type: 'fulltime', title: 'Lead Data Scientist', co: 'Booz Allen Hamilton',
    period: 'Mar 2022 – Present', loc: 'McLean, VA · Federal Consulting',
    clientProjects: [
      {
        id: 'dhs', num: '01', tabLabel: 'DHS / FEMA',
        title: 'DisasterAssistance.gov — Metrics & Production RAG',
        summary: 'Led end-to-end analytics engineering and deployed an internal production RAG assistant over live emergency-response metrics.',
        meta: ['Sole Metrics Lead', '~30-person team', '20M+ annual users', 'Python · RAG · Automated KPIs'],
        ragPrompt: 'What did Chase deliver on DisasterAssistance.gov for DHS/FEMA?',
        ragLabel: 'Ask about DisasterAssistance.gov',
        bullets: [
          'Serve as **Sole Metrics Lead** on DisasterAssistance.gov, a federal platform serving up to **20M annual users** and **80M annual site visits**.',
          'Defined and automated **100+ daily KPI fields**, giving senior government executives real-time visibility during emergency response windows.',
          'Deployed a **production internal RAG chatbot** trained on live website metrics data. It is in active use and eliminates hours of manual weekly data collection.',
          'Directly managed one data scientist and coordinated across a **~30-person** cross-disciplinary team with 6–8 DHS/FEMA stakeholders.',
        ],
      },
      {
        id: 'dol', num: '02', tabLabel: 'DOL Apprenticeship',
        title: 'Office of Apprenticeship — Grants Data Modernization',
        summary: 'Migrated manual spreadsheet-driven federal grants reporting into an automated cloud warehouse and executive BI suite.',
        meta: ['Data & Analytics Lead', '~20-person team', '5 DOL stakeholders', 'AWS · Snowflake · 3-Layer ETL · Tableau'],
        ragPrompt: 'How did Chase modernize the DOL Office of Apprenticeship data pipeline?',
        ragLabel: 'Ask about the DOL AWS & Snowflake migration',
        bullets: [
          'Directed Grants Data Modernization from manual Excel workflows to **AWS and Snowflake** via a 3-layer ETL pipeline.',
          'Cut data pipeline runtime from **hours to minutes**, eliminating recurring manual ingestion and cleaning.',
          'Delivered **20+ real-time Tableau dashboards** and led weekly analytics strategy sessions directly with the Office Director.',
        ],
      },
      {
        id: 'client3', num: '03', tabLabel: 'Client Project 03',
        title: 'Client engagement 03',
        summary: 'Details for this engagement are being added with the updated resume.',
        meta: ['Role', 'Team size', 'Key stack'],
        ragPrompt: 'Tell me about Chase’s federal client engagements at Booz Allen Hamilton.',
        ragLabel: 'Ask about Chase’s client engagements',
        bullets: [],
        placeholder: true,
      },
    ],
    internalWork: {
      meta: ['Mentorship & PM', 'Internal GenAI R&D', '7 Proposals ($10M+ secured)'],
      ragPrompt: 'What internal leadership, mentorship, and proposal work has Chase done at Booz Allen?',
      ragLabel: 'Ask about Chase’s leadership, mentorship & proposals',
      groups: [
        {
          name: 'Leadership & Intern Mentorship',
          meta: 'Summer Games · Cohort PM',
          bullets: [
            '**Lead PM for OptiFleet 2.0**, directing a 6-intern Summer Games cohort building an AI-enabled vehicle recommendation prototype evaluated for direct government contract implementation.',
            'Directly mentored junior data scientists and interns on production code standards, data modeling, and stakeholder demos.',
          ],
        },
        {
          name: 'Applied GenAI Prototyping',
          meta: 'Internal Hackathon & Firm Initiatives',
          bullets: [
            'Built an end-to-end **GenAI agentic recall detection system** during an internal hackathon demonstrating multi-agent orchestration over public consumer-safety data.',
          ],
        },
        {
          name: 'Business Development & Proposals',
          meta: '7 Proposals · 3 Major Sections Led',
          bullets: [
            'Contributed to **7 proposal efforts**, leading major sections of 3 (including full past-performance workstreams) and helping secure contracts valued at **$10M+**.',
          ],
        },
      ],
    },
  },
  {
    id: 'lockheed', type: 'intern', title: 'Data Scientist Intern', co: 'Lockheed Martin',
    period: 'May – Aug 2021', loc: 'Bethesda, MD',
    meta: ['Summer Internship', 'Python · NLP · Top2Vec · k-means · Semantic Search'],
    ragPrompt: 'What NLP and semantic search work did Chase do at Lockheed Martin?',
    ragLabel: 'Ask about the Lockheed Martin internship',
    bullets: [
      'Applied **NLP and topic modeling** across large enterprise technical document corpora.',
      'Improved semantic search quality using **k-means clustering**, topic modeling, and **Top2Vec**.',
      'Built session log analysis pipelines to diagnose and reduce user data-retrieval failures.',
    ],
  },
  {
    id: 'r42', type: 'intern', title: 'AI Intern', co: 'R42 Group',
    period: 'Jun – Sep 2020', loc: 'Palo Alto, CA',
    meta: ['VC-Adjacent AI Lab', 'Python · Quantitative Modeling · Risk Overlays'],
    ragPrompt: 'What did Chase build as an AI Intern at R42 Group?',
    ragLabel: 'Ask about the R42 Group internship',
    bullets: [
      'Worked in a venture-capital-adjacent AI research environment evaluating predictive market models.',
      'Enhanced an AI-driven equity prediction model with a **volatility-optimized algorithmic overlay** to improve downside risk management and expected return.',
    ],
  },
  {
    id: 'empoweryu', type: 'intern', title: 'Data Analytics Intern', co: 'EmPowerYu',
    period: 'May – Nov 2020', loc: 'Palo Alto, CA',
    meta: ['Smart-Home IoT', 'Python · Anomaly Detection · Sensor Reliability'],
    ragPrompt: 'What anomaly detection pipelines did Chase build at EmPowerYu?',
    ragLabel: 'Ask about the EmPowerYu internship',
    bullets: [
      'Evaluated sensor event stability and reliability across a consumer smart-home IoT platform.',
      'Built **anomaly detection pipelines** to pinpoint and mitigate recurring errors in sensor data logs.',
    ],
  },
]

// ── §03 Skills ──────────────────────────────────────────────────────────────

export type SkillCat = 'data' | 'ai' | 'lead' | 'viz' | 'platform' | 'auto'

export interface Skill {
  name: string
  cat: SkillCat
  cx: number
  cy: number
  size: number
}

export const SKILLS: Skill[] = [
  { name: 'LLMs', cat: 'ai', cx: 760, cy: 130, size: 22 },
  { name: 'RAG', cat: 'ai', cx: 640, cy: 85, size: 18 },
  { name: 'LangGraph', cat: 'ai', cx: 870, cy: 75, size: 14 },
  { name: 'Agents', cat: 'ai', cx: 910, cy: 175, size: 16 },
  { name: 'Prompt Eng', cat: 'ai', cx: 790, cy: 220, size: 13 },
  { name: 'Eval', cat: 'ai', cx: 650, cy: 200, size: 12 },
  { name: 'NLP', cat: 'ai', cx: 970, cy: 110, size: 12 },
  { name: 'Vector Search', cat: 'ai', cx: 575, cy: 145, size: 12 },
  { name: 'LangChain', cat: 'ai', cx: 700, cy: 250, size: 13 },
  { name: 'Multimodal', cat: 'ai', cx: 985, cy: 215, size: 12 },
  { name: 'MCP', cat: 'ai', cx: 945, cy: 250, size: 12 },
  { name: 'Python', cat: 'data', cx: 250, cy: 140, size: 20 },
  { name: 'SQL', cat: 'data', cx: 140, cy: 80, size: 15 },
  { name: 'AWS', cat: 'data', cx: 320, cy: 215, size: 16 },
  { name: 'Snowflake', cat: 'data', cx: 90, cy: 150, size: 14 },
  { name: 'ETL', cat: 'data', cx: 400, cy: 165, size: 13 },
  { name: 'Pandas', cat: 'data', cx: 250, cy: 50, size: 12 },
  { name: 'FastAPI', cat: 'data', cx: 400, cy: 90, size: 15 },
  { name: 'Next.js', cat: 'data', cx: 350, cy: 30, size: 14 },
  { name: 'dbt', cat: 'data', cx: 190, cy: 220, size: 13 },
  { name: 'Databricks', cat: 'data', cx: 80, cy: 240, size: 14 },
  { name: 'PySpark', cat: 'data', cx: 50, cy: 90, size: 12 },
  { name: 'Stakeholder', cat: 'lead', cx: 1200, cy: 130, size: 15 },
  { name: 'Mentorship', cat: 'lead', cx: 1140, cy: 215, size: 13 },
  { name: 'Proposals', cat: 'lead', cx: 1290, cy: 195, size: 13 },
  { name: 'Published', cat: 'lead', cx: 1240, cy: 60, size: 13 },
  { name: 'Tableau', cat: 'viz', cx: 240, cy: 380, size: 14 },
  { name: 'Streamlit', cat: 'viz', cx: 110, cy: 420, size: 12 },
  { name: 'Dashboards', cat: 'viz', cx: 360, cy: 410, size: 13 },
  { name: 'Looker', cat: 'viz', cx: 200, cy: 470, size: 11 },
  { name: 'OpenAI API', cat: 'platform', cx: 700, cy: 380, size: 15 },
  { name: 'Anthropic API', cat: 'platform', cx: 840, cy: 390, size: 15 },
  { name: 'Bedrock', cat: 'platform', cx: 560, cy: 410, size: 13 },
  { name: 'Claude Code', cat: 'platform', cx: 640, cy: 470, size: 14 },
  { name: 'Codex', cat: 'platform', cx: 570, cy: 460, size: 12 },
  { name: 'NotebookLM', cat: 'platform', cx: 770, cy: 470, size: 12 },
  { name: 'Gemini', cat: 'platform', cx: 880, cy: 460, size: 13 },
  { name: 'n8n', cat: 'auto', cx: 1100, cy: 400, size: 11 },
  { name: 'Zapier', cat: 'auto', cx: 1250, cy: 430, size: 13 },
  { name: 'Airtable', cat: 'auto', cx: 1170, cy: 470, size: 13 },
]

/** Cluster colors are the --sk-* tokens in globals.css. */
export const SKILL_COLOR: Record<SkillCat, string> = {
  ai: 'var(--sk-ai)', data: 'var(--sk-data)', viz: 'var(--sk-viz)',
  lead: 'var(--sk-lead)', platform: 'var(--sk-platform)', auto: 'var(--sk-auto)',
}

export const CAT_LABEL: Record<SkillCat, string> = {
  ai: 'AI / GenAI', data: 'Data & Cloud', platform: 'AI Platforms & APIs',
  viz: 'Visualization', auto: 'Automation', lead: 'Leadership',
}

/** Display order for the list view and the category buttons. */
export const CAT_ORDER: SkillCat[] = ['ai', 'data', 'platform', 'viz', 'auto', 'lead']

/** Order clusters pop in on first reveal. */
export const CLUSTER_ORDER: SkillCat[] = ['data', 'ai', 'lead', 'viz', 'platform', 'auto']

export const CLUSTER_HEADINGS: { cat: SkillCat; x: number; y: number }[] = [
  { cat: 'data', x: 225, y: -2 },
  { cat: 'ai', x: 785, y: 40 },
  { cat: 'lead', x: 1220, y: 26 },
  { cat: 'viz', x: 230, y: 344 },
  { cat: 'platform', x: 740, y: 344 },
  { cat: 'auto', x: 1175, y: 364 },
]

// ── §04 Certifications ─────────────────────────────────────────────────────

/** Amazon's training badges and the AWS certification are one issuer here. */
export const CERT_GROUPS: { id: string; name: string; items: string[] }[] = [
  { id: 'aws', name: 'AWS', items: ['AWS Certified AI Practitioner Professional', 'ML & AI Fundamentals', 'Generative AI Solutions', 'Foundation Model Optimization', 'Responsible AI Practices', 'Security & Governance for AI', 'Essentials of Prompt Engineering'] },
  { id: 'anthropic', name: 'Anthropic', items: ['Claude 101', 'Claude Code in Action', 'Building with the Claude API', 'Introduction to Model Context Protocol', 'Claude with Amazon Bedrock'] },
  { id: 'google', name: 'Google', items: ['Google AI Professional Certificate'] },
  { id: 'ibm', name: 'IBM', items: ['IBM RAG and Agentic AI Professional Certificate'] },
]

/** Link into Ask About Chase with a prefilled (never auto-sent) question. */
export function askHref(q: string): string {
  return `/?q=${encodeURIComponent(q)}#ask`
}
