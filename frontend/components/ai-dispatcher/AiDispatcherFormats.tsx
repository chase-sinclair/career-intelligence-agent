'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { prefersReducedMotion } from '@/components/profile/hooks'
import { AD_BRAND, AD_FORMATS, AD_LOGO, type AdFormat, type AdPostBlock } from '@/lib/ai-dispatcher-data'
import { Icon } from './icons'
import { onFirstView, RevealSection, streamText } from './shared'

function Bullets({ items }: { items?: string[] }) {
  return (
    <>
      {(items ?? []).map((b) => (
        <div className="x-bullet" key={b}>
          <span className="x-hyphen" aria-hidden="true">-</span>
          <span>{b}</span>
        </div>
      ))}
    </>
  )
}

function PostBlock({ block }: { block: AdPostBlock }) {
  switch (block.type) {
    case 'story':
      return <div className="x-story-block"><p className="x-lead-line">{block.lead}</p><Bullets items={block.bullets} /></div>
    case 'rumor':
      return <div className="x-rumor-block"><p className="x-rumor-heading">{block.heading}</p><Bullets items={block.bullets} /></div>
    case 'analysis':
      return <div className="x-analysis-block"><p className="x-analysis-title">{block.lead}</p><Bullets items={block.bullets} /></div>
    case 'question':
      return <p className="x-question-line">{block.text}</p>
  }
}

/** Avatar, name, handle and X mark: the header both X cards on the page share. */
export function XPostHeader({ avatarAlt }: { avatarAlt: string }) {
  return (
    <div className="x-post-header">
      <div className="x-author-row">
        <div className="x-avatar">
          <Image src={AD_LOGO} alt={avatarAlt} width={42} height={42} className="x-avatar-img" />
        </div>
        <div className="x-author-meta">
          <span className="x-author-name">{AD_BRAND.name}</span>
          <span className="x-author-handle">{AD_BRAND.handle}</span>
        </div>
      </div>
      <Icon name="x" className="x-corner-mark" />
    </div>
  )
}

// React 18 has no typed `inert` prop; an empty string sets the attribute.
const INERT = { inert: '' } as Record<string, string>

function XPostCard({ format, index, total, active }: { format: AdFormat; index: number; total: number; active: boolean }) {
  return (
    <article
      className={`x-post-card${active ? '' : ' is-stacked'}`}
      role="tabpanel"
      id={`panel-${format.id}`}
      aria-labelledby={`tab-${format.id}`}
      aria-hidden={!active}
      {...(active ? {} : INERT)}
      data-series={format.id}
    >
      <XPostHeader avatarAlt={AD_BRAND.name} />
      <div className="x-post-body">
        <p className="x-caption">{format.caption}</p>
        <div className="x-post-content">
          {format.blocks.map((block, i) => <PostBlock block={block} key={i} />)}
        </div>
      </div>
      <div className="x-post-footer">
        <span className="x-excerpt-tag">{format.excerptTag}</span>
        <span className="x-cadence-meta">{format.dayFull} · {index + 1} / {total}</span>
      </div>
    </article>
  )
}

/**
 * §03: one series per weekday, each paired with an illustrative X post.
 *
 * All four cards sit in one grid cell, so the tallest sets the height and switching never
 * shifts the layout (the prototype measured them in a hidden probe instead). Each card's text
 * types in the first time it is shown, and only then.
 */
