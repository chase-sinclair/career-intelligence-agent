# Career Intelligence Agent — Project Memory

## Product Vision
The current priority is Chase's public recruiter-facing profile (landing page, Architect Profile, Career Knowledge Base, Projects). Longer term, this becomes a self-serve platform where any user uploads career artifacts and the app builds their profile, knowledge base, project highlights, and private job-matching workflows. Job-search and job-agent pages should eventually be private/user-only, not part of the public recruiter path.

## Project Overview
A recruiter-facing AI Career Intelligence App. Recruiters can ask questions about Chase Sinclair's background, skills, and projects. Answers are grounded in a RAG pipeline built from a resume and career artifacts. Single-user MVP designed to demonstrate RAG, agentic workflow design, orchestration, and LLM output evaluation.

## Tech Stack
- Frontend: Next.js (App Router), TypeScript, Tailwind CSS
- Backend: Python 3.10+, FastAPI, Uvicorn, Pydantic
- Orchestration: LangGraph 0.2.28
- LLM Provider: OpenAI (GPT-4o for generation, text-embedding-3-small for embeddings, gpt-4o-mini for evaluation)
- Vector DB: Chroma
- Schemas/Settings: Pydantic Settings (env-based config)
- Storage: Local file storage + JSON (dev), upgradeable to Supabase/Postgres

## Repo Structure
career-intelligence-agent/
  frontend/         → Next.js app (App Router, TS, Tailwind)
  backend/          → FastAPI app
    app/
      api/          → Route handlers
      core/         → Config, logging, shared utilities
      services/     → ingestion, retrieval, generation, evaluation, job services
      workflows/    → LangGraph graphs (ingestion, profile, chat, eval)
      models/       → Pydantic schemas
      evals/        → Test sets and scoring logic
    data/           → Runtime JSON files + Chroma (gitignored)
    seed/           → Default public profile assets (committed)
    uploads/        → Uploaded resumes and docs (always gitignored)
    scripts/        → refresh_public_profile.py
  docs/             → Architecture notes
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
GET/PUT /job-preferences    → Read/write job preferences
GET  /jobs/top-fit          → Ranked job list with fit scores
GET/PUT /job-sources        → Manage tracked ATS job sources
GET  /job-source-packs      → Discovery pack presets
POST /job-source-packs/{id}/apply → Apply a source pack
POST /jobs/refresh          → Fetch live jobs from enabled sources
GET  /jobs/shortlist        → Current shortlist state
PUT  /jobs/{id}/shortlist   → Update shortlist status

## Core Data Files
- backend/data/candidate_profile.json — Canonical structured profile
- backend/data/site_content.json — UI-ready copy (hero, about, project cards)
- backend/seed/ — Default public profile assets auto-loaded on startup if data/ is missing
- backend/uploads/ — Raw uploaded files

