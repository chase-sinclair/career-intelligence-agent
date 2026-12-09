# Page 06: The AI Dispatcher (`/projects/ai-dispatcher`) & `/projects` Integration

**Status:** Approved (final product and design review complete, 2026-12-08)
**Target routes:**
* Standalone case study: `frontend/app/projects/ai-dispatcher/page.tsx`
* Projects index: `frontend/lib/projects-data.ts`, `frontend/lib/project-details.ts`, `frontend/components/projects/visuals.tsx`, `STANDALONE_ROUTES` in `frontend/app/projects/page.tsx`

**Reference prototype:** [`../prototypes/06-ai-dispatcher.html`](../prototypes/06-ai-dispatcher.html)
It is a single self-contained file: all copy lives in one `PROJECT_DATA` object, plus `HERO_SCENES` (the Telegram demo) and `HIW_VIGNETTES` (the How it works illustrations). The `render*` functions produce the markup, and the `mount*` functions add behavior. Open it in a browser and use it as the authority for geometry, spacing, motion timing and copy.

**Brand asset:** `frontend/public/images/ai-dispatcher/logo.png` (400×400 PNG, included in this package). The prototype inlines the same image as `LOGO_DATA_URI` for both the hero brand mark and the X post avatar. Do not ship the data URI.

---

## 1. Visual direction & tokens

The page inherits Warm Paper ([`../DESIGN_SYSTEM.md`](../DESIGN_SYSTEM.md)): paper `#f4f4f2`, ink `#121211`, General Sans and Geist Mono, and semantic status green. The prototype's `:root` already uses the site's token names (`--paper`, `--surface`, `--surface-solid`, `--ink`, `--muted`, `--lede`, `--rule`, `--rule-soft`, `--status-green*`, `--ease-out`, `--ease-micro`, `--gutter`). Map them directly.

There are two page-specific exceptions, following the ModelPilot `--mp-*` precedent. Add these to `app/globals.css` as `--ad-*` tokens and use them only on this page and its `/projects` row:

| Prototype token | Value | Proposed site token | Usage |
| :--- | :--- | :--- | :--- |
| `--prose` | `#3f3e3a` | `--ad-prose` | Body copy (same value as `--mp-prose`) |
| `--x-bg` | `#111213` | `--ad-x-bg` | Contained dark X post card |
| `--x-chrome` | `#18191b` | `--ad-x-chrome` | X card header strip |
| `--x-ink` / `--x-body` / `--x-muted` | `#f4f4f2` / `#e7e8e4` / `#989790` | `--ad-x-ink` / `--ad-x-body` / `--ad-x-muted` | X card text |
| `--x-border` / `--x-divider` / `--x-chip-bg` | paper at 12% / 10% / 6% | `--ad-x-border` / `--ad-x-divider` / `--ad-x-chip` | X card lines and chips |

The X, Telegram, n8n, Claude, Gemini, Grok, Docker and Supabase glyphs in the prototype's `ICONS` map are third-party marks. They may keep their own fills, the same way the ModelPilot terminal keeps its literals.

