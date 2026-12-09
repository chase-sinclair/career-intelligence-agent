export interface ProjectStat {
  label: string
  value: string
}

export interface ProjectFeature {
  title: string
  description: string
}

export interface ProjectStep {
  number: string
  title: string
  description: string
}

export interface ProjectDetail {
  slug: string
  title: string
  category: string
  categoryTag: string
  tags: string[]
  summary: string
  stats: ProjectStat[]
  problem: {
    heading: string
    body: string[]
  }
  solution: {
    heading: string
    body: string
    features: ProjectFeature[]
  }
  architecture: {
    heading: string
    steps: ProjectStep[]
    stack: string[]
  }
  impact: {
    stats: ProjectStat[]
    takeaway: string
  }
}

export const PROJECT_DETAILS: Record<string, ProjectDetail> = {
  'kb-agent': {
    slug: 'kb-agent',
    title: 'KB Agent — Proposal Intelligence Platform',
    category: 'Agentic RAG',
    categoryTag: 'rag',
    tags: ['Python', 'Claude', 'Qdrant', 'FastMCP', 'Slack', 'OneDrive', 'Notion'],
    summary:
      'Built independently from firsthand experience supporting federal bids, KB Agent turns a changing library of proposal documents into an AI assistant inside Slack. Instead of hunting through folders, teams can investigate prior work, compare claims against evidence, identify missing information, and draft source-grounded responses, all using documents they already maintain.',
    stats: [
      { label: 'Core AI workflows', value: '6' },
      { label: 'Dense + Sparse · RRF k=60', value: 'Hybrid Search' },
    ],
    problem: {
      heading: 'Proposal research takes hours that teams do not have',
      body: [
        'Government proposal teams operate under brutal time pressure. An RFP drops with a deadline days or weeks away and the first question is always the same: what have we done before that is relevant to this? Finding that answer means searching shared folders one document at a time, pinging subject matter experts, and piecing together fragments from prior proposals.',
        'The document library exists. The institutional knowledge is in there. But it is locked in unstructured files with no retrieval layer that understands proposal domain terminology. Traditional keyword search returns noise and misses anything phrased differently.',
        'Teams need a way to ask the question directly — in plain English — and get a grounded, evidence-backed answer drawn from the actual document library, not from general LLM training data.',
      ],
    },
    solution: {
      heading: 'Six analytical workflows over a hybrid-indexed document library',
      body: 'KB Agent ingests a watched folder tree (a local directory via watchdog, or a OneDrive folder polled through the Microsoft Graph API), indexes every document using Qdrant hybrid search (dense vectors + BM25-style sparse), and exposes six Claude-powered analytical workflows through a Slack bot interface. The retrieval layer runs the standard Reciprocal Rank Fusion merge (k=60) in application code, written after diagnosing a Qdrant client v1.17.1 serialization bug that broke the server-side Prefetch/Fusion.RRF path.',
      features: [
        {
          title: 'Hybrid Dense + Sparse Retrieval',
          description:
            'Application-level Reciprocal Rank Fusion at k=60, merging dense semantic vectors with BM25-style sparse vectors — written after diagnosing a serialization bug in Qdrant client v1.17.1 that broke the server-side fusion path. Any failure in the hybrid path falls back to a dense-only query.',
        },
        {
          title: 'Proposal Narrative Drafting',
          description:
            'Generates draft proposal sections grounded in retrieved evidence, with explicit [EVIDENCE MISSING] flags wherever the document library does not support a required claim.',
        },
        {
          title: 'Evidence Gap Analysis',
          description:
            'Separates hard gaps (absent from the documents) from soft gaps (mentioned but thin) on a topic, suggests content to fill each, and ends with a priority recommendation.',
        },
        {
          title: 'Requirement Readiness Scoring',
          description:
            'Scores readiness against an RFP requirement on a federal adjectival scale: the requirement is split into criteria, each is scored, and every strength and weakness cites a source file.',
        },
        {
          title: 'Thread-Aware Conversation',
          description:
            'Maintains conversation context within Slack threads — follow-up questions resolve correctly against prior exchanges without the user restating context.',
        },
        {
          title: 'Fault-Tolerant Ingestion',
          description:
            'Typed quarantine system with five failure categories, including LOCKED_FILE, CORRUPT_FILE, and TRANSIENT_ERROR; only locked and transient failures retry on a backoff schedule. SHA-256 change detection skips unchanged files on re-ingestion runs.',
        },
      ],
    },
    architecture: {
      heading: 'From folder tree to grounded answer in one pipeline',
      steps: [
        {
          number: '01',
          title: 'Folder Tree Ingestion',
          description:
            'Two interchangeable watchers feed the same pipeline: watchdog for a local directory, or Microsoft Graph polling for a OneDrive folder. Files are quarantined by error type on failure; SHA-256 hashing prevents redundant re-processing of unchanged documents.',
        },
        {
          number: '02',
          title: 'Hybrid Indexing',
          description:
            'Documents are chunked, embedded with dense vectors for semantic similarity, and indexed alongside BM25-style sparse vectors in Qdrant — enabling retrieval on both meaning and exact terminology.',
        },
        {
          number: '03',
          title: 'RRF Merge',
          description:
            'At query time, dense and sparse results are retrieved as two separate queries and merged with the standard Reciprocal Rank Fusion formula at k=60, run in application code after a serialization bug in Qdrant client v1.17.1 broke the server-side fusion path.',
        },
        {
          number: '04',
          title: 'MCP Tool Layer',
          description:
            'FastMCP tool servers for the filesystem, OneDrive, and the vector database are routed through a single orchestrator. Each workflow is a Slack slash command with its own Claude system prompt.',
        },
        {
          number: '05',
          title: 'Claude Opus Generation',
          description:
            'Claude Opus synthesizes grounded answers from retrieved chunks. The system prompt enforces evidence-only assertions and marks gaps with explicit [EVIDENCE MISSING] flags.',
        },
      ],
      stack: ['Python', 'Qdrant', 'Claude Opus', 'FastMCP', 'Slack Bolt SDK', 'MS Graph API'],
    },
    impact: {
      stats: [
        { label: 'Unsupported claims', value: 'Flagged, not filled' },
        { label: 'Bug workaround', value: 'RRF in app code' },
        { label: 'Status', value: 'Prototype' },
      ],
      takeaway:
        'KB Agent demonstrates end to end AI engineering: identifying a retrieval architecture limitation, diagnosing a bug in the client library, moving the fusion step into application code, and building a working tool on top of it.',
    },
  },


  'ai-venture-architect': {
    slug: 'ai-venture-architect',
    title: 'AI Venture Architect',
    category: 'Multi-Agent',
    categoryTag: 'multi-agent',
    tags: ['LangGraph', 'FastAPI', 'Next.js', 'AWS Bedrock', 'Tavily', 'Langfuse', 'PostgreSQL'],
    summary:
      'Multi-agent platform that transforms rough AI product ideas into structured opportunity reports — market analysis, technical architecture, feasibility scoring, and evaluation with a clarification gate and live SSE progress streaming.',
    stats: [
      { label: 'Agent architecture', value: '3 agents' },
      { label: 'Execution model', value: 'Parallel' },
    ],
    problem: {
      heading: 'AI product ideation requires simultaneous analysis across three dimensions',
      body: [
        'Evaluating whether an AI product idea is worth pursuing requires three types of analysis that are normally done sequentially: market research (does this solve a real problem?), technical architecture (can this be built?), and feasibility scoring (how confident are we?). Done manually, this takes days.',
        'The challenge is that these three analyses are largely independent — market research does not need to wait for technical architecture. But most agentic workflows run sequentially by default, even when parallel execution is safe.',
        'A second problem: users often submit ideas too vague to analyze well. A clarification gate that pauses before analysis and asks targeted questions produces dramatically better outputs than blindly processing a low-signal input.',
      ],
    },
    solution: {
      heading: 'Clarification gate, parallel agents, deterministic scoring',
      body: 'AI Venture Architect runs a LangGraph multi-agent workflow in three phases: a clarification gate that routes low-clarity inputs through targeted questions before proceeding; parallel market research and technical architecture agents via asyncio.gather; and a synthesis agent that combines outputs into a structured opportunity report. Feasibility scores are computed deterministically — not LLM-generated — for reproducible, auditable results.',
      features: [
        {
          title: 'Clarification Gate',
          description:
            'Low-clarity submissions are detected before analysis begins. The workflow pauses, surfaces up to three targeted clarifying questions, and only proceeds once the input meets a minimum clarity threshold.',
        },
        {
          title: 'Parallel Agent Execution',
          description:
            'Market research and solution architecture agents run simultaneously via asyncio.gather, cutting total analysis time roughly in half compared to sequential execution.',
        },
        {
          title: 'Deterministic Scoring',
          description:
            'Uniqueness, feasibility, risk, and confidence scores are computed by a standalone utility using explicit criteria — separate from LLM generation, so scores are reproducible and explainable.',
        },
        {
          title: 'Live SSE Progress Streaming',
          description:
            'A FastAPI Server-Sent Events endpoint streams live progress updates to the Next.js frontend as the workflow executes — users see which agent is running in real time.',
        },
        {
          title: 'Tavily Market Research',
          description:
            'The market research agent uses Tavily search to ground analysis in current web data rather than LLM training knowledge, reducing hallucination on competitive landscape questions.',
        },
        {
          title: 'Langfuse Observability',
          description:
            'All agent runs traced through Langfuse — token usage, latency per node, and score outputs. This enabled iterative calibration of the clarification gate threshold and scoring rubric.',
        },
      ],
    },
    architecture: {
      heading: 'LangGraph workflow with conditional routing and parallel execution',
      steps: [
        {
          number: '01',
          title: 'Clarity Gate',
          description:
            'Incoming idea submissions are scored on clarity. Low-clarity inputs are routed to a clarification loop that surfaces targeted questions. High-clarity inputs proceed directly to analysis.',
        },
        {
          number: '02',
          title: 'Parallel Analysis',
          description:
            'Market research and technical architecture agents execute simultaneously via asyncio.gather. Market agent uses Tavily search; architecture agent generates stack recommendations and feasibility notes.',
        },
        {
          number: '03',
          title: 'Synthesis',
          description:
            'A third agent combines market findings and architecture notes into a structured opportunity report with section headings, evidence references, and identified risks.',
        },
        {
          number: '04',
          title: 'Deterministic Scoring',
          description:
            'A standalone Python utility applies explicit rubrics to produce uniqueness, feasibility, risk, and confidence scores — outside the LLM generation path for reproducibility.',
        },
        {
          number: '05',
          title: 'SSE Delivery',
          description:
            'Each pipeline stage emits progress events through a FastAPI SSE endpoint. The Next.js frontend renders a live activity feed as the workflow executes.',
        },
      ],
      stack: ['LangGraph', 'FastAPI', 'Next.js', 'AWS Bedrock', 'Tavily', 'Langfuse', 'PostgreSQL'],
    },
    impact: {
      stats: [
        { label: 'Execution model', value: 'Parallel agents' },
        { label: 'Eval coverage', value: 'Built-in from day one' },
        { label: 'Scoring', value: 'Deterministic' },
      ],
      takeaway:
        'AI Venture Architect demonstrates production agentic system design: conditional routing, safe parallelism, evaluation infrastructure baked in from the start, and reproducible scoring separated from generation — patterns that distinguish reliable AI systems from demos.',
    },
  },

  'peai-chat-assistant': {
    slug: 'peai-chat-assistant',
    title: 'PEAI Chat Assistant',
    category: 'RAG System',
    categoryTag: 'rag',
    tags: ['Python', 'Flask', 'Pinecone Assistant', 'RAG', 'Prompt Engineering'],
    summary:
      "Two-pass source prioritization RAG system for the AI Operating Partners website — enforces book-first retrieval that Pinecone Assistant doesn't natively support, with a custom citation framework per source type.",
    stats: [
      { label: 'Retrieval strategy', value: '2-pass' },
      { label: 'Deployment', value: 'Live in production' },
    ],
    problem: {
      heading: "Pinecone Assistant doesn't support source prioritization — the product required it",
      body: [
        "The AI Operating Partners website needed a chat assistant grounded primarily in The Private Equity AI Operating Partner book — their core intellectual property. General questions should draw from the book first, with fallback to broader website content only when the book lacks a sufficient answer.",
        "Pinecone Assistant's managed retrieval pipeline does not expose the controls needed to enforce this priority. A single retrieval pass returns the highest-similarity chunks regardless of source, which means general AI questions consistently surface website content ahead of the proprietary book.",
        "Solving this required building a retrieval orchestration layer above Pinecone Assistant — one that enforces book-first retrieval programmatically, evaluates sufficiency before deciding to fall back, and applies different citation formats depending on which source type answered.",
      ],
    },
    solution: {
      heading: 'Two-pass retrieval with programmatic sufficiency evaluation',
      body: "The PEAI Chat Assistant implements a two-pass retrieval strategy as a Python Flask proxy: Pass 1 restricts retrieval to book content via Pinecone metadata filter. A programmatic evaluation layer assesses whether the answer is sufficient. If not, Pass 2 retrieves from the broader corpus. Citation formatting is applied per-source — chapter/page citations on book answers, stripped default markers on fallback answers.",
      features: [
        {
          title: 'Book-First Retrieval',
          description:
            'Pass 1 applies a Pinecone metadata filter restricting retrieval to book chunks only. This enforces proprietary content priority before any other source is considered.',
        },
        {
          title: 'Programmatic Sufficiency Check',
          description:
            "A Python evaluation layer assesses whether the Pass 1 answer meets a sufficiency threshold. Short answers, uncertainty phrases, and 'I don't know' patterns trigger the fallback path.",
        },
        {
          title: 'Fallback to Broader Corpus',
          description:
            'When Pass 1 is insufficient, Pass 2 retrieves from the full index without source restriction. The citation format switches to indicate the answer comes from supplementary content.',
        },
        {
          title: 'Custom Citation Framework',
          description:
            'Book answers receive chapter and page citations. Fallback answers have Pinecone default markers stripped and replaced with a different attribution pattern.',
        },
        {
          title: 'Flask Proxy Simulation',
          description:
            'A standalone Flask proxy app was built to fully simulate and debug the chatbot before production integration — enabling rapid iteration without touching the production environment.',
        },
        {
          title: 'Per-Path Prompt Engineering',
          description:
            "System prompts tuned separately for book-answer and fallback-answer paths — different instructions on citation format, confidence hedging, and scope boundaries for each retrieval tier.",
        },
      ],
    },
    architecture: {
      heading: 'Two-pass retrieval above a managed vector service',
      steps: [
        {
          number: '01',
          title: 'Query Intake',
          description:
            'User question arrives at the Flask proxy. The query is preprocessed and routed to Pass 1 with a book-only metadata filter applied.',
        },
        {
          number: '02',
          title: 'Pass 1 — Book Retrieval',
          description:
            'Pinecone Assistant retrieves top-k chunks filtered to book content only. Claude generates an answer from the book evidence with chapter/page citation instructions.',
        },
        {
          number: '03',
          title: 'Sufficiency Evaluation',
          description:
            "The evaluation layer inspects the Pass 1 answer. Short responses, uncertainty phrases, and 'I don't know' patterns trigger the fallback condition.",
        },
        {
          number: '04',
          title: 'Pass 2 — Full Corpus (conditional)',
          description:
            'When Pass 1 is insufficient, Pinecone Assistant retrieves from the full index without source restriction. A different system prompt governs citation formatting for this path.',
        },
        {
          number: '05',
          title: 'Citation Formatting and Delivery',
          description:
            'The final answer has source-appropriate citation markers applied before delivery. The client receives a consistently formatted response regardless of which pass answered.',
        },
      ],
      stack: ['Python', 'Flask', 'Pinecone Assistant', 'Claude API', 'Prompt Engineering'],
    },
    impact: {
      stats: [
        { label: 'Deployment', value: 'Live production' },
        { label: 'Source priority', value: 'Book-first enforced' },
        { label: 'Debug tooling', value: 'Full proxy simulation' },
      ],
      takeaway:
        "PEAI Chat Assistant demonstrates that production RAG systems often require orchestration layers above managed services — Pinecone Assistant handles vector storage and similarity search, but retrieval strategy, source prioritization, and citation logic are engineering problems the managed layer doesn't solve.",
    },
  },

  'deallens': {
    slug: 'deallens',
    title: 'DealLens — PE CIM Intelligence Workflow',
    category: 'AI Automation',
    categoryTag: 'automation',
    tags: ['Zapier', 'OpenAI API', 'Airtable', 'PDF.co', 'Google Drive', 'Google Docs', 'Slack'],
    summary:
      'Before a private equity firm can evaluate an acquisition, analysts have to organize financials, identify risks, and prepare an initial review from lengthy company-sale documents. I built DealLens to automate that groundwork. Drop a confidential information memorandum (CIM) into Google Drive, and the workflow assembles a connected Airtable deal record with extracted financials, an initial fit assessment, flagged risks, seller follow-up questions, and a draft investment memo—all ready for analyst review.',
    stats: [
      { label: 'Independent automations', value: '3' },
      { label: 'Structured extraction · Scoring', value: 'Schema-Driven AI' },
    ],
    problem: {
      heading: 'First-pass CIM review is manual, repetitive, and structured enough to automate',
      body: [
        'Private equity analysts spend significant time on early-stage CIM review — a workflow that is largely manual, repetitive, and highly structured. When a CIM lands in a team\'s inbox, an analyst must read through lengthy PDFs, extract key financial metrics, flag risks, draft preliminary diligence questions, score the opportunity against investment criteria, and prepare an initial IC memo — all before the deal has been formally reviewed.',
        'This process is time-intensive, inconsistently executed across analysts, and creates no persistent structured record that can be queried or compared across deals. The problem is not that analysts lack intelligence — it is that the first-pass intake process is AI-automatable, yet most PE teams still do it entirely by hand.',
        'DealLens demonstrates what a fully automated first-pass CIM intelligence workflow looks like in practice: a real process, automated end-to-end, producing structured deal records, risk flags, diligence questions, IC memos, and Slack alerts — with a polished Airtable review interface that makes the output feel like a real PE operating system.',
      ],
    },
    solution: {
      heading: 'Three independent workflows, one automated deal pipeline',
      body: 'DealLens activates the moment a PDF is uploaded to a Google Drive intake folder. Within minutes, a raw CIM PDF becomes a structured deal record with linked financial metrics, risk flags, diligence questions, investment criteria scoring, a Slack analyst alert, and a first-pass IC memo in Google Docs — all without any manual analyst input. Three Zapier workflows with a clean separation of concerns handle intake, diligence generation, and investment criteria scoring independently.',
      features: [
        {
          title: 'Zap 1 — CIM Intake Pipeline',
          description:
            'Triggers on PDF upload to Google Drive. Extracts text via PDF.co, sends to OpenAI with a structured JSON extraction prompt, normalizes output, and simultaneously creates linked records across five Airtable tables, posts a Slack alert, and generates a Google Docs IC memo.',
        },
        {
          title: 'Zap 2 — Diligence Builder',
          description:
            'Watches the "Needs Diligence Questions" view in Airtable. Sends structured deal data to OpenAI to generate contextually grounded diligence questions specific to that deal\'s characteristics, then creates individual linked Question records.',
        },
        {
          title: 'Zap 3 — Investment Criteria Scorer',
          description:
            'Watches the "Needs Investment Criteria" view. Uses Code by Zapier to derive scoring dimensions programmatically from existing deal fields, then creates linked Investment Criteria records for structured, comparable scoring across the pipeline.',
        },
        {
          title: 'Airtable Deal Operating System',
          description:
            'Seven linked tables — Deals, CIM Documents, Financial Metrics, Risks, Diligence Questions, Workflow Runs, and Investment Criteria — connected relationally. Two custom interfaces (Executive Dashboard and Deal Review) make the output feel like a purpose-built PE tool.',
        },
        {
          title: 'Structured JSON Extraction',
          description:
            'Custom JSON schema defines the extraction contract, ensuring consistent field population across diverse CIM formats, industries, and deal structures without hardcoded company-specific logic.',
        },
        {
          title: 'Validated Across 3 Synthetic CIMs',
          description:
            'End-to-end validation across three synthetic CIMs representing different deal outcomes (proceed, request more info, pass). Workflow generalized successfully without any CIM-specific logic.',
        },
      ],
    },
    architecture: {
      heading: 'PDF upload to structured deal record in one automated loop',
      steps: [
        {
          number: '01',
          title: 'CIM Intake Trigger',
          description:
            'New PDF uploaded to Google Drive "CIM Intake" folder triggers Zap 1. PDF.co extracts full document text from the uploaded file.',
        },
        {
          number: '02',
          title: 'Structured Extraction',
          description:
            'Raw PDF text is sent to OpenAI with a custom JSON schema extraction prompt. The model returns structured fields: company overview, financial metrics, risk indicators, deal characteristics, and opportunity score.',
        },
        {
          number: '03',
          title: 'Airtable Record Creation',
          description:
            'Normalized JSON output populates linked records across five tables simultaneously — Deals, CIM Documents, Financial Metrics, Workflow Runs, and Risks — maintaining full relational integrity.',
        },
        {
          number: '04',
          title: 'IC Memo + Slack Alert',
          description:
            'In the same workflow run, a first-pass IC memo is generated in Google Docs and the link written back to the Deal record. A formatted Slack alert posts to the analyst team\'s DealLens channel.',
        },
        {
          number: '05',
          title: 'Diligence + Criteria (View-Triggered)',
          description:
            'Zaps 2 and 3 trigger independently when a deal enters the relevant Airtable view — generating contextual diligence questions and investment criteria scores as separate, maintainable workflows.',
        },
      ],
      stack: ['Zapier', 'OpenAI API', 'Airtable', 'PDF.co', 'Google Drive', 'Google Docs', 'Slack'],
    },
    impact: {
      stats: [
        { label: 'CIM intake time', value: 'Hours → Minutes' },
        { label: 'Manual steps', value: 'Zero' },
        { label: 'Validated deals', value: '3 CIM types' },
      ],
      takeaway:
        'DealLens demonstrates product judgment as much as technical skill: the three-Zap separation of concerns keeps workflows maintainable and independently triggerable, the Airtable interface makes AI-generated output feel like a real operating tool, and the synthetic validation dataset proves the system generalizes across deal types without hardcoded logic.',
    },
  },



  'peai-book-ml-model-matrix': {
    slug: 'peai-book-ml-model-matrix',
    title: 'PEAI Book — ML Model Matrix',
    category: 'Published Work',
    categoryTag: 'published',
    tags: ['AI Strategy', 'Framework Design', 'Published 2026'],
    summary:
      'Authored the model selection matrix in The Private Equity AI Operating Partner, published as Appendix 1, and served as a peer reviewer on the book. It maps twelve atomic AI abilities to the model types, families and training paradigms each one requires.',
    stats: [
      { label: 'Framework categories', value: '12' },
      { label: 'Publication year', value: '2026' },
    ],
    problem: {
      heading: 'PE operators making AI decisions lack a structured model selection framework',
      body: [
        'Private equity firms are accelerating AI adoption across portfolio companies — but the decision-makers driving those investments are not machine learning engineers. Operations leaders, deal teams, and functional heads need to evaluate AI solutions, assess vendor claims, and direct internal builds without deep technical training.',
        'Existing resources failed these readers in one of two ways: too technical (assuming ML background), or too vague (offering AI strategy without enough specificity to act on). There was no practitioner-level framework mapping specific business problems to specific model types in a way a non-technical operator could use.',
        'The gap was not conceptual understanding of AI — most PE operators grasp the high-level promise. The gap was a structured vocabulary for evaluating which AI capability applies to which problem, and which modeling approach delivers it.',
      ],
    },
    solution: {
      heading: 'A 12-category Atomic Abilities framework designed for operators, not engineers',
      body: "The AI Model Capability Matrix organizes ML capabilities into 12 Atomic Ability categories — discrete things AI systems can do at the level of a business operation. Each category maps to the model architectures that deliver it, the training paradigms involved, and the business contexts where it applies. Designed as a decision-support tool first: operators navigate from the business problem to the right modeling approach, not the reverse.",
      features: [
        {
          title: '12 Atomic Ability Categories',
          description:
            'Capabilities decomposed into discrete, named atomic abilities — classification, anomaly detection, forecasting, generation, reasoning, retrieval, and others — each with a precise definition anchored to business outcomes.',
        },
        {
          title: 'Model Architecture Mapping',
          description:
            'Each atomic ability maps to the architectures that deliver it: tree models (XGBoost, Random Forest), neural architectures (CNNs, RNNs), language models (GPT-family), and specialized types (ARIMA, diffusion models).',
        },
        {
          title: 'Training Paradigm Explanation',
          description:
            'Supervised, unsupervised, reinforcement, and few-shot learning paradigms explained in business terms — what data is required, what the model learns, and what failure looks like.',
        },
        {
          title: 'Business Context Anchoring',
          description:
            'Every capability grounded in PE-relevant scenarios: deal sourcing, portfolio monitoring, operational efficiency, financial modeling, and risk assessment.',
        },
        {
          title: 'Decision-Support Design',
          description:
            'The matrix is explicitly designed to be navigated starting from the business problem — operators move from "I need to predict churn" to the correct modeling approach, not from model to application.',
        },
        {
          title: 'Practitioner-Level Writing',
          description:
            'Written for operations leaders making live investment and operational decisions — accessible without ML background while precise enough to support real vendor evaluation and build-vs-buy decisions.',
        },
      ],
    },
    architecture: {
      heading: 'Framework structure: from business problem to modeling choice',
      steps: [
        {
          number: '01',
          title: 'Define the Business Problem',
          description:
            'Start with the operational outcome: predict, classify, generate, detect, retrieve, or optimize. Each maps to one or more of the 12 Atomic Ability categories.',
        },
        {
          number: '02',
          title: 'Identify the Atomic Ability',
          description:
            'The 12 categories provide precise vocabulary for the capability being sought — distinguishing, for example, anomaly detection from forecasting from classification.',
        },
        {
          number: '03',
          title: 'Match to Model Architecture',
          description:
            'Each atomic ability maps to the model families that deliver it. Some abilities are served by traditional ML (XGBoost); others require deep learning or large language models.',
        },
        {
          number: '04',
          title: 'Assess Training Requirements',
          description:
            'The training paradigm tells operators what data they need, how much, and what labeling burden is involved — critical inputs for build-vs-buy and vendor evaluation.',
        },
        {
          number: '05',
          title: 'Apply to the Investment Decision',
          description:
            'Framework closes with PE-specific application guidance: using atomic ability mapping in due diligence, portfolio value creation, and AI initiative scoping.',
        },
      ],
      stack: ['AI Strategy', 'ML Framework Design', 'Technical Writing', 'Published 2026'],
    },
    impact: {
      stats: [
        { label: 'Published', value: '2026' },
        { label: 'Framework depth', value: '12 categories' },
        { label: 'Audience', value: 'PE practitioners' },
      ],
      takeaway:
        "The ML Model Matrix demonstrates the ability to translate complex ML concepts into structured, decision-ready frameworks for non-technical stakeholders — a skill as valuable in enterprise AI strategy as technical engineering. Available in The Private Equity AI Operating Partner at aioperatingpartners.ai/peai-book.",
    },
  },
  // Figures from the Lab's committed record. See lib/eval-lab-data.ts for the
  // wording rules (no "human-graded" claim, usage-priced costs only).
  'ai-evaluation-lab': {
    slug: 'ai-evaluation-lab',
    title: 'AI Evaluation Lab · Three Controlled AI Experiments',
    category: 'Evaluation Research',
    categoryTag: 'evaluation',
    tags: ['Python', 'DuckDB', 'Docker', 'pytest', 'Paired Evaluation'],
    summary:
      'Three controlled studies compare recovery after a failed action, ways to supply business context for finance SQL, and model tier versus curated definitions on GPT and Claude.',
    stats: [
      { label: 'Draws where a cheap model with context beat a 20× pricier one', value: '6 of 6' },
      { label: 'Retries across every live run', value: '0' },
    ],
    problem: {
      heading: 'Teams add AI layers without measuring whether they help',
      body: [
        'Teams need to know whether business definitions improve financial answers, when a larger model is worth its cost, and whether a recovery step can safely complete a failed task.',
        'SQL that runs can still count the wrong transactions. A recovery response can leave a user unsure about an action the system already completed.',
      ],
    },
    solution: {
      heading: 'One question per experiment, graded on the same cases',
      body: 'Each experiment compares a baseline with one or more alternatives on an identical workload, reports every result against the full denominator, and records cost and latency next to correctness. Grading is done by code wherever the answer allows it.',
      features: [
        {
          title: 'Paired comparisons',
          description: 'Every condition runs on the same cases, so gains and losses can be read case by case rather than as averages.',
        },
        {
          title: 'Sandboxed SQL grading',
          description: 'Submitted SQL runs in an offline, read-only DuckDB container and must return the expected result on two separate data snapshots.',
        },
        {
          title: 'Run-once protocol',
          description: 'Requests are frozen and approved with a spending cap, sent once with no retries, sealed, and audited offline before any interpretation.',
        },
      ],
    },
    architecture: {
      heading: 'From frozen request set to audited result',
      steps: [
        { number: '01', title: 'Freeze', description: 'The exact requests are locked and fingerprinted before anything is sent.' },
        { number: '02', title: 'Approve', description: 'The frozen set is signed off with a hard spending cap.' },
        { number: '03', title: 'Run once', description: 'One pass with no retries, stopping on anything unexpected.' },
        { number: '04', title: 'Seal', description: 'Response receipts are sealed so they cannot change afterward.' },
        { number: '05', title: 'Audit', description: 'Results are graded offline and checked against the sealed receipts.' },
      ],
      stack: ['Python', 'DuckDB', 'Docker', 'SQLGlot', 'pytest', 'GitHub Actions'],
    },
    impact: {
      stats: [
        { label: 'Draws context beat a 20× model', value: '6 of 6' },
        { label: 'Retries allowed', value: '0' },
        { label: 'Live runs audited', value: 'All' },
      ],
      takeaway:
        'Curated definitions raised the finance SQL assistant from 1 to 18 correct decisions out of 36. A budget model with those definitions beat a premium schema-only model in every GPT and Claude draw. Written rules matched the model on all 24 simulated recovery cases.',
    },
  },

  // Sourced from docs/redesign-handoff/pages/05-modelpilot.md and lib/modelpilot-data.ts.
  // Comparative study counts (86dd470) and Final Personal V1 counts (f7bd999)
  // are separate evidence pools; keep each stat inside one pool.
  'modelpilot': {
    slug: 'modelpilot',
    title: 'ModelPilot',
    category: 'AI Developer Tool',
    categoryTag: 'ai-developer-tool',
    tags: ['Agent Skills', 'Node.js', 'JavaScript', 'Claude Code', 'Codex'],
    summary:
      'Installable agent skill that evaluates your active coding conversation against reviewed local model guidance and recommends task-appropriate model and reasoning-effort configurations.',
    stats: [
      { label: 'Mean advice latency vs. web', value: '65% less time' },
      { label: 'Primary recommendation, all 3 approaches', value: '4/4 agreement' },
    ],
    problem: {
      heading: 'Choosing a model and reasoning effort for each coding task is guesswork',
      body: [
        'New models and reasoning settings keep arriving, and the default configuration tends to over-reason on routine work or under-reason on high-risk investigations.',
        'Researching the options from scratch inside every session takes time away from the work itself.',
      ],
    },
    solution: {
      heading: 'An agent skill that advises from reviewed local guidance, inside the existing session',
      body: 'ModelPilot installs project-locally into Claude Code or Codex. A lightweight Node.js helper reads reviewed model guidance from local files, and the host agent reasons over the active conversation to recommend a model and reasoning effort. It is advisory only: the developer applies any change manually.',
      features: [
        { title: 'Five commands', description: 'Current task, effort, compare, next and global, each scoped to a different decision.' },
        { title: 'Dated evidence', description: 'Recommendations link to provider guidance with its review date and say when to restore the previous setting.' },
        { title: 'Independent knowledge updates', description: 'Model discovery metadata and reviewed guidance cards are refreshed by explicit owner-run imports, without rebuilding the skill.' },
      ],
    },
    architecture: {
      heading: 'Local knowledge plus native AI reasoning',
      steps: [
        { number: '01', title: 'Conversation context', description: 'The active chat supplies task, complexity and risk, plus the confirmed available models.' },
        { number: '02', title: 'Local intelligence', description: 'A Node.js helper reads reviewed model guidance without online research during advice.' },
        { number: '03', title: 'Recommendation', description: 'A proposed model and effort pair with rationale, a dated source and rollback conditions.' },
        { number: '04', title: 'Developer decision', description: 'The developer applies any session-only change manually.' },
      ],
      stack: ['Agent Skills', 'Node.js', 'JavaScript', 'JSON', 'Models.dev', 'Claude Code', 'Codex'],
    },
    impact: {
      stats: [
        { label: 'Mean advice time, 4 matched cases', value: '12.50s vs 35.75s' },
        { label: 'Offline tests passing (V1)', value: '17' },
        { label: 'Native clients validated (V1)', value: '3' },
      ],
      takeaway:
        'In an exploratory four-case comparison, ModelPilot returned advice in the shortest reported time while agreeing with both alternatives on every primary recommendation. Token, compute and cost savings were not measured.',
    },
  },

  // Sourced from docs/redesign-handoff/pages/06-ai-dispatcher.md and lib/ai-dispatcher-data.ts.
  // Measured figures (model evaluation, revision benchmark) and projected ones (monthly cost)
  // are separate; keep each stat inside one kind, and never imply automatic publishing.
  'ai-dispatcher': {
    slug: 'ai-dispatcher',
    title: 'The AI Dispatcher',
    category: 'AI Product · Automation',
    categoryTag: 'ai-product',
    tags: ['n8n', 'Claude', 'Gemini', 'Grok', 'Supabase', 'Telegram', 'Docker'],
    summary:
      'An independent AI news and commentary product on X. n8n workflows gather research from 18 first-party sources, Gemini Flash maps claims to evidence, Claude Opus drafts each edition and Claude Sonnet handles revisions, and every edition is approved by Chase in a private Telegram bot before he publishes it by hand.',
    stats: [
      { label: 'Lower revision cost with Sonnet (measured)', value: '56%' },
      { label: 'Projected monthly running cost', value: '$11–13' },
    ],
    problem: {
      heading: 'Staying current on AI without living on X',
      body: [
        'Keeping up with AI can feel like a full-time job: the useful signal is spread across lab blogs, release pages and a fast-moving feed.',
        'The product challenge was whether a multi-model AI system could deliver engaging, credible content to a real audience for less than $15 a month.',
      ],
    },
    solution: {
      heading: 'A human-supervised AI newsroom with four weekly series',
      body: 'A shared research and editorial pipeline runs as n8n workflows. Each model does the job it tested best at, automatic checks gate every draft, and no edition reaches X until Chase approves it in a private Telegram bot.',
      features: [
        { title: 'Evidence before drafting', description: 'Gemini Flash extracts short, dated claims and maps each one to supporting evidence; rumors wait for review.' },
        { title: 'Models chosen by testing', description: 'Seven models drafted from identical research; three AI judges ranked the anonymized drafts before Opus and Sonnet were routed.' },
        { title: 'Versioned approval', description: 'Every revision is a new locked version, so an old Telegram button can never approve an outdated draft.' },
      ],
    },
    architecture: {
      heading: 'From headline to published post',
      steps: [
        { number: '01', title: 'Gather the news', description: 'n8n reads 18 first-party sources, such as AI lab blogs and release pages, while Grok scans X for early signals.' },
        { number: '02', title: 'Map claims to evidence', description: 'Gemini Flash extracts dated claims, maps each to evidence, merges duplicates and holds rumors for review.' },
        { number: '03', title: 'Write the draft', description: 'Claude Opus writes with a prompt made for that series; automatic checks confirm it fits the format.' },
        { number: '04', title: 'Approve it in Telegram', description: 'The draft arrives with its sources. Chase approves, or replies with edits for Claude Sonnet to revise.' },
        { number: '05', title: 'Publish to X', description: 'During the pilot the approved version is posted by hand and logged so the same story is not repeated.' },
      ],
      stack: ['n8n', 'Claude Opus', 'Claude Sonnet', 'Gemini Flash', 'xAI Grok', 'Supabase', 'Telegram', 'Docker'],
    },
    impact: {
      stats: [
        { label: 'Models tested on identical research', value: '7' },
        { label: 'Drafts that passed automated QA', value: '28/28' },
        { label: 'Lower revision cost with Sonnet (measured)', value: '56%' },
      ],
      takeaway:
        'The AI Dispatcher is live on X as a pilot. Publishing stays manual and human-approved: every edition is reviewed in Telegram and posted by hand, and the automated X publisher has only been dry-run tested.',
    },
  },
}

export function getProjectDetail(slug: string): ProjectDetail | null {
  return PROJECT_DETAILS[slug] ?? null
}

export function getAdjacentSlugs(
  slug: string,
  allSlugs: string[]
): { prev: string | null; next: string | null } {
  const idx = allSlugs.indexOf(slug)
  return {
    prev: idx > 0 ? allSlugs[idx - 1] : null,
    next: idx < allSlugs.length - 1 ? allSlugs[idx + 1] : null,
  }
}