export default function AiDispatcherFormats() {
  const { eyebrow, description, formats } = AD_FORMATS
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const stage = useRef<HTMLDivElement>(null)
  const seen = useRef(false)
  const streamed = useRef(new Set<number>())
  const stopStream = useRef<(() => void) | null>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)

  // Stream the visible card once: the first card on first view, every other on first selection.
  useEffect(() => {
    const frame = stage.current
    if (!frame) return
    const stream = (i: number) => {
      if (streamed.current.has(i) || prefersReducedMotion()) return
      streamed.current.add(i)
      const body = frame.children[i]?.querySelector('.x-post-body')
      if (!body) return
      stopStream.current?.()
      stopStream.current = streamText(body, { duration: 1300, onEnd: () => { stopStream.current = null } })
    }
    if (!seen.current) {
      if (!('IntersectionObserver' in window)) { seen.current = true; return }
      return onFirstView(frame, () => { seen.current = true; stream(active) }, 0.2)
    }
    stream(active)
  }, [active])

  useEffect(() => () => stopStream.current?.(), [])

  const select = (next: number, focus = false) => {
    const i = (next + formats.length) % formats.length
    if (i === active) return
    stopStream.current?.()
    setActive(i)
    if (focus) tabs.current[i]?.focus()
    const card = stage.current?.children[i] as HTMLElement | undefined
    if (card && !prefersReducedMotion()) {
      card.classList.add('is-entering')
      void card.offsetWidth
      requestAnimationFrame(() => card.classList.remove('is-entering'))
    }
  }

  const onKey = (e: KeyboardEvent, i: number) => {
    const map: Record<string, number> = {
      ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: formats.length - 1,
    }
    if (e.key in map) {
      e.preventDefault()
      select(map[e.key], true)
    }
  }

  const f = formats[active]

  return (
    <RevealSection id="formats" labelledBy="formats-heading">
      <div className="section-header">
        <p className="sec-kicker"><b>03</b>{eyebrow}</p>
        <h2 id="formats-heading" className="sec-title">
          One workflow. <span className="muted">Four editorial formats.</span>
        </h2>
        <p className="section-description">{description}</p>
      </div>

      <div className="viz-stage formats-stage">
        <div className="viz-head">
          <div className="viz-kicker">
            <strong>Weekly Series Showcase</strong>
            <span>4 Recurring Formats · Shared Pipeline</span>
          </div>
          <span className="viz-hint-inline">
            Select a day or swipe ·{' '}
            <a className="viz-hint-link" href={AD_BRAND.xUrl} target="_blank" rel="noopener noreferrer">
              See published editions on X ↗
            </a>
          </span>
        </div>

        <div className="carousel-layout">
          <div className="format-rail" role="tablist" aria-label="Weekly editorial formats">
            {formats.map((format, i) => (
              <button
                key={format.id}
                ref={(el) => { tabs.current[i] = el }}
                type="button"
                className={`format-tab${i === active ? ' is-active' : ''}`}
                role="tab"
                id={`tab-${format.id}`}
                aria-selected={i === active}
                aria-controls={`panel-${format.id}`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => select(i)}
                onKeyDown={(e) => onKey(e, i)}
              >
                <span className="format-tab-main">
                  <span className="format-tab-top">
                    <span className="format-day">{format.dayShort}</span>
                    <span className="format-title">{format.title}</span>
                  </span>
                  <span className="format-purpose">{format.purpose}</span>
                </span>
                <span className="format-chev" aria-hidden="true">→</span>
              </button>
            ))}
          </div>

          <div className="carousel-stage">
            <p className="sr-only" aria-live="polite">{`${f.dayFull}: ${f.title}`}</p>
            <div className="mobile-series-summary" aria-hidden="true">
              <span className="mobile-series-title">{f.title}</span>
              <span className="mobile-series-purpose">{f.purpose}</span>
            </div>

            <div
              className="x-stage-frame"
              ref={stage}
              onTouchStart={(e) => {
                const t = e.changedTouches[0]
                touch.current = { x: t.clientX, y: t.clientY }
              }}
              onTouchEnd={(e) => {
                const start = touch.current
                touch.current = null
                if (!start) return
                const t = e.changedTouches[0]
                const dx = t.clientX - start.x
                const dy = t.clientY - start.y
                if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.25) select(dx < 0 ? active + 1 : active - 1)
              }}
            >
              {formats.map((format, i) => (
                <XPostCard key={format.id} format={format} index={i} total={formats.length} active={i === active} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  )
}
