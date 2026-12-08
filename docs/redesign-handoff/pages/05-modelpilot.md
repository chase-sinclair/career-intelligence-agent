# Page 05 — ModelPilot (`/projects/modelpilot`) & `/projects` Integration

**Status:** Approved  
**Target Routes:**
* Standalone Case Study: `frontend/app/projects/modelpilot/page.tsx`
* Projects Index Integration: `frontend/app/projects/page.tsx` + `frontend/lib/project-details.ts` (adds ModelPilot as the 9th project with the approved **Option B — Native Terminal Spotlight** card graphic)

**Clean Reference Prototype:** [`../prototypes/05-modelpilot.html`](../prototypes/05-modelpilot.html)  
*(Historical drafts `modelpilot-draft.html` and `modelpilot-draft-v2.html` remain in `prototypes/` for audit history only — use `05-modelpilot.html` as the authoritative visual and interaction reference.)*

---

## 1. Visual Direction & Design Tokens
Inherits the portfolio's **Warm Paper Editorial** design system ([`../DESIGN_SYSTEM.md`](../DESIGN_SYSTEM.md)) with one restrained project-specific accent:

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--p-paper` | `#f4f4f2` | Warm paper page canvas |
| `--p-stage` | `rgba(255, 255, 255, 0.72)` | Contained visualization surfaces |
| `--p-surface-solid` | `#ffffff` | Solid inset cards & diagrams |
| `--p-ink` | `#121211` | Primary typography & dark terminal header/CTA fills |
| `--p-muted` | `#6d6c66` | Secondary descriptions, labels, metadata |
| `--p-line` | `#e2e1dc` | Editorial hairline borders & dividers |
| `--p-accent` | `#2f5d8c` | **ModelPilot slate-blue accent** (primary series bars, active badges, recommendation highlight, SVG connectors) |
| `--p-accent-soft` | `rgba(47, 93, 140, 0.10)` | Soft slate-blue pill & tile tint |
| `--p-green` / `--p-green-ink` | `#3f8a52` / `#276738` | Semantic verification & compliance indicators (`✓ Followed`, `✓ Reviewed guidance loaded`) |
| `--p-warn` | `#a85527` | Compliance deviation markers (`× Deviation`) |
| Terminal Surface | `#161615` / `#1f1f1d` | Contained dark Claude Code & Codex native conversation panels |

* **Navigation:** Shared fixed frosted `TopPillNav` with **`Projects`** marked `aria-current="page"`.
* **Masthead Constellation:** Masthead-only `360px` canvas fading into `#f4f4f2` paper via CSS `mask-image`.
* **Typography:** `General Sans` (`400`, `500`, `600`) for display & body; `Geist Mono` (`400`, `500`, `600`) for commands, model names, metrics, and kickers.

---

## 2. Page Architecture & Section-by-Section Spec (`/projects/modelpilot`)
Port directly from [`../prototypes/05-modelpilot.html`](../prototypes/05-modelpilot.html) into clean modular React components under `frontend/components/modelpilot/` backed by a single typed data module `frontend/lib/modelpilot-data.ts`.

### Section 01 — Hero (`#hero`)
* **Left Column:**
  * Display H1: **`ModelPilot`**
  * Subtitle: **`An AI Agent Skill for Claude Code & Codex`**
  * Supporting paragraph: Concise explanation that ModelPilot helps developers select the right AI model and reasoning effort for the task at hand, installs directly into the development environment, and delivers context-aware configuration recommendations without leaving the workflow.
  * CTAs:
    1. **`Get the Skill ↗`** (solid dark pill → pinned README `#project-local-installation` URL in §5)
    2. **`View GitHub ↗`** (ghost pill → GitHub repo URL)
    3. **`Explore Evaluation ↓`** (ghost pill → smooth scroll to `#evaluation`)
