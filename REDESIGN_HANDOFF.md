# Portfolio Frontend Redesign — Implementation Handoff

> **Target Codebase:** `frontend/` (Next.js 14 App Router, TypeScript, Tailwind CSS)  
> **Backend Scope:** **Read-only / untouched.** All existing FastAPI endpoints (`POST /chat`, `/profile`, `/projects`, `/eval/*`, `/admin/*`) and `sessionStorage` diagnostics keys stay intact.  
> **Design System:** Warm Paper Editorial (`#f4f4f2` paper · `#121211` charcoal ink · `#3f8a52` semantic green · `General Sans` + `Geist Mono`), replacing the legacy Slate/Teal palette, `Instrument Serif`, and hidden left-edge hover sidebar.

---

## 1. Handoff Package Index

Read these documents in order before editing `frontend/`:

| Artifact | Path | Purpose |
| :--- | :--- | :--- |
| **Master Index** | [`docs/redesign-handoff/README.md`](./docs/redesign-handoff/README.md) | High-level status & non-negotiable guardrails |
| **Design System** | [`docs/redesign-handoff/DESIGN_SYSTEM.md`](./docs/redesign-handoff/DESIGN_SYSTEM.md) | Exact color tokens, data-viz palette, typography scale, `TopPillNav` spec, Editorial Hairline Index, Constellation physics, motion curves |
| **Next.js Mapping** | [`docs/redesign-handoff/IMPLEMENTATION_NOTES.md`](./docs/redesign-handoff/IMPLEMENTATION_NOTES.md) | Font self-hosting, legacy CSS variable compatibility, prototype scaffolding to omit, routing & RAG tie-in wiring |
| **Page 01 Spec + Visual** | [`docs/redesign-handoff/pages/01-overview-and-ask.md`](./docs/redesign-handoff/pages/01-overview-and-ask.md) · [`01-overview-ask.html`](./docs/redesign-handoff/prototypes/01-overview-ask.html) | Unified `/` (`#overview` + `#ask` scroll-snap) & `/knowledge-base` |
| **Page 02 Spec + Visual** | [`docs/redesign-handoff/pages/02-profile.md`](./docs/redesign-handoff/pages/02-profile.md) · [`02-profile.html`](./docs/redesign-handoff/prototypes/02-profile.html) | `/about` Open Editorial Dossier (Masthead, Trajectory, Experience tabs, Skills Graph/List, Credentials) |
| **Page 03 Spec + Visual** | [`docs/redesign-handoff/pages/03-projects.md`](./docs/redesign-handoff/pages/03-projects.md) · [`03-projects.html`](./docs/redesign-handoff/prototypes/03-projects.html) | `/projects` Split-Index (left 8-project index + sticky right preview dossier) |
| **Page 04 Spec** | [`docs/redesign-handoff/pages/04-how-it-works.md`](./docs/redesign-handoff/pages/04-how-it-works.md) | `/how-it-works` **Theme-only conversion** (no copy/structure/animation rewrites yet) |

---

## 2. Recommended Phased Execution Plan

Execute in order and keep TypeScript (`npx tsc --noEmit`) + production build (`npm run build`) green after each phase:

### Phase 1 — Design System Foundation & Shared Chrome
1. **Typography (`frontend/app/layout.tsx`, `frontend/tailwind.config.ts`):**
   * Self-host `General Sans` (`400`, `500`, `600` `.woff2` from Fontshare) under `frontend/public/fonts/` via `next/font/local` (`--font-general-sans`) — or confirm clean Inter fallback while bundling the local `.woff2` files.
   * Load `Geist_Mono` (`400`, `500`) via `next/font/google` (with `JetBrains Mono` fallback).
   * Remove `Instrument Serif`, `Space Grotesk`, and external Material Symbols stylesheet on redesigned public routes.
