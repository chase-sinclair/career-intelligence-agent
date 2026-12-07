'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import ConstellationCanvas from '@/components/ConstellationCanvas'
import { ASK_HREF } from '@/components/TopPillNav'
import { CONTACT, GLANCE, LEDE_WORDS, RESUME_URL } from '@/lib/profile-data'
import { PROFILE_CSS } from './profile-css'
import { ArrowUpRight, DownloadIcon, prefersReducedMotion } from './hooks'
import Trajectory from './Trajectory'
import Experience from './Experience'
import Skills from './Skills'
import Certifications from './Certifications'

const JUMPS = [
  { id: 'sec-trajectory', num: '01', label: 'Trajectory' },
  { id: 'sec-experience', num: '02', label: 'Experience' },
  { id: 'sec-skills', num: '03', label: 'Skills' },
  { id: 'sec-certifications', num: '04', label: 'Certifications' },
]

function ResumePill() {
  if (!RESUME_URL) return null
  return (
    <a className="cta-ghost-pill" href={RESUME_URL} download>
      <span>Resume PDF</span>
      <DownloadIcon />
    </a>
  )
}

/**
 * Profile (/about): an editorial dossier on paper. Masthead, then four
 * numbered sections and a closing strip. Only the trajectory and the skills
 * graph sit on a visual stage; everything else is hairlines on paper.
 */
export default function ProfilePage() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [entered, setEntered] = useState(false)

  // Masthead entrance choreography.
  useEffect(() => {
    if (prefersReducedMotion()) { setEntered(true); return }
    let raf = 0
    const id = window.setTimeout(() => { raf = requestAnimationFrame(() => setEntered(true)) }, 60)
    return () => { clearTimeout(id); cancelAnimationFrame(raf) }
  }, [])

  // One-shot section reveals.
  useEffect(() => {
    const els = Array.from(rootRef.current?.querySelectorAll<HTMLElement>('.reveal') ?? [])
    if (prefersReducedMotion()) { els.forEach(el => el.classList.add('in')); return }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in')
          io.unobserve(entry.target)
        }
      })
    }, { threshold: 0.06 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  const jump = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id)
    if (!target) return
    e.preventDefault()
    target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <div ref={rootRef} className={`profile-page${entered ? ' entered' : ''}`}>
      <style dangerouslySetInnerHTML={{ __html: PROFILE_CSS }} />
      <ConstellationCanvas variant="masthead" />

      <main className="ed-main">
        <section className="masthead" aria-label="Chase Sinclair">
          <div>
            <h1 className="mh-name" data-quiet-zone>
              <span className="mh-ws"><span className="mh-wi" style={{ transitionDelay: '40ms' }}>Chase</span></span>
              <span className="mh-ws"><span className="mh-wi muted" style={{ transitionDelay: '130ms' }}>Sinclair</span></span>
            </h1>
            <p className="mh-lede" data-quiet-zone>
              {LEDE_WORDS.map((w, i) => {
                const style = { transitionDelay: `${130 + i * 20}ms` }
                const word = w.em
                  ? <em className="mh-w" style={style}>{w.t}</em>
                  : <span className="mh-w" style={style}>{w.t}</span>
                return <span key={i}>{word}{i < LEDE_WORDS.length - 1 ? ' ' : ''}</span>
              })}
            </p>

            <div className="mh-cta-row mh-fade" style={{ transitionDelay: '300ms' }}>
              <Link className="cta-dark-pill" href={ASK_HREF}>
                <span>Ask about my experience</span>
                <ArrowUpRight />
              </Link>
              <ResumePill />
            </div>

            <div className="mh-contact-strip mh-fade" style={{ transitionDelay: '380ms' }}>
              <a className="ed-link" href={`mailto:${CONTACT.email}`}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="4" width="20" height="16" rx="2.2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span className="ed-link-text">{CONTACT.email}</span>
              </a>
              <span className="mh-sep" aria-hidden="true">·</span>
              <a className="ed-link" href={CONTACT.linkedin} target="_blank" rel="noreferrer">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M5.2 3.6A2.2 2.2 0 1 1 .8 3.6a2.2 2.2 0 0 1 4.4 0zM1 8.2h4v13.3H1V8.2zm7.1 0h3.84v1.82h.05c.54-1.01 1.85-2.08 3.81-2.08 4.07 0 4.82 2.68 4.82 6.17v7.39h-4v-6.55c0-1.56-.03-3.57-2.18-3.57-2.18 0-2.51 1.7-2.51 3.46v6.66h-4V8.2z" />
                </svg>
                <span className="ed-link-text">LinkedIn</span>
              </a>
              <span className="mh-sep" aria-hidden="true">·</span>
              <a className="ed-link" href={CONTACT.github} target="_blank" rel="noreferrer">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.06-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22 0 1.61-.01 2.9-.01 3.29 0 .32.22.7.83.58C20.56 22.3 24 17.8 24 12.5 24 5.87 18.63.5 12 .5z" />
                </svg>
                <span className="ed-link-text">GitHub</span>
              </a>
            </div>
          </div>

          <div className="glance-block">
            <p className="glance-head">At a Glance</p>
            <dl style={{ margin: 0 }}>
            {GLANCE.map((g, i) => (
              <div
                key={g.k}
                className="glance-row"
                style={{ transitionDelay: `${200 + i * 80}ms`, ['--d' as string]: `${220 + i * 80}ms` }}
              >
                <dt className="glance-k">{g.k}</dt>
                <dd className="glance-v">
                  {g.v}
                  <span className="glance-sub">{g.sub}</span>
                </dd>
              </div>
            ))}
            </dl>
          </div>
        </section>

        <nav className="jump-bar mh-fade" style={{ transitionDelay: '440ms' }} aria-label="Jump to section">
          <div className="jump-links">
            {JUMPS.map(j => (
              <a key={j.id} className="jump-link" href={`#${j.id}`} onClick={e => jump(e, j.id)}>
                <b>{j.num}</b><span>{j.label}</span>
              </a>
            ))}
          </div>
          <span className="jump-hint" aria-hidden="true">Jump to section ↓</span>
        </nav>

        <Trajectory />
        <Experience />
        <Skills />
        <Certifications />

        <footer className="close-strip reveal">
          <div>
            <p className="close-q">Want to dig into a specific role or technical decision?</p>
            <p className="close-sub">Ask the grounded career assistant or browse deep-dive project case studies.</p>
          </div>
          <div className="close-actions">
            <Link className="cta-dark-pill" href={ASK_HREF}>
              <span>Ask About Chase</span>
              <ArrowUpRight />
            </Link>
            <Link className="frost-pill" href="/projects">View Projects →</Link>
            <ResumePill />
          </div>
        </footer>
      </main>
    </div>
  )
}