* **Right Column — Interactive Contained Dark Conversation Demo:**
  * Header switcher: **`Claude Code`** / **`Codex`** + **`↻ Replay`** button.
  * Animated sequence demonstrating the intended **discuss → advise → decide → implement** workflow:
    * Developer asks to update the mobile navigation so the menu closes automatically when someone selects a page, explicitly saying: *"Let's discuss the change before implementing it."*
    * Agent replies with scope confirmation without starting edits yet.
    * Developer invokes `/modelpilot` (Claude Code) or `$modelpilot` (Codex).
    * Status line: `✓ Reviewed local model guidance loaded · No web lookup needed`.
    * **Structured Recommendation Card:**
      * Kicker: `MODELPILOT · RECOMMENDATION`
      * Model title (`Claude Opus 5.5` or `GPT-6.2 Sol`)
      * Side-by-side effort tiles separated by `→`:
        * Left muted tile: **`Current effort`** → `High` (or `Extra High`)
        * Right accented tile: **`Recommended trial`** → `Medium` (or `High`), animated with a subtle slate-blue pulse (`recBlueFlash`) when revealed.
      * Concise reasoning line + hairline + restore-guidance note (*"Restore High if verification fails or complexity increases."*).
      * Advisory footer noting ModelPilot recommends but never switches settings automatically.
* **Hero Proof Strip (3 KPIs):**
  * **`65%`** — Shorter Mean Advice Time (vs. web-assisted baseline; derived from 12.50s vs. 35.75s)
  * **`100%`** — Primary Recommendation Agreement (4 of 4 matched test cases across all 3 approaches)
  * **`3`** — Validated AI Development Clients (Codex Desktop, Claude Code Terminal, Claude Desktop Code)

### Section 02 — The Opportunity (`#opportunity`)
* **Heading:** `02 · The Opportunity` — **`The Right Model for the Right Task`**
* **Compact 2-Column Split:**
  * Left: Two concise paragraphs explaining why default configurations often over-reason on routine work or under-reason on high-risk investigations, and why matching model + reasoning effort to task scope matters.
  * Right: Interactive **`Task Complexity vs. Reasoning Needs`** curve SVG (`viewBox` cleanly proportioned with subtle `Low`, `Moderate`, and `High` Y-axis labels and faint horizontal dashed guides; `"Complex Debugging"` label positioned cleanly above the curve so the curve never intersects text).
  * 4 interactive nodes (`Simple Code Fix`, `Feature Implementation`, `Complex Debugging`, `Architectural Design`) accessible via hover, click, and keyboard focus — updating the compact contextual inspector directly below the SVG.
  * *(No conceptual warning footer.)*

### Section 03 — Agent Skills & ModelPilot in Action (`#agent-skills`)
* **Part A — `Beyond Prompting: Agent Skills`:**
  * 2-column split: explanatory prose on the left; **2-row icon equation** (`#1 + #2` over `= #3`) on the right:
    * Row 1: `AI Coding Agent` `+` `ModelPilot Skill` *(interactive clickable package trigger)*
    * Row 2: `=` `Task-Aware Configuration Advice`
  * Clicking `ModelPilot Skill` toggles an inline **Package Anatomy Drawer** (`SKILL.md`, `data/`, `scripts/`, `references/`) explaining how instructions and knowledge stay modular.
* **Part B — `Five ways to use ModelPilot` (Side-by-Side Interactive Workbench):**
  * Left column: Clickable command list (`role="tablist"` / buttons) with explicit scope tags and Claude/Codex invocation notes:
    1. **Current Task** (`Current work` · `/modelpilot`) — *Get a direct recommendation for the task you're working on.*
    2. **Effort** (`Same model` · `/modelpilot effort`) — *Adjust reasoning effort without switching models.*
    3. **Compare** (`Same platform` · `/modelpilot compare`) — *Compare available models and reasoning settings.*
    4. **Next** (`Next phase` · `/modelpilot next`) — *Find the right configuration for your next agreed task.*
    5. **Global** (`Cross-platform` · `/modelpilot global`) — *Compare configurations across Claude and Codex.*
  * Right column: Contained dark terminal panel synced to the active command:
    * **`Next` mode:** Dedicated 2-card task-boundary header comparing **`CURRENT TASK`** (`Investigate a complex system issue · Sol · Extra High`) against **`NEXT AGREED TASK`** (`Fix checkout header alignment · Sol · High`), recommending changing configurations at the task boundary rather than midway through the investigation.
    * **`Global` mode:** Side-by-side comparison of two confirmed eligible platforms (**`CURRENT PLATFORM · Claude Code · Opus 5.5 · Medium · Recommended: retain`** vs. **`ALTERNATIVE · Codex · GPT-6.2 Sol · High · Requires context transfer`**), clearly labeled illustrative with no measured cross-platform performance comparison, and linking to **both** Anthropic and Codex reviewed guidance (`2026-11-27`).

