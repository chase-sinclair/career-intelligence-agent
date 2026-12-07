# Page 02 Spec — Profile (`/about`)

> **Visual Reference:** `docs/redesign-handoff/prototypes/02-profile.html`
> **Layout Philosophy:** Open **Editorial Dossier** directly on `#f4f4f2` warm paper — replacing the legacy 5 stacked dashboard cards with numbered full-width sections (`01`–`04`) divided by `1px solid #d6d5cf` hairlines. Soft translucent visual stages (`.viz-stage`, `rgba(255,255,255,0.64)`) are reserved strictly for the two data visualizations (**01 Career Trajectory** and **03 Technical Skills Graph**).
> **Content Note:** Chase is currently updating his resume. Layout, interactions, and component contracts below are finalized; copy (including the **Client Project 03** placeholder slot at Booz Allen and the final Resume PDF file) will be swapped in cleanly when ready.

---

## 1. Global Chrome & Background
* **Navigation:** Uses the unified fixed frosted **`TopPillNav`** (`DESIGN_SYSTEM.md §3`) with **`Profile`** active (`aria-current="page"`, `#121211e6` fill / `#f4f4f2` text).
* **Masthead-Only Constellation Canvas:** Renders the charcoal `#121211` interactive constellation (`opacity: 0.65`, quiet zones over `[data-quiet-zone]` headline/bio) inside the top `520px` masthead band with a smooth vertical `mask-image` fade into `#f4f4f2`, so it never competes with the Trajectory curve or Skills Constellation below.

---

## 2. Masthead / Identity (Open on Paper)
* **Layout:** Asymmetric 2-column grid (`1.32fr 1fr`, `gap: 56px`, stacks `< 960px`).
* **Left Column:**
  * **No eyebrow** above the name (the active `Profile` nav pill already anchors the page).
  * **Display Name (`h1`):** `Chase ` (`#121211`, `500`) + `Sinclair` (`#8a8983`, `400`), `clamp(46px, 5.4vw, 76px)`, `letter-spacing: -0.045em`.
  * **Editorial Lede:** `clamp(18px, 1.85vw, 24px)`, base `#8a8983` with non-italic `#121211` emphasized spans (*production analytics*, *RAG pipelines*, *agentic systems*, *Booz Allen Hamilton*).
  * **Two-Tier Action & Contact Block:**
    1. **CTA Row:** Primary dark pill **`Ask about my experience ↗`** (`/#ask`) + quiet secondary ghost pill **`Resume PDF ↓`** (`height: 40px`, `border: 1px solid #d6d5cf`, translucent white fill — deliberately understated so it never competes with the dark CTA).
    2. **Dedicated Contact Strip (below CTAs):** `chase.sinclair.work@gmail.com` · `LinkedIn` · `GitHub` with clean backgroundless official icons and animated `1px` `#121211` hover underlines.
* **Right Column — `At a Glance` Hairline Table (4 Calm Rows, No KPI Mashup):**
  * Eyebrow `AT A GLANCE` over `1px solid #d6d5cf`, followed by 4 key/value rows (`1px solid #e2e1dc`):
    1. `CURRENT` — Lead Data Scientist · Booz Allen Hamilton (`Associate · Mar 2022 – Present`)
    2. `EDUCATION` — B.S., Computational Modeling & Data Analytics (`Minor in Statistics · Virginia Tech · 2021`)
    3. `LOCATION` — New York, NY (`Open to NYC, SF, or remote roles`)
    4. `FOCUS` — Applied AI, RAG & Data Engineering (`Production LLM systems, evaluation harnesses & cloud ETL`)
* **Quiet Section Jump Bar (`01`–`04`):**
  * Full-width mono anchor strip separated by `1px solid #e2e1dc` directly beneath the masthead:
    `01 Trajectory` · `02 Experience` · `03 Skills` · `04 Certifications` + `Jump to section ↓`
  * Smooth-scrolls to each section (`scroll-margin-top: 84px`).
* **Masthead Loading Choreography (Gated on `prefers-reduced-motion`):**
  1. `Chase` / `Sinclair` rise word-by-word out of `clip-path` masks (`40ms`, `130ms`).
  2. Editorial lede fades/de-blurs word-by-word (`blur(4px) -> 0`, `20ms/word` from `130ms`).
  3. `At a Glance` hairlines draw left-to-right (`scaleX(0 -> 1)`) while each row staggers in (`80ms` apart).
  4. CTA row (`300ms`), contact strip (`380ms`), and Jump Bar (`440ms`) settle smoothly in.

