# Page 03 — Projects (`/projects`)

**Status:** Approved (v1 Split-Index — Chase plans to polish/revisit project visuals in a later pass; keep implementation clean and data-driven)  
**Target Route:** `frontend/app/projects/page.tsx`  
**Reference Prototype:** [`../prototypes/03-projects.html`](../prototypes/03-projects.html)

---

## 1. Layout Architecture & Visual Direction
Adapts the editorial left-list + right-hover-preview mechanic inspired by `asapiece.com/work?cat=production` into Chase's Warm Paper Editorial system (`#f4f4f2` paper ground, `#121211` charcoal ink, `#3f8a52` semantic live green, `General Sans` + `Geist Mono`).

### Compact Masthead + Category Filter Bar
* **Navigation:** Shared fixed frosted `TopPillNav` with **`Projects`** marked `aria-current="page"`.
* **Masthead Constellation:** Masthead-only `360px` height fading into `#f4f4f2` paper via CSS `mask-image`.
* **Header Row:**
  * Left: `Technical` (`--lede` muted) `Projects` (`--ink`) word-by-word `clip-path` display title + 1-line subtitle (*"Systems designed and shipped end to end..."*).
  * Right: **Category Filter Pills** (`height: 32px`, `Geist Mono`, `border-radius: 99px`, active pill inverted `#121211` fill / `#f4f4f2` text):
    * `All (8)`
    * `Featured (2)` — `kb-agent`, `deallens`
    * `Agents & RAG (4)` — `kb-agent`, `oss-dependency-risk-agent`, `peai-chat-assistant`, `ai-venture-architect`
    * `Full-Stack & Auto (3)` — `deallens`, `rentalshield-nyc`, `career-radar`
    * `Published (1)` — `peai-book-ml-model-matrix`

### Two-Column Split Index (`48fr / 52fr` Desktop, `<= 1020px` Inline Accordion)
* **Left Column — Generously Spaced Editorial Index (8 Projects):**
  * When `All` filter is active, group with subtle mono hairline dividers: **`Featured Work · 01–02`** above `KB Agent` + `DealLens`, and **`Selected Builds · 03–08`** above the remaining 6 projects.
  * Each row sits directly on paper with generous padding (`24px 14px 24px 8px`), separated by `1px solid #e2e1dc` hairlines.
  * **Dim-to-crisp spotlight:** Inactive project titles render muted (`#6b6a64`); the active/hovered row shifts cleanly to `#121211` with a crisp `2px` dark left indicator bar, light translucent white surface highlight (`rgba(255, 255, 255, 0.56)`), and a `→` arrow nudging `3px` right.
  * **Left-row metadata:** `01`–`08` mono index, Project Title (`clamp(20px, 1.85vw, 24px)`), Category mono tag, 1-line tagline, `Featured` or `● Live` pill where applicable, and compact top-3 tech stack hint (`Python · Qdrant · Claude Opus`).
  * **Interactions:**
    * Hovering or keyboard-focusing any row on desktop (`> 1020px`) updates the Sticky Right Preview Dossier smoothly (short `~105ms` opacity/translate cross-fade).
    * Global `↑` / `↓` arrow keys step through the currently visible filtered list.
    * Clicking any row opens its standalone case-study route (`/projects/<slug>`).
    * On mobile/tablet (`<= 1020px`), the sticky right column hides and tapping any row expands its full preview dossier inline accordion-style.

* **Right Column — Sticky Editorial Preview Dossier (`position: sticky; top: 86px;`):**
  * Lives inside a single `.viz-stage` panel (`rgba(255, 255, 255, 0.72)`, `1px solid #e2e1dc`, `border-radius: 16px`) proportioned so both the compact visual AND all existing card metadata fit comfortably inside one desktop viewport without internal scrolling.
  * **Top bar:** `01 / 08 · <Category>` mono kicker on the left + deployment/type status pill on the right (`● Live` in `#276738` green on `rgba(63, 138, 82, 0.12)` for `PEAI Chat Assistant`, hollow dot `Working prototype` for `KB Agent`, clean text chip for others).
  * **Compact Visual Well (`aspect-ratio: 16 / 7.4`):**
    * Deliberately restrained height (`~190px–210px`) so full project content stays prominent below.
    * **Real Image Mapping (Existing Assets in `frontend/public/`):**
      * `kb-agent` → `/images/projects/kb-agent.png`
      * `deallens` → `/images/deallens/proof/airtable-executive-dashboard.png` (or `/images/projects/deallens.jpg`)
      * `peai-chat-assistant` → `/peai-chat/homepage-chat.png` (or `/images/projects/peai-chat-assistant.jpg`)
      * `peai-book-ml-model-matrix` → `/peai/03_ml_model_matrix_p13.png` (or `/images/projects/peai-book-ml-model-matrix.jpg`)
      * Remaining projects without real product screenshots yet (`oss-dependency-risk-agent`, `rentalshield-nyc`, `ai-venture-architect`, `career-radar`) → render the crisp custom warm-paper SVG architectural preview plates from `03-projects.html` (or existing `/images/projects/*.jpg` if preferred—verify image quality visually before choosing). Omit prototype corner caption badges like `"Placeholder visual · Screenshot slot"` in production.
  * **Content Below Visual (Preserves All Legacy Card & Featured Data):**
    * Title + Descriptor
    * Summary paragraph (pulled from `PROJECT_DETAILS[slug].summary` / `contextParagraph` so copy stays single-source-of-truth)
    * 2-Column Headline Stats Bar (`1px solid #e2e1dc` top/bottom/center hairlines)
    * **Featured (`kb-agent`, `deallens`):** Compact horizontal 5-node **`How it runs`** pipeline strip (with the final output node accented in `#276738` green on `rgba(63, 138, 82, 0.12)`)
    * **Selected Builds (03–08):** Compact **`Architecture & Proof`** callout box preserving each card's `proof` line
    * Full Tech Stack mono chips
    * Bottom Action Row:
      * Primary solid dark pill (`.cta-dark-pill`): project-specific CTA (`Read the case study →`, `Walk through the pipeline →`, `How the framework works →`) linking to `/projects/<slug>`
      * Secondary ghost pill (`.cta-ghost-pill`): **`Ask about this ↗`** routing to `/?q=<encoded_prompt>#ask` (or `/knowledge-base?q=...`)
      * Right-aligned **`Source`** (GitHub link when repo exists) or **`Published Appendix ↗`** (`peai-book-ml-model-matrix`)

---

## 2. Routing & Non-Regression Requirements
* Keep `STANDALONE_ROUTES` in `frontend/app/projects/page.tsx` intact so all standalone case studies navigate directly to their dedicated pages (existing 8 routes plus the new `/projects/modelpilot` route specified in [`05-modelpilot.md`](./05-modelpilot.md#3-projects-index--right-hand-dossier-integration), which uses the approved **Option B — Native Terminal Spotlight** `16:7.4` SVG graphic).
* Retain `ProjectDeepDive` fallback logic for `?open=<slug>` or any future project added before its standalone route exists.
* Do **not** alter the existing 8 standalone case-study pages' internal architecture or copy during this pass (only ensure their shared CSS variables inherit cleanly via the legacy variable compatibility mapping in `IMPLEMENTATION_NOTES.md`).
* Omit prototype toast handlers in production; wire real Next.js `<Link>` / `router.push()` routes.