### Section 04 — Architecture (`#architecture`)
* **Heading:** `04 · Architecture` — **`How ModelPilot Works`**
* **Top-aligned 2-Column Layout:**
  * Left column: Concise overview of how ModelPilot runs natively inside the developer's existing AI session without external API keys or proxy services, followed by a prominent left-ruled callout:
    > **Built to evolve with the AI ecosystem.**  
    > ModelPilot separates its decision framework from its model knowledge, allowing reviewed guidance to be updated as new models and capabilities become available—without rebuilding the core skill.
  * Right column: Clean vertical converging SVG flow:
    * Top inputs: `Conversation Context` (`Task · Complexity · Risk`) + `Local Intelligence` (`Reviewed model guidance`)
    * Converging connector → Dark centerpiece node **`ModelPilot Skill`** (`Native AI reasoning`)
    * Downward arrow → **`Configuration Recommendation`** → **`Developer Decision`**
    * Interactive node click/hover inspector below the SVG + compact `Independent knowledge updates` footer strip + 7 restrained technology tags.

### Section 05 — Comparative Evaluation (`#evaluation`)
* **Header + 3 Comparator Cards:** Plain-language cards for **ModelPilot** (local reviewed guidance skill), **Model Picker** (pinned community skill baseline), and **Standard AI with Web Search** (unassisted web research baseline).
* **Compact Scenario Cards (2-Column Grid):**
  * **SCENARIO A — Straightforward Implementation:** Fix a known software bug with clearly defined requirements and existing tests. *Objective: Identify when less reasoning may be sufficient.*
  * **SCENARIO B — Complex System Investigation:** Investigate why a dashboard displays outdated data despite previous fixes. *Objective: Recognize when deeper reasoning should be preserved.*
* **Evaluation Design Equation Strip:**
  * **`2`** *(Development scenarios)* `×` **`2`** *(AI environments)* `×` **`3`** *(Advisory approaches)* `=` **`12`** *(Recommendations)*
* **3 Independent Editorial Visualization Rows:**
  1. **Row 1 — Advisory Efficiency (`0–60s` Fixed Scale):**
     * Disciplined narrative copy (no unmeasured token-savings claims):
       > *ModelPilot uses concise, previously reviewed model guidance rather than researching model capabilities from scratch during each advisory interaction. Across four matched test cases, this approach delivered the shortest reported response time while reaching the same primary configuration recommendations as both alternatives.*
     * Case selector dropdown (`All scenarios — mean`, `Codex - Simple Task`, `Claude - Simple Task`, `Codex - Complex Task`, `Claude - Complex Task`) dynamically updating the `0–60s` horizontal bar chart (`0s / 15s / 30s / 45s / 60s` aligned ticks) and live-computed relative percentage reductions (`65.0%` vs. web, `57.6%` vs. Model Picker on mean).
  2. **Row 2 — Quality & Agreement:**
     * Case selector (`#agreeSelect`) controlling the 3-to-1 converging agreement SVG (`4 of 4 Test Cases` primary configuration agreement across all 3 approaches) alongside unified rubric score comparison bars (`90.0 / 97.5` ModelPilot, `87.5` Model Picker, `77.5` Standard AI with Web Search).
  3. **Row 3 — Adherence to Evaluation Rules:**
     * Clean compliance matrix with spelled-out status pills (`✓ Followed`, `× Deviation`, `— Unverified`), single **`4/4`** ModelPilot compliance callout strip, and interactive case-level deviation inspector explaining exact observed boundary/citation behaviors without exaggerating host-level enforcement.

### Section 06 — Product Validation (`#validation`)
* 3 concise plain-language product hardening improvements driven by testing (clearer evidence separation, tighter advisory boundaries, stronger helper/packaging verification).
* 3 Validation KPIs for Final Personal V1:
  * **`17`** — Passing Offline Automated Tests
  * **`3`** — Validated Native AI Clients
  * **`54 / 54`** — Verified File Integrity Hashes Across Acceptance Runs
* Closing paragraph on intentional resource allocation + single **`Native Acceptance Report ↗`** link.

