'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import ConstellationCanvas from '@/components/ConstellationCanvas'
import { AI_DISPATCHER_CSS } from './ai-dispatcher-css'
import { canAnimate, moCount, moFillRows, moPrepFills, moStagger, onFirstView } from './shared'
import AiDispatcherHero from './AiDispatcherHero'
import AiDispatcherOverview from './AiDispatcherOverview'
import AiDispatcherFormats from './AiDispatcherFormats'
import AiDispatcherHowItWorks from './AiDispatcherHowItWorks'
import AiDispatcherEvaluation from './AiDispatcherEvaluation'
import AiDispatcherTradeoffs from './AiDispatcherTradeoffs'
import AiDispatcherLessons from './AiDispatcherLessons'
import AiDispatcherDetails from './AiDispatcherDetails'
import AiDispatcherClosing from './AiDispatcherClosing'

const STAGGER_GROUPS = [
  '.ov-own-list', '.format-rail', '.hiw-steps', '.ev-flow', '.ev-stats', '.ev-tests', '.ev-routes',
  '.ln-decisions', '.ln-facts', '.bw-list', '.ls-grid', '.accordion-group',
]

/**
 * The prototype's mountMotion(): staggers, count-ups and bar fills, each played once on first
 * view. The server HTML already holds every final value, so this only decorates; under
 * reduced motion (or without IntersectionObserver / WAAPI) it does nothing.
 */
function useMotion(root: React.RefObject<HTMLElement>) {
  useEffect(() => {
    const el = root.current
    if (!el || !canAnimate()) return
    const stops: (() => void)[] = []
    const view = (target: Element, fn: () => void, threshold?: number) => stops.push(onFirstView(target, fn, threshold))

    STAGGER_GROUPS.forEach((sel) => {
      el.querySelectorAll(sel).forEach((group) => {
        const items = Array.from(group.children).filter((c) => !c.classList.contains('hiw-track'))
        items.forEach((c) => c.classList.add('mo-wait'))
        view(group, () => moStagger(items), 0.15)
      })
    })

    el.querySelectorAll('.ev-flow-val, .ev-stat strong, .ln-fact strong').forEach((n) => {
      view(n, () => moCount(n, { delay: 200 }), 0.5)
    })

    el.querySelectorAll('.kpi-val').forEach((n, i) => moCount(n, { duration: 1100, delay: 300 + i * 120 }))
    moStagger(Array.from(el.querySelectorAll('.kpi-cell, .jump-link')), { step: 60, distance: 6 })

    el.querySelectorAll('.ev-bars').forEach((group) => {
      moPrepFills(group, '.ev-bar-fill')
      view(group, () =>
        moFillRows(Array.from(group.querySelectorAll('.ev-bar-row')), {
          step: 140, fillSel: '.ev-bar-fill', numSel: '.ev-bar-pts',
        }),
      )
    })

    el.querySelectorAll('.ev-compare').forEach((group) => {
      moPrepFills(group, '.ev-bar-fill')
      const summary = group.querySelector('.ev-compare-head strong')
      const limit = group.querySelector('.ev-limit-line')
      summary?.classList.add('mo-wait')
      limit?.classList.add('mo-wait')
      view(group, () =>
        moFillRows(Array.from(group.querySelectorAll('.ev-compare-row')), {
          step: 220,
          fillSel: '.ev-bar-fill',
          numSel: '.ev-compare-val',
          after: () => {
            if (limit) moStagger([limit], { distance: 0 })
            if (summary) {
              moStagger([summary], { distance: 4 })
              moCount(summary, { duration: 700 })
            }
          },
        }),
      )
    })

    el.querySelectorAll('.ln-cost').forEach((card) => {
      moPrepFills(card, '.ln-seg')
      const legend = Array.from(card.querySelectorAll('.ln-legend li'))
      legend.forEach((li) => li.classList.add('mo-wait'))
      view(card, () => {
        moCount(card.querySelector('.ln-big'), { duration: 900 })
        moFillRows(Array.from(card.querySelectorAll('.ln-seg')), { step: 260 })
        legend.forEach((li, i) =>
          window.setTimeout(() => {
            moStagger([li], { distance: 4 })
            moCount(li.querySelector('strong'), { duration: 500 })
          }, 300 + i * 260),
        )
      })
    })

    return () => stops.forEach((stop) => stop())
  }, [root])
}

/**
 * The AI Dispatcher case study, ported from
 * docs/redesign-handoff/prototypes/06-ai-dispatcher.html (spec: pages/06-ai-dispatcher.md).
 *
 * Sections: hero with the Telegram demo, overview, formats carousel, how it works,
 * model evaluation, trade-offs and cost, lessons, technical details and the closing CTA. All
 * copy lives in lib/ai-dispatcher-data.ts. The stylesheet is scoped under `.ai-dispatcher`;
 * TopPillNav, the skip link and the constellation come from the site, not the prototype.
 */
export default function AiDispatcherPage() {
  const main = useRef<HTMLElement>(null)
  // Reveal styles (`.js .reveal`) apply only after hydration, so the server render is whole.
  const [hydrated, setHydrated] = useState(false)
  useEffect(() => setHydrated(true), [])
  useMotion(main)

  return (
    <div className={`ai-dispatcher${hydrated ? ' js' : ''}`}>
      <style dangerouslySetInnerHTML={{ __html: AI_DISPATCHER_CSS }} />
      <ConstellationCanvas variant="masthead" mastheadHeight={360} />

      <main className="ed-main" id="top" ref={main} aria-label="The AI Dispatcher project showcase">
        <div className="crumb-bar">
          <Link href="/projects" className="crumb-back">← All Projects</Link>
        </div>

        <AiDispatcherHero />
        <AiDispatcherOverview />
        <AiDispatcherFormats />
        <AiDispatcherHowItWorks />
        <AiDispatcherEvaluation />
        <AiDispatcherTradeoffs />
        <AiDispatcherLessons />
        <AiDispatcherDetails />
        <AiDispatcherClosing />
      </main>
    </div>
  )
}
