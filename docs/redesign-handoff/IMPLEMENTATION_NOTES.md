# Implementation Notes — Next.js App Router Mapping

This document translates the standalone HTML prototypes in `docs/redesign-handoff/prototypes/` into concrete Next.js implementation steps for `frontend/` so any engineer or coding agent can implement them accurately without regressions.

---

## 1. Prototype Scaffolding to Omit in Production
When porting `prototypes/*.html` into Next.js:
* **Drop** the floating `⚙ Tune Prototype` button and control panel (`.proto-fab` / `#protoPanel`).
* **Drop** the `Slide Curtain` alternative mode—**Scroll Snap** (`scroll-snap-type: y mandatory`) is the approved transition behavior.
* **Drop** the `White Card` answer-container alternative—**Editorial Brief** (borderless `1.5px` left-ruled reading column) is the approved answer style.
* **Drop** the mock `ANSWERS` object and simulated `sleep()` loop in `01-overview-ask.html`; wire **Ask About Chase** back to the live backend `chat()` client in `frontend/lib/api.ts` (`POST /chat`) and keep writing session entries to `sessionStorage` (`career-architect-answer-quality-session`) so `/diagnostics` continues to work.
* **Render scannable Markdown in live answers:** Replace raw `whitespace-pre-wrap` rendering in `AskAboutChase` with a safe Markdown renderer (supporting paragraphs, bullet lists, `**bold**`, inline `` `code` ``, and clickable `[n]` citation pills — without stripping `[n]` markers from the text).
* **Replace** stub nav toast handlers with real Next.js `<Link>` routing (`/`, `/#ask` or `/knowledge-base`, `/about`, `/projects`, `/how-it-works`).

---

## 2. Font & Global Token Migration
1. **Self-host `General Sans`** (`400`, `500`, `600` `.woff2` from Fontshare) under `frontend/public/fonts/` and register via `next/font/local` in `frontend/app/layout.tsx` (CSS variable `--font-general-sans`).
2. Load `Geist_Mono` (or retain `JetBrains_Mono`) via `next/font/google` instead of external `<link>` tags in `<head>`.
3. Update `frontend/app/globals.css` with the warm paper tokens from `DESIGN_SYSTEM.md`.
4. **Compatibility caution:** Existing standalone case studies (`/projects/deallens`, `/projects/peai-*`, and the 5 shared-chrome pages using `frontend/components/case-study/chrome.tsx`) reference `--bg`, `--bg-rgb`, `--ink`, `--ink-rgb`, `--panel`, `--panel-2`, `--panel-solid`, `--accent`, `--accent-rgb`, `--accent-ink`. Map those legacy CSS variable aliases cleanly to the new palette (e.g., `--bg: #f4f4f2`, `--ink: #121211`, `--accent: #121211`, `--accent-ink: #f4f4f2`) during migration so un-redesigned case studies stay legible and visually harmonious rather than breaking.

---

## 3. Routing & Architecture for Page 1 (`Overview` + `Ask About Chase`)
* **Unified Landing + Chat Route (`/`):**
  * `frontend/app/page.tsx` hosts the two-section scroll-snap deck: `#overview` (Landing Hero) directly above `#ask` (Ask About Chase component extracted into a reusable `frontend/components/AskAboutChase.tsx`).
  * Clicking **`Ask about Chase ↓`** or **`Ask About Chase`** in the top nav while on `/` smoothly scrolls to `#ask`.
* **Direct Route (`/knowledge-base`):**
  * Keep `/knowledge-base` working as a direct URL (and update it to render the same re-themed `AskAboutChase` component, or redirect/scroll directly into `#ask` on `/`) so existing bookmarks, `/how-it-works` CTAs, and external links never 404.
* **Navigation Component (`frontend/components/TopPillNav.tsx`):**
  * Replaces `ConditionalSidebar.tsx` + `Sidebar.tsx` + `TopNav.tsx` across redesigned public pages.
  * When on `/`, highlights `Chase Sinclair` vs. `Ask About Chase` dynamically based on scroll position (`scrollTop / clientHeight > 0.45`).
  * When on inner pages (`/about`, `/projects`, `/how-it-works`), clicking `Ask About Chase` navigates to `/#ask` (or `/knowledge-base`).

---

## 4. What Must NOT Break
* **Live Backend Integrations:** `POST /chat` (`frontend/lib/api.ts`), `sessionStorage` logging for `/diagnostics`, and all backend endpoints remain untouched.
* **Standalone Case Study Routes (8 total):**
  * `/projects/deallens`
  * `/projects/kb-agent`
  * `/projects/rentalshield-nyc`
  * `/projects/ai-venture-architect`
  * `/projects/career-radar`
  * `/projects/oss-dependency-risk-agent`
  * `/projects/peai-chat-assistant`
  * `/projects/peai-book-ml-model-matrix`
* **Hidden / Internal Routes:** `/diagnostics`, `/admin`, `/job-preferences`, `/top-fit-jobs` must remain functional even though they stay hidden from the public top pill navigation.

---

## 5. Page 02 (`/about`) Specific Notes
* **Drop prototype replay controls:** Omit `#replayIntroBtn` (`↻ Replay Intro`), `#replayTrajBtn`, and `#replaySkillsBtn` in production.
* **Wire Resume PDF download:** Point both `Resume PDF ↓` pills (Masthead and Closing Strip) to Chase's updated static resume asset (e.g. `frontend/public/Chase_Sinclair_Resume.pdf` with `download` attribute) once supplied.
* **Wire Experience RAG tie-in links:** Clicking `Ask about [engagement] ↗` in `02 Professional Experience` should route to `/?q=<encoded_prompt>#ask` (or `/knowledge-base?q=<encoded_prompt>`), where `AskAboutChase` reads the optional `q` query param on mount and either pre-fills or auto-submits it.
* **Client Project 03 slot:** `02-profile.html` includes a clearly marked `Client Project 03` placeholder tab under Booz Allen `Client Work`; swap in Chase's updated resume copy when implementing.