2. **Global Tokens + Legacy Compatibility (`frontend/app/globals.css`):**
   * Implement all Warm Paper tokens from `docs/redesign-handoff/DESIGN_SYSTEM.md`.
   * **Critical compatibility aliases:** Keep `--bg`, `--bg-rgb`, `--ink`, `--ink-rgb`, `--panel`, `--panel-2`, `--panel-3`, `--panel-solid`, `--accent`, `--accent-rgb`, `--accent-ink` mapped cleanly to the new palette (`#f4f4f2`, `#121211`, translucent white panels, `#121211` / `#f4f4f2`) so the 8 standalone case-study pages and 4 hidden internal pages stay visually crisp and unbroken.
3. **Global Navigation (`frontend/components/TopPillNav.tsx`):**
   * Fixed frosted top pill bar (`Chase Sinclair`, `Ask About Chase`, `Profile`, `Projects`, `How It Works`, + right-side `Open to work` with pulsing `#3f8a52` dot, hidden `<= 900px`).
   * Replaces `ConditionalSidebar.tsx`, `Sidebar.tsx`, and `TopNav.tsx` across redesigned public routes (keep internal/hidden routes accessible via direct URL and do not break `/admin` or `/diagnostics`).
4. **Constellation Canvas (`frontend/components/ConstellationCanvas.tsx`):**
   * Re-tune for warm light paper (`0.75` resting visibility, charcoal `rgba(18, 18, 17, ...)` nodes/edges, soft `#3f8a52` halos on ~22% of nodes, quiet-zone attenuation behind `[data-quiet-zone]`, `prefers-reduced-motion` static fallback). Support full-bleed mode (for `/`) and masthead-only masked mode (for `/about` and `/projects`).

### Phase 2 — Page 01: Unified Overview (`/`) + Ask About Chase (`/#ask` & `/knowledge-base`)
* Follow [`pages/01-overview-and-ask.md`](./docs/redesign-handoff/pages/01-overview-and-ask.md) and [`prototypes/01-overview-ask.html`](./docs/redesign-handoff/prototypes/01-overview-ask.html) closely.
* Implement `/` as a two-section vertical scroll-snap deck (`#overview` → `#ask`) with dynamic top-nav active highlighting based on scroll position.
* Extract `frontend/components/AskAboutChase.tsx` so both `/#ask` and `/knowledge-base` share the exact same live RAG interface:
  * Wire directly to `chat()` in `frontend/lib/api.ts` (`POST /chat`) and preserve `sessionStorage` logging (`career-architect-answer-quality-session`) for `/diagnostics`.
  * Render live Markdown answers cleanly (paragraphs, bullet lists, `**bold**`, inline `` `code` ``, clickable `[n]` citation pills) inside the **Editorial Brief** borderless `1.5px` left-ruled column.
  * Support URL query param `?q=<prompt>` (from `/about` and `/projects` RAG tie-in links) to prefill/trigger a question cleanly.
  * Implement the slide-over **Evals Drawer** and ensure it automatically closes when scrolling back up to `#overview` or clicking `Chase Sinclair`.

### Phase 3 — Page 02: Profile (`/about`)
* Follow [`pages/02-profile.md`](./docs/redesign-handoff/pages/02-profile.md) and [`prototypes/02-profile.html`](./docs/redesign-handoff/prototypes/02-profile.html) closely.
* Build the on-the-paper **Open Editorial Dossier** (`#f4f4f2` ground, `1px` hairlines, `.viz-stage` strictly for Career Trajectory + Skills Constellation):
  * Masthead (no "Profile · Architect Dossier" eyebrow) with Focus block, `Ask About Chase ↗` + `Resume PDF ↓` pills, contact strip, and `01–04` Jump Bar.
  * `01` Career Trajectory interactive SVG chart.
  * `02` Professional Experience with Booz Allen `Client Work` (3 project tabs, noting the `Client Project 03` slot ready for updated copy) vs `Internal Work` toggle, non-toggled internship entries, and `Ask about [engagement] ↗` RAG tie-ins.
  * `03` Skills Constellation defaulting to **`Graph`** mode across all viewports, with user-selectable `List` toggle and cluster filters.
  * `04` Education & Credentials (with Amazon/AWS combined as **AWS**).

