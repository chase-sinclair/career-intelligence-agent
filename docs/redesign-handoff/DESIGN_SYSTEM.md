# Portfolio Frontend Redesign — Design System

> **Status:** Active design system (supersedes the legacy dark-mode `docs/DESIGN.md` and the Slate/Teal palette once implemented).
> **Creative Direction:** Warm editorial minimalism inspired by [lucaslima.design](https://www.lucaslima.design/) combined with Chase Sinclair's interactive constellation canvas and grounded RAG Career Intelligence workspace.

---

## 1. Color Palette

All surfaces shift from Slate/Teal (`#DDE2E5` / `#0A6059`) to warm editorial paper with monochrome charcoal ink and restrained semantic green.

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--bg` / `--paper` | `#f4f4f2` | Primary page canvas ground |
| `--paper-rgb` | `244, 244, 242` | Translucent washes, top header fade mask |
| `--surface` | `rgba(255, 255, 255, 0.72)` | Translucent elevated surfaces |
| `--surface-solid` | `#ffffff` | Solid white cards, drawers, focused inputs |
| `--ink` | `#121211` | Primary text, headlines, active buttons, dark pill active fill |
| `--ink-rgb` | `18, 18, 17` | Constellation nodes/edges, subtle shadows, focus rings |
| `--muted` | `#6d6c66` | Eyebrows, secondary links, metadata, timestamps |
| `--lede` | `#8a8983` | Base color of large editorial bio statements (contrasted with `--ink` `<em>` spans) |
| `--rule` | `#d6d5cf` | Section header hairlines, input borders, pill borders |
| `--rule-soft` | `#e2e1dc` | List row dividers (Expertise, Suggested Questions, drawer dividers) |
| `--pill` | `rgba(228, 228, 224, 0.62)` | Top navigation pill resting fill (`#e4e4e09e`) |
| `--pill-hover` | `rgba(214, 214, 209, 0.80)` | Top navigation pill hover fill (`#d6d6d1cc`) |
| `--pill-active` | `rgba(18, 18, 17, 0.90)` | Active navigation pill fill (`#121211e6`), text uses `--paper` |
| `--status-green` | `#3f8a52` | "Open to work" dot, subtle active constellation halos, pass states |
| `--status-green-text` | `#276738` | High-contrast text inside light-mode Pass / None pills |
| `--status-green-bg` | `rgba(63, 138, 82, 0.12)` | Light-mode Pass / None badge fill (border `rgba(63, 138, 82, 0.28)`) |

### Warm-Editorial Data-Viz & Cluster Palette (Profile `/about`)
Muted earth and slate jewel tones tuned specifically for legibility on `#f4f4f2` paper and translucent white `.viz-stage` frames:

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--viz-intern` / `--sk-viz` | `#2f5d8c` | Trajectory Internships segment · Skills Visualization cluster |
| `--viz-bah` / `--sk-platform` | `#5a4b8a` | Trajectory Booz Allen segment · Skills AI Platforms & APIs cluster |
| `--viz-next` | `#3f8a52` | Trajectory dashed future projection & `What's Next?` node |
| `--sk-ai` | `#2c6e49` | Skills AI / GenAI cluster |
| `--sk-data` | `#a85527` | Skills Data & Cloud cluster |
| `--sk-auto` | `#9a3f63` | Skills Automation cluster |
| `--sk-lead` | `#6d6c66` | Skills Leadership cluster |

---

## 2. Typography

### Font Families
* **Primary Display & UI (`--font-sans`):** `General Sans` (Fontshare — self-host `.woff2` files for weights `400`, `500`, `600` via `next/font/local` in `frontend/app/layout.tsx`). Fallback: `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`.
* **Metadata, Eyebrows & Citations (`--font-mono`):** `Geist Mono` (`400`, `500`, self-hosted or `next/font/google` `Geist_Mono`) or `JetBrains Mono` fallback.
* **Deprecated:** Remove `Instrument Serif` (no longer used in hero or Ask About Chase), `Space Grotesk`, and external `Material Symbols Outlined` `<link>` stylesheet on public routes.

### Core Type Scale
* **Hero Edge-to-Edge Display (`h1`):** `font-weight: 500`, `line-height: 0.90`, `letter-spacing: -0.045em`, `text-transform: uppercase`, tight `0.21em` word gap, dynamically fitted to span the container width cleanly on desktop (`> 680px`), wrapping cleanly on mobile.
* **Editorial Bio (`p.lede`):** `clamp(22px, 2.95vw, 44px)`, `font-weight: 400`, `line-height: 1.18`, `letter-spacing: -0.03em`, `max-width: 27ch`, base color `--lede` (`#8a8983`) with non-italic `<em>` highlights in `--ink` (`#121211`).
* **Section Display (`Ask About Chase`):** `clamp(34px, 4.4vw, 52px)`, `letter-spacing: -0.04em`, leading phrase in `--lede` (`400`) + subject in `--ink` (`500`).
* **Eyebrows & Tags:** `var(--font-mono)`, `9.5px–11.5px`, `letter-spacing: 0.08em–0.12em`, `text-transform: uppercase`, color `--muted`.
* **Navigation Pills:** `15px` (`13px` mobile), `font-weight: 500`, `letter-spacing: -0.01em`.
* **Body / Chat Prose:** `14.5px–15px`, `line-height: 1.55–1.68`, color `--ink`.

---

## 3. Global Navigation Chrome (Replaces Hover Sidebar + Static TopNav)

* **Fixed Top Pill Bar:** `position: fixed; top: 16px; left: var(--gutter); right: var(--gutter); z-index: 40;` with `--gutter: clamp(20px, 2.4vw, 32px)`.
* **Backdrop Mask:** `92px` top gradient fade (`linear-gradient(var(--paper) 30%, transparent)`) + `backdrop-filter: blur(6px)` with vertical `mask-image` so scrolled content dissolves softly beneath the pills.
* **Left Pill Group:** `Chase Sinclair` (`/`), `Ask About Chase` (`/#ask` or `/knowledge-base`), `Profile` (`/about`), `Projects` (`/projects`), `How It Works` (`/how-it-works`).
* **Right Pill Group:** `Open to work` pill (`hidden <= 900px`) with pulsing `7px` `#3f8a52` status dot (`box-shadow: 0 0 0 3px rgba(63, 138, 82, 0.18)`).
* **Pill Geometry:** `height: 42px`, `padding: 0 18px` (expands to `0 21px` on hover), `border-radius: 99px`, `border: none`, `backdrop-filter: blur(14px) saturate(1.4)`. Active route uses `--pill-active` fill and `--paper` text.
* **Deprecations:** Remove the hidden `20px` left-edge hover `Sidebar.tsx` and the non-interactive breadcrumb `TopNav.tsx` on redesigned public routes.

---

## 4. Signature Patterns

### Editorial Hairline Index (Expertise, At a Glance, Suggested Questions & Skills List)
* Avoid heavy boxes/borders for content sections, lists, and prompt pickers. Let editorial sections sit directly on `#f4f4f2` paper separated by full-width `1px solid #d6d5cf` hairlines and generous vertical rhythm.
* Reserve soft translucent inset stages (`.viz-stage`: `background: rgba(255, 255, 255, 0.64); border: 1px solid #e2e1dc; border-radius: 14px`) strictly for interactive data visualizations (Career Trajectory, Skills Constellation).
* Structure: uppercase mono header (`padding-bottom: 8px; border-bottom: 1px solid #d6d5cf`), followed by a `minmax(0, 1fr) minmax(0, 1fr)` 2-column grid of borderless rows separated by `1px solid #e2e1dc`.
* Interactive rows (e.g., Suggested Questions): animated `::after` `1px` `#121211` underline sweeping `scaleX(0 -> 1)` from left on hover + subtle `→` arrow sliding `translateX(4px)`.
* **Secondary Ghost Pill (`.cta-ghost-pill`):** Used for understated secondary actions like `Resume PDF ↓` next to a solid dark `#121211` primary CTA — `height: 40px`, `border-radius: 99px`, `border: 1px solid #d6d5cf`, `background: rgba(255, 255, 255, 0.55)`, darkening border to `#121211` and lifting to `#ffffff` on hover.

### Constellation Background (`ConstellationCanvas`)
* Retains Chase's interactive drifting node-and-edge canvas physics, mouse proximity glow, quiet-zone attenuation behind `[data-quiet-zone]` text, and `prefers-reduced-motion` static fallback.
* **New Light-Paper Tuning:**
  * Base visibility multiplier: **`0.75` (`75%`)** on Overview & Ask intro; dims down to `~14%` (`0.75 * 0.18`) once an active chat conversation starts.
  * Node/edge color: neutral charcoal `rgba(18, 18, 17, ...)` (replacing teal).
  * Breathing active-node halo (~22% of nodes): restrained `rgba(63, 138, 82, ...)` soft green wash.
  * Density: `~60` nodes, `132px` edge connection distance, `152px` cursor glow radius.

### Motion Curves
* Primary spring-like ease-out: `cubic-bezier(0.16, 1, 0.3, 1)`
* Micro-interaction / underline ease: `cubic-bezier(0.23, 1, 0.32, 1)`
* Entrance choreography (Overview):
  * Headline words rise from `translateY(105%)` inside `clip-path: inset(-0.12em -0.25em 0)` (`850ms`, staggered `80ms`).
  * Header pills, contact stack, and Expertise grid settle from `translateY(-6px)` (`550ms`, staggered).
  * Editorial bio words fade in from `opacity: 0; filter: blur(4px); transform: translateY(0.14em)` (`800ms`, staggered `32ms/word`).
