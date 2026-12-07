'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import ConstellationCanvas from '@/components/ConstellationCanvas'
import { askHref } from '@/lib/profile-data'
import {
  FILTERS, PROJECTS, PROJECT_COUNT, filterProjects,
  type FilterId, type Project,
} from '@/lib/projects-data'
import { ArrowUpRight, prefersReducedMotion, useSwap } from '@/components/profile/hooks'
import { PROJECTS_CSS } from './projects-css'
import { ProjectVisual } from './visuals'

/** Below this width the sticky dossier hides and rows expand inline. */
const COMPACT_QUERY = '(max-width: 1020px)'

const pad2 = (n: number) => String(n).padStart(2, '0')

interface Props {
  /** Slugs with their own page under app/projects/<slug>/. */
  standalone: ReadonlySet<string>
  /** Opens the ProjectDeepDive overlay for a slug without a page. */
  onOpenOverlay: (slug: string) => void
}

function GitHubIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.06-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22 0 1.61-.01 2.9-.01 3.29 0 .32.22.7.83.58C20.56 22.3 24 17.8 24 12.5 24 5.87 18.63.5 12 .5z" />
    </svg>
  )
}

function StatusChip({ p }: { p: Project }) {
  return (
    <span className={`pv-status${p.statusDot === 'filled' ? ' is-live' : ''}${p.statusTone === 'accent' ? ' is-accent' : ''}`}>
      {p.statusDot !== 'none' && <span className={`sdot ${p.statusDot}`} aria-hidden="true" />}
      {p.statusLabel}
    </span>
  )
}

/** Everything below the dossier's top bar. Shared by the sticky and inline views. */
function DossierBody({ p, inline, onOpen }: {
  p: Project
  inline: boolean
  onOpen: (e: MouseEvent<HTMLAnchorElement>, slug: string) => void
}) {
  return (
    <>
      <div className="pv-media"><ProjectVisual slug={p.slug} /></div>

      {!inline && (
        <div>
          <p className="pv-title">{p.title}</p>
          <p className="pv-descriptor">{p.descriptor}</p>
        </div>
      )}

      <p className="pv-summary">{p.summary}</p>

      {p.stats.length > 0 && (
        <div className="pv-stats">
          {p.stats.slice(0, 2).map(s => (
            <div key={s.label} className="pv-stat">
              <p className="pv-stat-val">{s.value}</p>
              <p className="pv-stat-lbl">{s.label}</p>
            </div>
          ))}
        </div>
      )}

      <div className="pv-proof-box">
        {p.nodes ? (
          <>
            <p className="pv-proof-kicker">How it runs</p>
            <ol className="pv-nodes">
              {p.nodes.map((n, i) => (
                <li key={n}>
                  <span className={`pv-node-chip${i === p.nodes!.length - 1 ? ' is-end' : ''}`}>{n}</span>
                  {i < p.nodes!.length - 1 && <span className="pv-node-arr" aria-hidden="true">→</span>}
                </li>
              ))}
            </ol>
          </>
        ) : (
          <>
            <p className="pv-proof-kicker">Architecture &amp; proof</p>
            <p className="pv-proof-text">{p.proof}</p>
          </>
        )}
      </div>

      <ul className="pv-stack" aria-label="Tech stack">
        {p.stack.map(t => <li key={t} className="stack-chip">{t}</li>)}
      </ul>

      <div className="pv-actions">
        <div className="pv-cta-group">
          <Link className="cta-dark-pill" href={`/projects/${p.slug}`} onClick={e => onOpen(e, p.slug)}>
            {p.ctaLabel} →
          </Link>
          <Link className="cta-ghost-pill" href={askHref(p.askPrompt)}>
            <span>Ask about this</span>
            <ArrowUpRight size={12} />
          </Link>
        </div>
        {p.source && (
          <a className="source-link" href={p.source.href} target="_blank" rel="noreferrer">
            {p.source.kind === 'repo' ? <><GitHubIcon />{p.source.label}</> : <>{p.source.label} ↗</>}
          </a>
        )}
      </div>
    </>
  )
}

/**
 * /projects: a masthead with category filters over a split index. The left
 * column lists every project; the right column is a sticky dossier for the
 * active one. Hover, focus or ↑/↓ changes the dossier; a click opens the case
 * study. At 1020px and below the dossier opens inline under the tapped row.
 */