---

## 6. Page 03 (`/projects`) Specific Notes
* **Data source of truth:** Continue reading core summaries, stats, and tags from `frontend/lib/project-details.ts` (`PROJECT_DETAILS`) alongside a small typed metadata array for filter category, status dot, CTA label, pipeline nodes, and RAG ask prompt—keeping the page easy to polish when Chase revisits project imagery later.
* **Image mapping:** Use real assets already under `frontend/public/` for projects that have verified screenshots (`kb-agent`, `deallens`, `peai-chat-assistant`, `peai-book-ml-model-matrix`) and the clean warm-paper SVG architectural plates from `03-projects.html` for projects without screenshots yet. Strip prototype corner labels (`Placeholder visual · Screenshot slot`) in production.
* **Preserve all 8 standalone routes:** Clicking any row or primary CTA routes via Next.js `<Link>` / `router.push('/projects/' + slug)`. Keep `ProjectDeepDive` fallback intact for future non-standalone slugs.

---

## 7. Page 04 (`/how-it-works`) Specific Notes
* **Theme-only conversion for now:** Do **not** restructure copy, remove sections, or re-engineer the existing `frontend/components/how-it-works/*` animations during the initial redesign rollout. Only swap global nav (`TopPillNav`), typography (`General Sans` + `Geist Mono`), warm paper tokens (`#f4f4f2` / `#121211` / `#3f8a52`), and closing CTA pills per `pages/04-how-it-works.md`. Full content simplification is intentionally deferred to a follow-up pass.

---

## 8. Page 05 (`/projects/modelpilot`) Specific Notes
* **Authoritative prototype:** Use [`prototypes/05-modelpilot.html`](./prototypes/05-modelpilot.html) (clean version with prototype-only `.rn-*` pin-annotation overlay removed; ignore draft history files `modelpilot-draft.html` and `modelpilot-draft-v2.html`).
* **Omit `.proto-toast` stubs:** Replace `data-route` stub handlers with real Next.js `<Link>` routes (`/projects`, `/?q=...#ask`, `/projects/kb-agent`).
* **`/projects` integration:** Add `modelpilot` as the 9th project in `frontend/app/projects/page.tsx` + `frontend/lib/project-details.ts` using the approved **Option B — Native Terminal Spotlight** (`16:7.4` pure SVG) specified in [`pages/05-modelpilot.md`](./pages/05-modelpilot.md#3-projects-index--right-hand-dossier-integration).
* **Strict claim discipline:** Follow [`pages/05-modelpilot.md`](./pages/05-modelpilot.md#4-canonical-evaluation-data--strict-claim-discipline-non-negotiable) verbatim—derive means and `%` reductions programmatically from the 4-case dataset and keep comparative study counts strictly separate from Final Personal V1 native acceptance counts.

## 9. Page 06 (`/projects/ai-dispatcher`) Specific Notes
* **Implemented on the ModelPilot pattern:** `app/projects/ai-dispatcher/page.tsx` renders `components/ai-dispatcher/AiDispatcherPage.tsx`, one component per section, all copy in `frontend/lib/ai-dispatcher-data.ts`, stylesheet in the `AI_DISPATCHER_CSS` constant scoped under `.ai-dispatcher`. Page-specific colors are `--ad-*` tokens in `app/globals.css`.
* **Prototype scaffolding omitted:** the inline `:root` block, `st-*` site header and side nav, skip link, constellation canvas and the base `.cta-*` pill rules. The site's `TopPillNav`, `ConstellationCanvas` and global pills are used instead.
* **Deliberate differences from the prototype:** the formats carousel stacks all four X cards in one grid cell instead of measuring them in a hidden probe; each card streams once, on first show; Technical details has the **four** accordions the spec lists (the prototype rendered three; model evaluation was added between workflows and controls); `ed-main` top padding and `.ed-section` padding match ModelPilot (106px / 54px).
* **Claim discipline:** follow [`pages/06-ai-dispatcher.md`](./pages/06-ai-dispatcher.md) §6. Keep the Illustrative / Dry Run labels and the Measured / Projected / Editorial judgment tags, and never imply automatic publishing. **Correction to the spec (2026-12-09, from the project's ballot review):** the evaluation had three AI judges (ChatGPT, Claude, Gemini) and Chase awarded no points; drafts were anonymized but blinding was incomplete, so the page says "anonymized" and the tag reads "Editorial judgment", not "Blind judgment". The ranking is 3/2/1 points over 12 ballots, 36 possible. Say "every edition" is approved in Telegram, not "every post", and research starts on demand while the scheduler is paused.

---

## 10. Page Rollout Tracker
- [x] **01 — Overview + Ask About Chase** (`pages/01-overview-and-ask.md`, `prototypes/01-overview-ask.html`)
- [x] **02 — Profile (`/about`)** (`pages/02-profile.md`, `prototypes/02-profile.html`)
- [x] **03 — Projects (`/projects`)** (`pages/03-projects.md`, `prototypes/03-projects.html`)
- [x] **04 — How It Works (`/how-it-works`)** (`pages/04-how-it-works.md` — *theme-only conversion; content redesign deferred*)
- [x] **05 — ModelPilot (`/projects/modelpilot` + `/projects` integration)** (`pages/05-modelpilot.md`, `prototypes/05-modelpilot.html`)
- [x] **06 — The AI Dispatcher (`/projects/ai-dispatcher` + `/projects` integration)** (`pages/06-ai-dispatcher.md`, `prototypes/06-ai-dispatcher.html`)
