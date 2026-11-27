'use client'

import Link from 'next/link'
import { useState } from 'react'
import { JOBS, askHref, type FullTimeJob, type Job } from '@/lib/profile-data'
import { ArrowUpRight, richText, useSwap } from './hooks'

type BahTab = 'client' | 'internal'

function MetaStrip({ items }: { items: string[] }) {
  return (
    <div className="exp-meta-strip">
      {items.map((t, i) => (
        <span key={t} style={{ display: 'contents' }}>
          {i > 0 && <span className="exp-meta-dot" aria-hidden="true">·</span>}
          <span>{t}</span>
        </span>
      ))}
    </div>
  )
}

function Bullets({ items, offset = 0 }: { items: string[]; offset?: number }) {
  return (
    <ul className="exp-bullets">
      {items.map((b, i) => (
        <li key={i} style={{ animationDelay: `${(offset + i) * 42}ms` }}>{richText(b)}</li>
      ))}
    </ul>
  )
}

function AskLink({ label, prompt }: { label: string; prompt: string }) {
  return (
    <div className="exp-rag-link">
      <Link className="exp-rag-btn" href={askHref(prompt)}>
        <span>{label}</span>
        <ArrowUpRight size={12} />
      </Link>
    </div>
  )
}

/** The body under the role header, keyed so bullets re-stagger on every swap. */
function Body({ job, tab, projId }: { job: Job; tab: BahTab; projId: string }) {
  if (job.type === 'intern') {
    return (
      <>
        <MetaStrip items={job.meta} />
        <Bullets items={job.bullets} />
        <AskLink label={job.ragLabel} prompt={job.ragPrompt} />
      </>
    )
  }
  if (tab === 'client') {
    const p = job.clientProjects.find(c => c.id === projId) ?? job.clientProjects[0]
    return (
      <>
        <h4 className="exp-proj-title">{p.title}</h4>
        <p className="exp-proj-summary">{p.summary}</p>
        <MetaStrip items={p.meta} />
        {p.placeholder
          ? <p className="exp-placeholder">Bullets for this engagement will appear here.</p>
          : <Bullets items={p.bullets} />}
        <AskLink label={p.ragLabel} prompt={p.ragPrompt} />
      </>
    )
  }
  const iw = job.internalWork
  let offset = 0
  return (
    <>
      <MetaStrip items={iw.meta} />
      {iw.groups.map(g => {
        const start = offset
        offset += g.bullets.length
        return (
          <div className="exp-group" key={g.name}>
            <div className="exp-group-head">
              <p className="exp-group-title">{g.name}</p>
              <span className="exp-group-sub">{g.meta}</span>
            </div>
            <Bullets items={g.bullets} offset={start} />
          </div>
        )
      })}
      <AskLink label={iw.ragLabel} prompt={iw.ragPrompt} />
    </>
  )
}

export default function Experience() {
  const [jobId, setJobId] = useState(JOBS[0].id)
  const [tab, setTab] = useState<BahTab>('client')
  const bah = JOBS.find(j => j.type === 'fulltime') as FullTimeJob
  const [projId, setProjId] = useState(bah.clientProjects[0].id)

  const job = JOBS.find(j => j.id === jobId)!
  const [shownKey, swapping] = useSwap(`${jobId}|${tab}|${projId}`, 145)
  const [sJob, sTab, sProj] = shownKey.split('|')
  const shownJob = JOBS.find(j => j.id === sJob)!

  const pickJob = (id: string) => {
    if (id === jobId) return
    setJobId(id)
    setTab('client')
  }

  return (
    <section id="sec-experience" className="ed-section reveal">
      <div className="ed-section-head">
        <div>
          <p className="ed-sec-num"><b>02</b>Professional Experience</p>
          <h2 className="ed-sec-title">Selected roles <span className="muted">&amp; delivery</span></h2>
        </div>
        <span className="ed-aside">{JOBS.length} roles · 2020 – Present</span>
      </div>

      <div className="exp-split">
        <div className="exp-index" role="group" aria-label="Roles">
          {JOBS.map(j => {
            const active = j.id === jobId
            return (
              <button
                key={j.id}
                type="button"
                className={`exp-idx-btn${active ? ' active' : ''}`}
                aria-pressed={active}
                onClick={() => pickJob(j.id)}
              >
                <span className="exp-idx-top">
                  <span className="exp-idx-title">{j.title}</span>
                  <span className="exp-idx-year">{j.period.split('–')[0].trim()}</span>
                </span>
                <span className="exp-idx-co">{j.co}</span>
                <span className="exp-idx-loc">{j.loc}</span>
              </button>
            )
          })}
        </div>

        <div className="exp-detail">
          <p className="exp-eyebrow">
            {job.type === 'fulltime' ? 'Current Role · 5 Promotions in 4 Years' : 'Earlier Career · Internship'}
          </p>
          <h3 className="exp-title">{job.title} <span>· {job.co}</span></h3>
          <p className="exp-when">{job.period} · {job.loc}</p>

          {job.type === 'fulltime' && (
            <>
              <div className="seg-toggle" role="group" aria-label="Booz Allen work type">
                <button type="button" className={`seg-btn${tab === 'client' ? ' active' : ''}`}
                  aria-pressed={tab === 'client'} onClick={() => setTab('client')}>
                  Client Work · {job.clientProjects.length}
                </button>
                <button type="button" className={`seg-btn${tab === 'internal' ? ' active' : ''}`}
                  aria-pressed={tab === 'internal'} onClick={() => setTab('internal')}>
                  Internal Work
                </button>
              </div>
              {tab === 'client' && (
                <div className="client-subtabs" role="group" aria-label="Client engagements">
                  {job.clientProjects.map(p => (
                    <button
                      key={p.id}
                      type="button"
                      className={`client-subtab${p.id === projId ? ' active' : ''}`}
                      aria-pressed={p.id === projId}
                      onClick={() => setProjId(p.id)}
                    >
                      <b>{p.num}</b><span>{p.tabLabel}</span>
                    </button>
                  ))}
                </div>
              )}
            </>
          )}

          <div className={`exp-body-stage${swapping ? ' swapping' : ''}`}>
            {/* Keyed so the bullets remount and re-stagger on every swap. */}
            <div key={shownKey}>
              <Body job={shownJob} tab={sTab as BahTab} projId={sProj} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