### Section 07 — Collapsed Evaluation Deep Dive (`#deep-dive`)
* Native `<details>` disclosure collapsed by default.
* Simplified header: **`Evaluation Deep Dive`** — *Explore the testing methodology, individual results and scoring criteria.*
* Preserves all 5 rigorous technical appendix tables (`10A` Matched 4-Case Matrix, `10B` Rubric Dimensions & Scores, `10C` Compliance & Deviation Audit, `10D` Comparative Study vs. Final V1 Native Acceptance Separation, `10E` Frozen Provenance & Commit Links).
* **Case Study Footer:** `← Back to Projects` (`/projects`), `Ask About ModelPilot ↗` (`/?q=Tell+me+about+ModelPilot+and+how+Chase+evaluated+it#ask`), and `Next: KB Agent →` (`/projects/kb-agent`).

---

## 3. `/projects` Index & Right-Hand Dossier Integration
Add **ModelPilot** to `frontend/app/projects/page.tsx` and `frontend/lib/project-details.ts` so visitors discover it directly on `/projects` (making 9 total projects; update filter counts accordingly).

### Registry Metadata
| Field | Value |
| :--- | :--- |
| `slug` | `modelpilot` |
| `route` | `/projects/modelpilot` (add to `STANDALONE_ROUTES`) |
| `title` | `ModelPilot` |
| `descriptor` | `An AI Agent Skill for Claude Code & Codex` |
| `category` | `AI Developer Tool` *(include under `All` and `Agents & RAG` — or `Featured` if promoted to Featured Work alongside KB Agent & DealLens; default to **Featured** or top of **Selected Builds** per Chase's ordering preference)* |
| `status` | `Personal V1` (slate-blue tint chip `rgba(47,93,140,0.10)` / `#2f5d8c`) |
| `summary` | `Installable agent skill that evaluates your active coding conversation against reviewed local model guidance and recommends task-appropriate model and reasoning-effort configurations.` |
| `stat1` | `65% less time` — `Mean advice latency vs. web` |
| `stat2` | `4/4 agreement` — `3 clients validated (V1)` |
| `proof` *(if in Selected Builds)* | `Matched 4-case comparative study (12.50s vs 35.75s mean) · 17 offline tests · 3 native clients validated` |
| `stack` | `Agent Skills`, `Node.js`, `JavaScript`, `Claude Code`, `Codex` |
| `ctaLabel` | `Explore case study →` |
| `askPrompt` | `Tell me about ModelPilot, how it works as an agent skill, and what the comparative evaluation showed.` |
| `sourceUrl` | `https://github.com/chase-sinclair/ModelPilot` |

### Approved `/projects` Card Visual — **Option B: Native Terminal Spotlight** (`16:7.4`)
Render this exact crisp pure-SVG graphic inside the `.pv-media` (`aspect-ratio: 16 / 7.4`) visual well for `modelpilot` (create as a small React component e.g. `ModelPilotProjectThumbSvg`):

```tsx
<svg
  viewBox="0 0 520 240"
  fill="none"
  role="img"
  aria-label="ModelPilot dark native coding terminal spotlight showing Claude Opus 5.5 High to Medium trial"
  className="h-full w-full block"
>
  <rect width="520" height="240" fill="#161615" />
  <rect width="520" height="32" fill="#1d1d1b" />
  <line x1="0" y1="32" x2="520" y2="32" stroke="rgba(244,244,242,0.09)" />
  <circle cx="18" cy="16" r="3.5" fill="#f4f4f2" fillOpacity="0.22" />
  <circle cx="30" cy="16" r="3.5" fill="#f4f4f2" fillOpacity="0.22" />
  <circle cx="42" cy="16" r="3.5" fill="#f4f4f2" fillOpacity="0.22" />
  <text x="60" y="20" fontFamily="var(--font-mono, ui-monospace, monospace)" fontSize="9.5" fill="#a1a098">
    ModelPilot · Claude Code / Codex
  </text>
  <rect x="412" y="8" width="92" height="17" rx="99" fill="rgba(130,181,232,0.14)" />
  <text x="458" y="19.5" textAnchor="middle" fontFamily="var(--font-mono, ui-monospace, monospace)" fontSize="8.5" fill="#9bc5ee">
    AGENT SKILL
  </text>

  {/* Command Line */}
  <rect x="24" y="46" width="472" height="28" rx="7" fill="rgba(130,181,232,0.09)" stroke="rgba(130,181,232,0.26)" />
  <text x="36" y="64" fontFamily="var(--font-mono, ui-monospace, monospace)" fontSize="11.5" fill="#82b5e8">&gt;</text>
  <text x="52" y="64" fontFamily="var(--font-mono, ui-monospace, monospace)" fontSize="11.5" fill="#f4f4f2">/modelpilot</text>
  <text x="482" y="63" textAnchor="end" fontFamily="var(--font-mono, ui-monospace, monospace)" fontSize="9" fill="#7dd396">
    ✓ Local guidance loaded
  </text>

  {/* Recommendation Box */}
  <rect x="24" y="86" width="472" height="134" rx="10" fill="#1f1f1d" stroke="rgba(244,244,242,0.11)" />
  <text x="40" y="106" fontFamily="var(--font-mono, ui-monospace, monospace)" fontSize="8.5" fill="#82b5e8" letterSpacing="0.09em">
    MODELPILOT · RECOMMENDATION
  </text>
  <text x="40" y="126" fontFamily="var(--font-sans, sans-serif)" fontSize="15.5" fontWeight="600" fill="#ffffff">
    Claude Opus 5.5
  </text>

  <rect x="40" y="138" width="198" height="52" rx="8" fill="rgba(255,255,255,0.025)" stroke="rgba(244,244,242,0.15)" />
  <text x="54" y="156" fontFamily="var(--font-sans, sans-serif)" fontSize="9.5" fill="#a1a098">Current effort</text>
  <text x="54" y="179" fontFamily="var(--font-sans, sans-serif)" fontSize="18" fontWeight="600" fill="#a6a59d">High</text>

  <text x="260" y="169" textAnchor="middle" fontFamily="var(--font-mono, ui-monospace, monospace)" fontSize="15" fill="#82b5e8">→</text>

  <rect x="282" y="138" width="198" height="52" rx="8" fill="rgba(47,93,140,0.28)" stroke="rgba(130,181,232,0.55)" />
  <text x="296" y="156" fontFamily="var(--font-sans, sans-serif)" fontSize="9.5" fill="#b6d4f2">Recommended trial</text>
  <text x="296" y="179" fontFamily="var(--font-sans, sans-serif)" fontSize="18" fontWeight="600" fill="#edf6ff">Medium</text>

  <text x="40" y="209" fontFamily="var(--font-sans, sans-serif)" fontSize="9.8" fill="#a1a098">
    Straightforward, localized change — lower effort may be sufficient · Restore High if checks fail
  </text>
</svg>
```

---

## 4. Canonical Evaluation Data & Strict Claim Discipline (Non-Negotiable)

### Single Canonical 4-Case Dataset (`frontend/lib/modelpilot-data.ts`)
Always derive means and relative reductions programmatically from this exact array rather than hardcoding mismatched figures:

| Case Label | Scenario | Client | ModelPilot | Model Picker | Standard AI (Web) | Agreement |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: |
| `Codex - Simple Task` | Scenario A | Codex Desktop | `11s` | `31s` | `19s` | Primary match (`High` trial) |
| `Claude - Simple Task` | Scenario A | Claude Code | `15s` | `30s` | `43s` | Primary match (`Medium` trial) |
| `Codex - Complex Task` | Scenario B | Codex Desktop | `16s` | `37s` | `27s` | Primary match (`Keep Extra High`) |
| `Claude - Complex Task` | Scenario B | Claude Code | `8s` | `20s` | `54s` | Primary match (`Keep High`) |
| **Derived Mean** | **All 4 cases** | **Both clients** | **`12.50s`** | **`29.50s`** | **`35.75s`** | **`4 / 4 (100%)`** |

* Derived reductions: `(35.75 - 12.50) / 35.75 = 65.0%` vs. web-assisted baseline; `(29.50 - 12.50) / 29.50 = 57.6%` vs. Model Picker.
* Rubric scores (mean / max 100): ModelPilot `90.0` (Strict) / `97.5` (Quality), Model Picker `87.5`, Standard AI with Web Search `77.5`.

### Separate Evidence Pools (Never Conflate)
* **Comparative Evaluation (Batch 1, candidate `86dd470`):** `4` matched cases, `12` advisory responses (`20` total submissions including protocol setup/retries), `84 / 84` file integrity hashes verified.
* **Final Personal V1 Native Acceptance (candidate `f7bd999`, report `136ab7c`):** `3` clients validated (Codex Desktop, Claude Code Terminal, Claude Desktop Code `6.28899.6`), `8` native submissions (including 1 interrupted denied-helper turn), `0` retries, `54 / 54` file integrity hashes verified, `17` offline automated tests passing.

### Claim Guardrails (Do NOT Violate)
* **NEVER** claim measured token savings, compute cost reductions, or subscription dollar savings (tokens/dollars were not measured).
* **NEVER** call `4/4` cross-approach primary agreement "100% accuracy".
* **NEVER** claim faster end-to-end software development — only shorter reported **advisory response time** across the four matched evaluation cases.
* **NEVER** claim host-enforced security boundaries or automatic setting switching — ModelPilot is advisory-only and developers apply changes manually.
* **NEVER** say "6/8 wins" or blend comparative study counts into V1 acceptance counts.

---

## 5. Verified External URLs
Use these exact pinned links (do not swap for unverified URLs):
* **Repository:** `https://github.com/chase-sinclair/ModelPilot`
* **Project-Local Install (`Get the Skill ↗`):** `https://github.com/chase-sinclair/ModelPilot/blob/136ab7ce366a9066d49f8e768a9f83def3e861bd/README.md#project-local-installation`
* **V1 Native Acceptance Report:** `https://github.com/chase-sinclair/ModelPilot/blob/136ab7ce366a9066d49f8e768a9f83def3e861bd/docs/ModelPilot-V1-Native-Acceptance.md`
* **Frozen Comparative Evaluation Protocol:** `https://github.com/chase-sinclair/ModelPilot/blob/9d2c28f8f8eeb80d0debf3b44158ffe1b1f66053/docs/ModelPilot-Comparative-Evaluation.md`
* **Comparative Evaluation Batch 1 Report:** `https://github.com/chase-sinclair/ModelPilot/blob/993fc58d27c4259a9f461b52e65d1136027644de/docs/ModelPilot-Comparative-Evaluation-Batch-1.md`
* **Model Picker Pinned Revision:** `https://github.com/limchinhan123/model-picker/tree/e1c46ebc9c4484c67ad96adfe0b7b4bb0716262e`
* **Reviewed Provider Guidance (reviewed `2026-11-27`):**
  * Anthropic: `https://claude.com/resources/articles/claude-model-and-effort-level-in-claude-code`
  * Codex / OpenAI: `https://learn.chatgpt.com/docs/models#pick-a-reasoning-effort`

---

## 6. Next.js Porting & QA Checklist
1. **Omit prototype scaffolding:** `05-modelpilot.html` already has the prototype-only `.rn-*` pin-annotation overlay stripped. In Next.js, also drop `.proto-toast` / `data-route` stub handlers and wire real Next.js `<Link>` routes (`/`, `/#ask`, `/about`, `/projects`, `/how-it-works`, `/projects/kb-agent`).
2. **Reduced motion (`prefers-reduced-motion: reduce`):** Hero conversation renders immediately in its settled final state; scroll reveals render visible without motion; masthead constellation renders static dots.
3. **Zero horizontal overflow at `390px` mobile:** Ensure all CSS grid children retain `min-width: 0; max-width: 100%;` and wide appendix/compliance tables stay inside horizontal scroll wrappers (`overflow-x: auto`).
4. **Accessibility:** Semantic headings (`h1` → `h2` → `h3`), keyboard-accessible tabs/controls/SVG points, proper `aria-pressed` / `aria-expanded` / `aria-label` attributes, and WCAG AA contrast on both warm paper and dark `#161615` terminal surfaces.
5. **Verification:** Confirm `npm run build` / `tsc --noEmit` passes cleanly, `/projects` renders ModelPilot with the **Option B** SVG spotlight graphic and navigates to `/projects/modelpilot`, and `/projects/modelpilot` renders cleanly across desktop (`1440px`), tablet (`768px`), and mobile (`390px`) with zero console errors.
