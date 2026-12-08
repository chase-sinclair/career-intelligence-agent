'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import ConstellationCanvas from '@/components/ConstellationCanvas'
import { askHref } from '@/lib/profile-data'
import { MP_ASK_PROMPT } from '@/lib/modelpilot-data'
import { MODELPILOT_CSS } from './modelpilot-css'
import { scrollToId } from './shared'
import ModelPilotHero from './ModelPilotHero'
import ModelPilotOpportunity from './ModelPilotOpportunity'
import ModelPilotSkills from './ModelPilotSkills'
import ModelPilotArchitecture from './ModelPilotArchitecture'
import ModelPilotEvaluation from './ModelPilotEvaluation'
import ModelPilotValidation from './ModelPilotValidation'
import ModelPilotDeepDive from './ModelPilotDeepDive'

const DEEP_DIVE_ID = 'evaluation-deep-dive'

/**
 * ModelPilot case study, ported from
 * docs/redesign-handoff/prototypes/05-modelpilot.html (spec: pages/05-modelpilot.md).
 *
 * Seven sections: hero, opportunity, agent skills + five-mode terminal,
 * architecture, comparative evaluation, V1 validation, and a collapsed deep
 * dive. Data lives in lib/modelpilot-data.ts. The stylesheet is scoped under
 * `.modelpilot`; TopPillNav comes from the root layout. Prototype-only
 * scaffolding (route toast, data-route stubs, its own nav and canvas) is not
 * ported.
 */
export default function ModelPilotPage() {
  const [ddOpen, setDdOpen] = useState(false)
  const ddToggleRef = useRef<HTMLButtonElement>(null)

  // A shared link straight to the appendix opens it.
  useEffect(() => {
    const check = () => {
      if (window.location.hash === `#${DEEP_DIVE_ID}`) setDdOpen(true)
    }
    check()
    window.addEventListener('hashchange', check)
    return () => window.removeEventListener('hashchange', check)
  }, [])

  const openDeepDive = useCallback(() => {
    setDdOpen(true)
    requestAnimationFrame(() => {
      scrollToId(DEEP_DIVE_ID)
      ddToggleRef.current?.focus({ preventScroll: true })
    })
  }, [])

  return (
    <div className="modelpilot">
      <style dangerouslySetInnerHTML={{ __html: MODELPILOT_CSS }} />
      <ConstellationCanvas variant="masthead" mastheadHeight={360} />

      <main className="ed-main" id="top">
        <div className="crumb-bar">
          <Link href="/projects" className="crumb-back">← All Projects</Link>
        </div>

        <ModelPilotHero onOpenDeepDive={() => setDdOpen(true)} />
        <ModelPilotOpportunity />
        <ModelPilotSkills />
        <ModelPilotArchitecture />
        <ModelPilotEvaluation onOpenDeepDive={openDeepDive} />
        <ModelPilotValidation />
        <ModelPilotDeepDive ref={ddToggleRef} open={ddOpen} onToggle={() => setDdOpen(o => !o)} />

        <footer className="case-footer">
          <Link href="/projects" className="cta-ghost-pill">← Back to Projects</Link>
          <div className="case-footer-actions">
            <Link href={askHref(MP_ASK_PROMPT)} className="cta-ghost-pill">Ask About ModelPilot ↗</Link>
            <Link href="/projects/kb-agent" className="cta-dark-pill">Next: KB Agent →</Link>
          </div>
        </footer>
      </main>
    </div>
  )
}
