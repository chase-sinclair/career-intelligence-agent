'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState, type CSSProperties, type MouseEvent } from 'react'

/**
 * Fixed frosted pill bar shared by every route (rendered once in the root
 * layout). Replaces the old left-edge hover Sidebar and the breadcrumb TopNav.
 *
 * On `/` the page is a two-panel scroll deck (#overview → #ask). When that
 * deck is present, "Chase Sinclair" and "Ask About Chase" scroll it instead of
 * navigating, and the active pill follows the scroll position. Anywhere else
 * they are plain links.
 */

export const DECK_ID = 'home-deck'
export const ASK_ID = 'ask'
/** Fired on the deck when a nav pill asks for a panel, so the page can react
 *  (focus the composer, close the Evals drawer). */
export const DECK_GOTO_EVENT = 'deck:goto'
export type DeckTarget = 'overview' | 'ask'

/** Where "Ask About Chase" goes from any page other than `/`. */
const ASK_HREF = '/knowledge-base'

type Key = 'overview' | 'ask' | 'about' | 'projects' | 'how'

function routeKey(pathname: string): Key | null {
  if (pathname === '/') return 'overview'
  if (pathname === '/knowledge-base') return 'ask'
  if (pathname === '/about') return 'about'
  if (pathname === '/projects' || pathname.startsWith('/projects/')) return 'projects'
  if (pathname === '/how-it-works') return 'how'
  return null
}

function getDeck(): HTMLElement | null {
  return typeof document === 'undefined' ? null : document.getElementById(DECK_ID)
}

export function scrollDeckTo(target: DeckTarget): boolean {
  const deck = getDeck()
  if (!deck) return false
  const top = target === 'ask' ? deck.clientHeight : 0
  deck.scrollTo({ top, behavior: 'smooth' })
  deck.dispatchEvent(new CustomEvent<DeckTarget>(DECK_GOTO_EVENT, { detail: target }))
  return true
}

const delay = (ms: number) => ({ '--st-delay': `${ms}ms` }) as CSSProperties

export default function TopPillNav() {
  const pathname = usePathname() ?? '/'
  const [entered, setEntered] = useState(false)
  const [deckView, setDeckView] = useState<DeckTarget>('overview')

  useEffect(() => {
    const id = requestAnimationFrame(() => setEntered(true))
    return () => cancelAnimationFrame(id)
  }, [])

  // Follow the deck's scroll position on `/`.
  useEffect(() => {
    if (pathname !== '/') return
    let deck: HTMLElement | null = null
    let raf = 0
    const sync = () => {
      if (!deck) return
      setDeckView(deck.scrollTop / Math.max(deck.clientHeight, 1) > 0.45 ? 'ask' : 'overview')
    }
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(sync)
    }
    // The deck mounts with the page, which can be a tick after the layout.
    const attach = () => {
      deck = getDeck()
      if (!deck) return false
      deck.addEventListener('scroll', onScroll, { passive: true })
      sync()
      return true
    }
    let retry = 0
    if (!attach()) retry = window.setTimeout(attach, 50)
    return () => {
      clearTimeout(retry)
      cancelAnimationFrame(raf)
      deck?.removeEventListener('scroll', onScroll)
    }
  }, [pathname])

  const active: Key | null = pathname === '/' ? deckView : routeKey(pathname)

  const goDeck = (target: DeckTarget) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== '/') return
    if (scrollDeckTo(target)) e.preventDefault()
  }

  const goAsk = goDeck('ask')

  const current = (key: Key) => (active === key ? ('page' as const) : undefined)
  // On `/` both deck pills point at `/`; give them distinct hrefs so a
  // modified click (new tab) still lands on the right panel.
  const askHref = pathname === '/' ? `/#${ASK_ID}` : ASK_HREF

  return (
    <header className={`st-header${entered ? ' st-entered' : ''}`}>
      <nav className="st-nav" aria-label="Primary navigation">
        <Link href="/" className="st-pill st-hr" style={delay(40)} aria-current={current('overview')} onClick={goDeck('overview')}>
          Chase Sinclair
        </Link>
        <Link href={askHref} className="st-pill st-hr" style={delay(90)} aria-current={current('ask')} onClick={goAsk}>
          Ask About Chase
        </Link>
        <Link href="/about" className="st-pill st-hr" style={delay(140)} aria-current={current('about')}>
          Profile
        </Link>
        <Link href="/projects" className="st-pill st-hr" style={delay(190)} aria-current={current('projects')}>
          Projects
        </Link>
        <Link href="/how-it-works" className="st-pill st-hr" style={delay(240)} aria-current={current('how')}>
          How It Works
        </Link>
      </nav>

      <div className="st-side">
        <Link
          href={askHref}
          className="st-pill st-work st-hr"
          style={delay(290)}
          title="Ask about roles Chase is targeting"
          onClick={goAsk}
        >
          <span className="st-dot" aria-hidden="true" />
          <span>Open to work</span>
        </Link>
      </div>
    </header>
  )
}