---

## 3. Section `01` — Career Trajectory
* **Header:** `01 CAREER TRAJECTORY` / `Progression & what's next` + 3 quick-jump legend pills (`Internships (2020–21)`, `Booz Allen (2022–Present)`, `What's Next?`).
* **Chart Visuals (inside `.viz-stage`):**
  * **Proportional SVG (`viewBox="0 0 1000 296"`, `preserveAspectRatio="xMidYMid meet"`):** Never stretches circles into ovals; wraps in clean horizontal scroll (`min-width: 680px`) on narrow mobile viewports.
  * **Verified vs. Projected Curve:** Solid Catmull-Rom curve from `EmPowerYu` → `Lead Data Scientist` (with Internships `#2f5d8c` and Booz Allen `#5a4b8a` overlays), transitioning to a **dashed green projection line** (`#3f8a52`, `stroke-dasharray="5 5"`) from `Lead Data Scientist` → `What's Next?`.
  * **Quiet Year Baseline:** Subtle `y = 266` hairline with mono ticks (`2020`, `2021`, `2022`, `2023`, `2024 – NOW`, `NEXT →`).
* **Scroll-Triggered Motion:** Observed via `IntersectionObserver` (`threshold: 0.25`): draws verified curve left-to-right via exact `getTotalLength()` (`1050ms`), pops all 8 nodes sequentially (`90ms` stagger), and fades in the dashed future projection.
* **Always-Visible Milestone Readout Bar (Directly Below Curve):**
  * Defaults to **`What's Next?`** (`08 / 08`) so recruiter target-role preferences are immediately visible without hover traps.
  * Updates on hover/click of any node, legend pill, or the **`08 / 08  ←  →`** chronological stepper (`145ms` smooth cross-fade + `translateY(5px)`).

---

