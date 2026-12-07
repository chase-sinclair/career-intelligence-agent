# Career Intelligence Agent — Project Memory

## Project Overview
A recruiter-facing AI Career Intelligence App. Recruiters can ask questions about the owner's background, skills, and projects. Answers are grounded in a RAG pipeline built from a resume and career artifacts. This is a single-user MVP designed to demonstrate RAG, agentic workflow design, orchestration, and LLM output evaluation.

## Tech Stack
- Frontend: Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui
- Backend: Python 3.10+, FastAPI, Uvicorn, Pydantic
- Orchestration: LangGraph 0.2.28
- LLM Provider: OpenAI (GPT-4o for generation, text-embedding-3-small for embeddings, gpt-4o-mini for evaluation)
- Vector DB: Chroma
- Schemas/Settings: Pydantic Settings (env-based config)
- Storage: Local file storage + SQLite for metadata (dev), upgradeable to Supabase/Postgres
- Deployment: Vercel (frontend), Python-friendly host or Docker (backend)

## Repo Structure
career-intelligence-agent/
  frontend/         → Next.js app (App Router, TS, Tailwind)
  backend/          → FastAPI app
    app/
      api/          → Route handlers
      core/         → Config, logging, shared utilities
      services/     → ingestion, retrieval, generation, evaluation
      workflows/    → LangGraph graphs (ingestion, profile, chat, eval)
      models/       → Pydantic schemas
      evals/        → Test sets and scoring logic
    data/           → candidate_profile.json, site_content.json (gitignored if repo is public)
    uploads/        → Uploaded resumes and docs (always gitignored)
    tests/
  docs/             → Architecture notes, API docs
  README.md

## Key Backend Endpoints
POST /upload                → Upload resume and docs
POST /ingest/rebuild        → Trigger full ingestion LangGraph workflow
POST /profile/generate      → Regenerate candidate_profile.json + site_content.json
POST /chat                  → RAG query: returns answer + sources + eval scores
POST /eval/run              → Run batch evaluation test set
GET  /eval/results          → Fetch evaluation results
GET  /projects              → Return project cards from site_content.json
GET  /profile               → Return structured profile
GET  /about-content         → Return about page content
GET  /admin/status          → Return ingestion/index status

## Core Data Files
- backend/data/candidate_profile.json — Canonical structured profile (name, headline, experience, skills, projects, etc.)
- backend/data/site_content.json — UI-ready copy generated from profile (hero, about, project cards)
- backend/uploads/ — Raw uploaded files (resume PDF, project docs)

## LangGraph Workflows (4 agents)
1. Ingestion Agent — file intake → text extraction → chunking → embedding → indexing → profile update
2. Profile Synthesis Agent — build candidate_profile.json and site_content.json from source materials
3. Recruiter Q&A Agent — retrieve evidence → compose grounded answer → cite sources
4. Evaluation Agent — LLM-as-judge using gpt-4o-mini: compare answer to evidence → score groundedness + completeness → flag unsupported claims

## Build Phases
- [x] Phase 0: Scaffolding + AGENTS.md setup
- [x] Phase 1: Backend core (upload, parse, chunk, embed, Chroma index, /chat endpoint)
- [x] Phase 2: Structured profile (profile generation, candidate_profile.json, site_content.json)
- [x] Phase 3: Frontend shell (Home, About, Projects, chat integration)
- [x] Phase 4: Admin + rebuild flow (upload page, rebuild button, status)
- [x] Phase 5: Evaluation layer (live scoring, batch test set, diagnostics page)

## Current Phase
Phase 5 complete — MVP complete

## Run Command
Always run uvicorn from the `backend/` directory (not repo root):
```
cd backend && ../.venv/Scripts/python -m uvicorn main:app --reload
```

