'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import ProjectDeepDive from '@/components/ProjectDeepDive'
import ProjectsIndex from '@/components/projects/ProjectsIndex'
import { PROJECT_DETAILS } from '@/lib/project-details'
import { PROJECTS } from '@/lib/projects-data'

// ── Standalone case-study routes ──────────────────────────────────────────────

/**
 * Slugs that own a full page under `app/projects/<slug>/` instead of opening
 * the ProjectDeepDive overlay. A static segment takes precedence over the
 * `[slug]` catch-all in the App Router, so these pages are authoritative and
 * the catch-all never redirects them back to the overlay.
 *
 * As of Session 19 this set covers every project in the index, so the overlay
 * has no live path into it. That is deliberate, and ProjectDeepDive is kept
 * rather than deleted: it is the fallback for any project added to
 * `lib/projects-data.ts` before its standalone page exists, which is exactly
 * the state each of these eight passed through. A slug missing from this set
 * still opens a working deep dive from `lib/project-details.ts` instead of
 * doing nothing.
 *
 * `lib/project-details.ts` also remains the content source of record. Each
 * standalone page's data file is derived from its entry there, and the index
 * reads its summaries and stats from it.
 */
const STANDALONE_ROUTES = new Set([
  'deallens',
  'peai-chat-assistant',
  'peai-book-ml-model-matrix',
  'kb-agent',
  'rentalshield-nyc',
  'ai-venture-architect',
  'career-radar',
  'oss-dependency-risk-agent',
  'ai-evaluation-lab',
  'modelpilot',
])

const ALL_SLUGS = PROJECTS.map(p => p.slug)

// ── Page ──────────────────────────────────────────────────────────────────────

export default function ProjectsPage() {
  const router = useRouter()

  // Overlay state
  const [activeSlug, setActiveSlug] = useState<string | null>(null)
  const [isAnimatingIn, setIsAnimatingIn] = useState(false)

  const openOverlay = useCallback((slug: string) => {
    // Projects with a standalone case-study route bypass the overlay entirely.
    if (STANDALONE_ROUTES.has(slug)) {
      router.push(`/projects/${slug}`)
      return
    }
    if (!(slug in PROJECT_DETAILS)) return
    setActiveSlug(slug)
    window.history.pushState({}, '', `/projects/${slug}`)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setIsAnimatingIn(true)
      })
    })
  }, [router])

  const closeOverlay = useCallback(() => {
    setIsAnimatingIn(false)
    window.history.pushState({}, '', '/projects')
    setTimeout(() => setActiveSlug(null), 340)
  }, [])

  const handleNavigate = useCallback((slug: string) => {
    setActiveSlug(slug)
    window.history.replaceState({}, '', `/projects/${slug}`)
  }, [])

  // Auto-open overlay if URL contains ?open=<slug> (set by [slug]/page.tsx redirect)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const openSlug = params.get('open')
    if (openSlug && STANDALONE_ROUTES.has(openSlug)) {
      // A hand-written ?open= for a project that owns a real page should land
      // on that page, not a stale overlay copy of it.
      router.replace(`/projects/${openSlug}`)
      return
    }
    if (openSlug && openSlug in PROJECT_DETAILS) {
      window.history.replaceState({}, '', `/projects/${openSlug}`)
      setActiveSlug(openSlug)
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsAnimatingIn(true)
        })
      })
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // Close overlay on browser back button
  useEffect(() => {
    function onPopState() {
      if (activeSlug) {
        setIsAnimatingIn(false)
        setTimeout(() => setActiveSlug(null), 340)
      }
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [activeSlug])

  return (
    <>
      {/* Dims and scales back while the overlay is open. The transform is
          only applied then, so it never becomes a containing block for the
          sticky dossier or the masthead canvas in normal use. */}
      <div
        style={activeSlug ? {
          transform: isAnimatingIn ? 'scale(0.97)' : 'none',
          opacity: isAnimatingIn ? 0.4 : 1,
          transition: 'transform 400ms cubic-bezier(0.32, 0.72, 0, 1), opacity 400ms cubic-bezier(0.32, 0.72, 0, 1)',
          transformOrigin: 'top center',
          pointerEvents: 'none',
        } : undefined}
      >
        <ProjectsIndex standalone={STANDALONE_ROUTES} onOpenOverlay={openOverlay} />
      </div>

      {activeSlug && (
        <ProjectDeepDive
          slug={activeSlug}
          isAnimatingIn={isAnimatingIn}
          onClose={closeOverlay}
          allSlugs={ALL_SLUGS}
          onNavigate={handleNavigate}
        />
      )}
    </>
  )
}