### Phase 4 — Page 03: Projects (`/projects`)
* Follow [`pages/03-projects.md`](./docs/redesign-handoff/pages/03-projects.md) and [`prototypes/03-projects.html`](./docs/redesign-handoff/prototypes/03-projects.html) closely.
* Build the `48fr / 52fr` split index:
  * Category Filter Bar (`All 8`, `Featured 2`, `Agents & RAG 4`, `Full-Stack & Auto 3`, `Published 1`).
  * Left generously spaced 8-project index (`Featured Work 01–02` / `Selected Builds 03–08` dividers in `All` view) with hover, focus, and `↑`/`↓` keyboard navigation.
  * Sticky right Preview Dossier with compact `16:7.4` visual well (mapping real assets from `frontend/public/` where available and warm-paper SVG plates for placeholder slots), headline stats, `How it runs` trail (Featured) or `Architecture & Proof` line (Selected), full stack chips, case-study CTA, and `Ask about this ↗` RAG tie-in.
  * Responsive inline accordion preview at `<= 1020px`.
  * Keep all 8 `STANDALONE_ROUTES` routing directly to `/projects/<slug>` and preserve `ProjectDeepDive` fallback.
  * *(Note: Chase plans to revisit project visuals in a later pass—keep project data cleanly driven from `frontend/lib/project-details.ts` + a small typed index config.)*

### Phase 5 — Page 04: How It Works (`/how-it-works`) — Theme-Only Conversion
* Follow [`pages/04-how-it-works.md`](./docs/redesign-handoff/pages/04-how-it-works.md) strictly.
* **Theme-only scope:** Swap in `TopPillNav`, Warm Paper tokens (`#f4f4f2`, `#121211`, `#3f8a52`), `General Sans` + `Geist Mono`, re-themed SVG colors across `frontend/components/how-it-works/*`, and unified closing CTA pills.
* **Do NOT** rewrite copy, delete sections, or re-engineer animations on `/how-it-works` — content simplification is intentionally deferred to a future pass.

### Phase 6 — Verification & Non-Regression QA
Run and confirm all of the following before finishing:
1. `cd frontend && npx tsc --noEmit` passes with zero errors.
2. `cd frontend && npm run build` succeeds cleanly.
3. Visual + interactive verification (desktop `1440×900`, laptop `1280×800`, mobile `390×844`) across:
   * `/` (scroll-snap `#overview` ↔ `#ask`, live or mocked `POST /chat`, Evals drawer auto-close on return to `#overview`)
   * `/knowledge-base` (direct route + `?q=` query param handling)
   * `/about` (all 4 sections, Experience tabs, Skills Graph default + List toggle)
   * `/projects` (category filters, hover/keyboard preview swap, mobile accordion, clicking through to `/projects/deallens` and `/projects/kb-agent`)
   * `/how-it-works` (warm paper theme cleanly applied, existing animations intact)
4. Smoke-check that all **8 standalone case-study routes** (`/projects/deallens`, `kb-agent`, `rentalshield-nyc`, `ai-venture-architect`, `career-radar`, `oss-dependency-risk-agent`, `peai-chat-assistant`, `peai-book-ml-model-matrix`) and all **4 hidden routes** (`/diagnostics`, `/admin`, `/job-preferences`, `/top-fit-jobs`) still load and remain legible.

---

## 3. Prototype Scaffolding to Omit in Production
Do **not** port any prototype-only helpers from `docs/redesign-handoff/prototypes/*.html`:
* Floating `⚙ Tune Prototype` button/panel (`.proto-fab` / `#protoPanel`)
* Alternative mode toggles (`Slide Curtain`, `White Card`) — ship **Scroll Snap** + **Editorial Brief** only
* Prototype replay FABs (`↻ Replay Intro`, `#replayTrajBtn`, `#replaySkillsBtn`)
* Mock `ANSWERS` object and simulated typing delays in `01-overview-ask.html`
* Stub route toast notifications (`.proto-toast`) — use real Next.js `<Link>` / `useRouter`
* Placeholder corner badges (`Placeholder visual · Screenshot slot`) on `/projects`
