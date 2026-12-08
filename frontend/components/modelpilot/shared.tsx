'use client'

import type { ReactNode } from 'react'
import { prefersReducedMotion, useOnceInView } from '@/components/profile/hooks'

/** Smooth-scroll to an in-page id (instant under reduced motion). */
export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
}

/** Anchor that keeps its href for no-JS but scrolls smoothly when JS runs. */
export function JumpLink({
  to, className, children, onJump,
}: { to: string; className?: string; children: ReactNode; onJump?: () => void }) {
  return (
    <a
      href={`#${to}`}
      className={className}
      onClick={(e) => {
        e.preventDefault()
        onJump?.()
        scrollToId(to)
        history.replaceState(null, '', `#${to}`)
      }}
    >
      {children}
    </a>
  )
}

/** Numbered editorial section with a one-shot scroll reveal. */
export function RevealSection({
  id, children, label,
}: { id: string; children: ReactNode; label?: string }) {
  const { ref, fired } = useOnceInView<HTMLElement>(0.08)
  return (
    <section ref={ref} id={id} aria-label={label} className={`ed-section reveal${fired ? ' in' : ''}`}>
      {children}
    </section>
  )
}

export function ExtLink({
  href, className, children, style,
}: { href: string; className?: string; children: ReactNode; style?: React.CSSProperties }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} style={style}>
      {children}
    </a>
  )
}
