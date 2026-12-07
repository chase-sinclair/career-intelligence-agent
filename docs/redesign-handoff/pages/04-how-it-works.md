# Page 04 — How It Works (`/how-it-works`)

**Status:** Theme-Only Conversion (Deferred Content Redesign)  
**Target Route:** `frontend/app/how-it-works/page.tsx` + `frontend/components/how-it-works/*`  
**Reference Prototype:** *Intentionally omitted* — see scope decision below.

---

## 1. Scope Decision (IMPORTANT)
Chase plans to rethink and significantly simplify the content and structure of `/how-it-works` in a future pass.

**For this initial redesign implementation:**
* **DO:** Convert the **existing** `/how-it-works` page and its 12 existing components in `frontend/components/how-it-works/` into the new **Warm Paper Editorial** theme so it stays visually cohesive with `/`, `/about`, and `/projects`.
* **DO NOT:** Rewrite the copy, restructure sections, remove/add sections, or re-engineer the layout or interactive SVG animations yet. Leave content simplification and structural redesign for a dedicated follow-up pass.

---

## 2. Theme-Only Conversion Checklist

### Global Chrome & Page Canvas
* Replace `<TopNav subtitle="How It Works" />` and legacy left-sidebar offset (`pl-5`) with the shared **Fixed Frosted Top Pill Navigation** (`TopPillNav`), with **`How It Works`** marked `aria-current="page"`.
* Apply the warm paper canvas (`#f4f4f2`) and ink hierarchy (`#121211` primary ink, `#6d6c66` muted, `#8a8983` lede/secondary, `#d6d5cf` / `#e2e1dc` hairlines).
* Ensure top padding clears the fixed pill nav (`pt-28` / `~112px–126px`) and content stays centered in the standard `max-w-[1260px]`–`1280px` container.

### Typography
* Switch headings and body copy to **`General Sans`** (`400` / `500` / `600`) and technical labels/model pills to **`Geist Mono`**.
* Remove `font-serif italic` (`Instrument Serif`) from the closing quote if still present, rendering it cleanly in `General Sans` with dark/muted ink contrast (`#121211` / `#8a8983`).

### Surfaces, Borders & Accent Mapping
* Map legacy CSS variables cleanly to the Warm Paper tokens (`DESIGN_SYSTEM.md`):
  * `--bg` → `#f4f4f2`
  * `--ink` / `--ink-rgb` → `#121211` / `18, 18, 17`
  * `--panel` / `--panel-2` → `rgba(255, 255, 255, 0.64)` with `1px solid #e2e1dc` border (instead of legacy slate/teal fills)
  * `--accent` / `--accent-rgb` → `#121211` (primary monochrome emphasis) and `#3f8a52` (semantic green for verification/pass/orchestration highlights in diagrams and badges, using `#276738` text on `rgba(63, 138, 82, 0.11)` fill for AA contrast)
* Re-theme the two closing CTA links (`Ask About Chase →` and `View Projects →`) to match the unified primary solid dark pill (`.cta-dark-pill`) and secondary frosted ghost pill (`.cta-ghost-pill`) from `DESIGN_SYSTEM.md`, pointing `Ask About Chase` to `/#ask` (or `/knowledge-base`) and `View Projects` to `/projects`.

### Existing SVG Diagrams (`frontend/components/how-it-works/*`)
* Keep all existing scene components, geometry, copy, and animation triggers intact (`IntroScene`, `KnowledgeBaseScene`, `PipelineSection`, `QueryRewriteScene`, `RetrievalScene`, `GateScene`, `GenerationScene`, `EvaluationScene`, `QualityScene`, `StackScene`, `SceneFrame`, `ChapterLayout`).
* Update their SVG fill/stroke/text colors from legacy slate/teal tokens to the warm paper palette (`#ffffff` card fills, `#d6d5cf` neutral strokes, `#121211` primary ink, `#6d6c66` muted labels, `#3f8a52` / `#276738` semantic pass/gate highlights).
* Keep the corpus snapshot (`19` artifacts, `91` chunks, `October 2026`) and the honest no-aggregate-scores note unchanged.

---

## 3. Deferred for Future Content Revision Pass
When Chase revisits `/how-it-works` for its dedicated simplification pass, note these open items from early review:
* Simplify overall copy volume and page length.
* Rework `02 The Pipeline` scroll-to-visual pacing if keeping scrollytelling (wider desktop stage height + continuous viewport-anchor tracking instead of narrow `IntersectionObserver` thresholds).
* Keep `04 Tech Stack` calm and minimal without heavy animation choreography.
* Re-evaluate whether `Platform Vision` is needed or should be cut down to just the closing CTAs.
