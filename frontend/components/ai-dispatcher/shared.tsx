'use client'

import type { ReactNode } from 'react'
import { prefersReducedMotion, useOnceInView } from '@/components/profile/hooks'

/**
 * Motion helpers ported from the prototype's components/motion.js. They act on DOM nodes the
 * page has already rendered, so the server HTML always carries the final values and nothing
 * here is needed for the content to be read. Every effect plays once.
 */

export const MOTION_EASE = 'cubic-bezier(0.16, 1, 0.3, 1)'

/** True when the browser can run the page's motion layer at all. */
export function canAnimate(): boolean {
  return (
    typeof window !== 'undefined' &&
    !prefersReducedMotion() &&
    'IntersectionObserver' in window &&
    typeof Element.prototype.animate === 'function'
  )
}

export function moStagger(
  elements: Element[],
  { step = 70, distance = 10, duration = 520 }: { step?: number; distance?: number; duration?: number } = {},
) {
  elements.forEach((el, i) => {
    el.classList.remove('mo-wait')
    el.animate(
      [
        { opacity: 0, transform: `translateY(${distance}px)` },
        { opacity: 1, transform: 'none' },
      ],
      { duration, delay: i * step, easing: MOTION_EASE, fill: 'backwards' },
    )
  })
}

/** Counts every number in an element's text up from zero, then restores the exact text. */
export function moCount(el: Element | null, { duration = 900, delay = 0 } = {}) {
  if (!el) return
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
  const nodes: Text[] = []
  while (walker.nextNode()) nodes.push(walker.currentNode as Text)
  const targets = nodes.map((node) => node.textContent ?? '')
  const NUM = /\d[\d,]*(?:\.\d+)?/g
  if (!targets.some((t) => /\d/.test(t))) return
  const frame = (p: number) =>
    nodes.forEach((node, n) => {
      node.textContent = targets[n].replace(NUM, (m) => {
        const commas = m.includes(',')
        const decimals = (m.split('.')[1] || '').length
        const value = parseFloat(m.replace(/,/g, '')) * p
        let out = value.toFixed(decimals)
        if (commas) out = Number(out).toLocaleString('en-US', { minimumFractionDigits: decimals })
        return out
      })
    })
  frame(0)
  const start = performance.now() + delay
  const tick = (now: number) => {
    const t = Math.min(1, Math.max(0, (now - start) / duration))
    frame(1 - Math.pow(1 - t, 3))
    if (t < 1) requestAnimationFrame(tick)
    else nodes.forEach((node, n) => (node.textContent = targets[n]))
  }
  requestAnimationFrame(tick)
}

/** Remembers each fill's rendered width, then collapses it to 0 so it can grow on view. */
export function moPrepFills(container: Element, selector: string) {
  container.querySelectorAll<HTMLElement>(selector).forEach((fill) => {
    fill.dataset.moWidth = fill.style.width
    fill.style.transition = `width 700ms ${MOTION_EASE}`
    fill.style.width = '0%'
  })
}

export function moFillRows(
  rows: Element[],
  { step = 150, fillSel, numSel, after }: { step?: number; fillSel?: string; numSel?: string; after?: () => void } = {},
) {
  rows.forEach((row, i) => {
    const fills = fillSel ? Array.from(row.querySelectorAll<HTMLElement>(fillSel)) : [row as HTMLElement]
    fills.forEach((fill) => {
      const target = fill.dataset.moWidth ?? ''
      window.setTimeout(() => { fill.style.width = target }, i * step)
    })
    const num = numSel ? row.querySelector(numSel) : null
    if (num) moCount(num, { duration: 600, delay: i * step + 250 })
  })
  if (after) window.setTimeout(after, rows.length * step + 500)
}

/**
 * Types an element's text in over `duration`. Returns a cancel function that restores the
 * full text at once.
 */
export function streamText(root: Element, { duration = 1100, onEnd }: { duration?: number; onEnd?: () => void } = {}) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => ((n.textContent ?? '').trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
  })
  const nodes: Text[] = []
  while (walker.nextNode()) nodes.push(walker.currentNode as Text)
  const full = nodes.map((n) => Array.from(n.textContent ?? ''))
  const total = full.reduce((a, c) => a + c.length, 0)
  nodes.forEach((n) => (n.textContent = ''))
  let cancelled = false
  const start = performance.now()
  const tick = (now: number) => {
    if (cancelled) return
    let budget = Math.ceil(Math.min(1, (now - start) / duration) * total)
    nodes.forEach((n, i) => {
      const take = Math.max(0, Math.min(full[i].length, budget))
      n.textContent = full[i].slice(0, take).join('')
      budget -= full[i].length
    })
    if (now - start < duration) requestAnimationFrame(tick)
    else onEnd?.()
  }
  requestAnimationFrame(tick)
  return () => {
    if (cancelled) return
    cancelled = true
    nodes.forEach((n, i) => (n.textContent = full[i].join('')))
  }
}

/** Runs `fn` once, the first time `el` crosses `threshold`. Returns a disconnect function. */
export function onFirstView(el: Element, fn: () => void, threshold = 0.25) {
  const io = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        io.disconnect()
        fn()
      }
    },
    { threshold },
  )
  io.observe(el)
  return () => io.disconnect()
}

/** Smooth-scroll to an in-page id (instant under reduced motion). */
export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
}

/** Anchor that keeps its href without JS but scrolls smoothly when JS runs. */
export function JumpLink({ to, className, children }: { to: string; className?: string; children: ReactNode }) {
  return (
    <a
      href={`#${to}`}
      className={className}
      onClick={(e) => {
        e.preventDefault()
        scrollToId(to)
        history.replaceState(null, '', `#${to}`)
      }}
    >
      {children}
    </a>
  )
}

export function ExtLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  )
}

/** Numbered editorial section with a one-shot reveal (`.reveal` → `.reveal.in`). */
export function RevealSection({
  id, labelledBy, className = '', children,
}: { id: string; labelledBy: string; className?: string; children: ReactNode }) {
  const { ref, fired } = useOnceInView<HTMLElement>(0.06)
  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={labelledBy}
      className={`ed-section${className ? ` ${className}` : ''} reveal${fired ? ' in' : ''}`}
    >
      {children}
    </section>
  )
}