## Frontend Pages (Current)
The whole public site uses the **Warm Paper** design (merged in PR #8, December 2026). See
"Warm Paper Design System" below. Navigation is one global `TopPillNav`; there is no sidebar.

Public recruiter-facing routes (in the top pill nav):
- /                       → Overview + Ask About Chase: a two-section scroll-snap deck
                            (`components/home/HomeDeck.tsx`), `#overview` above `#ask`
- /knowledge-base         → The same `AskAboutChase` component on its own route, kept for bookmarks
                            and `?q=` links (`app/knowledge-base/KnowledgeBaseClient.tsx`)
- /about                  → Profile: editorial resume view (`components/profile/`, data in `lib/profile-data.ts`)
- /projects               → Filterable split index with a sticky dossier (see "Project Index System")
- /projects/[slug]        → Catch-all for slugs with no standalone page; redirects to /projects?open=<slug>
- /projects/deallens      → DealLens case study (own implementation, not the shared chrome)
- /projects/kb-agent      → Case study on the shared chrome, rebuilt in PR #6 (sections 01–06, reflection, closing CTA)
- /projects/ai-evaluation-lab         → Case study on the shared chrome: a scorecard of three experiments
- /projects/ai-venture-architect      → Case study on the shared chrome (preliminary, placeholder hero)
- /projects/peai-chat-assistant       → Standalone case study (8 sections, per-section graphics, expandable citations)
- /projects/peai-book-ml-model-matrix → Standalone case study (7 sections, one sticky AbilityGrid in 3 modes)
- /projects/modelpilot               → Standalone case study (7 sections, own implementation; see "ModelPilot")
- /projects/ai-dispatcher            → Standalone case study (9 sections, own implementation; see "AI Dispatcher")
- /how-it-works           → How It Works (theme-only Warm Paper pass; content redesign deferred)

`?q=<question>` on `/`, `/#ask` or `/knowledge-base` prefills the Ask composer and focuses it.
It never sends on its own. Case studies and project dossiers link into it.

Hidden routes (functional, not in nav, still reachable by URL; see Phase 16):
- /diagnostics            → Answer Quality Check (session-based eval, reads sessionStorage
                            `career-architect-answer-quality-session`)
- /job-preferences        → Job preferences editor
- /top-fit-jobs           → Ranked jobs with fit scoring and shortlist
- /admin                  → Demo Lab (upload, rebuild, regenerate)

## Warm Paper Design System
Built from the approved handoff in `docs/redesign-handoff/` (`DESIGN_SYSTEM.md`,
`IMPLEMENTATION_NOTES.md`, per-page specs and HTML prototypes). Read those before restyling a page.
- **Tokens** (`app/globals.css`): paper `--paper` `#f4f4f2`, ink `--ink` `#121211`, translucent
  white panels `--panel` / `--panel-2` / `--panel-3`, `--panel-solid` `#ffffff`. The legacy names
  the older pages use (`--bg`, `--ink-rgb`, `--accent`, `--accent-ink`, `--accent-rgb`) are aliased
  onto the new palette, so pages that were never restyled stay legible. `--accent` is now ink, so
  text on an accent fill is still `var(--accent-ink)`.
- **Type**: `--font-sans` is General Sans (loaded from Fontshare in `app/layout.tsx`, with Inter
  as fallback); `--font-mono` is Geist Mono (`geist` package). Use `var(--font-mono)` in page CSS,
  never a `'JetBrains Mono'` literal.
- **Nav**: `components/TopPillNav.tsx`, rendered once in the root layout. On `/` it highlights
  Overview or Ask from scroll position; elsewhere "Ask About Chase" goes to `/#ask`.
- **Ask**: `components/AskAboutChase.tsx`, with `components/ask/` (`AnswerMarkdown`,
  `QualityDrawer`, `ask-data.ts`). Answers render as safe Markdown with clickable `[n]` citations.
- `ConstellationCanvas` is shared by the home deck, `/knowledge-base`, `/about` and `/projects`.
- No longer imported anywhere since the redesign, kept but dead: `FeaturedProject`, `ProjectCard`,
  `GlassCard`, `AnimatedReveal`. Delete them in a cleanup pass rather than reviving them.

## Project Index System
`app/projects/page.tsx` owns routing and the overlay; the index itself is
`components/projects/ProjectsIndex.tsx`. The left column lists every project; the right column is
a sticky dossier for the active one (hover, focus or ↑/↓ changes it, a click opens the page). At
1020px and below the dossier opens inline under the tapped row.

Data: `lib/projects-data.ts` holds only what the index needs (order, tier, filter group, status,
row copy, pipeline `nodes` or `proof` line, CTA label, Ask prompt, source link). Summaries fall
back to, and stats and featured stacks always come from, `PROJECT_DETAILS` in
`lib/project-details.ts`, which stays the content source of record. Preview images are mapped per
slug in `components/projects/visuals.tsx`: two real captures (DealLens, PEAI Chat), a plate drawn
from real data for the Lab, a terminal-style SVG plate for ModelPilot, and illustrative SVG plates
for the rest (the AI Dispatcher's shows a draft waiting in the Telegram bot).

Order and tiers:
- Featured: 01 KB Agent, 02 DealLens, 03 AI Evaluation Lab
- Selected: 04 The AI Dispatcher, 05 ModelPilot, 06 PEAI Chat Assistant,
  07 AI Venture Architect, 08 ML Model Matrix (PEAI Book)

Filters: All, Featured, Agents & RAG, Full-Stack & Auto, Evaluation, Published.

Rows open the deep-dive overlay (`ProjectDeepDive`) **unless** their slug is in
`STANDALONE_ROUTES` at the top of `projects/page.tsx`; those route to `/projects/<slug>`. A
hand-written `?open=<slug>` for a standalone slug also redirects to the real page. All **eight**
slugs are in the set, so the overlay has no live path into it; it is kept as the fallback for a
project added before its page exists.

**Retired projects (2026-12-07, owner decision):** OSS Dependency Risk Agent, Career Radar and
RentalShield NYC were discontinued and removed everywhere: pages, index rows, `PROJECT_DETAILS`,
plates, seed profile, knowledge-base docs and the Chroma index. Do not re-add or reference them.
Their old URLs fall through to `[slug]` and land on the index. Their source docs were moved to
`backend/uploads/_discontinued/` (ingestion skips subfolders), and git history still has the code.

**Route precedence:** a static segment beats the dynamic `[slug]` catch-all in the App Router,
so standalone pages are authoritative automatically. `[slug]/page.tsx` needs no change when
adding one.

## DealLens Product Demo Page
`frontend/app/projects/deallens/page.tsx` is a server component with its own implementation (not
the shared chrome). It is a normal scrolling page now, not the fixed full-screen overlay the
Session 15 version was; it was rebuilt in the October 2026 second and third passes (see
`IMPLEMENTATION_PROGRESS.md` and `AGENTS.md`).
- Sections, in order: `DealLensHero`, `DealLensJourney` (animated scenes, motion in
  `useSceneMotion.ts`), `DealDataModel`, `ProjectEvidence`, then a reflection section and CTA.
  All in `components/deallens/`, with shared primitives in `Primitives.tsx`.
- Copy lives in `lib/deallens-copy.ts`; facts and the repo link in `lib/deallens-data.ts`.
- Images live in `frontend/public/images/deallens/` (section images, `gallery/`, `proof/`).
- A Warm Paper redesign of this page exists only as an HTML prototype on the local branch
  `feat/deallens-page-redesign`.

## ModelPilot Case Study Page
`app/projects/modelpilot/page.tsx` renders `components/modelpilot/ModelPilotPage.tsx`, with one
component per section and all copy and evaluation data in `lib/modelpilot-data.ts`. Built from
`docs/redesign-handoff/pages/05-modelpilot.md` and `prototypes/05-modelpilot.html` (the two
`modelpilot-draft*.html` files are history and were never committed). It is Warm Paper native
but not on the shared chrome: its stylesheet is the `MODELPILOT_CSS` constant, scoped under
`.modelpilot`.
- Sections: hero, the opportunity, agent skills (five-command terminal demo), architecture,
  comparative evaluation, V1 validation, and a collapsed evaluation deep dive. A link to
  `#evaluation-deep-dive` opens the deep dive.
- Its slate-blue accent and dark terminal surfaces are `--mp-*` tokens in `app/globals.css`, a
  deliberate exception to "no new color literals". Only this page and its `/projects` row use them.
- **Claim discipline, from the spec:** the four-case comparative study and the Final Personal V1
  acceptance counts are separate evidence pools; never put numbers from both in one stat. On the
  page, means and percentage reductions are computed from the four-case dataset (`meanSeconds`,
  `reductionPct`); the `/projects` stats in `project-details.ts` are typed in, so keep them in
  step if the data changes. Never claim token, compute or cost savings; they were not measured.
- Source links point at the public `chase-sinclair/ModelPilot` repo; evidence links are pinned to
  specific commits.

## AI Dispatcher Case Study Page
`app/projects/ai-dispatcher/page.tsx` renders `components/ai-dispatcher/AiDispatcherPage.tsx`,
one component per section, all copy in `lib/ai-dispatcher-data.ts`. Built from
`docs/redesign-handoff/pages/06-ai-dispatcher.md` and `prototypes/06-ai-dispatcher.html` on the
ModelPilot pattern: Warm Paper native, not on the shared chrome, stylesheet in the
`AI_DISPATCHER_CSS` constant scoped under `.ai-dispatcher`.
- Sections: hero with an animated Telegram demo (7 scenes, play/pause/step/replay), overview,
  four weekly formats (carousel of illustrative X posts), how it works (5-step walkthrough),
  model evaluation, trade-offs and cost, lessons, technical details (four `<details>`
  accordions) and the closing CTA. The X account is live and the product is a **live pilot**.
- Its prose color and the dark X post card are `--ad-*` tokens in `app/globals.css`, the same
  kind of exception as `--mp-*`. Only this page uses them.
- Behaviour that is easy to break: reveal styles apply only under `.ai-dispatcher.js`, which the
  root adds after hydration, so the server HTML is whole. The four X cards share one grid cell so
  the tallest sets the height; inactive ones are `visibility: hidden` and `inert`. Every motion
  effect plays once and is skipped under reduced motion.
- **Claim discipline, from the spec (§6):** keep "Illustrative output", "Illustrative edition",
  "Approve (Dry Run)", "No live X post created" and the Measured / Projected / Editorial
  judgment tags. Never imply live automatic publishing (editions are approved in Telegram and
  posted by hand; Chase also posts outside the bot, so say "every edition", never "every post")
  or that the Grok-only AI Rumors architecture or the scheduler is active. The model evaluation
  had **three AI judges** (ChatGPT, Claude, Gemini; Chase awarded no points), 3/2/1 ranking
  points over 12 ballots (36 possible), and was anonymized but **not fully blind**: never call
  it blind. This corrects the spec, which said four judges and "Blind". Never merge a projected and a
  measured number in one stat. Model names stay as written (Claude Opus 5.5, Claude Sonnet 5.5,
  Gemini Flash, xAI Grok).
- Source link: the public `chase-sinclair/ai-dispatcher` repo; follow link `x.com/TheAIDispatcher`.

## PEAI Standalone Case Study Pages
Both follow the DealLens routing precedent. They predate Warm Paper and were restyled only
through the shared tokens and `--font-mono`. Server component exporting `metadata`, rendering
one client component. Page shell is a page-root `div` wrapping `<main>`, with an inner `px-6 md:px-10 pb-24 pt-24 mx-auto w-full max-w-[1280px]`. CSS is scoped
`<style jsx global>` under a page-root class (`.peai-chat`, `.peai-book`), so nothing leaks
to other routes.

**PEAI Chat Assistant** — `app/projects/peai-chat-assistant/page.tsx` +
`components/peai-chat/PeaiChatPage.tsx`, data in `lib/peai-chat-data.ts`.
Eight sections, each owning its own graphic. **No sticky mechanic by design** — do not add one.
The only dark element is the hero screenshot (`public/peai-chat/homepage-chat.png`), a real
product capture. Citation strings and metadata field names in the data file are verbatim
product output and must not be reworded.
**Do not name the generation model anywhere** — it is claimed three ways across sources and
is unresolved.

**PEAI Book, ML Model Matrix** — `app/projects/peai-book-ml-model-matrix/page.tsx` +
`components/peai-book/PeaiBookPage.tsx` and `AbilityGrid.tsx`, data in `lib/peai-book-data.ts`.
Seven sections. One `<AbilityGrid>` instance carries §4–6 in three modes (`intro` / `explore` /
`worked`); it is never unmounted between modes, so cells re-light in place.
Assets in `public/peai/` (cover + two page scans; the p8 periodic table is reference only and
is not shipped).

Three things on this page are easy to break:
- **Mode ownership is measured per frame**, not from IntersectionObserver. Each narrative
  section extends 42vh past its text, so several boxes intersect at once and the last in
  document order would win. Distance from an anchor line to each section's inner `.owns` block
  picks one winner.
- **`.chapter` must become `display: block` under 1000px.** A sticky grid item's containing
  block is its own grid row, which gives it no travel. `.gridcol` is first in source order and
  placed with explicit `grid-column` / `grid-row` on desktop, because `order` does nothing once
  the container is a block.
- **The compact `@media (max-width: 1000px)` block must stay LAST in the stylesheet.** At equal
  specificity the later rule wins, so mid-sheet it silently fails to override the rules defined
  below it while appearing to work.

Facts fixed on this page, do not regress: role is **authored the matrix + peer reviewer**
(never author, co-author, or chapter), year is **2026**, and the matrix strings are verbatim
from the book (no RNNs, ARIMA, GPT or few-shot). The author-is-Chase's-father line appears
**exactly once**, inside §2 "The background".

## Standalone Case Study Pages (the shared family)
Three pages share one chrome: KB Agent, AI Evaluation Lab and AI Venture Architect. DealLens,
ModelPilot, the AI Dispatcher and the two PEAI pages keep their own
self-contained implementations. **Do not migrate them** without being asked; they were signed
off as they are.

`components/case-study/chrome.tsx` holds the whole system:
- **Shell**: `CaseStudyShell` (the measured content column, back link, stylesheet). Since the
  redesign it renders no nav of its own and takes no `subtitle` prop; the global `TopPillNav`
  covers every page.
- **Atoms**: `Figure`, `Chips`, `HeroPlaceholder`, `TwoUp`, `ContrastPair`, `ProblemFixCards`,
  `PipelineList`, `CapabilityPicker`, `CloseStrip`, `Glyph`.
- **Hooks**: `useOnceInView`, `useTimeline`, `reveal`.
- **Stylesheet**: one `CASE_STUDY_CSS` constant, every rule prefixed `.case-study`.

Two things here differ from the older pages on purpose:
- The sheet is emitted through a **plain `<style>` tag**, not `<style jsx global>`. It is
  composed at runtime from a module constant plus each page's `extraCss`, and styled-jsx is
  built around statically analyzable template literals. Scoping is unchanged.
- The scope class is shared (`.case-study`) rather than per page. It is only ever applied by
  pages in this family, so it still cannot reach any other route. Verified: the three older
  pages render with no `.case-study` element present.

Each page keeps **one bespoke figure** in its own `extraCss`, scoped under its own page class
(`.kb-agent`, `.evallab`, `.venture`). KB Agent and the Lab
have since outgrown that: KB Agent is six section modules plus a reflection and the shared
`ProjectClosing` CTA (`components/case-study/ProjectClosing.tsx`), and the Lab is an expandable
scorecard with all copy in `lib/eval-lab-data.ts`.

AI Venture Architect, the one preliminary page left, follows an eight-section arc: hero, what I built, the problem, the foundation,
the system, the hard part, in practice, close. **No sticky mechanic**, following
the PEAI Chat precedent rather than the Book's.

**Its content is preliminary and no visuals are finalized.** That is a blocker on any public
deploy; see "Current Phase". Every fact is carried over from its entry in
`lib/project-details.ts`; nothing is invented. The hero uses `HeroPlaceholder`, a CSS frame
rather than `next/image`, and every figure is drawn in CSS, so it ships with **zero image
assets** and holds its aspect ratios for later captures.

Open items, deliberately not resolved:
- `project-details.ts` names all six KB Agent workflows (ask, agent, score, gaps, draft,
  compare). The pre-rebuild KB Agent page showed a different six; check the rebuilt page against
  that list before calling it reconciled.

## LangGraph Workflows (4 agents)
1. Ingestion Agent — file intake → text extraction (+ YAML front matter parsing for .md) → chunking → embedding → indexing
2. Profile Synthesis Agent — build candidate_profile.json and site_content.json from source materials
3. Recruiter Q&A Agent — query rewrite (if history) → retrieve (k=12) → evidence gate → generate grounded answer (with conversation history) → cite sources → evaluate answer
4. Evaluation Agent — LLM-as-judge using gpt-4o-mini: groundedness + completeness + unsupported claim flag

## Build Phases
- [x] Phase 0: Scaffolding + CLAUDE.md setup
- [x] Phase 1: Backend core (upload, parse, chunk, embed, Chroma index, /chat endpoint)
- [x] Phase 2: Structured profile (profile generation, candidate_profile.json, site_content.json)
- [x] Phase 3: Frontend shell (Home, About, Projects, chat integration)
- [x] Phase 4: Admin + rebuild flow (upload page, rebuild button, status)
- [x] Phase 5: Evaluation layer (live scoring, batch test set, diagnostics page)
- [x] Phase 6–10: IA rework, persistent public profile, Demo Lab, session-based eval, job agent, project deep dives
- [x] Phase 11: Knowledge base population, RAG hardening, conversation history
- [x] Phase 12: Product identity pivot — public nav trimmed; job/admin pages hidden; "How It Works" added; landing page rebuilt
- [x] Phase 13: Project cards overhaul — deep-dive overlay system (all 6 projects), DealLens card, sidebar flicker fix. The 3D tilt and bgImage support added here were both removed later; see Phase 17
- [x] Phase 14: DealLens product demo page — dedicated /projects/deallens with 8 story sections, interactive hotspots, scroll progress, gallery
- [x] Phase 15: PEAI standalone case study pages (Chat + Book), shared typography atoms
- [ ] Phase 16: Public/private route separation (gate /admin, /top-fit-jobs, /job-preferences).
      WIP on the unpushed local branch `feat/phase-16-route-gating` (one commit, based on the
      pre-redesign main, so expect to rebase it)
- [x] Phase 17: /projects two-tier redesign (superseded by Warm Paper's split index)
- [x] Phase 18: Warm Paper redesign of the whole public site, plus the AI Evaluation Lab and
      ModelPilot case studies (PRs #7, #8 and #9, merged 2026-12-07)

## Current Phase
As of 2026-12-07, main has the Warm Paper redesign and seven project pages (eight once the AI Dispatcher PR merges). Nothing is
deployed: there is no Vercel or Netlify project, no host config and no deployment checks on PRs.

**Deploy blockers. Do not wire up a public host until all three are done:**
1. **Route gating (Phase 16).** `/admin`, `/top-fit-jobs` and `/job-preferences` are hidden from
   nav but reachable by URL, and `/admin` can trigger a paid ingestion run.
2. **The AI Venture Architect case study** is the last preliminary page and shows a
   `HeroPlaceholder` frame where a screenshot belongs. Either finish its content pass or pull its
   slug out of `STANDALONE_ROUTES` so the row falls back to `ProjectDeepDive`.
3. **Mobile nav.** At 390px the `TopPillNav` wraps to two rows and crowds the case-study back link.

Work in flight outside main:
- **DealLens redesign**: one HTML prototype on the local branch `feat/deallens-page-redesign`.
- **Knowledge-base context docs** (`backend/uploads/*.md`, gitignored, so they exist only on
  disk): being rewritten to the KB Agent template, then one owner-approved rebuild. See the
  `kb-rebuild-pending` memory. ModelPilot and the AI Dispatcher docs are written but not yet
  ingested, so the assistant will mostly decline questions about them until the rebuild. Two `anthropic-certificates.md`
  chunks in the index still carry the old RentalShield wording; the source is fixed, and they
  clear when that doc is re-embedded.

## Run Commands
Backend (run from backend/ dir, port 8765):
```powershell
cd C:\Users\chase\Documents\career-intelligence-agent\backend
..\.venv\Scripts\python -m uvicorn main:app --reload --host 127.0.0.1 --port 8765
```

Frontend:
```powershell
cd C:\Users\chase\Documents\career-intelligence-agent\frontend
npm run dev
```

Frontend .env.local must have:
```
NEXT_PUBLIC_API_URL=http://127.0.0.1:8765
```

Backend venv uses Python 3.11.9 (not 3.13 — no pre-built numpy wheels exist for 3.13). Venv path: `C:\Users\chase\Documents\career-intelligence-agent\.venv`.

## Important Conventions
- All secrets in environment variables via Pydantic Settings (never hardcoded)
- Admin routes must be restricted (not public)
- Raw private docs must not be committed if repo is public
- backend/data/*.json must be gitignored if repo is public (contains resume content)
- Pydantic models for all request/response schemas
- FastAPI lifespan events for startup/shutdown
- Keep chunk metadata rich: doc_id, doc_type, chunk_id, section, project_name, source_filename
- Chroma is the vector DB for MVP; Pinecone upgrade not planned for v1
- OpenAI is the sole LLM provider for v1 — do not abstract for multi-provider until v2
- Pin LangGraph at 0.2.28 — do not upgrade without explicit instruction
- The fixed `TopPillNav` floats over every page: content needs top padding to clear it. The
  shared case-study shell uses `pt-24`; the index and profile pages set their own in scoped CSS
- `ProjectDeepDive`, the only full-screen overlay left, uses position: fixed, inset: 0, z-index: 60
- `Eyebrow`, `Heading2` and `Divider` live in `frontend/components/shared/typography.tsx` and are
  imported by how-it-works and both PEAI case study pages. Import them, never redefine them
- Long-form editorial pages scope their CSS with `<style jsx global>` under a page-root class
  rather than adding to globals.css, so one page's rules cannot reach another route
- No new color literals on editorial pages — use the existing tokens (`--ink`, `--ink-rgb`,
  `--paper`, `--accent`, `--accent-ink`, `--accent-rgb`, `--panel`, `--panel-2`, `--panel-3`,
  `--panel-solid`)
- `--accent` is dark: text on an accent fill must be `var(--accent-ink)`, not ink
- Scroll reveals are one shot. `useInView` never resets; for staged sequences use an observer
  that disconnects after firing. Nothing should replay on scroll back
- No em dashes in page prose. Exempt: verbatim product strings, matrix data, and project
  titles like "PEAI Book — ML Model Matrix", which is the site-wide title convention

## Ingestion Conventions
- All source documents in uploads/ must be .md, .pdf, .txt, or .text
- Markdown files should include a YAML front matter block at the top with: doc_type, doc_id, project_name (if applicable), source_filename
- Front matter values override the caller-supplied defaults (from .meta.json or extension fallback)
- Valid doc_type values: resume, project_doc, bio_notes, case_study
- Front matter is stripped before chunking — it never appears in chunk text
- Retrieval k is set to 12 — do not lower without testing for retrieval regressions

## Evidence Gate (Pre-Generation Check)
The chat pipeline runs an evidence sufficiency check after retrieval, before generation. A gpt-4o-mini judge reads the retrieved chunks and scores them on relevance, coverage, and source quality. If `should_answer=False`, the pipeline skips generation entirely and returns a standard "insufficient evidence" message — no fabricated answer, no post-generation evaluation. The gate fails open on error (defaults to `should_answer=True`) so a broken LLM call never silently blocks legitimate answers.

- Pydantic model: `EvidenceSufficiency` (relevance, coverage, source_quality, conflict_flag, should_answer, explanation)
- Service function: `evaluate_evidence()` in `services/evaluation.py`
- Graph node: `evidence_gate_node` in `chat_graph.py`, wired between retrieve and generate using a conditional edge
- `ChatResponse` includes `evidence_sufficiency` alongside `scores`
- Frontend right panel shows Evidence Check scores (pre-generation) above Answer Quality scores (post-generation)
- Diagnostics page shows gate block rate, avg relevance/coverage, and per-entry gate status

## Conversation History
- The /chat endpoint accepts `conversation_history: list[{role, content}]` in the request body
- On follow-up turns, `rewrite_query()` uses gpt-4o-mini to resolve pronouns/references into a standalone retrieval query
- The last 3 exchanges (6 messages) of history are injected into the generation LLM call as prior context
- The frontend sends full session history on every request (knowledge-base/page.tsx)

## OpenAI Model Assignments
- Generation (chat answers): gpt-4o
- Query rewriting (follow-up resolution): gpt-4o-mini
- Embeddings: text-embedding-3-small
- Evaluation (LLM-as-judge): gpt-4o-mini

## Session Notes

### Sessions 1–12 Summary (2026-03-23 → 2026-04-28)
Full backend and frontend built: ingestion pipeline, Chroma RAG, LangGraph workflows, evaluation layer, structured profile synthesis, landing page rebuild (ConstellationCanvas), knowledge base population (16 career docs), RAG hardening (k=12, evidence gate, conversation history), product identity pivot (recruiter-only nav, How It Works page).

### Session 13 — 2026-04-28
Completed: Knowledge base population, RAG pipeline hardening, conversation history.
- Ingestion pipeline updated to parse YAML front matter from .md files
- 16 career data markdown files ingested across 4 categories
- Retrieval k raised from 5 → 12; generation and judge prompts hardened
- `rewrite_query()` added to resolve follow-up pronouns before retrieval
- Conversation history injected into generation (last 3 exchanges)

### Session 14 — 2026-05-03
Completed: Project cards overhaul, deep-dive overlay system, DealLens card, sidebar fix.
- `ProjectCard.tsx` rebuilt with 3D tilt/parallax on hover, `bgImage` prop for background images
  (both since removed: the tilt was simplified to a plain hover lift in a later session, and
  `bgImage` was deleted in the Phase 17 /projects redesign. Do not expect either in the code)
- `ProjectDeepDive.tsx` created — overlay slides up over the project grid, animated reveal, prev/next navigation, all 6 projects populated in `lib/project-details.ts`
- DealLens added as project card #05 (PEAI Book moved to #06)
- `AI Automation` filter added to projects page
- Sidebar flicker fix: `wrapperWide` state outlives `isExpanded` by 250ms, eliminating hover jitter during close animation
- `frontend/app/projects/[slug]/page.tsx` created — redirects to `/projects?open=<slug>`

### Session 15 — 2026-05-03/04
Completed: Background images wired to project cards, DealLens product demo page.
- `bgImage` paths added to all 6 project entries in `projects/page.tsx` (mixed .png/.jpg extensions)
- DealLens routing exception: card click calls `router.push('/projects/deallens')` instead of overlay
- `frontend/app/projects/deallens/page.tsx` created — self-contained full-screen product demo:
  - 8 story sections (split + full-width) with useInView scroll animations
  - Sections 3 + 4: interactive pulsing hotspot overlays (13 + 8 hotspots) with hover tooltips
  - Section 7: image annotation pill overlays
  - Section 8: attribution closing strip
  - Section 9: 14-image gallery with thumbnail carousel and prev/next
  - Section 10: GitHub CTA + scroll-to-top
  - Sticky scroll progress bar + sticky back nav

All image assets listed as pending in this session have since been placed and committed.

### Sessions 16–17 — October 2026
Recorded in detail in `IMPLEMENTATION_PROGRESS.md`; summarized here so the phase log is not
misleading. How It Works rebuilt into the chapter/scene layout it has now. DealLens second and
third passes (hero, journey, scenes, evidence, accessibility and layout-boundary work). Eval
coverage added for the two PEAI projects. Two cards added to the projects grid, taking it from
6 to 8: Career Radar and OSS Dependency Risk Agent.

### Session 18 — 2026-11-03/04 (cloud session)
Completed: both PEAI standalone case study pages, built from design handoffs and merged to main.

- `components/shared/typography.tsx` created. `Eyebrow`, `Heading2` and `Divider` lifted out of
  `how-it-works/page.tsx` and imported by all three editorial pages. How It Works' rendered
  output verified byte identical before and after.
- **PEAI Chat Assistant** page (PR #1, merged `b5bd8bd`). Eight sections, per-section graphics,
  no sticky. Card #04 stack corrected to Python and Flask; it had claimed Next.js.
- **PEAI Book, ML Model Matrix** page (PR #2, merged `1889ad1`). Seven sections, one AbilityGrid
  in three modes with measured mode ownership. Card #06 role claim and year corrected.
- `STANDALONE_ROUTES` added to `projects/page.tsx` so standalone slugs bypass the overlay.
  Confirmed the static segment beats `[slug]`, so `[slug]` needed no change.
- Verified with 45 browser checks on the Book page and 23 on the Chat page against production
  builds, plus build and typecheck. (At the time the repo had no ESLint config, so lint was run
  from an isolated install. `frontend/.eslintrc.json` exists now and `npm run lint` works.)
- Design handoffs arrive as zips and extract to `design_handoff_*/`. Both that pattern and
  `*.zip` are gitignored; they hold unpublished book scans and must never be committed.

Next: public/private route separation (Phase 16). Deliberately deferred, not forgotten.

### Session 19 — 2026-11-05 (cloud session)
Completed: the five remaining project cards moved from the ProjectDeepDive overlay onto
standalone case study pages, themed to the two PEAI pages, plus a shared chrome module.

- Analyzed the PEAI Chat and Book pages and pulled the common system out into
  `components/case-study/chrome.tsx`. See the section above for what it holds and the two
  deliberate differences from the older pages.
- Built five pages on it: KB Agent, RentalShield NYC, AI Venture Architect, Career Radar and
  OSS Dependency Risk Agent. KB Agent was built standalone first, then migrated onto the shared
  chrome, which took it from 10.8 kB to 5.7 kB.
- **DealLens, PEAI Chat and PEAI Book were explicitly left alone** at the user's request.
  Confirmed by diff against the session's starting commit: none of their files were touched,
  and none of them renders a `.case-study` element.
- All eight slugs are now in `STANDALONE_ROUTES`. Both routing paths in `projects/page.tsx` are
  generic over the set, so no other change was needed.
- Verified against production builds: typecheck clean, build clean, all five prerender static,
  no console errors, no horizontal overflow at 390 / 520 / 620 / 760 / 860 / 980 / 1060 / 1280 /
  1440 / 1920, and all eight slugs resolve correctly by card click, `?open=<slug>` and direct
  URL.
- Worth knowing for next time: `next start` holds the build it booted with, so a stale server
  will happily serve an old bundle and make a correct change look broken. Kill it and confirm
  the port is free before trusting a browser check.

### Session 20 — 2026-11-09
Integrated the unmerged Session 19 cloud branch (`claude/zen-ride-e0gis0`) on top of the Phase 17
/projects redesign. The two did not actually conflict: Session 19's only change to
`projects/page.tsx` was widening `STANDALONE_ROUTES`, and the redesign left that block untouched,
so git merged it without a single conflict and both routing paths stayed generic over the set.
The overlay survives as the documented fallback.

What did need fixing was content, not routing. Session 19 derived its page copy from the
`project-details.ts` that existed at its branch point, so the KB Agent page carried facts the
redesign had since corrected. Resynced on that page and its data file:
- source is a **watched folder tree, local via watchdog or OneDrive via Microsoft Graph**, not a
  SharePoint document library
- status is a **working prototype**, not in production, and the hero figure no longer claims a
  live team
- the RRF merge is the **standard formula at k=60 run in application code**, not a custom or
  hand written one, and the path it replaced is the **server side fusion path**

The other four Session 19 pages needed no content change: their numbers (705 repos, ~1,000
postings, seven services, seven views) already agree with the redesigned cards.

### Session 21 — 2026-11-13/16
Added the AI Evaluation Lab as a standalone case study at `/projects/ai-evaluation-lab`
(`components/eval-lab/EvalLabPage.tsx`, all copy and figures in `lib/eval-lab-data.ts`, sourced
from the Lab repo's `docs/portfolio/*.md`) and as the third featured band on /projects.
- The page is a scorecard: one numbered card per experiment, finance SQL first. Each expands to
  why, how, results chart, findings, the call, limits, and a link to that experiment's case
  study on GitHub. The SQL card also shows the four context versions as tinted cards.
- Headings are plain labels or specific findings by owner request ("Results", "Method").
  Verdict pills were removed. Avoid "earns its place" anywhere on the site.
- The /projects band can now take a `chart` in place of the "How it runs" pipeline
  (`FeaturedProject` `chart` prop). The Lab uses it for the SQL result. Its KPIs are
  "1 of 5" and "0 retries".
- `/knowledge-base?q=` prefills the composer and never sends on its own. The page's
  "Ask the site assistant" chips use it.
- The Lab's knowledge-base doc is `backend/uploads/ai-evaluation-lab.md` (gitignored). It is
  not ingested, because a rebuild is a paid embedding run that needs owner approval.
- 2026-11-17, owner-approved: the Lab's Experiments 006 and 007 (model tier vs context, GPT and
  Claude) appear as one study, card #2 in the scorecard, from the Lab's
  `docs/portfolio/model-vs-context.md` and its handoff. Its chart groups bars by configuration
  with one bar per provider (`ScoreBar.group`). The page now counts six experiments: hero
  headline "Curated business context beat a model that costs 20 times more, on GPT and on
  Claude", and lead stat / band KPI "6 of 6" draws. Never present the GPT and Claude columns as a
  provider ranking, and keep the format-lenient Claude scores labelled post-hoc.
- On November 19, the Lab deep dive began linking directly to the scored GPT and Claude write-ups while the
  knowledge-base source awaits ingestion. The card and metadata specify the premium model's
  schema-only condition and per-token rate. The question deck has a pause control, with independent
  hover and keyboard-focus pauses and CSS support for reduced motion.
- The portfolio now labels the combined study Experiment 006 in slot 02. Its scored-results
  section links to the original GPT results and the Claude replication. The local source
  document uses the same label. The production build, targeted ESLint, and Playwright
  navigation and scorecard checks passed at 390 and 1440 px.

### Session 22 — 2026-12-07
Consolidated the parallel branches onto main.
- PR #7 merged the AI Evaluation Lab branch, with the KB Agent copy fixes (RRF at k=60 in app
  code, accurate gap-analysis and readiness-scoring copy), six new gold eval questions
  (q013–q018) and `backend/scripts/retrieval_balance.py`.
- PR #8 merged the Warm Paper redesign, which had been built in a separate Antigravity worktree
  and never pushed. Where it replaced a page it won the conflict; the Lab was then carried into
  the new index as featured row 03 under a new Evaluation filter.
- Copy decided against the source docs, not either branch: DealLens has **seven** populated
  Airtable tables and is a **working prototype** tested on three synthetic CIMs (the redesign
  had five tables). The unsourced "half a day" KB Agent claim is gone.
- Verified on a production build: typecheck, build, all routes, `?q=` prefill, `?open=`
  redirect, no console errors, no horizontal overflow at an 800px pane and at 390px. Not checked
  at 1440 or wider.
- PR #9 merged ModelPilot, committed from the Antigravity worktree as `391b6ea` and merged with
  main on `integrate/modelpilot`. Three conflicts, all both-sides additions next to the Lab: the
  Lab stays featured 03 and ModelPilot is selected 04, so the index lists ten. Verified on a
  production build at an 800px pane and at 375px (filter counts, dossier, click-through, deep
  dive, `?q=` link, no console errors, no overflow). PR #10 merged the CLAUDE.md rewrite.
- Retired OSS Dependency Risk Agent, Career Radar and RentalShield NYC at the owner's request
  (see "Retired projects" under Project Index System). The index now lists seven.
- `.claude/launch.json` (untracked) starts `frontend-prod` on 3000 and `backend` on 8765 for the
  browser pane. Run `npm run build` first; `next start` serves whatever build exists.

### Session 23 — 2026-12-09
Built the AI Dispatcher case study at `/projects/ai-dispatcher` from the handoff in
`docs/redesign-handoff/pages/06-ai-dispatcher.md` (see "AI Dispatcher Case Study Page"), on
branch `feat/ai-dispatcher-case-study`. Owner decisions: the X account is live, so the page says
"Live pilot"; the `pointsNote` wording is confirmed; tier is Selected, placed first (04) ahead
of ModelPilot. The index now lists eight.
- Deliberate differences from the prototype: grid-stacked carousel cards instead of a hidden
  measuring probe; four accordions (the spec's model evaluation panel was missing from the
  prototype); spacing matched to ModelPilot. The `/projects` proof line reads "28/28 drafts
  passed automated QA" rather than the spec's "28/28 revision QA", because the 28 were first
  drafts; the revision test was 14/14.
- Verified on a production build: lint, typecheck, build, every public and hidden route 200,
  no console errors, no horizontal overflow at 1440 / 1280 / 820 / 375, How it works fits
  1440×820 below the nav, carousel and step keyboard control, demo controls while paused,
  `/projects` row and `?open=` redirect. Reduced motion was checked in code only.
- Its knowledge-base doc and ModelPilot's (`backend/uploads/ai-dispatcher.md`,
  `modelpilot.md`) were written the same day by each project's own AI from a skeleton, and are
  waiting for the owner-approved rebuild. The AI Dispatcher doc exposed five overstatements,
  fixed on the PR: three AI judges (not four including Chase), "anonymized" not "blind", 36
  possible ranking points (not "max 30"), "every edition" (not "every post") approved in
  Telegram, and research started on demand (the scheduler is paused).