export default function ProjectsIndex({ standalone, onOpenOverlay }: Props) {
  const [entered, setEntered] = useState(false)
  const [filter, setFilter] = useState<FilterId>('all')
  const [active, setActive] = useState(PROJECTS[0].slug)
  const [openSlug, setOpenSlug] = useState<string | null>(PROJECTS[0].slug)
  const [compact, setCompact] = useState(false)
  const [shownSlug, swapping] = useSwap(active, 105)
  const linkRefs = useRef(new Map<string, HTMLAnchorElement>())
  const previewRef = useRef<HTMLElement>(null)
  // Scrolling a row into view slides the list under a resting pointer, and the
  // browser fires mouseenter on whatever lands there. Hover is ignored briefly
  // after keyboard steps so it cannot steal the selection back.
  const keyNavAt = useRef(0)

  const visible = filterProjects(filter)
  const shown = PROJECTS.find(p => p.slug === shownSlug) ?? PROJECTS[0]

  // Masthead entrance.
  useEffect(() => {
    if (prefersReducedMotion()) { setEntered(true); return }
    let raf = 0
    const id = window.setTimeout(() => { raf = requestAnimationFrame(() => setEntered(true)) }, 60)
    return () => { clearTimeout(id); cancelAnimationFrame(raf) }
  }, [])

  useEffect(() => {
    const mq = window.matchMedia(COMPACT_QUERY)
    const sync = () => setCompact(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  // Stick below the nav when the dossier fits the viewport. On a short screen
  // the offset goes negative, so the dossier scrolls until its bottom edge is
  // in view and sticks there instead of being cut off.
  useEffect(() => {
    const col = previewRef.current
    if (!col || typeof ResizeObserver === 'undefined') return
    const place = () => {
      const top = Math.min(86, window.innerHeight - col.offsetHeight - 16)
      col.style.top = `${top}px`
    }
    const ro = new ResizeObserver(place)
    ro.observe(col)
    window.addEventListener('resize', place)
    place()
    return () => { ro.disconnect(); window.removeEventListener('resize', place) }
  }, [])

  // ↑ / ↓ step through the visible list on desktop.
  useEffect(() => {
    if (compact) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      const t = e.target as HTMLElement | null
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return
      const idx = visible.findIndex(p => p.slug === active)
      if (idx === -1) return
      const next = e.key === 'ArrowDown' ? Math.min(visible.length - 1, idx + 1) : Math.max(0, idx - 1)
      if (next === idx) return
      e.preventDefault()
      keyNavAt.current = performance.now()
      const slug = visible[next].slug
      setActive(slug)
      const link = linkRefs.current.get(slug)
      if (!link) return
      // Keep focus with the highlight when the user was already on a row.
      if (document.activeElement && document.activeElement.classList.contains('row-link')) {
        link.focus({ preventScroll: true })
      }
      link.scrollIntoView({ block: 'nearest', behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [compact, visible, active])

  const pickFilter = (id: FilterId) => {
    setFilter(id)
    const next = filterProjects(id)
    if (!next.some(p => p.slug === active)) {
      setActive(next[0].slug)
      setOpenSlug(next[0].slug)
    }
  }

  /** Every route into a case study goes through here, so the overlay fallback holds. */
  const openProject = (e: MouseEvent<HTMLAnchorElement>, slug: string) => {
    if (standalone.has(slug)) return
    e.preventDefault()
    onOpenOverlay(slug)
  }

  const onRowClick = (e: MouseEvent<HTMLAnchorElement>, slug: string) => {
    if (window.matchMedia(COMPACT_QUERY).matches) {
      e.preventDefault()
      setActive(slug)
      setOpenSlug(cur => (cur === slug ? null : slug))
      return
    }
    openProject(e, slug)
  }

  const renderRow = (p: Project) => {
    const isActive = p.slug === active
    const isOpen = compact && p.slug === openSlug
    return (
      <li
        key={p.slug}
        className={`proj-row${isActive ? ' active' : ''}${isOpen ? ' open' : ''}`}
        onMouseEnter={() => {
          if (compact || performance.now() - keyNavAt.current < 700) return
          setActive(p.slug)
        }}
      >
        <Link
          ref={el => { if (el) linkRefs.current.set(p.slug, el); else linkRefs.current.delete(p.slug) }}
          className="row-link"
          href={`/projects/${p.slug}`}
          aria-expanded={compact ? isOpen : undefined}
          onFocus={() => setActive(p.slug)}
          onClick={e => onRowClick(e, p.slug)}
        >
          <span className="row-num">{p.index}</span>
          <div className="row-body">
            <div className="row-top">
              <h3 className="row-title">{p.title}</h3>
              <span className="row-cat">{p.category}</span>
            </div>
            <p className="row-tagline">{p.tagline}</p>
            <div className="row-meta-foot">
              {p.statusDot === 'filled'
                ? <span className="row-pill-live">{p.statusLabel}</span>
                : p.tier === 'featured' && <span className="row-pill-featured">Featured</span>}
              <span className="row-stack-inline">{p.stack.slice(0, 3).join(' · ')}</span>
            </div>
          </div>
          <span className="row-arrow" aria-hidden="true">→</span>
        </Link>
        {isOpen && (
          <div className="inline-preview">
            <div className="preview-stage">
              <DossierBody p={p} inline onOpen={openProject} />
            </div>
          </div>
        )}
      </li>
    )
  }

  const featured = visible.filter(p => p.tier === 'featured')
  const selected = visible.filter(p => p.tier === 'selected')
  const range = (list: Project[]) => `${list[0].index}–${list[list.length - 1].index}`

  return (
    <div className={`projects-page${entered ? ' entered' : ''}`}>
      <style dangerouslySetInnerHTML={{ __html: PROJECTS_CSS }} />
      <ConstellationCanvas variant="masthead" mastheadHeight={360} />

      <main className="ed-main">
        <header className="proj-header">
          <div>
            <h1 className="mh-title" aria-label="Technical Projects" data-quiet-zone>
              <span className="mh-ws" aria-hidden="true"><span className="mh-wi muted" style={{ transitionDelay: '40ms' }}>Technical</span></span>
              <span className="mh-ws" aria-hidden="true"><span className="mh-wi" style={{ transitionDelay: '110ms' }}>Projects</span></span>
            </h1>
            <p className="mh-sub" data-quiet-zone>
              Systems I designed and shipped end to end: retrieval pipelines, multi-agent workflows, and
              production data platforms. Each one solves a real problem for a real user, not a tutorial dataset.
            </p>
          </div>

          <div className="filter-bar" role="group" aria-label="Filter projects by category">
            {FILTERS.map(f => (
              <button
                key={f.id}
                type="button"
                className="filter-btn"
                aria-pressed={filter === f.id}
                onClick={() => pickFilter(f.id)}
              >
                {f.label} <span className="cnt">{filterProjects(f.id).length}</span>
              </button>
            ))}
          </div>
        </header>

        <section className="work-split" aria-label="Projects directory">
          <div className="index-col">
            {filter === 'all' ? (
              <>
                <h2 className="tier-divider">
                  <span><strong>Featured Work</strong> · Flagship systems</span>
                  <span>{range(featured)}</span>
                </h2>
                <ul className="proj-list" style={{ margin: 0, padding: 0, listStyle: 'none' }}>{featured.map(renderRow)}</ul>
                <h2 className="tier-divider">
                  <span><strong>Selected Builds</strong> · End to end &amp; published</span>
                  <span>{range(selected)}</span>
                </h2>
                <ul className="proj-list" style={{ margin: 0, padding: 0, listStyle: 'none' }}>{selected.map(renderRow)}</ul>
              </>
            ) : (
              <ul className="proj-list" style={{ margin: 0, padding: 0, listStyle: 'none' }}>{visible.map(renderRow)}</ul>
            )}
          </div>

          <aside ref={previewRef} className="preview-col" aria-label="Selected project preview">
            <div className="preview-stage">
              <div className="pv-top">
                <p className="pv-kicker">
                  <strong>{shown.index} / {pad2(PROJECT_COUNT)}</strong>
                  <span aria-hidden="true">·</span>
                  <span>{shown.category}</span>
                </p>
                <StatusChip p={shown} />
              </div>
              <div className={`pv-content${swapping ? ' swapping' : ''}`}>
                <DossierBody p={shown} inline={false} onOpen={openProject} />
              </div>
            </div>
          </aside>
        </section>

        <footer className="page-footer">
          <span>
            <span className="hint-desk">Hover or use ↑ / ↓ to browse · Click any row to open its case study</span>
            <span className="hint-touch">Tap a project to preview it, then open its case study</span>
          </span>
          <span>Portfolio · 2023–2026 · {PROJECT_COUNT} case studies</span>
        </footer>
      </main>
    </div>
  )
}