**Contrast:** `--lede` (#8a8983, 3.19:1 on paper) is used only for the large muted second half of section titles. Keep it off body-size text. `--muted` is 4.78:1, and status green text is 6.18:1.

---

## 2. Implementation shape (follow ModelPilot)

* `app/projects/ai-dispatcher/page.tsx`: a server component that exports `metadata` and renders one client component.
  * Title: `The AI Dispatcher · AI News & Commentary Product | Chase Sinclair`
  * Description: `An independent AI news and commentary product on X, powered by multi-model research, workflow automation in n8n and human-led editorial review in Telegram.`
* `components/ai-dispatcher/AiDispatcherPage.tsx`: the page root. It renders `<ConstellationCanvas variant="masthead" mastheadHeight={360} />` and one component per section:
  * `AiDispatcherHero` (includes the `HeroTelegramDemo` child)
  * `AiDispatcherOverview`
  * `AiDispatcherFormats`
  * `AiDispatcherHowItWorks`
  * `AiDispatcherEvaluation`
  * `AiDispatcherTradeoffs`
  * `AiDispatcherLessons`
  * `AiDispatcherDetails`
  * `AiDispatcherClosing`
* `components/ai-dispatcher/ai-dispatcher-css.ts`: one `AI_DISPATCHER_CSS` constant with every rule scoped under `.ai-dispatcher`. Port it from the prototype `<style>` minus the scaffolding listed in section 5.
* `lib/ai-dispatcher-data.ts`: a typed port of `PROJECT_DATA`, `HERO_SCENES`, `HD_KEYS` and `HIW_VIGNETTES`. Export `AD_LINKS` (`x: 'https://x.com/TheAIDispatcher'`, `repo: 'https://github.com/chase-sinclair/ai-dispatcher'`) and `AD_ASK_PROMPT`.
* Shared primitives: use `askHref()` from `lib/profile-data.ts` for every Ask link. Do not redefine `Eyebrow`, `Heading2` or `Divider` if you use them.
* Content needs top padding to clear the fixed `TopPillNav`. The prototype uses `ed-main` padding for this.

---

## 3. Section-by-section spec

Section numbers in the kickers are part of the design (01 is the hero and is not printed).

### 01 Hero (`#hero`)
* Crumb: `← All Projects` → `/projects`.
* Brand mark (logo) plus a status pill with a green dot: `Live since December 2026 · piloting four weekly formats`.
* H1 `THE AI DISPATCHER`.
* Subtitle: *An independent AI news and commentary product powered by multi-model research, intelligent workflow automation and human-led editorial review.*
* Left-ruled promise: *"Keep up with the AI industry in two minutes, without spending all day on X."*
* CTAs: `View on X ↗` (solid) → X profile; `See how it works ↓` (ghost) → `#architecture`; and the handle `@TheAIDispatcher` in mono.
* **Telegram demo (right column on desktop, below the copy at 960px and under):**
  * Header: `Dispatcher Editorial Bot` / `Private Telegram bot`, with the label `TELEGRAM · ILLUSTRATIVE OUTPUT`. The "Illustrative output" label is required.
  * Seven scenes from `HERO_SCENES`: Status, Research, Draft, Sources, Revise, Approve, Spend. Step types are `cmd` (typed into the composer, then sent), `bot` (card with title, lines, optional badge, preview, inline keys and spend meter), `tap` (a key press highlight) and `feedback` (the editor's reply bubble).
  * Fixed chat height: 360px on desktop, 340px at 560px and under. Messages stack from the bottom and older ones scroll off. The height never changes between scenes, so there is no layout shift.
  * Controls: seven progress segments (each one jumps to its scene), a `n/7 · Label` readout, and prev / play-pause / next / replay buttons.
  * **Required behavior, from the final review:**
    1. Jumping, prev, next and replay rebuild the chat instantly up to the chosen scene. If the demo is paused, it stays paused but shows the selected scene in full.
    2. With reduced motion, the demo starts paused on scene 5 (Revise) fully rendered. Every control works the same way, and playing advances without typing or stagger animation.
    3. Each run carries an id. A new jump cancels any in-flight timers from the old run, so two runs never interleave. The prototype's `play(from)` and `run` token show the pattern. In React, keep the run id in a ref and clear timers on unmount.
  * The four inline keys (`HD_KEYS`) are display-only. They share one size in a 2×2 grid.
* **KPI strip (4):** `4` Weekly editorial formats · `7` AI models blind-tested · `56%` Lower revision cost with Sonnet · `$11–13` Projected monthly running cost. The numbers count up once on first view.
* **Jump bar** ("On this page"): links to the seven sections plus Technical details, which is shown as a dashed pill.

### 02 Overview (`#overview`): "Why I built it"
* Three paragraphs, verbatim from `overview.paragraphs`.
* A full-width "The product challenge" panel: *Can a multi-model AI system deliver engaging, credible content to a real audience for less than $15 a month?*
* "What I owned, end to end": five contribution rows.

### 03 Product Output (`#formats`): "One workflow. Four editorial formats."
* Carousel of four series: Weekend AI News, In Case You Missed AI, AI Rumors, AI Battle Labs. Each slide pairs an editorial description with a contained dark X post card.
  * The post text streams in once (typewriter) the first time each card is shown.
* Each card carries the tag **`Illustrative edition`**. These are sample posts, and they stay until Chase has published each series in its final format.
* Controls:
  * A day selector, with prev/next arrows and dots.
  * Swipe on touch devices.
  * The day selector is a `role="tablist"` with roving `tabindex`, and arrow keys work when focus is in it.
  * `aria-live` announces the series name.
* Under the tabs, the hint reads `Select a day or swipe ·` followed by a subtle link `See published editions on X ↗` to the X profile.
* **All cards are the same height.** The prototype measures every card in a hidden probe (`equalizeCards()` → `--x-card-h`). In React, the cleaner way is to stack all four cards in one CSS grid cell (`grid-area: 1 / 1`) with the inactive ones hidden. The tallest card then sets the height with no measuring.

### 04 How it works (`#architecture`): "From headline to published post."
* A five-step walkthrough: Gather, Check, Write, Approve, Publish. It has a step rail (`role="tablist"` with roving `tabindex`, `aria-selected`, keyboard ←/→) and a panel with the title, body, a "Why it matters" line, tool chips and a per-step illustration from `HIW_VIGNETTES`.
* The panel has a fixed min-height of 344px. **The whole section must fit in a 1440×820 viewport below the nav.**
* Required wording, from the final review:
  * **Gather:** research is started separately, either on demand from the Telegram bot (`/research full`) or by the configured scheduler. It reads 18 first-party sources, and Grok social leads stay in a separate, quarantined lane.
  * **Check:** *Gemini Flash extracts short, dated claims from each item and maps every claim to the supporting evidence.* The illustration's row reads `Evidence mapped · Qwen release claim matched to Alibaba's own blog`.
  * **Write:** drafting is a separate step, started on demand (`/digest`) or by the configured scheduler. Its "why" line: *Drafts must pass automated checks before becoming eligible for approval.*
* "Behind the scenes" note: *Every step runs as an n8n workflow. Supabase stores the permitted evidence and operational records: drafts, approvals and costs.* It is followed by n8n / Supabase / Docker chips and a `Full technical breakdown ↓` link to `#technical-details`.
* Mount behavior: auto-advance starts on first view, and it must not reset a step the visitor already picked with the keyboard. The prototype fixed this with `go(current)`, not `go(0)`.

### 05 Model Evaluation (`#evaluation`): "Chosen by blind test, not by brand."
* Description ends: *…judged blind on editorial quality. Latency and cost were measured separately.*
* Flow stats: `4` frozen research datasets · `7` models, same prompts · `28` anonymous drafts · `2` finalists.
* Methodology block (`.ev-method`):
  * Judges: ChatGPT, Claude and Gemini as independent AI judges, plus Chase.
  * Criteria, the six M4.1 rubric criteria: Voice 25%, Interest 20%, Selection 20%, Readability 15%, Format 10%, Insight 10%.
  * `pointsNote`: *Points combine the four judges' blind reviews of the anonymized drafts across all four datasets. Higher is better. They compare these seven models on this editorial task only, not general model quality.*
* Results bar chart (aggregate points out of 30) and the routing cards. Gemini is described as *kept for low-cost claim extraction and evidence mapping, rather than writing.*
* **Labelling:** `.ev-kind` tags must stay visible. `Blind judgment` goes on the quality results. `Measured separately` goes above the latency and cost stats, and `Measured` goes on the revision comparison card.
* Revision test: five tests (tone adjustment, targeted removal, strict character limit, unsupported fact request, multi-turn revision). The outcomes are `28/28` passed automated QA, `0` API errors and `$1.47` total test cost.
  * Opus vs Sonnet bars: 16.3s vs 8.8s (46% lower latency) and $0.107 vs $0.047 (56% lower cost).
  * Keep the strict character-limit footnote: Opus 1,179 vs Sonnet 907 characters.

### 06 Trade-offs & cost (`#tradeoffs`): "Designed to run for about $12 a month."
* Cost card, tagged `Projected`:
  * Line items: X Plus subscription `$8` and AI APIs (Claude, Grok, Gemini) `~$3–5`.
  * Against the `$15` budget.
* Fact chips, each tagged `Measured` or `Projected`:
  * `$0.15–0.27` API cost per edition in early trials (Measured)
  * `~17` editions per month at full cadence (Projected)
  * `$0` incremental hosting cost: n8n, Docker, Telegram, Supabase (Measured)
* Three trade-off cards: Local-first infrastructure, Data-rights-aware research, Human-led publication.

### 07 What I learned (`#lessons`): "Three takeaways from the pilot."
1. Pick the model for the task, not the brand.
2. More research doesn't always mean better intelligence.
3. Human judgment is still essential.

Use the body copy verbatim from `lessonsSection`.

### Technical details (`#technical-details`), optional depth
* A status line: `Verified state · December 8, 2026`.
* A "Built with" chip row, plus accordions for: the seven-workflow schematic (Research Engine, Grok Social Intelligence, Draft Pipeline, Telegram Editorial Assistant, Safe Publisher, Errors and Maintenance, Editorial Scheduler), model evaluation, operational controls (six safeguards) and development status.
* Accordions are native `<details>`/`<summary>` elements with an Expand/Collapse pill. Keep them native, so focus stays on the summary.

### Closing (`#closing`)
* Heading: `Follow the product` + muted `in real time.`
* Description: *The AI Dispatcher is a live, evolving AI-powered editorial product. Follow its coverage on X or explore the architecture, evaluations and implementation on GitHub.*
* CTAs: `Visit The AI Dispatcher on X` and `View the code on GitHub` (the repo is public).
* Footer: `← Back to Projects` → `/projects` and `Ask About The AI Dispatcher ↗` → `askHref(AD_ASK_PROMPT)`. Optionally add `Next: <project> →`, following ModelPilot.

---

## 4. Motion & accessibility

* The motion helpers port as small hooks:
  * `onFirstView`: an IntersectionObserver that disconnects after it fires.
  * `moStagger`: a WAAPI stagger.
  * `moCount`: a text-node count-up that keeps the final text in the DOM.
  * `moFillRows`: bar fills.
  * `streamText`: X post typing.
* Every reveal plays once. **Nothing replays on scroll back** (site rule).
* `prefers-reduced-motion: reduce`: no stagger, count, fill or streaming. Final values render at once, and the hero demo follows rule 2 above.
* Content must be fully present in the server render. Reveal styles may set an initial transform or opacity only after hydration. The prototype gates this with a `.js` class; in Next, use the existing reveal hooks.
* Keyboard: the skip link comes from the layout. Make sure the hero demo controls, carousel tabs and arrows, How it works steps and accordion triggers all show a visible `:focus-visible` ring.
* Tested in the prototype at 1440, 1280, 820 and 390 px:
  * CLS is at most 0.004.
  * There is no horizontal overflow.
  * There are no console errors.
  * Keep those numbers.

---

## 5. Prototype scaffolding to omit

* The prototype's own `<header>` nav, `.st-*` pill styles and skip link. `TopPillNav` in the root layout replaces them, and it already sends "Open to work" to `/#ask`.
* Its constellation canvas script. Use the shared `ConstellationCanvas`.
* The `.js` class bootstrap in `<head>` and any `<noscript>`/static-fallback markup. Next renders server-side.
* `LOGO_DATA_URI`. Use `next/image` with `/images/ai-dispatcher/logo.png`.
* Font `<link>` tags. The layout already loads General Sans and Geist Mono.
* The unused `renderTechStack` and `roleLabel`. They are dead in the prototype and must not be rendered.

---

## 6. Claim discipline (non-negotiable)

* **Never imply live automatic publishing.** X posting is manual during the pilot, and the API publisher runs as a dry run only. The demo's approve step says `Approve (Dry Run)` and `No live X post created`. Keep both.
* **Never imply the Grok-only AI Rumors architecture is active.** It is experimental. Grok leads are a quarantined lane.
* **Illustrative vs real:**
  * Illustrative: draft IDs (#43), story counts, research counts in the demo, and revision character counts in the demo.
  * Real, as of the Dec 8 checkpoint: 18 sources, 7 workflows, the $7 API budget and $5.27 of December spend.
* **Measured vs projected:**
  * Measured: per-edition cost, $0 incremental hosting, revision latency and cost, and QA counts.
  * Projected: the monthly total ($11–13, "about $12") and the ~17 editions per month.
  * Keep the tags. Never merge a projected and a measured number into one stat.
* **Blind vs measured:** the 30-point ranking is a blind editorial judgment. Latency and cost were measured separately. The points note must say the result applies to this editorial task only.
* Sample X posts stay labelled `Illustrative edition`. Replace each one with the real post (or an embed or screenshot) only after Chase has posted that series.
* Model names on the page are Claude Opus 5.5, Claude Sonnet 5.5, Gemini Flash and xAI Grok. Do not rename them.

---

## 7. `/projects` index integration

Add the project as the **8th** entry and put `'ai-dispatcher'` in `STANDALONE_ROUTES`. Update any filter counts and the "seven slugs" comments.

### `projects-data.ts` config
| Field | Value |
| :--- | :--- |
| `slug` | `ai-dispatcher` |
| `tier` | `selected`, placed first in Selected (index 04). **Open decision for Chase:** promote to Featured. If it is promoted, it needs a `nodes` strip: `18 direct sources`, `Claims mapped to evidence`, `Opus drafts, QA checks`, `Telegram approval`, `Manual post to X`. |
| `group` | `fullstack-auto` |
| `title` / `descriptor` | `The AI Dispatcher` / `AI news and commentary product on X` |
| `category` | `AI Product · Automation` |
| `tagline` | `A human-supervised AI newsroom: multi-model research, n8n workflows and Telegram approval, publishing four weekly series on X.` |
| `statusLabel` / `statusDot` | `Live pilot` / `filled` |
| `proof` | `7 models blind-tested on identical research · 28/28 revision QA · every post approved by a human in Telegram` |
| `stack` | `n8n`, `Claude`, `Gemini`, `Grok`, `Supabase`, `Telegram` |
| `ctaLabel` | `Explore case study` |
| `askPrompt` / `AD_ASK_PROMPT` | `Tell me about The AI Dispatcher and how Chase built and evaluated it.` |
| `source` | `{ label: 'Source', href: AD_LINKS.repo, kind: 'repo' }` |

### `project-details.ts` entry (content of record)
* `title: 'The AI Dispatcher'`, `category: 'AI Product · Automation'`, `categoryTag: 'ai-product'`
* `tags: ['n8n', 'Claude', 'Gemini', 'Grok', 'Supabase', 'Telegram', 'Docker']`
* `summary`: *An independent AI news and commentary product on X. n8n workflows gather research from 18 first-party sources, Gemini Flash maps claims to evidence, Claude Opus drafts each edition and Claude Sonnet handles revisions, and every post is approved by Chase in a private Telegram bot before it is published manually.*
* `stats`:
  * `{ label: 'Lower revision cost with Sonnet (measured)', value: '56%' }`
  * `{ label: 'Projected monthly running cost', value: '$11–13' }`
* `problem`, `solution`, `architecture` (the five steps) and `impact`: derive them from the page copy. `impact.takeaway` should restate that publishing stays manual and human-approved. Overlay copy in this file may use em dashes; page prose may not.

### Index plate (`visuals.tsx`)
Add `case 'ai-dispatcher': return <AiDispatcherPlate />`. The plate is drawn only with the existing `pl-*` / `t-*` / `ln-*` classes (no literals) and is illustrative:

```tsx
function AiDispatcherPlate() {
  return (
    <Plate label="The AI Dispatcher: a draft from the research pipeline waiting for approval in a Telegram bot">
      <rect className="pl-card" x="22" y="26" width="150" height="188" rx="10" />
      <text className="t-mono t-lede" x="36" y="48" fontSize="9" letterSpacing="0.08em">RESEARCH · n8n</text>
      <rect className="pl-chip" x="34" y="62" width="126" height="26" rx="6" />
      <text className="t-mono t-ink" x="44" y="79" fontSize="9.5">18 direct sources</text>
      <rect className="pl-chip" x="34" y="96" width="126" height="26" rx="6" />
      <text className="t-mono t-ink" x="44" y="113" fontSize="9.5">Claims → evidence</text>
      <rect className="pl-green-box" x="34" y="130" width="126" height="26" rx="6" />
      <text className="t-mono t-green" x="44" y="147" fontSize="9.5">QA passed ✓</text>
      <text className="t-mono t-muted" x="36" y="196" fontSize="9">Opus drafts · Sonnet revises</text>

      <path className="ln-ink" d="M172 120 H200" strokeWidth="1.2" strokeDasharray="3 3" />

      <rect className="pl-card-strong" x="202" y="26" width="296" height="188" rx="10" />
      <rect className="pl-dark" x="202" y="26" width="296" height="30" rx="10" />
      <rect className="pl-dark" x="202" y="46" width="296" height="10" />
      <text className="t-mono t-paper" x="218" y="45" fontSize="9.5">Dispatcher Editorial Bot</text>
      <text className="t-sans t-ink" x="218" y="80" fontSize="11.5" fontWeight="600">Draft #43 · v2</text>
      <text className="t-mono t-lede" x="306" y="80" fontSize="9">illustrative</text>
      <line className="ln-ink-strong" x1="218" y1="98" x2="478" y2="98" strokeWidth="3" strokeLinecap="round" />
      <line className="ln-ink" x1="218" y1="112" x2="446" y2="112" strokeWidth="3" strokeLinecap="round" />
      <rect className="pl-green-chip" x="218" y="134" width="124" height="24" rx="6" />
      <text className="t-mono t-green" x="280" y="150" fontSize="9" textAnchor="middle">Approve (Dry Run)</text>
      <rect className="pl-chip" x="350" y="134" width="128" height="24" rx="6" />
      <text className="t-mono t-muted" x="414" y="150" fontSize="9" textAnchor="middle">Request changes</text>
      <rect className="pl-chip" x="218" y="166" width="124" height="24" rx="6" />
      <text className="t-mono t-muted" x="280" y="182" fontSize="9" textAnchor="middle">View sources</text>
      <rect className="pl-chip" x="350" y="166" width="128" height="24" rx="6" />
      <text className="t-mono t-muted" x="414" y="182" fontSize="9" textAnchor="middle">Reject</text>
    </Plate>
  )
}
```

Check that `ln-ink-strong` exists in `projects-css.ts` (the KB Agent plate uses it). Adjust the coordinates if the 16:7.4 well crops the plate.

---

## 8. Open items for Chase (do not block the build)

1. Tier: Selected (default) or Featured.
2. Confirm the `pointsNote` wording. The repo does not document how the 30-point aggregate is derived.
3. Real post captures for section 03, once each series is posted.
4. The Ask assistant will mostly decline questions about this project until a knowledge-base doc (`backend/uploads/ai-dispatcher.md`, KB Agent template) is written and ingested. A rebuild is a paid run, so it needs Chase's approval.