## 4. Section `02` — Professional Experience (Option A)
* **Layout:** Open 2-column editorial split directly on `#f4f4f2` paper (`320px` hairline role index on left + right reading column separated by `1px solid #e2e1dc`, stacking `< 920px`). Zero outer cards.
* **Left Role Index:** 4 roles (`Lead Data Scientist · Booz Allen Hamilton`, `Data Scientist Intern · Lockheed Martin`, `AI Intern · R42 Group`, `Data Analytics Intern · EmPowerYu`). Active role displays a crisp `2px` left `#121211` bar.
* **Right Detail Panel:**
  * **Booz Allen Hamilton (Two-Tier Progressive Disclosure):**
    * Primary frosted segmented pill: **`Client Work · 3`** | **`Internal Work`**.
    * Under **`Client Work`**: quiet **underlined hairline sub-tabs** (`border-bottom: 1px solid #e2e1dc`, active `1.5px` `#121211` underline — visually distinct from the pill above):
      1. `01 DHS / FEMA` (*DisasterAssistance.gov — Metrics & Production RAG*)
      2. `02 DOL Apprenticeship` (*Office of Apprenticeship — Grants Data Modernization*)
      3. `03 Client Project 03` (*Placeholder slot for Chase's updated 3rd client engagement*)
    * Under **`Internal Work`**: single scannable view grouped cleanly into *Leadership & Intern Mentorship*, *Applied GenAI Prototyping*, and *Business Development & Proposals* (no extra sub-tabs).
  * **Internships (`Lockheed Martin`, `R42 Group`, `EmPowerYu`):** No toggles or sub-tabs.
  * **Content & Motion Upgrades:**
    * Compact mono **Engagement Metadata Strip** directly above each engagement's bullets (`Role · Team Size · Key Stack`).
    * Smooth `145ms` cross-fade when switching roles/work types/projects, with bullets staggering in sequentially (`42ms` apart).
    * Quiet bottom RAG tie-in link (**`Ask about [engagement] ↗`**) navigating to Ask About Chase with a contextual pre-filled question (e.g., `/?q=...#ask`).

---

## 5. Section `03` — Technical Skills
* **Header:** `03 TECHNICAL SKILLS` / `Stack & capabilities` + right-side **`Graph | List`** segmented pill toggle.
* **Default View:** **`Graph` is the default across all viewports**; visitors can switch to **`List`** anytime (smooth `160ms` cross-fade).
* **Graph View (inside `.viz-stage`):**
  * 40-node, 6-cluster zoomable SVG (`viewBox="20 -28 1310 540"`), warm-editorial cluster colors (`DESIGN_SYSTEM.md`).
  * **Clickable Inline Cluster Headings:** Colored uppercase mono labels (`DATA & CLOUD`, `AI / GENAI`, `LEADERSHIP`, `VISUALIZATION`, `AI PLATFORMS & APIS`, `AUTOMATION`) positioned directly above each cloud; clicking any label or node zooms smoothly into that cluster (`680ms` eased `viewBox` tween) while fading out all 6 inline labels in favor of the top-left `Focused on [Category]` title overlay.
  * **Scroll-Triggered Reveal:** Observed via `IntersectionObserver` (`threshold: 0.22`): nodes pop in cluster-by-cluster (`75ms` cluster stagger + `18ms` node stagger), followed by edges fading in (`260ms` delay) so the network links up. Gentle drift loop gated on `prefers-reduced-motion`.
* **List View (On-the-Paper Editorial Hairline Grid):**
  * Borderless 3-column × 2-row category grid (`2` cols `< 960px`, `1` col `< 580px`) directly on `#f4f4f2` paper. Each category uses a colored dot + mono header over `1px solid #d6d5cf`, followed by a 2-column hairline item list (`1px solid #e2e1dc`, zero white tag boxes).

---

## 6. Section `04` — Certifications + Closing Strip
* **Issuer Tabs (Directly on Paper — Zero Double-Box):**
  * Combined `Amazon` + `AWS` into **`AWS (7)`**.
  * Frosted pill filter bar: **`All 14`** (default), **`AWS 7`**, **`Anthropic 5`**, **`Google 1`**, **`IBM 1`**.
* **Directory & Motion:**
  * Borderless 2-column hairline list (`1` col `< 720px`) with subtle green checkmarks.
  * Right-aligned mono issuer tags appear on **`All 14`** and **hide automatically** when filtered to a single issuer.
  * Switching tabs runs a crisp `120ms` fade + `25ms` per-row stagger reveal.
* **Closing Strip:**
  * Full-width top hairline footer: *"Want to dig into a specific role or technical decision?"* paired with **`Ask About Chase ↗`** (dark pill), **`View Projects →`** (frosted pill), and **`Resume PDF ↓`** (ghost pill).

---

## 7. Prototype Scaffolding to Omit in Production
* Drop the floating bottom-right **`↻ Replay Intro`** button (`#replayIntroBtn`).
* Drop the two inline **`↻ Replay`** mini buttons inside `01 Career Trajectory` (`#replayTrajBtn`) and `03 Technical Skills` (`#replaySkillsBtn`).
* Replace toast stub clicks with real Next.js navigation (`<Link>`), real PDF download (`/resume.pdf`), and real query-param handoff to Ask About Chase (`/?q=<encoded>#ask`).

---

## 8. Acceptance Checklist
- [ ] Masthead renders directly on `#f4f4f2` with no eyebrow above `Chase Sinclair`, 2-tier CTA + contact layout, 4-row `At a Glance` (`Current`, `Education`, `Location`, `Focus`), `01–04` Jump Bar, and smooth entrance choreography.
- [ ] `01 Career Trajectory` draws on scroll, renders a dashed green future projection to `What's Next?` with year baseline ticks, preserves round dots (`xMidYMid meet`), and defaults the always-visible readout to `What's Next?` with a working `08 / 08 ← →` stepper.
- [ ] `02 Professional Experience` provides `Client Work · 3 | Internal Work` toggle + 3 underlined client sub-tabs on Booz Allen, toggle-free internships, compact metadata strip, staggered bullets, and working RAG tie-in links.
- [ ] `03 Technical Skills` defaults to `Graph` on all viewports, triggers cluster pop-in + edge link-up on scroll, displays clickable inline cluster titles that hide on zoom, and cross-fades cleanly to the borderless hairline `List` view.
- [ ] `04 Certifications` combines Amazon + AWS into `AWS 7`, hides redundant issuer tags on filtered tabs, staggers rows smoothly on filter change, and includes `Resume PDF ↓` in the Closing Strip.
- [ ] All animations respect `prefers-reduced-motion: reduce`.
