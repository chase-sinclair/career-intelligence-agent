# Page 01 Spec — Overview (`/`) + Ask About Chase (`/#ask` / `/knowledge-base`)

> **Visual Reference:** `docs/redesign-handoff/prototypes/01-overview-ask.html`
> **Approved Settings:** Scroll Snap transition · `75%` constellation visibility · Editorial Hairline Index for Suggested Questions · Centered `760px` active chat column · Editorial Brief answer layout with scannable Markdown · Auto-hiding Evals side drawer.

---

## 1. Layout & Scroll Mechanics
* Two full-viewport (`100vh`) sections stacked inside a smooth vertical scroll-snap container (`scroll-snap-type: y mandatory; scroll-behavior: smooth`):
  1. **Panel 1 (`#overview`)**: Initial above-the-fold editorial hero (mimicking `lucaslima.design`'s initial view only—not lower sections).
  2. **Panel 2 (`#ask`)**: Re-themed **Ask About Chase** RAG interface.
* **Entry Points to Ask About Chase:**
  * Scrolling down naturally from `#overview` snaps smoothly into `#ask`.
  * Clicking **`Ask about Chase ↓`** centered at the bottom of `#overview` scrolls smoothly to `#ask` and focuses the chat input.
  * Clicking **`Ask About Chase`** (or **`Open to work`**) in the fixed top pill navigation scrolls smoothly to `#ask`.
* **Return to Overview:**
  * Scrolling back up from `#ask` (when not scrolling inside an active chat thread) snaps smoothly back to `#overview`.
  * Clicking **`Chase Sinclair`** in the top pill bar or the subtle **`↑ Overview`** button at top-right of `#ask` scrolls smoothly to `#overview`.

---

## 2. Panel 1: Overview Hero Specification
* **Main Headline (`h1`):**
  * Text: **`LEAD DATA SCIENTIST`**
  * Styling: Uppercase, `General Sans` `500`, `line-height: 0.90`, `letter-spacing: -0.045em`, fixed tight `0.21em` word gap, dynamically fitted (`fitHeadline()`) on load/font-ready/resize so the three words fill the container width cleanly without stretched gaps between words. Wraps naturally below `680px`.
  * Entrance: Word-by-word upward reveal from `translateY(105%)` inside `clip-path: inset(-0.12em -0.25em 0)`.
* **Sub-Row Directly Beneath Headline:**
  * **Left (vertically stacked, icon + text aligned on one vertical axis):**
    * All three links share `15px` font size, `gap: 9px`, and a fixed `16px × 16px` centered icon slot using clean, **backgroundless official icons** (`currentColor`), with an animated `1px` `#121211` hover underline:
      1. Mail icon + `chase.sinclair.work@gmail.com` (`mailto:chase.sinclair.work@gmail.com`)
      2. Official LinkedIn `"in"` glyph (no box) + `LinkedIn` (`https://www.linkedin.com/in/chase-sinclair`)
      3. Official GitHub Octocat glyph (no box) + `GitHub` (`https://github.com/chasesinclair23`)
  * **Right (uppercase 2-line qualifier, right-aligned, `13.5px`, `500` weight, `#121211`):**
    * `AND DATA ENGINEER,`
    * `BUILDING IN PRODUCTION`
* **Bottom Editorial Row (`justify-content: space-between; align-items: flex-end`):**
  * **Left Editorial Bio (`max-width: 27ch`, base `#8a8983`, emphasized `#121211` non-italic `<em>`):**
    * *"Chase Sinclair is a **data scientist** and **data engineer** building production analytics, RAG pipelines, and agentic systems end-to-end."*
    * Word-by-word de-blurring entrance (`blur(4px) -> 0`).
  * **Right Expertise Table (`min-width: 300px`):**
    * Eyebrow: `EXPERTISE` (`11.5px` uppercase, `#6d6c66`, `1px solid #d6d5cf` bottom rule).
    * 2-column × 3-row grid (`14.5px`, `500` weight, `#121211`, `1px solid #e2e1dc` bottom hairlines):
      * `RAG & Evaluation` | `Production LLMs`
      * `Multi-Agent Systems` | `Data Modernization`
      * `AWS & Snowflake` | `Full-Stack AI Apps`
* **Bottom Scroll Cue:**
  * Centered pill button **`Ask about Chase ↓`** with gently nudging downward arrow (`#f4f4f2` translucent fill, `1px solid #d6d5cf`, inverts to `#121211` fill / `#f4f4f2` text on hover).

---

## 3. Panel 2: Ask About Chase — Intro State
* **Centered Intro Header:**
  * Mono eyebrow: `GROUNDED CAREER INTELLIGENCE`
  * Title: `Ask About` (`#8a8983`, `400`) + `Chase` (`#121211`, `500`) — both in `General Sans` (no serif).
  * Subtitle: *"Every answer is grounded in verified career artifacts, scored for faithfulness, and cited with source evidence."*
* **Composer:**
  * Crisp white elevated bar (`16px` radius, `1px solid #d6d5cf`, darkens to `#121211` on focus) with search icon, `15px` input, and solid charcoal **`Ask ↗`** submit button (sentence case, dims when empty).
  * **No caption line below the input box** (removed redundant *"Grounded in..."* line since the eyebrow already states it).
* **Suggested Questions — Editorial Hairline Index:**
  * Centered cleanly beneath the input bar (`max-width: 656px`, visually inset inside the `680px` rounded input bar).
  * Top hairline bar (`1px solid #d6d5cf`): `SUGGESTED QUESTIONS` on the left + **`↻ Shuffle`** button on the right (resets the 8-second auto-cycle timer when clicked).
  * Borderless 2-column grid (`minmax(0, 1fr) minmax(0, 1fr)`, `column-gap: 32px`, stacks to 1 column `<= 640px`).
  * Each item:
    * Uppercase mono category tag (`PRODUCTION`, `EVALS`, `EXPERIENCE`, `ROLES`, `AGENTS`, `RAG`, `CLOUD & DATA`, `LEADERSHIP`).
    * Question text (`14px`, `#121211`) + subtle `→` arrow tucked on the right (`padding-right: 6px` so hover slide never clips).
    * `1px solid #e2e1dc` resting bottom border + animated left-to-right `#121211` underline sweep and `translateX(4px)` arrow nudge on hover.

---

## 4. Panel 2: Ask About Chase — Active Chat State
* **No Duplicate Header:** On first question send, the centered `Ask About Chase` intro heading fades upward and disappears (`opacity: 0; translateY(-18px)`), letting the active dark **`Ask About Chase`** top nav pill anchor the page and giving the thread full vertical breathing room (`top: 10px`).
* **Centered `760px` Reading Column:** Both the active message thread (`#askThreadInner`, `max-width: 760px`) and the docked bottom composer (`width: min(760px, calc(100% - 48px))`) stay centered horizontally (while the scrollable container keeps the scrollbar flush at the right edge of the pane). Opening/closing the right-hand Evals drawer smoothly re-centers the column without stretching the composer full-width.
* **User Prompts:** Right-aligned dark pill bubble (`background: #121211`, `color: #f4f4f2`, `border-radius: 18px 18px 4px 18px`).
* **Retrieval Stage & Clickable Summary Toggle:**
  * While loading: pulsing dot indicator + cycling mono stage line + staggered retrieved source rows.
  * On completion: collapses into a clickable mono pill **`[● green pass dot] N sources retrieved · all claims verified ▾`** (`aria-expanded`) that toggles the inline source list open/closed on click.
* **AI Answer — Editorial Brief + Scannable Markdown (Approved Option #5A + #5B):**
  * **Container:** Borderless reading block sitting directly on `#f4f4f2` paper with a `1.5px` left vertical hairline (`border-left: 1.5px solid #d6d5cf`, darkening subtly on hover) and no circular dot avatar on finished answers. Quiet mono `CAREER INTELLIGENCE` eyebrow at top.
  * **Formatting:** Render light Markdown—concise lead-in paragraph, scannable bullet points with custom `4px` muted dot markers, **`**bold**`** project names/metrics, inline `` `code` `` chips, and clickable **`[n]`** citation pills (do **not** strip `[n]` markers from the answer text). Clicking any `[n]` badge loads that turn's sources into the Evals drawer, opens it if closed, and highlights/scrolls to the matching source card.
* **Per-Answer Action Footer:**
  * Quiet muted mono strip fading in directly beneath each completed answer (aligned with the left hairline):
    * **`Copy`** — copies clean plain text (stripping Markdown syntax and `[n]` citations, converting `- ` bullets to `• `) and flashes **`Copied ✓`** for `1.8s`.
    * **`Inspect sources →`** — opens the right-hand Quality & Evidence drawer populated with that specific turn's scores and passages.
* **Sequential Follow-Up Reveal:**
  * After the answer finishes, the `FOLLOW UP` mono label fades in first (`90ms`), followed by the 3 follow-up pills staggering in sequentially (`95ms` apart) with upward slide (`translateY(7px -> 0)`) and soft de-blur (`blur(2px -> 0)`), each with a subtle trailing `→` that nudges right on hover.
* **Composer Utility Row:** `↺ New conversation` reset button on the left + `Answer Quality Check ↗` drawer toggle on the right.
* **Evals Side Drawer Auto-Hide Rule (Critical):**
  * Auto-opens on the first answer (preserving existing behavior).
  * **MUST close immediately** whenever the user scrolls up toward Overview (`scrollTop / clientHeight < 0.88`) or clicks `Chase Sinclair` / `↑ Overview`. It must never remain floating over the Overview landing page.
  * Below `1024px`, overlay the drawer rather than pushing `<main>` with `marginRight: 332px`.
  * Light-mode contrast: use `--status-green-bg` (`rgba(63, 138, 82, 0.12)`) + `--status-green-text` (`#276738`) for `Pass` and `None` badges.

---

## 5. Acceptance Checklist
- [ ] `LEAD DATA SCIENTIST` fills horizontal container cleanly on `1280px–1920px` without stretched word gaps and wraps cleanly at `390px`.
- [ ] Email, LinkedIn, and GitHub stack vertically with aligned `16px` icon slots and backgroundless official SVGs.
- [ ] Constellation renders at `75%` visibility in charcoal `#121211` with quiet zones behind headline/bio, dims during active chat, and freezes statically under `prefers-reduced-motion`.
- [ ] Scrolling down or clicking `Ask about Chase ↓` / `Ask About Chase` transitions smoothly into `#ask` and updates the active dark pill in the top nav.
- [ ] Suggested Questions use the borderless Editorial Hairline Index, centered cleanly under the input bar, with working `↻ Shuffle` and 8-second auto-cycle.
- [ ] Active chat fades out the duplicate `Ask About Chase` title, centers the thread + composer inside `760px`, renders Editorial Brief answers with scannable Markdown + clickable `[n]` citations, provides a clickable retrieval summary toggle + `Copy` / `Inspect sources →` footer, and staggers follow-up chips sequentially.
- [ ] Submitting a question calls real `POST /chat`, opens the Quality & Evidence drawer, and clicking back to `Chase Sinclair` or scrolling back up to Overview immediately closes the drawer.
