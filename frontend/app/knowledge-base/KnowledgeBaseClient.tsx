'use client'

import { useState } from 'react'
import ConstellationCanvas from '@/components/ConstellationCanvas'
import AskAboutChase from '@/components/AskAboutChase'

export default function KnowledgeBaseClient() {
  const [started, setStarted] = useState(false)
  return (
    <main className="kb-page">
      <ConstellationCanvas opacity={started ? 0.75 * 0.18 : 0.75} />
      <div className="kb-panel">
        <AskAboutChase onStartedChange={setStarted} headingLevel="h1" />
      </div>
      <style jsx global>{`
        .kb-page {
          position: relative;
          height: 100vh;
          height: 100dvh;
          min-height: 620px;
          overflow: hidden;
        }
        .kb-page .kb-panel {
          position: relative;
          z-index: 1;
          height: 100%;
          display: flex;
          flex-direction: column;
        }
      `}</style>
    </main>
  )
}
