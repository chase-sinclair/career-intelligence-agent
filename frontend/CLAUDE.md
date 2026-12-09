# Frontend — Career Intelligence Agent

## Stack
Next.js App Router, TypeScript, Tailwind CSS

## Design
The public site uses the **Warm Paper** design system: paper `#f4f4f2`, ink `#121211`, General
Sans and Geist Mono, one global `TopPillNav`. Source of truth is `docs/redesign-handoff/` at the
repo root; the root `CLAUDE.md` section "Warm Paper Design System" summarizes it.

## Pages
- /                  → Overview + Ask About Chase scroll-snap deck (`components/home/HomeDeck.tsx`)
- /knowledge-base    → The same `AskAboutChase` on its own route, for bookmarks and `?q=` links
- /about             → Profile (`components/profile/`, data in `lib/profile-data.ts`)
- /projects          → Filterable split index + sticky dossier (`components/projects/ProjectsIndex.tsx`,
                       data in `lib/projects-data.ts`, preview plates in `components/projects/visuals.tsx`)
- /projects/[slug]   → Catch-all for slugs with no standalone page; redirects to /projects?open=<slug>
- /projects/deallens → Standalone DealLens case study (own implementation, not the shared chrome)
- /projects/kb-agent → Case study on the shared chrome (section modules in `components/kb-agent/`)
- /projects/ai-evaluation-lab         → Case study on the shared chrome (scorecard, data in `lib/eval-lab-data.ts`)
- /projects/ai-venture-architect      → Case study on the shared chrome (preliminary)
- /projects/peai-chat-assistant       → Standalone case study (8 sections, no sticky mechanic)
- /projects/peai-book-ml-model-matrix → Standalone case study (7 sections, sticky AbilityGrid)
- /projects/modelpilot               → Standalone case study (7 sections, `components/modelpilot/`,
                                       data in `lib/modelpilot-data.ts`, CSS scoped under `.modelpilot`)
- /projects/ai-dispatcher            → Standalone case study (9 sections, `components/ai-dispatcher/`,
                                       data in `lib/ai-dispatcher-data.ts`, CSS scoped under `.ai-dispatcher`)
- /how-it-works      → How It Works (theme-only Warm Paper pass)
- /diagnostics       → Answer Quality Check (session-based, reads from sessionStorage, linked from the Ask panel)
- /job-preferences   → Job preferences editor (HIDDEN from nav — backend intact)
- /top-fit-jobs      → Ranked jobs with fit scoring, shortlist workflow (HIDDEN from nav — backend intact)
- /admin             → Demo Lab (HIDDEN from nav — backend intact)

## API Calls
All API calls go to the FastAPI backend. Base URL in env var NEXT_PUBLIC_API_URL (default: http://127.0.0.1:8765).
- POST /chat → answer + sources + evidence + scores
- GET /profile → structured profile data
- GET /about-content → about page copy
- GET /projects → project card data
- POST /upload → multipart file upload
- POST /ingest/rebuild → trigger ingestion
- POST /profile/generate → regenerate profile
- GET /admin/status → processing status
- GET/PUT /job-preferences → job preferences
- GET /jobs/top-fit → ranked job list
- GET/PUT /job-sources → ATS source management
- GET /job-source-packs → discovery pack presets
- POST /job-source-packs/{id}/apply → apply a pack
- POST /jobs/refresh → live job refresh
- GET/PUT /jobs/shortlist + /jobs/{id}/shortlist → shortlist management

## Navigation (Public — Recruiter Facing)
`components/TopPillNav.tsx`, rendered once in `app/layout.tsx`. There is no sidebar and no
per-page TopNav. Items:
- Chase Sinclair → / (Overview)
- Ask About Chase → /#ask (on `/` it scrolls the deck; highlight follows scroll position)
- Profile → /about
- Projects → /projects (also active on every /projects/<slug>)
- How It Works → /how-it-works

Hidden routes (/job-preferences, /top-fit-jobs, /admin, /diagnostics) still work by URL; they are
just not in the nav.

## Layout Convention
- `TopPillNav` floats fixed over the page, so content needs top padding to clear it. The shared
  case-study shell uses `pt-24`; `/projects` and `/about` set theirs in scoped CSS
- At 390px the nav wraps to two rows and crowds the case-study back link. Known, not yet fixed
- `?q=<question>` prefills and focuses the Ask composer on `/` and `/knowledge-base`. It never
  sends on its own. Build these links with `assistantHref()` in `components/case-study/ProjectClosing.tsx`

## Standalone vs overlay projects
Index rows open the `ProjectDeepDive` overlay unless their slug is in `STANDALONE_ROUTES` at the
top of `app/projects/page.tsx`, in which case the click routes to a real page under
`app/projects/<slug>/`. A static segment takes precedence over the `[slug]` catch-all, so those
pages are authoritative without touching `[slug]`.

To add a project: add its entry to `PROJECT_DETAILS` (`lib/project-details.ts`) and to `CONFIG`
in `lib/projects-data.ts`, give it a plate in `components/projects/visuals.tsx`, and once its page
exists, create the directory and add the slug to `STANDALONE_ROUTES`.

All eight slugs are currently in the set, so the overlay has no live path into it. It is kept as
the fallback for a project added before its page exists.

## Conventions
- All interactive pages use 'use client'
- Tailwind for most styling. Long-form editorial pages (how-it-works, the PEAI case studies)
  use `<style jsx global>` scoped under a page-root class for what Tailwind cannot express
  (keyframes, nth-child stagger, media queries), never globals.css. The redesigned index and
  profile pages keep theirs in a scoped CSS module constant (`projects-css.ts`, `profile-css.ts`)
- Fonts come from tokens: `var(--font-sans)` and `var(--font-mono)`. No `'JetBrains Mono'` or
  other font-family literals in page CSS
- The three shared-chrome case studies (KB Agent, the Lab, AI Venture Architect) are the exception: they import
  `components/case-study/chrome.tsx`, which emits one `.case-study`-scoped sheet through a
  plain `<style>` tag because it is composed from a constant plus each page's `extraCss`.
  Build a new case study on that module, not by copying a page. DealLens and the two PEAI
  pages predate it and are not to be migrated unless asked
- `Eyebrow`, `Heading2`, `Divider` come from `components/shared/typography.tsx` — import, do not
  redefine
- Text on an accent fill must be `var(--accent-ink)`; `--accent` is ink (`#121211`) under Warm Paper
- `FeaturedProject`, `ProjectCard`, `GlassCard` and `AnimatedReveal` are no longer imported
  anywhere. Do not build on them
- No shadcn/ui components currently active (plain Tailwind components throughout)
- Custom Tailwind tokens: primary, secondary, tertiary, surface, on-surface, surface-container-low/high/highest/lowest, outline-variant, etc.