## Important Conventions
- All secrets in environment variables via Pydantic Settings (never hardcoded)
- Admin routes must be restricted (not public)
- Raw private docs must not be committed if repo is public
- backend/data/*.json must be gitignored if repo is public (contains resume content)
- Pydantic models for all request/response schemas
- FastAPI lifespan events for startup/shutdown
- Keep chunk metadata rich: doc_id, doc_type, chunk_id, section, project_name, source_filename
- Chroma is the vector DB for MVP; Pinecone upgrade is possible later but not planned for v1
- OpenAI is the sole LLM provider for v1 — do not abstract for multi-provider until v2
- Pin LangGraph at 0.2.28 — do not upgrade without explicit instruction

## OpenAI Model Assignments
- Generation (chat answers): gpt-4o
- Embeddings: text-embedding-3-small
- Evaluation (LLM-as-judge): gpt-4o-mini

## Session Notes
<!-- Codex: update this section at the end of every session with what was completed and what is next -->
### Session 1 — 2026-03-23
Completed: Phase 0 scaffolding + Phase 1 backend core.
- Phase 0: full monorepo structure, AGENTS.md files, slash commands, .env.example, .gitignore, requirements.txt, README.md
- Phase 1: ingestion service (PDF/txt/md), chunking (tiktoken, cl100k_base, size by doc_type), embedding+indexing (Chroma via langchain-chroma), retrieval, generation (GPT-4o), LangGraph ingestion and chat workflows, /upload + /ingest/rebuild + /chat endpoints
- All Phase 1 smoke tests passed: upload → ingest → chat returning grounded answers
- Run server from backend/ dir: `cd backend && ../.venv/Scripts/python -m uvicorn main:app --reload`
### Session 2 — 2026-03-23
Completed: Phase 2 — Structured profile.
- Extended models/profile.py with SiteContent and ProjectCard schemas
- services/profile_builder.py — GPT-4o extracts CandidateProfile from Chroma chunks, writes candidate_profile.json
- services/content_generator.py — GPT-4o generates UI copy (hero, about, project cards, suggested prompts), writes site_content.json
- workflows/profile_graph.py — LangGraph: retrieve_all → build_profile → generate_content
- api/profile.py — POST /profile/generate, GET /profile
- api/about.py — GET /about-content
- api/projects.py — GET /projects
- All Phase 2 smoke tests passed
Next: Phase 3 — Frontend shell (Next.js App Router, Tailwind, shadcn/ui, Home/About/Projects pages)
### Session 3 — 2026-03-23
Completed: Phase 3 — Frontend shell.
- Scaffolded Next.js 14 App Router project (package.json, tsconfig, tailwind.config, postcss, globals.css, layout)
- tailwind.config.ts: full design system color palette + font families (Inter, JetBrains Mono, Space Grotesk) from DESIGN.md
- lib/types.ts: TypeScript types mirroring all backend Pydantic models (ChatRequest/Response, EvaluationScores, CandidateProfile, AboutContent, ProjectCard)
- lib/api.ts: typed API client — chat(), getProfile(), getAboutContent(), getProjects() via NEXT_PUBLIC_API_URL
- components/Sidebar.tsx: shared left nav with active-route highlighting (usePathname)
- components/TopNav.tsx: shared header with hasRightPanel prop (right-80 vs right-0)
- app/page.tsx: full chat interface — dynamic candidate name + suggested prompts, message history, loading state, POST /chat wired, right panel with live quality metrics + source evidence
- app/about/page.tsx: Stitch-converted Deep-Dive page — profile.name/headline, skills/tools/certifications badges, experience timeline, education; wired to GET /profile + GET /about-content
- app/projects/page.tsx: Stitch-converted Projects page — dynamic cards with name, summary, tech badges, impact bullets, link buttons; wired to GET /projects
- Run frontend: `cd frontend && npm install && npm run dev` (requires NEXT_PUBLIC_API_URL in .env.local)
Next: Phase 4 — Admin + rebuild flow (upload page, rebuild button, status panel)
### Session 4 — 2026-03-23
Completed: Phase 4 — Admin + rebuild flow.
- backend/app/api/admin.py — GET /admin/status: upload dir exists/count/filenames, Chroma index exists, profile+site_content exists, ISO last-modified timestamps
- backend/main.py — registered admin router
- frontend/lib/types.ts — added DocType, UploadResponse, IngestResponse, GenerateResponse, AdminStatus
- frontend/lib/api.ts — added getAdminStatus(), uploadFile() (FormData), rebuildIndex(), generateProfile()
- frontend/components/Sidebar.tsx — added Admin nav item (admin_panel_settings icon)
- frontend/app/admin/page.tsx — three sections: System Status (indicator dots, file list, timestamps, refresh), File Upload (drop zone, doc_type select, project_name input, result cards), Operations (Rebuild Index + Regenerate Profile buttons with loading state + inline results, auto-refresh status on success)
Next: Phase 5 — Evaluation layer (live scoring, batch test set, diagnostics page)
### Session 5 — 2026-03-23
Completed: Chroma stale-data bug fix.
- backend/app/services/embedding.py — added clear_collection(): calls vectorstore.delete_collection() then resets _vectorstore singleton to None so next get_vectorstore() creates a fresh collection
- backend/app/api/ingest.py — calls clear_collection() once before the file loop in POST /ingest/rebuild, ensuring stale chunks (e.g. Jane Doe sample resume) are wiped before reindexing current uploads
Next: Phase 5 — Evaluation layer (live scoring, batch test set, diagnostics page)
### Session 6 — 2026-03-23
Completed: Phase 5 — Evaluation layer.
- backend/app/services/evaluation.py — gpt-4o-mini LLM-as-judge: evaluate_answer(query, answer, chunks) → EvaluationScores; structured JSON output via response_format; safe defaults on failure
- backend/app/workflows/eval_graph.py — LangGraph eval agent (EvalState TypedDict, single judge_node, run_evaluation() public entry point)
- backend/app/workflows/chat_graph.py — removed _PLACEHOLDER_SCORES, added evaluate_node wired after generate_node (retrieve → generate → evaluate → END)
- backend/app/evals/scoring.py — batch runner: EvalQuestionResult + EvalRunResult Pydantic models, run_batch_eval() loads recruiter_questions.json, calls run_chat() per question, checks must_mention keywords, persists to backend/data/eval_results.json
- backend/app/api/eval.py — POST /eval/run + GET /eval/results (404 if not yet run)
- backend/main.py — registered eval router
- frontend/lib/types.ts — added EvalQuestionResult, EvalRunResult interfaces
- frontend/lib/api.ts — added runEval() (POST /eval/run), getEvalResults() (GET /eval/results)
- frontend/app/diagnostics/page.tsx — full diagnostics page: MetricBar + PassBadge helpers, aggregate metrics panel, run controls panel, per-question results table with line-clamp explanations
MVP complete — all 5 phases done.

### Session 7 — 2026-10-28
Completed: DealLens interactive case-study redesign at `/projects/deallens`.
- Audited available skills, plugins, animation tooling, browser automation, and screenshot assets; reused Next.js, Tailwind, Framer Motion, and Lucide without adding repository dependencies.
- Replaced the legacy fixed dark/gold scroller with a normal document page using the current Slate/teal theme, route metadata, and a recruiter-facing hero.
- Added a native animated CIM-to-Drive drop, six scroll-linked journey scenes, replay controls, independent three-Zap architecture exploration, and an accessible seven-table relationship explorer.
- Repaired all 14 gallery paths, added authentic Airtable/Slack surface selectors, category filters, and an accessible full-resolution lightbox.
- Verified workflow order and schema against `chase-sinclair/DealLens` README and CODEX: risk creation follows memo write-back; Zaps 2/3 have independent view triggers; Memo Link is a Deals field; Review Notes remains outside the seven populated MVP tables.
- Added reduced-motion/completed-state fallbacks, background-tab animation cancellation, keyboard/touch interactions, mobile intake layout, and inline scenes for short viewports.
- Validation: clean production build and TypeScript passed; 59 Playwright checks passed across 320–1536px widths, native browser inspection, Chrome/Edge checks, zero axe WCAG A/AA findings in tested page/modal/mobile states, all 14 images served, no application runtime errors. Idle animation sample recorded zero callbacks over 1.5 seconds; no-JavaScript narrative fallback verified.
- New implementation lives in `frontend/components/deallens/` and `frontend/lib/deallens-data.ts`. Original reference images remain on disk. QA scripts/screenshots/tooling are outside the repository.
Next: optional authentic Google Docs IC memo screenshot (currently represented by a labeled illustration); optional Safari/Firefox and physical-device checks; deployment when requested. Changes are local and not deployed.

### Session 8 — 2026-10-29 (second pass, in progress)
- Read complete approved second-pass contract; centralized exact copy and synthetic company canon.
- Rebuilt the twelve-section story and six native scroll-triggered scenes; stronger laptop sticky layout, three-automation convergence, genuine screenshot theaters, approved reflection.
- Located higher-quality real PNG assets locally. Independently confirmed erroneous memo EBITDA/date; memo proof withheld. No live automation modified.
- User authorized milestone commits and IMPLEMENTATION_PROGRESS.md for interruption recovery. TypeScript passes; browser QA next. See progress file for current status and resume steps.

Session8 completion:
- Complete approved12-section second pass, six sticky scroll-triggered scenes and native inline fallback;44 approved narrative/disclosure paragraphs verified. Real PNG workspace/proof theaters and keyboard-accessible full-size viewer.
- Canonical synthetic comparisons85/70/45 verified from captured dashboard; FY2025 values matched source. Added correct Slack→memo→risks ordering and existing-score threshold explanation.
- Production build/TypeScript passed; isolated Next Core Web Vitals lint0 errors/warnings (repo lint remains unconfigured).94/94 production browser checks passed, axe0 findings in desktop/mobile/modal states, Edge smoke passed, idle0 RAF/1.5s, background/reduced-motion/no-JS fallbacks verified.
- Independently confirmed Google Docs memo bad EBITDA/date. Original memo proof withheld; canonical rerun/refresh and completeness synchronization remain external tasks. No live workflows edited, no deployment/push.
- User-authorized commits10afb0f,deb487c plus final validation checkpoint. Full progress/acceptance/resume notes in IMPLEMENTATION_PROGRESS.md. Local production preview port3000; screenshots/scripts outside repo under .codex/visualizations/deallens-second-pass.

### Session 9 — 2026-10-30 (third pass complete)
- Implemented the approved targeted third-pass handoff: cohesive hero, prominent Problem/icons, end-of-stage navigation, meaningful Source/Run panels, Slack/Docs/risk delivery, typed representative company questions and clear existing recommendations, explicit Airtable narrative and diagram, redundant proof-strip removal.
- Preserved Stage02/03 source, approved copy except authorized Stage04 sentence, route/Reflection, shared theme and authentic evidence pixels. No new dependencies.
- Fixed parent background handler resetting scene selections; scene-level motion still settles safely. Adjusted short-desktop sticky threshold to1280×800 after rendering1200×800; complete inline fallback retained for short laptops.
- Final production build/TypeScript passed; isolated Next lint0 errors/warnings (native repo lint unconfigured).190 Chrome checks across regression/third-pass/background/layout suites passed; axe0 tested desktop/mobile/modal; Edge, reduced motion, no-JS narrative and emulated touch verified. QA evidence outside repo in .codex/visualizations/deallens-third-pass.
- External bad memo EBITDA/date still gated; no live automation changes, push or deployment. IMPLEMENTATION_PROGRESS.md records acceptance, limitations and commit checkpoint. Local production preview port3000.

### DealLens knowledge-base update — 2026-11-18
- Filled all 13 sections of `backend/uploads/deallens.md` from the prior context file, the DealLens repository, and the current portfolio case study. Distinguished synthetic results, illustrative walkthrough elements, and unresolved memo and capture issues.
- Verified exact front matter, zero HTML comments, and nine chunks with DealLens metadata using the portfolio ingestion code. The updated file is ready for owner review before rebuilding the index.
- Applied the review findings on supplied screening recommendations, preset time estimates, self-clearing Airtable views, scoring thresholds, financial formats, and the unpopulated Review Notes table. Rechecked exact front matter and all 13 sections. The revised file parses into 10 chunks. The index has not been rebuilt.
- Added the supplied design decisions and trade-offs section. Cross-checked deal statuses, score comparisons, and the captured 45-minute intake and 25-minute diligence estimates against the prototype evidence. Ingestion validation passed for 14 sections and 17 chunks with the original front matter and no HTML comments. The index has not been rebuilt.

### Microsoft Foundry lab research — 2026-11-24
- Verified the Document Intelligence F0 allowance and recommended a standalone DealLens lab that extracts and validates financial fields from synthetic CIM PDFs. Next step for the lab is provisioning an F0 resource and testing the Layout model in Document Intelligence Studio.

### Portfolio landing page discussion — 2026-11-25

- Reviewed Lucas Lima’s portfolio alongside the current home, Projects, and Ask About Chase pages. Proposed visible top navigation, a smaller personal introduction paired with a DealLens preview, and a first scroll into the existing chat experience.
- The layout is a proposal for review. The next design decision is which introduction and project to feature together.

### AI Evaluation Lab portfolio selection

- Commit `9fc4bd6` on `feat/ai-evaluation-lab-page` features Experiments 004, 005, and 006 under their original numbers. The Projects card and Lab page feature 005 first. Portfolio copy and examples use these three studies.
- The production build and targeted ESLint passed. Browser checks verified the Projects link, carousel, scorecards, and case-study destinations. The three-digit labels fit at 427 and 1440 px. The build reported lint warnings in unrelated files.
- Preview at `http://127.0.0.1:3100/projects/ai-evaluation-lab`. The commit is local. Source routing remains an offline pilot in the research repository and is excluded from the portfolio page while in progress.
