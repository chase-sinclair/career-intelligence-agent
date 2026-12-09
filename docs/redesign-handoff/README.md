# Portfolio Frontend Redesign — Handoff Index

This folder contains the finalized design specifications and interactive HTML reference prototypes for redesigning the Career Intelligence Agent frontend (`frontend/`).

## Reading Order for Implementing Agents
1. **[`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md)** — Shared tokens (warm paper `#f4f4f2` palette, `General Sans` + `Geist Mono` typography, frosted top pill nav, Editorial Hairline Index pattern, constellation configuration, motion curves).
2. **[`IMPLEMENTATION_NOTES.md`](./IMPLEMENTATION_NOTES.md)** — Next.js App Router mapping, prototype scaffolding to omit, backend API/sessionStorage preservation rules, and non-regression guardrails.
3. **Page Specs (`pages/`) + Reference Prototypes (`prototypes/`)** — Read each `.md` contract alongside its matching `.html` visual reference for exact geometry, CSS tokens, SVGs, and transitions.

## Status by Page

| # | Route(s) | Spec | Reference Prototype | Status |
| :-: | :--- | :--- | :--- | :--- |
| 01 | `/` (Overview) + `/#ask` & `/knowledge-base` (Ask About Chase) | [`pages/01-overview-and-ask.md`](./pages/01-overview-and-ask.md) | [`prototypes/01-overview-ask.html`](./prototypes/01-overview-ask.html) | **Approved** |
| 02 | `/about` (Profile) | [`pages/02-profile.md`](./pages/02-profile.md) | [`prototypes/02-profile.html`](./prototypes/02-profile.html) | **Approved** |
| 03 | `/projects` (Projects Index) | [`pages/03-projects.md`](./pages/03-projects.md) | [`prototypes/03-projects.html`](./prototypes/03-projects.html) | **Approved** |
| 04 | `/how-it-works` (How It Works) | [`pages/04-how-it-works.md`](./pages/04-how-it-works.md) | *N/A (theme-only conversion)* | **Approved (Theme-Only)** |
| 05 | `/projects/modelpilot` (ModelPilot Case Study + `/projects` Card) | [`pages/05-modelpilot.md`](./pages/05-modelpilot.md) | [`prototypes/05-modelpilot.html`](./prototypes/05-modelpilot.html) | **Approved** |
| 06 | `/projects/ai-dispatcher` (The AI Dispatcher Case Study + `/projects` Card) | [`pages/06-ai-dispatcher.md`](./pages/06-ai-dispatcher.md) | [`prototypes/06-ai-dispatcher.html`](./prototypes/06-ai-dispatcher.html) | **Approved** |

## Non-Negotiable Guardrails
* Do **not** port the floating `⚙ Tune Prototype` drawer (`#protoPanel` / `.proto-fab`), prototype review-notes overlay (`.rn-*`), or alternative prototype toggles (`Slide Curtain`, `White Card`) into production Next.js code.
* Keep all live FastAPI integrations (`POST /chat`, `sessionStorage` logging for `/diagnostics`, etc.) intact.
* Keep all 9 standalone project case-study routes (existing 8 + new `/projects/modelpilot`) and 4 hidden routes (`/diagnostics`, `/admin`, `/job-preferences`, `/top-fit-jobs`) functional.
