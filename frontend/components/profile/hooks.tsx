'use client'

import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react'

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * One-shot reveal: `fired` flips true the first time the element crosses
 * `threshold`, then the observer disconnects. Never resets on scroll back.
 * Under reduced motion it fires immediately.
 */
export function useOnceInView<T extends Element>(threshold: number) {
  const ref = useRef<T>(null)
  const [fired, setFired] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReducedMotion()) { setFired(true); return }
    const io = new IntersectionObserver((entries) => {
      if (entries.some(e => e.isIntersecting)) {
        setFired(true)
        io.disconnect()
      }
    }, { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])

  return { ref, fired }
}

/**
 * Cross-fade helper. Returns the value currently painted and whether it is
 * mid-swap: on change, `swapping` goes true for `ms`, then the new value is
 * painted and `swapping` clears. Reduced motion swaps instantly.
 */
export function useSwap<T>(target: T, ms: number): [T, boolean] {
  const [shown, setShown] = useState(target)
  const [swapping, setSwapping] = useState(false)

  useEffect(() => {
    if (Object.is(target, shown)) { setSwapping(false); return }
    if (prefersReducedMotion()) { setShown(target); return }
    setSwapping(true)
    const id = window.setTimeout(() => {
      setShown(target)
      setSwapping(false)
    }, ms)
    return () => clearTimeout(id)
    // `shown` is deliberately left out: only a new target starts a swap.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, ms])

  return [shown, swapping]
}

/** Renders `**bold**` spans in data-file copy as <strong>. Plain text otherwise. */
export function richText(text: string): ReactNode {
  const parts = text.split(/\*\*(.+?)\*\*/g)
  return parts.map((p, i) =>
    i % 2 ? <strong key={i}>{p}</strong> : <Fragment key={i}>{p}</Fragment>,
  )
}

export function ArrowUpRight({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M7 17L17 7M7 7h10v10" />
    </svg>
  )
}

export function DownloadIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 4v12m0 0-5-5m5 5 5-5M5 20h14" />
    </svg>
  )
}
