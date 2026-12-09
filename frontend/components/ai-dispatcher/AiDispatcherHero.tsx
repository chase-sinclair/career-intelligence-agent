'use client'

import Image from 'next/image'
import { AD_BRAND, AD_LOGO, AD_METRICS } from '@/lib/ai-dispatcher-data'
import { Icon } from './icons'
import { ExtLink, JumpLink } from './shared'
import HeroTelegramDemo from './HeroTelegramDemo'

const JUMPS = [
  { to: 'overview', label: 'Overview' },
  { to: 'formats', label: 'Formats' },
  { to: 'architecture', label: 'How it works' },
  { to: 'evaluation', label: 'Model evaluation' },
  { to: 'tradeoffs', label: 'Trade-offs & cost' },
  { to: 'lessons', label: 'What I learned' },
] as const

/** §01: status, title, promise, CTAs, the Telegram demo, KPI strip and jump bar. */
export default function AiDispatcherHero() {
  const b = AD_BRAND
  return (
    <section className="hero-section" id="hero" aria-label="The AI Dispatcher overview">
      <div className="hero-status-row">
        <div className="brand-mark" title={b.name}>
          <Image src={AD_LOGO} alt={`${b.name} logo`} width={38} height={38} className="brand-mark-img" priority />
        </div>
        <div className="status-pill">
          <span className="st-dot" aria-hidden="true" />
          <span>{b.statusText}</span>
        </div>
      </div>

      <div className="hero-main">
        <div className="hero-copy">
          <h1 className="hero-title">{b.displayTitle}</h1>
          <p className="hero-lead">{b.subtitle}</p>
          <blockquote className="hero-promise">“{b.promise}”</blockquote>
          <div className="hero-actions">
            <ExtLink href={b.xUrl} className="cta-dark-pill">
              <Icon name="x" className="btn-icon" />
              <span>{b.ctaLabel}</span>
              <Icon name="arrowUpRight" className="btn-arrow" />
            </ExtLink>
            <JumpLink to="architecture" className="cta-ghost-pill">
              <span>See how it works ↓</span>
            </JumpLink>
            <span className="hero-handle">{b.handle}</span>
          </div>
        </div>
        <HeroTelegramDemo />
      </div>

      <div className="kpi-strip" role="list" aria-label="Project scope and evaluation metrics">
        {AD_METRICS.map((m) => (
          <div className="kpi-cell" role="listitem" key={m.label}>
            <div className="kpi-val">{m.value}</div>
            <div className="kpi-lbl">{m.label}</div>
          </div>
        ))}
      </div>

      <nav className="jump-bar" aria-label="Page sections">
        <span className="jump-label">On this page</span>
        <div className="jump-links">
          {JUMPS.map((j) => (
            <JumpLink key={j.to} to={j.to} className="jump-link">{j.label}</JumpLink>
          ))}
          <JumpLink to="technical-details" className="jump-link jump-link-quiet">Technical details</JumpLink>
        </div>
      </nav>
    </section>
  )
}
