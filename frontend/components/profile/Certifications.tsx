'use client'

import { useState } from 'react'
import { CERT_GROUPS } from '@/lib/profile-data'
import { useSwap } from './hooks'

const ALL = CERT_GROUPS.flatMap(g => g.items.map(name => ({ name, issuer: g.name })))
const TABS = [
  { id: 'all', name: 'All', count: ALL.length },
  ...CERT_GROUPS.map(g => ({ id: g.id, name: g.name, count: g.items.length })),
]

export default function Certifications() {
  const [active, setActive] = useState('all')
  const [shown, swapping] = useSwap(active, 120)

  const showIssuer = shown === 'all'
  const rows = showIssuer
    ? ALL
    : (CERT_GROUPS.find(g => g.id === shown)?.items ?? []).map(name => ({ name, issuer: '' }))

  return (
    <section id="sec-certifications" className="ed-section reveal">
      <div className="ed-section-head">
        <div>
          <p className="ed-sec-num"><b>04</b>Certifications</p>
          <h2 className="ed-sec-title">Credentials <span className="muted">· {ALL.length} total</span></h2>
        </div>
        <span className="ed-aside">Filter by issuer</span>
      </div>

      <div className="cert-tabs" role="group" aria-label="Filter certifications by issuer">
        {TABS.map(t => (
          <button
            key={t.id}
            type="button"
            className={`cert-tab${active === t.id ? ' active' : ''}`}
            aria-pressed={active === t.id}
            onClick={() => setActive(t.id)}
          >
            <span>{t.name}</span>
            <span className="cert-count">{t.count}</span>
          </button>
        ))}
      </div>

      <ul className={`cert-grid${swapping ? ' swapping' : ''}`} key={shown}>
        {rows.map((item, idx) => (
          <li key={item.name} className="cert-row" style={{ animationDelay: `${Math.min(idx, 10) * 25}ms` }}>
            <span className="cert-row-left">
              <span className="cert-check" aria-hidden="true">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
              <span>{item.name}</span>
            </span>
            {showIssuer && <span className="cert-issuer-tag">{item.issuer}</span>}
          </li>
        ))}
      </ul>
    </section>
  )
}
