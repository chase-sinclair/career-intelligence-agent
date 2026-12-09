// Scoped stylesheet for /projects/ai-dispatcher, ported from
// docs/redesign-handoff/prototypes/06-ai-dispatcher.html (spec: pages/06-ai-dispatcher.md).
// Every rule is prefixed with .ai-dispatcher so nothing reaches another route. Colors come
// from tokens in app/globals.css (the --ad-* set is this page's only exception); the
// prototype's own nav, skip link, canvas and :root block are not ported.
export const AI_DISPATCHER_CSS = String.raw`
.ai-dispatcher {
  /* Page-local layout and type. Colors come from tokens in app/globals.css. */
  --gutter: clamp(20px, 2.8vw, 40px);
  --ad-font-x: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;

  position: relative;
  min-height: 100vh;
  overflow-x: clip;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--font-sans);
  letter-spacing: -0.01em;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.ai-dispatcher ::selection {
  background: rgba(var(--ink-rgb), 0.9);
  color: var(--paper);
}

.ai-dispatcher *,
.ai-dispatcher *::before,
.ai-dispatcher *::after {
  box-sizing: border-box;
}

.ai-dispatcher button:focus-visible,
.ai-dispatcher a:focus-visible,
.ai-dispatcher summary:focus-visible,
.ai-dispatcher [tabindex]:focus-visible {
  outline: 2px solid var(--ink);
  outline-offset: 2px;
}

/* ── Masthead-Only Constellation Backdrop ────────────────────────────────── */

/* ── Fixed Frosted Top Pill Navigation ───────────────────────────────────── */

.ai-dispatcher .st-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--status-green);
  box-shadow: 0 0 0 3px rgba(var(--status-green-rgb), 0.18);
  flex-shrink: 0;
  animation: ad-st-status-pulse 2.6s ease-in-out infinite;
}

@keyframes ad-st-status-pulse {
  0%,
  100% {
    box-shadow: 0 0 0 3px rgba(var(--status-green-rgb), 0.22);
  }
  50% {
    box-shadow: 0 0 0 6px rgba(var(--status-green-rgb), 0.06);
  }
}

/* ── Main Editorial Column & Core Shared Typographic Patterns ────────────── */

.ai-dispatcher .ed-main {
  position: relative;
  z-index: 2;
  max-width: 1220px;
  margin: 0 auto;
  padding: 106px var(--gutter) 84px;
}

.ai-dispatcher .crumb-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 20px;
  padding-bottom: 24px;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}

.ai-dispatcher .crumb-back {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--muted);
  text-decoration: none;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  transition: color 180ms ease;
}

.ai-dispatcher .crumb-back:hover {
  color: var(--ink);
}

.ai-dispatcher .crumb-role {
  color: var(--muted);
}

.ai-dispatcher .ed-section {
  padding: 54px 0;
  border-top: 1px solid var(--rule);
  scroll-margin-top: 84px;
}

.ai-dispatcher .section-header {
  max-width: 680px;
  margin-bottom: 24px;
}

.ai-dispatcher .sec-kicker {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted);
  margin: 0;
}

.ai-dispatcher .sec-kicker b {
  color: var(--ink);
  font-weight: 600;
  margin-right: 8px;
}

.ai-dispatcher .sec-title {
  margin: 10px 0 0;
  font-size: clamp(26px, 2.9vw, 38px);
  font-weight: 500;
  letter-spacing: -0.036em;
  line-height: 1.09;
  color: var(--ink);
}

.ai-dispatcher .sec-title .muted,
.ai-dispatcher .closing-heading .muted {
  color: var(--lede);
  font-weight: 400;
}

.ai-dispatcher .sub-title {
  margin: 0;
  font-size: clamp(19px, 1.9vw, 23px);
  font-weight: 500;
  letter-spacing: -0.028em;
  line-height: 1.2;
  color: var(--ink);
}

.ai-dispatcher .section-description {
  margin: 10px 0 0;
  font-size: 15.5px;
  line-height: 1.64;
  color: var(--ad-prose);
}

.ai-dispatcher .ed-prose {
  font-size: 15.5px;
  line-height: 1.68;
  color: var(--ad-prose);
  margin: 0 0 14px;
  max-width: 58ch;
}

.ai-dispatcher .ed-prose:last-child {
  margin-bottom: 0;
}

/* Reveals */

.ai-dispatcher.js .reveal {
  opacity: 0;
  transform: translateY(12px);
  transition:
    opacity 520ms var(--ease-out),
    transform 520ms var(--ease-out);
}

.ai-dispatcher.js .reveal.in {
  opacity: 1;
  transform: none;
}

/* Shared CTA Pills */

.ai-dispatcher .btn-icon,
.ai-dispatcher .btn-arrow {
  display: inline-flex;
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}

.ai-dispatcher .btn-arrow {
  opacity: 0.84;
}

/* Translucent Visual Stages (.viz-stage) */

.ai-dispatcher .viz-stage {
  min-width: 0;
  max-width: 100%;
  background: var(--surface);
  border: 1px solid var(--rule-soft);
  border-radius: 16px;
  padding: 20px 22px 20px;
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
}

.ai-dispatcher .viz-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 16px;
  padding-bottom: 12px;
  margin-bottom: 16px;
  border-bottom: 1px solid var(--rule-soft);
}

.ai-dispatcher .viz-kicker {
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: var(--muted);
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 12px;
}

.ai-dispatcher .viz-kicker strong {
  color: var(--ink);
  font-weight: 600;
}

.ai-dispatcher .viz-hint-inline {
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--muted);
}

/* ==========================================================================
   Section 01: Hero + 4-Metric Hairline Proof Strip + Jump Bar
   ========================================================================== */

.ai-dispatcher .hero-section {
  padding-bottom: 10px;
}

.ai-dispatcher .hero-status-row {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 18px;
}

.ai-dispatcher .brand-mark {
  width: 38px;
  height: 38px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--ink);
  flex-shrink: 0;
}

.ai-dispatcher .brand-mark-svg,
.ai-dispatcher .brand-mark-img {
  width: 38px;
  height: 38px;
  display: block;
  border-radius: 9px;
  object-fit: cover;
  border: 1px solid rgba(var(--ink-rgb), 0.14);
}

.ai-dispatcher .status-pill {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 6px 14px;
  border-radius: 99px;
  border: 1px solid var(--rule);
  background: rgba(255, 255, 255, 0.65);
  font-size: 13px;
  color: var(--ad-prose);
  line-height: 1.35;
}

.ai-dispatcher .hero-title {
  margin: 0;
  font-size: clamp(40px, 5vw, 62px);
  font-weight: 500;
  letter-spacing: -0.048em;
  line-height: 0.96;
  color: var(--ink);
}

.ai-dispatcher .hero-lead {
  margin: 18px 0 0;
  max-width: 62ch;
  font-size: 16.5px;
  line-height: 1.64;
  color: var(--ad-prose);
}

.ai-dispatcher .hero-promise {
  margin: 18px 0 0;
  padding-left: 14px;
  border-left: 2px solid var(--ink);
  font-size: 15.5px;
  font-weight: 500;
  letter-spacing: -0.015em;
  color: var(--ink);
  max-width: 62ch;
}

.ai-dispatcher .hero-actions {
  margin-top: 24px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px 12px;
}

.ai-dispatcher .hero-handle {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--muted);
  margin-left: 4px;
}

/* Editorial Hairline 4-Metric Proof Strip */

.ai-dispatcher .kpi-strip {
  margin-top: 38px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 1px solid var(--rule);
  border-bottom: 1px solid var(--rule-soft);
}

.ai-dispatcher .kpi-cell {
  padding: 22px 24px 22px 0;
}

.ai-dispatcher .kpi-cell + .kpi-cell {
  padding-left: 24px;
  border-left: 1px solid var(--rule-soft);
}

.ai-dispatcher .kpi-val {
  font-size: clamp(30px, 3.1vw, 40px);
  font-weight: 500;
  letter-spacing: -0.04em;
  line-height: 1;
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}

.ai-dispatcher .kpi-lbl {
  margin-top: 8px;
  font-size: 14px;
  font-weight: 500;
  color: var(--muted);
}

/* Quiet Jump Bar */

.ai-dispatcher .jump-bar {
  margin-top: 22px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px 16px;
}

.ai-dispatcher .jump-label {
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
}

.ai-dispatcher .jump-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ai-dispatcher .jump-link {
  display: inline-flex;
  align-items: center;
  height: 36px;
  padding: 0 15px;
  border-radius: 99px;
  background: var(--pill);
  font-size: 14px;
  font-weight: 500;
  color: var(--ink);
  text-decoration: none;
  transition:
    background 180ms var(--ease-micro),
    color 180ms var(--ease-micro),
    transform 180ms var(--ease-micro);
}

.ai-dispatcher .jump-link:hover {
  background: var(--pill-active);
  color: var(--paper);
  transform: translateY(-1px);
}

.ai-dispatcher .jump-link-quiet {
  background: transparent;
  border: 1px dashed var(--rule);
  color: var(--muted);
}

@media (max-width: 820px) {
  .ai-dispatcher .jump-links {
    flex-wrap: nowrap;
    overflow-x: auto;
    scrollbar-width: none;
    margin-right: calc(-1 * var(--gutter));
    padding-right: var(--gutter);
  }

  .ai-dispatcher .jump-link {
    flex: none;
  }
}

/* ==========================================================================
   Section 02: Overview & Personal Contributions (Editorial Hairline 2-Col)
   ========================================================================== */

.ai-dispatcher .overview-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
  gap: clamp(28px, 4.5vw, 56px);
  align-items: start;
}

.ai-dispatcher .prose-stack {
  margin-top: 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ai-dispatcher .overview-role {
  padding-top: 2px;
}

.ai-dispatcher .hairline-index-head {
  padding-bottom: 12px;
  border-bottom: 1px solid var(--rule);
  margin-bottom: 14px;
}

.ai-dispatcher .index-kicker {
  display: block;
  font-family: var(--font-mono);
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 6px;
}

.ai-dispatcher .role-summary {
  margin: 0 0 14px;
  font-size: 14.5px;
  line-height: 1.62;
  color: var(--ad-prose);
}

.ai-dispatcher .contribution-list {
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--rule-soft);
}

.ai-dispatcher .contribution-list li {
  position: relative;
  padding: 10px 0 10px 16px;
  border-bottom: 1px solid var(--rule-soft);
  font-size: 14px;
  color: var(--ink);
  line-height: 1.45;
}

.ai-dispatcher .contribution-list li:last-child {
  border-bottom: none;
}

.ai-dispatcher .contribution-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 17px;
  width: 5px;
  height: 5px;
  border-radius: 1px;
  background: var(--ink);
}

/* Overview v2: one story column + full-width ownership strip */

.ai-dispatcher .ov-top {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(24px, 4vw, 56px);
  align-items: start;
  margin-top: 22px;
}

.ai-dispatcher .ov-story {
  padding-top: 4px;
}

.ai-dispatcher .ov-lead {
  margin: 0;
  max-width: 32ch;
  text-wrap: pretty;
  font-size: clamp(19px, 1.8vw, 23px);
  font-weight: 500;
  letter-spacing: -0.022em;
  line-height: 1.38;
  color: var(--ink);
}

.ai-dispatcher .ov-story .ed-prose {
  max-width: 62ch;
}

.ai-dispatcher .ov-challenge {
  margin-top: 28px;
  padding: 14px 20px;
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 4px 16px;
  border-radius: 14px;
  background: var(--surface);
  border: 1px solid var(--rule-soft);
}

.ai-dispatcher .ov-challenge-label {
  flex-shrink: 0;
  font-family: var(--font-mono);
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
}

.ai-dispatcher .ov-challenge-text {
  margin: 0;
  font-size: clamp(16px, 1.45vw, 18px);
  font-weight: 500;
  letter-spacing: -0.015em;
  line-height: 1.4;
  color: var(--ink);
}

.ai-dispatcher .ov-own {
  margin-top: 30px;
}

.ai-dispatcher .ov-own-label {
  margin: 0 0 12px;
  font-family: var(--font-mono);
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
}

.ai-dispatcher .ov-own-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  border-top: 1px solid var(--ink);
}

.ai-dispatcher .ov-own-item {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px 18px 4px 0;
  font-size: 14px;
  line-height: 1.45;
  font-weight: 500;
  color: var(--ink);
}

.ai-dispatcher .ov-own-item + .ov-own-item {
  padding-left: 18px;
  border-left: 1px solid var(--rule);
}

.ai-dispatcher .ov-own-check {
  display: inline-grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: 99px;
  background: var(--ink);
  color: var(--paper);
}

.ai-dispatcher .ov-own-check svg {
  width: 13px;
  height: 13px;
}

@media (max-width: 960px) {
  .ai-dispatcher .ov-top {
    grid-template-columns: 1fr;
    gap: 4px;
  }

  .ai-dispatcher .ov-own-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    border-top: 0;
    gap: 0 18px;
  }

  .ai-dispatcher .ov-own-item,
  .ai-dispatcher .ov-own-item + .ov-own-item {
    flex-direction: row;
    align-items: flex-start;
    padding: 12px 0;
    border-left: 0;
    border-top: 1px solid var(--rule-soft);
  }
}

@media (max-width: 560px) {
  .ai-dispatcher .ov-own-list {
    grid-template-columns: 1fr;
  }
}

/* ==========================================================================
   Section 03: Interactive Four-Format X Post Showcase (Split-Rail + Dark X)
   ========================================================================== */

.ai-dispatcher .carousel-layout {
  display: grid;
  grid-template-columns: minmax(220px, 268px) minmax(0, 1fr);
  gap: 18px;
  align-items: stretch;
}

.ai-dispatcher .format-rail {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ai-dispatcher .format-tab {
  position: relative;
  appearance: none;
  border: 1px solid var(--rule-soft);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.52);
  padding: 11px 13px;
  text-align: left;
  cursor: pointer;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 16px;
  gap: 8px;
  align-items: center;
  font-family: inherit;
  flex: 0 0 auto;
  transition:
    background-color 180ms var(--ease-micro),
    border-color 180ms var(--ease-micro),
    box-shadow 180ms var(--ease-micro);
}

.ai-dispatcher .format-tab:hover {
  background: var(--surface-solid);
  border-color: var(--rule);
}

.ai-dispatcher .format-tab.is-active {
  background: var(--surface-solid);
  border-color: var(--ink);
  box-shadow: 0 6px 20px rgba(var(--ink-rgb), 0.06);
}

.ai-dispatcher .format-tab-main {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}

.ai-dispatcher .format-tab-top {
  display: flex;
  align-items: center;
  gap: 9px;
}

.ai-dispatcher .format-day {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  padding: 2px 7px;
  border-radius: 5px;
  border: 1px solid var(--rule);
  color: var(--muted);
  background: var(--paper);
}

.ai-dispatcher .format-tab.is-active .format-day {
  background: var(--ink);
  border-color: var(--ink);
  color: var(--paper);
}

.ai-dispatcher .format-title {
  font-size: 15px;
  font-weight: 500;
  color: var(--ad-prose);
  letter-spacing: -0.015em;
}

.ai-dispatcher .format-tab.is-active .format-title {
  color: var(--ink);
  font-weight: 600;
}

.ai-dispatcher .format-purpose {
  font-size: 12.5px;
  color: var(--muted);
  line-height: 1.4;
}

.ai-dispatcher .format-tab.is-active .format-purpose {
  color: var(--ad-prose);
}

.ai-dispatcher .format-chev {
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--rule);
  text-align: right;
  transition:
    color 180ms ease,
    transform 180ms var(--ease-micro);
}

.ai-dispatcher .format-tab:hover .format-chev {
  color: var(--muted);
}

.ai-dispatcher .format-tab.is-active .format-chev {
  color: var(--ink);
  transform: translateX(3px);
}

.ai-dispatcher .carousel-stage {
  display: flex;
  flex-direction: column;
}

.ai-dispatcher .mobile-series-summary {
  display: none;
}

.ai-dispatcher .x-stage-frame {
  flex: 1;
  display: flex;
}

/* Contrasting Dark X Post Render (harmonized obsidian on warm paper) */

.ai-dispatcher .x-post-card {
  width: 100%;
  background: var(--ad-x-bg);
  color: var(--ad-x-ink);
  border: 1px solid rgba(var(--ink-rgb), 0.22);
  border-radius: 15px;
  padding: 24px 26px 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: 0 20px 46px rgba(var(--ink-rgb), 0.14);
  font-family: var(--ad-font-x);
  transition:
    opacity 180ms ease,
    transform 220ms var(--ease-out);
}

.ai-dispatcher .x-post-card.is-entering {
  opacity: 0.48;
  transform: translateY(4px);
}

.ai-dispatcher .x-post-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
}

.ai-dispatcher .x-author-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.ai-dispatcher .x-avatar {
  width: 42px;
  height: 42px;
  border-radius: 999px;
  overflow: hidden;
  flex-shrink: 0;
  border: 1px solid rgba(var(--paper-rgb), 0.18);
  background: var(--ad-x-bg);
}

.ai-dispatcher .x-avatar-svg,
.ai-dispatcher .x-avatar-img {
  width: 42px;
  height: 42px;
  display: block;
  object-fit: cover;
}

.ai-dispatcher .x-author-meta {
  display: flex;
  flex-direction: column;
  line-height: 1.25;
}

.ai-dispatcher .x-author-name {
  font-size: 15px;
  font-weight: 700;
  color: var(--ad-x-ink);
}

.ai-dispatcher .x-author-handle {
  font-size: 14px;
  color: var(--ad-x-muted);
}

.ai-dispatcher .x-corner-mark {
  width: 18px;
  height: 18px;
  color: var(--ad-x-muted);
  display: inline-flex;
  margin-top: 2px;
}

.ai-dispatcher .x-post-body {
  flex: 1;
  font-size: 15.5px;
  line-height: 1.48;
  color: var(--ad-x-body);
}

.ai-dispatcher .x-caption {
  margin: 0 0 16px;
  font-weight: 600;
  color: var(--surface-solid);
  letter-spacing: -0.01em;
}

.ai-dispatcher .x-post-content {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ai-dispatcher .x-lead-line,
.ai-dispatcher .x-analysis-title,
.ai-dispatcher .x-rumor-heading,
.ai-dispatcher .x-closing-line,
.ai-dispatcher .x-callout-line {
  margin: 0;
}

.ai-dispatcher .x-story-block,
.ai-dispatcher .x-rumor-block,
.ai-dispatcher .x-analysis-block {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.ai-dispatcher .x-bullet {
  display: grid;
  grid-template-columns: 12px minmax(0, 1fr);
  gap: 5px;
  color: var(--ad-x-soft);
  font-size: 15px;
}

.ai-dispatcher .x-hyphen {
  color: var(--ad-x-muted);
}

.ai-dispatcher .x-rumor-heading {
  font-size: 15.5px;
  font-weight: 700;
  color: var(--surface-solid);
  letter-spacing: -0.01em;
}

.ai-dispatcher .x-hash {
  color: var(--ad-x-muted);
  font-family: var(--font-mono);
  font-weight: 500;
}

.ai-dispatcher .x-question-line {
  margin: 4px 0 0;
  color: var(--surface-solid);
}

.ai-dispatcher .x-closing-line {
  font-size: 14px;
  color: var(--ad-x-muted);
  margin-top: 2px;
}

.ai-dispatcher .x-analysis-title {
  font-weight: 600;
  color: var(--surface-solid);
  margin-bottom: 3px;
}

.ai-dispatcher .x-callout-block {
  margin-top: 4px;
  padding: 12px 15px;
  border-radius: 10px;
  background: var(--ad-x-chip);
  border: 1px solid var(--ad-x-border);
}

.ai-dispatcher .x-callout-label {
  color: var(--surface-solid);
  margin-right: 5px;
}

.ai-dispatcher .x-post-footer {
  margin-top: 20px;
  padding-top: 13px;
  border-top: 1px solid var(--ad-x-divider);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--ad-x-muted);
}

.ai-dispatcher .x-excerpt-tag {
  padding: 3px 9px;
  border-radius: 6px;
  background: var(--ad-x-chip);
  border: 1px solid var(--ad-x-border);
  color: var(--ad-x-soft);
  white-space: nowrap;
}

.ai-dispatcher .x-cadence-meta {
  white-space: nowrap;
  flex-shrink: 0;
}

/* Hero: animated Telegram command demo */

.ai-dispatcher .hero-main {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 440px);
  gap: clamp(28px, 4vw, 56px);
  align-items: center;
}

.ai-dispatcher .hd {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  overflow: hidden;
  background: var(--surface-solid);
  border: 1px solid var(--rule-soft);
  box-shadow: 0 24px 60px rgba(var(--ink-rgb), 0.12);
}

.ai-dispatcher .hd-head {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--rule-soft);
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ink);
}

.ai-dispatcher .hd-head-tag {
  margin-left: auto;
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}

.ai-dispatcher .hd-chat {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 8px;
  height: 300px;
  padding: 14px;
  overflow: hidden;
  background: var(--paper);
  -webkit-mask-image: linear-gradient(to bottom, transparent 0, var(--ink) 56px);
  mask-image: linear-gradient(to bottom, transparent 0, var(--ink) 56px);
}

.ai-dispatcher .hd-msg {
  flex-shrink: 0;
  max-width: 88%;
  padding: 9px 12px;
  border-radius: 12px;
  font-size: 13px;
  line-height: 1.45;
}

.ai-dispatcher .hd-me {
  align-self: flex-end;
  background: var(--ink);
  color: var(--paper);
  font-family: var(--font-mono);
  font-size: 12.5px;
  border-bottom-right-radius: 4px;
}

.ai-dispatcher .hd-bot {
  align-self: flex-start;
  display: flex;
  flex-direction: column;
  gap: 2px;
  background: var(--surface-solid);
  border: 1px solid var(--rule-soft);
  border-bottom-left-radius: 4px;
  color: var(--ad-prose);
}

.ai-dispatcher .hd-bot strong {
  font-weight: 600;
  color: var(--ink);
}

.ai-dispatcher .hd-keys {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5px;
  margin-top: 8px;
}

.ai-dispatcher .hd-key {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  padding: 0 6px;
  border-radius: 7px;
  background: var(--paper);
  border: 1px solid var(--rule-soft);
  font-size: 11.5px;
  color: var(--ink);
  white-space: nowrap;
}

.ai-dispatcher .hd-key-wide {
  grid-column: 1 / -1;
}

.ai-dispatcher .hd-key-go {
  background: var(--status-green-bg);
  border-color: var(--status-green-border);
  color: var(--status-green-text);
  font-weight: 600;
}

.ai-dispatcher .hd-typing {
  flex-direction: row;
  gap: 4px;
  padding: 12px 14px;
}

.ai-dispatcher .hd-typing span {
  width: 6px;
  height: 6px;
  border-radius: 99px;
  background: var(--muted);
  animation: ad-hd-bounce 900ms infinite ease-in-out;
}

.ai-dispatcher .hd-typing span:nth-child(2) {
  animation-delay: 150ms;
}

.ai-dispatcher .hd-typing span:nth-child(3) {
  animation-delay: 300ms;
}

@keyframes ad-hd-bounce {
  0%,
  60%,
  100% {
    opacity: 0.35;
    transform: none;
  }
  30% {
    opacity: 1;
    transform: translateY(-3px);
  }
}

.ai-dispatcher .hd-input {
  display: flex;
  align-items: center;
  gap: 2px;
  height: 48px;
  padding: 0 10px 0 16px;
  border-top: 1px solid var(--rule-soft);
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--ink);
}

.ai-dispatcher .hd-caret {
  width: 2px;
  height: 16px;
  background: var(--ink);
  animation: ad-hiw-blink 1s steps(1) infinite;
}

.ai-dispatcher .hd-send {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  margin-left: auto;
  border-radius: 99px;
  background: var(--ink);
  color: var(--paper);
}

.ai-dispatcher .hd-progress {
  display: flex;
  gap: 4px;
  padding: 0 16px 14px;
}

.ai-dispatcher .hd-progress span {
  flex: 1;
  height: 3px;
  border-radius: 99px;
  background: var(--rule-soft);
  transition: background 300ms ease;
}

.ai-dispatcher .hd-progress span.is-on {
  background: var(--ink);
}

@media (max-width: 960px) {
  .ai-dispatcher .hero-main {
    grid-template-columns: 1fr;
  }

  .ai-dispatcher .hd {
    max-width: 480px;
  }
}

@media (max-width: 560px) {
  .ai-dispatcher .hd-chat {
    height: 270px;
  }
}

.ai-dispatcher .hd-chat {
  height: 360px;
}

.ai-dispatcher .hd-head-name {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}

.ai-dispatcher .hd-head-sub {
  font-size: 11.5px;
  font-weight: 400;
  color: var(--muted);
}

.ai-dispatcher .hd-badge {
  align-self: flex-start;
  margin: 3px 0 2px;
  padding: 1px 8px;
  border-radius: 99px;
  background: var(--pill);
  font-size: 11.5px;
  font-weight: 600;
  color: var(--ink);
}

.ai-dispatcher .hd-meter {
  display: block;
  height: 6px;
  margin: 6px 0 2px;
  border-radius: 99px;
  background: var(--rule-soft);
  overflow: hidden;
}

.ai-dispatcher .hd-meter span {
  display: block;
  height: 100%;
  border-radius: 99px;
  background: var(--ink);
}

.ai-dispatcher .hd-preview {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: 7px;
  padding: 7px 10px;
  border-left: 2px solid var(--ink);
  background: var(--paper);
  border-radius: 0 6px 6px 0;
  font-size: 12.5px;
  color: var(--ad-prose);
}

.ai-dispatcher .hd-preview-cap {
  font-weight: 600;
  color: var(--ink);
}

.ai-dispatcher .hd-key {
  transition:
    transform 160ms ease,
    background 160ms ease,
    opacity 200ms ease;
}

.ai-dispatcher .hd-key.is-pressed {
  transform: scale(0.94);
  background: var(--ink);
  border-color: var(--ink);
  color: var(--paper);
}

.ai-dispatcher .hd-keys.is-stale .hd-key {
  opacity: 0.4;
}

.ai-dispatcher .hd-keys.is-stale .hd-key.is-chosen,
.ai-dispatcher .hd-key.is-chosen {
  opacity: 1;
  outline: 1.5px solid var(--ink);
  outline-offset: 1px;
}

.ai-dispatcher .hd-tap {
  align-self: center;
  flex-shrink: 0;
  padding: 3px 10px;
  border-radius: 99px;
  border: 1px dashed var(--rule);
  font-size: 11.5px;
  color: var(--muted);
}

.ai-dispatcher .hd-tap strong {
  font-weight: 600;
  color: var(--ink);
}

.ai-dispatcher .hd-feedback {
  align-self: flex-end;
  display: flex;
  flex-direction: column;
  gap: 3px;
  max-width: 80%;
  background: var(--status-green-bg);
  border: 1px solid var(--status-green-border);
  color: var(--ink);
  border-bottom-right-radius: 4px;
}

.ai-dispatcher .hd-feedback-tag {
  font-family: var(--font-mono);
  font-size: 9.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--status-green-text);
}

.ai-dispatcher .hd-input-text.is-feedback {
  font-family: var(--font-sans);
  font-size: 13px;
  white-space: nowrap;
}

.ai-dispatcher .hd-placeholder {
  font-family: var(--font-sans);
  color: var(--muted);
}

.ai-dispatcher .hd-placeholder[hidden] {
  display: none;
}

.ai-dispatcher .hd-foot {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 12px 12px 16px;
}

.ai-dispatcher .hd-segs {
  flex: 1;
  display: flex;
  gap: 4px;
}

.ai-dispatcher .hd-seg {
  flex: 1;
  height: 16px;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
  display: flex;
  align-items: center;
}

.ai-dispatcher .hd-seg span {
  display: block;
  width: 100%;
  height: 3px;
  border-radius: 99px;
  background: var(--rule-soft);
  transition: background 300ms ease;
}

.ai-dispatcher .hd-seg.is-done span {
  background: var(--ad-bar-muted);
}

.ai-dispatcher .hd-seg.is-on span {
  background: var(--ink);
}

.ai-dispatcher .hd-seg:hover span {
  background: var(--muted);
}

.ai-dispatcher .hd-scene-label {
  min-width: 74px;
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--muted);
  white-space: nowrap;
}

.ai-dispatcher .hd-ctrls {
  display: flex;
  gap: 4px;
}

.ai-dispatcher .hd-ctrl {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border-radius: 99px;
  border: 1px solid var(--rule-soft);
  background: var(--surface-solid);
  font-family: var(--font-sans);
  font-size: 13px;
  line-height: 1;
  color: var(--ink);
  cursor: pointer;
  transition:
    border-color 160ms ease,
    background 160ms ease;
}

.ai-dispatcher .hd-ctrl:hover {
  border-color: var(--ink);
}

.ai-dispatcher .hd-ctrl:focus-visible,
.ai-dispatcher .hd-seg:focus-visible {
  outline: 2px solid var(--ink);
  outline-offset: 2px;
}

.ai-dispatcher .sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

@media (max-width: 560px) {
  .ai-dispatcher .hd-chat {
    height: 340px;
  }

  .ai-dispatcher .hd-scene-label,
  .ai-dispatcher .hd-tag-tg {
    display: none;
  }

  .ai-dispatcher .hd-head-tag {
    white-space: nowrap;
  }
}

/* Final-review additions */

.ai-dispatcher .viz-hint-link {
  color: var(--ink);
  text-decoration: underline;
  text-decoration-color: var(--rule);
  text-underline-offset: 3px;
}

.ai-dispatcher .viz-hint-link:hover {
  text-decoration-color: var(--ink);
}

.ai-dispatcher .ev-method {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 14px;
}

.ai-dispatcher .ev-method p {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin: 0;
  font-size: 13px;
  color: var(--ad-prose);
}

.ai-dispatcher .ev-method span {
  min-width: 88px;
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}

.ai-dispatcher .ev-method b,
.ai-dispatcher .ev-method i {
  padding: 3px 10px;
  border-radius: 99px;
  font-style: normal;
  font-weight: 500;
}

.ai-dispatcher .ev-method b {
  background: var(--ink);
  color: var(--paper);
}

.ai-dispatcher .ev-method i {
  background: var(--surface-solid);
  border: 1px solid var(--rule-soft);
  color: var(--ink);
}

.ai-dispatcher .ev-kind {
  display: inline-block;
  margin-right: 8px;
  padding: 1px 7px;
  border-radius: 99px;
  border: 1px solid var(--rule);
  font-family: var(--font-mono);
  font-size: 10px;
  font-style: normal;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ad-prose);
  vertical-align: 1px;
}

.ai-dispatcher .ev-kind-measured {
  border-color: var(--status-green-border);
  background: var(--status-green-bg);
  color: var(--status-green-text);
}

.ai-dispatcher .ln-fact .ev-kind {
  align-self: flex-start;
  margin-bottom: 4px;
}

.ai-dispatcher .ev-points-note {
  margin: 14px 0 0;
  padding-top: 12px;
  border-top: 1px solid var(--rule-soft);
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--muted);
}

.ai-dispatcher .ev-measured {
  margin: 0 0 -6px;
  font-size: 13px;
  color: var(--muted);
}

/* Motion helpers */

.ai-dispatcher .mo-wait {
  opacity: 0;
}

/* ==========================================================================
   Section 04: How It Works (Five-Step Guided Walkthrough)
   ========================================================================== */

.ai-dispatcher .hiw-shell {
  padding: 20px 26px 0;
}

/* Step rail */

.ai-dispatcher .hiw-steps {
  position: relative;
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 8px;
}

.ai-dispatcher .hiw-track {
  position: absolute;
  top: 20px;
  left: 10%;
  right: 10%;
  height: 2px;
  background: var(--rule);
  border-radius: 2px;
  overflow: hidden;
  pointer-events: none;
}

.ai-dispatcher .hiw-track-fill {
  position: absolute;
  inset: 0;
  background: var(--ink);
  transform-origin: left center;
  transform: scaleX(0);
  transition: transform 520ms var(--ease-out);
}

.ai-dispatcher .hiw-step {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 2px;
  padding: 0 6px 14px;
  background: none;
  border: 0;
  border-radius: 12px;
  font-family: inherit;
  color: var(--muted);
  cursor: pointer;
  transition: color 200ms var(--ease-micro);
}

.ai-dispatcher .hiw-step:focus-visible {
  outline: 2px solid var(--ink);
  outline-offset: 2px;
}

.ai-dispatcher .hiw-dot {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  margin-bottom: 6px;
  border-radius: 999px;
  background: var(--paper);
  border: 2px solid var(--rule);
  box-shadow: 0 0 0 6px var(--surface-solid);
  transition:
    background 260ms var(--ease-micro),
    border-color 260ms var(--ease-micro),
    transform 260ms var(--ease-out);
}

.ai-dispatcher .hiw-dot-num {
  font-family: var(--font-mono);
  font-size: 15px;
  font-weight: 600;
  color: var(--muted);
  transition: color 260ms var(--ease-micro);
}

.ai-dispatcher .hiw-step:hover .hiw-dot {
  border-color: var(--ink);
}

.ai-dispatcher .hiw-step.is-done .hiw-dot {
  background: var(--surface-solid);
  border-color: var(--ink);
}

.ai-dispatcher .hiw-step.is-done .hiw-dot-num {
  color: var(--ink);
}

.ai-dispatcher .hiw-step.is-active .hiw-dot {
  background: var(--ink);
  border-color: var(--ink);
  transform: scale(1.06);
}

.ai-dispatcher .hiw-step.is-active .hiw-dot-num {
  color: var(--paper);
}

.ai-dispatcher .hiw-step-human.is-active .hiw-dot {
  background: var(--status-green);
  border-color: var(--status-green);
}

.ai-dispatcher .hiw-step-human .hiw-dot {
  border-style: dashed;
}

.ai-dispatcher .hiw-step-human.is-done .hiw-dot,
.ai-dispatcher .hiw-step-human:hover .hiw-dot {
  border-color: var(--status-green);
  border-style: solid;
}

.ai-dispatcher .hiw-step-verb {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 16px;
  font-weight: 500;
  letter-spacing: -0.02em;
  color: var(--ink);
}

.ai-dispatcher .hiw-step:not(.is-done) .hiw-step-verb {
  color: var(--muted);
}

.ai-dispatcher .hiw-you {
  font-family: var(--font-mono);
  font-size: 9.5px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 2px 6px;
  border-radius: 99px;
  color: var(--status-green-text);
  background: var(--status-green-bg);
  border: 1px solid var(--status-green-border);
}

.ai-dispatcher .hiw-step-short {
  max-width: 19ch;
  font-size: 13px;
  line-height: 1.42;
  color: var(--muted);
}

.ai-dispatcher .hiw-step.is-active .hiw-step-short {
  color: var(--ad-prose);
}

/* Detail panel */

.ai-dispatcher .hiw-panel {
  margin: 0 -26px;
  padding: 22px 26px;
  background: var(--surface-solid);
  border-top: 1px solid var(--rule-soft);
  border-bottom: 1px solid var(--rule-soft);
}

.ai-dispatcher .hiw-panel.is-swapping .hiw-panel-grid {
  animation: ad-hiw-in 420ms var(--ease-out);
}

@keyframes ad-hiw-in {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.ai-dispatcher .hiw-panel-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
  gap: 36px;
  align-items: center;
  min-height: 344px;
}

.ai-dispatcher .hiw-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.ai-dispatcher .hiw-step-count {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
}

.ai-dispatcher .hiw-human-tag {
  padding: 2px 8px;
  border-radius: 99px;
  color: var(--status-green-text);
  background: var(--status-green-bg);
  border: 1px solid var(--status-green-border);
  letter-spacing: 0.06em;
}

.ai-dispatcher .hiw-step-title {
  margin: 8px 0 0;
  font-size: clamp(22px, 2.1vw, 28px);
  font-weight: 500;
  letter-spacing: -0.034em;
  line-height: 1.12;
  color: var(--ink);
}

.ai-dispatcher .hiw-step-body {
  margin: 10px 0 0;
  max-width: 54ch;
  font-size: 15px;
  line-height: 1.6;
  color: var(--ad-prose);
}

.ai-dispatcher .hiw-why {
  margin: 14px 0 0;
  padding-left: 14px;
  border-left: 2px solid var(--ink);
  font-size: 15px;
  line-height: 1.5;
  color: var(--ink);
}

.ai-dispatcher .hiw-why span {
  display: block;
  margin-bottom: 3px;
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
}

.ai-dispatcher .hiw-tools {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}

.ai-dispatcher .hiw-tool {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 30px;
  padding: 0 12px;
  border-radius: 99px;
  background: var(--pill);
  font-size: 13px;
  font-weight: 500;
  color: var(--ink);
}

.ai-dispatcher .hiw-tool-icon,
.ai-dispatcher .hiw-chip-icon {
  display: inline-flex;
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}

.ai-dispatcher .hiw-tool-icon svg,
.ai-dispatcher .hiw-chip-icon svg {
  width: 100%;
  height: 100%;
}

.ai-dispatcher .hiw-nav {
  display: flex;
  gap: 8px;
  margin-top: 18px;
}

.ai-dispatcher .hiw-nav-btn {
  height: 38px;
  min-width: 38px;
  padding: 0 14px;
  border-radius: 99px;
  border: 1px solid var(--rule);
  background: var(--surface-solid);
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  color: var(--ink);
  cursor: pointer;
  transition:
    background 200ms var(--ease-micro),
    border-color 200ms var(--ease-micro),
    transform 200ms var(--ease-micro);
}

.ai-dispatcher .hiw-nav-btn:hover:not(:disabled) {
  border-color: var(--ink);
  transform: translateY(-1px);
}

.ai-dispatcher .hiw-nav-next:not(:disabled) {
  background: var(--ink);
  border-color: var(--ink);
  color: var(--paper);
}

.ai-dispatcher .hiw-nav-btn:disabled {
  cursor: default;
  opacity: 0.45;
}

.ai-dispatcher .hiw-nav-next:disabled {
  opacity: 1;
  color: var(--muted);
  background: transparent;
  border-style: dashed;
}

/* Vignettes (right-hand illustration per step) */

.ai-dispatcher .hiw-visual {
  display: flex;
  justify-content: center;
  padding: 18px 22px;
  border-radius: 14px;
  background:
    radial-gradient(circle at 1px 1px, rgba(var(--ink-rgb), 0.09) 1px, transparent 0) 0 0 / 16px 16px,
    var(--paper);
  border: 1px solid var(--rule-soft);
}

.ai-dispatcher .hiw-vig {
  width: 100%;
  max-width: 420px;
}

.ai-dispatcher .hiw-vig-label {
  margin: 0 0 6px;
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
}

.ai-dispatcher .hiw-trigger {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
  padding: 7px 10px;
  border-radius: 10px;
  background: var(--surface-solid);
  border: 1px solid var(--rule-soft);
  font-size: 12.5px;
  color: var(--muted);
}

.ai-dispatcher .hiw-trigger-cmd {
  padding: 3px 8px;
  border-radius: 6px;
  background: var(--ink);
  color: var(--paper);
  font-family: var(--font-mono);
  font-size: 12px;
}

.ai-dispatcher .hiw-chip-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 12px;
}

.ai-dispatcher .hiw-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 9px;
  border-radius: 8px;
  background: var(--surface-solid);
  border: 1px solid var(--rule-soft);
  font-size: 12.5px;
  color: var(--ink);
}

.ai-dispatcher .hiw-chip-more {
  color: var(--muted);
  background: transparent;
}

.ai-dispatcher .hiw-chip-dashed {
  border: 1px dashed var(--rule);
  background: transparent;
  color: var(--ad-prose);
}

.ai-dispatcher .hiw-funnel {
  display: flex;
  justify-content: center;
  margin: -4px 0 8px;
}

.ai-dispatcher .hiw-funnel span {
  width: 2px;
  height: 14px;
  background: var(--rule);
  position: relative;
}

.ai-dispatcher .hiw-funnel span::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: -2px;
  width: 8px;
  height: 8px;
  border-right: 2px solid var(--rule);
  border-bottom: 2px solid var(--rule);
  transform: translateX(-50%) rotate(45deg);
}

.ai-dispatcher .hiw-result-card {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 10px 14px;
  border-radius: 10px;
  background: var(--ink);
  color: var(--paper);
}

.ai-dispatcher .hiw-result-card strong {
  font-size: 14.5px;
  font-weight: 500;
}

.ai-dispatcher .hiw-result-card span {
  font-size: 12.5px;
  color: rgba(var(--paper-rgb), 0.66);
}

.ai-dispatcher .hiw-panel-card {
  background: var(--surface-solid);
  border: 1px solid var(--rule-soft);
  border-radius: 12px;
  box-shadow: 0 14px 34px rgba(var(--ink-rgb), 0.07);
  overflow: hidden;
}

.ai-dispatcher .hiw-panel-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 11px 14px;
  border-bottom: 1px solid var(--rule-soft);
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}

.ai-dispatcher .hiw-mini-tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--ink);
  text-transform: none;
  letter-spacing: 0;
  font-size: 11px;
}

.ai-dispatcher .hiw-claims {
  list-style: none;
  margin: 0;
  padding: 6px 0;
}

.ai-dispatcher .hiw-claim {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  font-size: 13.5px;
  color: var(--ink);
}

.ai-dispatcher .hiw-claim + .hiw-claim {
  border-top: 1px solid var(--rule-soft);
}

.ai-dispatcher .hiw-claim-status {
  flex-shrink: 0;
  padding: 2px 8px;
  border-radius: 99px;
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.02em;
  border: 1px solid var(--rule);
  color: var(--muted);
  background: var(--paper);
}

.ai-dispatcher .hiw-claim-ok .hiw-claim-status {
  color: var(--status-green-text);
  background: var(--status-green-bg);
  border-color: var(--status-green-border);
}

.ai-dispatcher .hiw-claim-drop .hiw-claim-text {
  color: var(--muted);
  text-decoration: line-through;
  text-decoration-color: var(--rule);
}

.ai-dispatcher .hiw-claim-hold .hiw-claim-status {
  color: var(--ink);
  border-style: dashed;
  border-color: var(--ink);
  background: transparent;
}

.ai-dispatcher .hiw-draft {
  padding-bottom: 6px;
}

.ai-dispatcher .hiw-draft-caption,
.ai-dispatcher .hiw-draft-line {
  margin: 0;
  padding: 0 16px;
  font-size: 14px;
  line-height: 1.5;
  color: var(--ad-prose);
}

.ai-dispatcher .hiw-draft-caption {
  padding-top: 14px;
  padding-bottom: 8px;
  font-weight: 600;
  color: var(--ink);
}

.ai-dispatcher .hiw-draft-line {
  padding-bottom: 8px;
}

.ai-dispatcher .hiw-caret {
  display: inline-block;
  width: 2px;
  height: 1em;
  margin-left: 2px;
  vertical-align: -2px;
  background: var(--ink);
  animation: ad-hiw-blink 1s steps(1) infinite;
}

@keyframes ad-hiw-blink {
  50% {
    opacity: 0;
  }
}

.ai-dispatcher .hiw-qa {
  list-style: none;
  margin: 14px 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.ai-dispatcher .hiw-qa li {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 9px;
  background: var(--surface-solid);
  border: 1px solid var(--rule-soft);
  font-size: 12.5px;
  color: var(--ink);
}

.ai-dispatcher .hiw-qa svg {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  padding: 2px;
  border-radius: 99px;
  color: var(--surface-solid);
  background: var(--status-green);
}

.ai-dispatcher .hiw-tg {
  border-radius: 14px;
  overflow: hidden;
  background: var(--surface-solid);
  border: 1px solid var(--rule-soft);
  box-shadow: 0 14px 34px rgba(var(--ink-rgb), 0.07);
}

.ai-dispatcher .hiw-tg-head {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 14px;
  border-bottom: 1px solid var(--rule-soft);
  font-size: 13px;
  font-weight: 600;
  color: var(--ink);
}

.ai-dispatcher .hiw-tg-private {
  margin-left: auto;
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}

.ai-dispatcher .hiw-tg-body {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 12px 12px;
  background: var(--paper);
}

.ai-dispatcher .hiw-bubble {
  max-width: 86%;
  padding: 6px 11px;
  border-radius: 12px;
  font-size: 13px;
  line-height: 1.38;
}

.ai-dispatcher .hiw-bubble strong {
  display: block;
  font-weight: 600;
  color: var(--ink);
}

.ai-dispatcher .hiw-bubble span {
  color: var(--muted);
  font-size: 12.5px;
}

.ai-dispatcher .hiw-bubble-bot {
  align-self: flex-start;
  background: var(--surface-solid);
  border: 1px solid var(--rule-soft);
  border-bottom-left-radius: 4px;
}

.ai-dispatcher .hiw-bubble-me {
  align-self: flex-end;
  background: var(--ink);
  color: var(--paper);
  border-bottom-right-radius: 4px;
}

.ai-dispatcher .hiw-tg-keys {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
  margin-top: 2px;
}

.ai-dispatcher .hiw-tg-key {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  border-radius: 8px;
  background: var(--surface-solid);
  border: 1px solid var(--rule-soft);
  font-size: 12.5px;
  color: var(--ink);
}

.ai-dispatcher .hiw-tg-key-wide {
  grid-column: 1 / -1;
}

.ai-dispatcher .hiw-tg-key-go {
  background: var(--status-green-bg);
  border-color: var(--status-green-border);
  color: var(--status-green-text);
  font-weight: 600;
}

.ai-dispatcher .hiw-x-card {
  padding: 20px 22px 16px;
  border-radius: 15px;
  background: var(--ad-x-bg);
  color: var(--ad-x-ink);
  border: 1px solid rgba(var(--ink-rgb), 0.22);
  box-shadow: 0 20px 46px rgba(var(--ink-rgb), 0.14);
  font-family: var(--ad-font-x);
}

.ai-dispatcher .hiw-x-card .x-post-header {
  margin-bottom: 14px;
}

.ai-dispatcher .hiw-x-card .x-post-body {
  font-size: 14.5px;
}

.ai-dispatcher .hiw-x-card .x-caption {
  margin-bottom: 12px;
}

.ai-dispatcher .hiw-x-card .x-post-content {
  gap: 10px;
}

.ai-dispatcher .hiw-x-foot {
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px solid var(--ad-x-divider);
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--ad-x-muted);
}

.ai-dispatcher .hiw-x-live {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

/* Behind the scenes strip */

.ai-dispatcher .hiw-behind {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 18px;
  padding: 12px 0 14px;
}

.ai-dispatcher .hiw-behind-label {
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
  white-space: nowrap;
}

.ai-dispatcher .hiw-behind-note {
  font-size: 13.5px;
  line-height: 1.5;
  color: var(--muted);
}

.ai-dispatcher .hiw-behind-items {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.ai-dispatcher .hiw-behind-item {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  font-size: 13px;
  line-height: 1.45;
  color: var(--muted);
}

.ai-dispatcher .hiw-behind-item strong {
  color: var(--ink);
  font-weight: 600;
}

.ai-dispatcher .hiw-behind-icon {
  display: inline-flex;
  margin-top: 2px;
  color: var(--ink);
}

.ai-dispatcher .closing-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.ai-dispatcher .hiw-deep-link {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.04em;
  color: var(--ink);
  text-decoration: none;
  white-space: nowrap;
  border-bottom: 1px solid var(--rule);
  padding-bottom: 2px;
  transition: border-color 180ms ease;
}

.ai-dispatcher .hiw-deep-link:hover {
  border-color: var(--ink);
}

.ai-dispatcher #architecture .section-header {
  max-width: none;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  column-gap: 48px;
  align-items: end;
  margin-bottom: 20px;
}

.ai-dispatcher #architecture .section-header .sec-kicker {
  grid-column: 1 / -1;
}

.ai-dispatcher #architecture .section-description {
  margin: 0;
  max-width: 52ch;
}

@media (max-width: 960px) {
  .ai-dispatcher #architecture .section-header {
    display: block;
  }

  .ai-dispatcher #architecture .section-description {
    margin-top: 10px;
  }

  .ai-dispatcher .hiw-panel-grid {
    grid-template-columns: 1fr;
    gap: 26px;
    min-height: 0;
  }

  .ai-dispatcher .hiw-behind {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .ai-dispatcher .hiw-behind-items {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .ai-dispatcher .hiw-deep-link {
    justify-self: start;
  }
}

@media (max-width: 820px) {
  .ai-dispatcher .hiw-shell {
    padding: 18px 14px 0;
  }

  .ai-dispatcher .hiw-steps {
    gap: 2px;
  }

  .ai-dispatcher .hiw-track {
    top: 19px;
  }

  .ai-dispatcher .hiw-dot {
    width: 40px;
    height: 40px;
    margin-bottom: 4px;
    box-shadow: 0 0 0 4px var(--surface-solid);
  }

  .ai-dispatcher .hiw-step {
    padding: 0 0 14px;
  }

  .ai-dispatcher .hiw-step-verb {
    font-size: 13px;
  }

  .ai-dispatcher .hiw-you,
  .ai-dispatcher .hiw-step-short {
    display: none;
  }

  .ai-dispatcher .hiw-panel {
    margin: 0 -14px;
    padding: 22px 16px;
  }

  .ai-dispatcher .hiw-visual {
    padding: 14px;
  }

  .ai-dispatcher .hiw-qa {
    grid-template-columns: 1fr;
  }
}

/* ==========================================================================
   Section 05: Model Evaluation (Visible)
   ========================================================================== */

.ai-dispatcher .ev-shell {
  padding: 24px 26px 26px;
  display: flex;
  flex-direction: column;
  gap: 26px;
}

.ai-dispatcher .ev-phase-label {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 12px;
  font-size: 14px;
  font-weight: 500;
  color: var(--ink);
}

.ai-dispatcher .ev-phase-label span {
  flex-shrink: 0;
  white-space: nowrap;
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 3px 8px;
  border-radius: 99px;
  background: var(--pill);
  color: var(--ad-prose);
}

.ai-dispatcher .ev-flow {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 22px minmax(0, 1fr) 22px minmax(0, 1fr) 22px minmax(0, 1fr);
  align-items: stretch;
}

.ai-dispatcher .ev-flow-step {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 14px 16px;
  border-radius: 12px;
  background: var(--surface-solid);
  border: 1px solid var(--rule-soft);
}

.ai-dispatcher .ev-flow-step.is-final {
  background: var(--ink);
  border-color: var(--ink);
}

.ai-dispatcher .ev-flow-val {
  font-size: 30px;
  font-weight: 500;
  letter-spacing: -0.04em;
  line-height: 1.05;
  color: var(--ink);
}

.ai-dispatcher .ev-flow-label {
  font-size: 14px;
  font-weight: 500;
  color: var(--ink);
}

.ai-dispatcher .ev-flow-note {
  font-size: 12.5px;
  color: var(--muted);
}

.ai-dispatcher .ev-flow-step.is-final .ev-flow-val,
.ai-dispatcher .ev-flow-step.is-final .ev-flow-label {
  color: var(--paper);
}

.ai-dispatcher .ev-flow-step.is-final .ev-flow-note {
  color: rgba(var(--paper-rgb), 0.66);
}

.ai-dispatcher .ev-flow-arrow {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--muted);
}

.ai-dispatcher .ev-arrow-svg {
  display: inline-flex;
  width: 14px;
  height: 14px;
}

.ai-dispatcher .ev-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
  gap: 16px;
}

.ai-dispatcher .ev-grid-2 {
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.35fr);
}

.ai-dispatcher .ev-card {
  padding: 18px 20px;
  border-radius: 14px;
  background: var(--surface-solid);
  border: 1px solid var(--rule-soft);
}

.ai-dispatcher .ev-card-title {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: var(--ink);
}

.ai-dispatcher .ev-card-sub {
  margin: 2px 0 14px;
  font-size: 13px;
  color: var(--muted);
}

.ai-dispatcher .ev-bars {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.ai-dispatcher .ev-bar-row {
  display: grid;
  grid-template-columns: 130px minmax(0, 1fr) 26px;
  align-items: center;
  gap: 12px;
  font-size: 13px;
  color: var(--ad-prose);
}

.ai-dispatcher .ev-bar-row.is-selected {
  color: var(--ink);
  font-weight: 600;
}

.ai-dispatcher .ev-bar-track {
  position: relative;
  height: 10px;
  border-radius: 99px;
  background: var(--rule-soft);
  overflow: hidden;
}

.ai-dispatcher .ev-bar-fill {
  position: absolute;
  inset: 0 auto 0 0;
  border-radius: 99px;
  background: var(--ink);
}

.ai-dispatcher .ev-bar-row:not(.is-selected) .ev-bar-fill,
.ai-dispatcher .ev-fill-muted {
  background: var(--ad-bar-muted);
}

.ai-dispatcher .ev-bar-pts {
  text-align: right;
  font-family: var(--font-mono);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.ai-dispatcher .ev-side {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.ai-dispatcher .ev-stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

.ai-dispatcher .ev-stat {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 14px;
  border-radius: 12px;
  background: var(--surface-solid);
  border: 1px solid var(--rule-soft);
}

.ai-dispatcher .ev-stat strong {
  font-size: 22px;
  font-weight: 500;
  letter-spacing: -0.03em;
  color: var(--ink);
}

.ai-dispatcher .ev-stat span {
  font-size: 12.5px;
  line-height: 1.3;
  color: var(--muted);
}

.ai-dispatcher .ev-insight {
  flex: 1;
  margin: 0;
  padding: 18px 20px;
  border-radius: 14px;
  background: var(--ink);
  color: var(--paper);
  font-size: 15.5px;
  line-height: 1.55;
}

.ai-dispatcher .ev-insight span {
  display: block;
  margin-bottom: 6px;
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(var(--paper-rgb), 0.6);
}

.ai-dispatcher .ev-tests {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.ai-dispatcher .ev-tests li {
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: 100%;
  padding: 11px 0;
  border-top: 1px solid var(--rule-soft);
  font-size: 13.5px;
}

.ai-dispatcher .ev-tests li strong {
  font-weight: 600;
  color: var(--ink);
}

.ai-dispatcher .ev-tests li span {
  color: var(--muted);
  font-size: 13px;
}

.ai-dispatcher .ev-tests-note {
  margin: 16px 0 0;
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--ad-prose);
}

.ai-dispatcher .ev-limit-rows {
  position: relative;
  padding-bottom: 22px;
}

.ai-dispatcher .ev-limit-line {
  position: absolute;
  top: -4px;
  bottom: 0;
  width: 0;
  border-left: 2px dashed var(--status-green);
}

.ai-dispatcher .ev-limit-line span {
  position: absolute;
  bottom: -2px;
  left: 0;
  transform: translateX(-50%);
  white-space: nowrap;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--status-green-text);
  background: var(--surface-solid);
  padding: 0 4px;
}

.ai-dispatcher .ev-limit-note {
  margin: 10px 0 0;
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--muted);
}

.ai-dispatcher .ev-compare + .ev-compare {
  margin-top: 16px;
}

.ai-dispatcher .ev-compare-head {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 8px;
  font-size: 13px;
  color: var(--ad-prose);
}

.ai-dispatcher .ev-compare-head strong {
  font-weight: 600;
  color: var(--status-green-text);
}

.ai-dispatcher .ev-compare-row {
  display: grid;
  grid-template-columns: 54px minmax(0, 1fr) 54px;
  align-items: center;
  gap: 10px;
  font-size: 12.5px;
  color: var(--muted);
}

.ai-dispatcher .ev-compare-row + .ev-compare-row {
  margin-top: 6px;
}

.ai-dispatcher .ev-compare-val {
  text-align: right;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--ink);
}

.ai-dispatcher .ev-routes {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.ai-dispatcher .ev-route {
  display: flex;
  gap: 12px;
  padding: 16px;
  border-radius: 12px;
  background: var(--surface-solid);
  border: 1px solid var(--rule-soft);
}

.ai-dispatcher .ev-route-icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: 9px;
  background: var(--pill);
  color: var(--ink);
}

.ai-dispatcher .ev-route-head {
  margin: 0 0 4px;
  font-size: 15px;
  color: var(--muted);
}

.ai-dispatcher .ev-route-head strong {
  color: var(--ink);
  font-weight: 600;
}

.ai-dispatcher .ev-route-text {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.5;
  color: var(--ad-prose);
}

/* ==========================================================================
   Section 06: Trade-offs & Cost
   ========================================================================== */

.ai-dispatcher .ln-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr);
  gap: 18px;
  align-items: stretch;
}

.ai-dispatcher .ln-cost {
  padding: 22px 24px;
}

.ai-dispatcher .ln-big {
  margin: 0;
  font-size: clamp(38px, 4vw, 52px);
  font-weight: 500;
  letter-spacing: -0.045em;
  line-height: 1;
  color: var(--ink);
}

.ai-dispatcher .ln-big span {
  margin-left: 6px;
  font-size: 15px;
  letter-spacing: -0.01em;
  font-weight: 400;
  color: var(--muted);
}

.ai-dispatcher .ln-bar {
  display: flex;
  height: 14px;
  margin: 20px 0 14px;
  border-radius: 99px;
  overflow: hidden;
  gap: 3px;
}

.ai-dispatcher .ln-seg-0 {
  background: var(--ink);
}

.ai-dispatcher .ln-seg-1 {
  background: var(--ad-bar-mid);
}

.ai-dispatcher .ln-headroom {
  background: repeating-linear-gradient(-45deg, var(--rule-soft) 0 4px, var(--rule) 4px 6px);
}

.ai-dispatcher .ln-seg {
  display: block;
  height: 100%;
}

.ai-dispatcher .ln-legend {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.ai-dispatcher .ln-legend li {
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 13.5px;
  color: var(--ad-prose);
}

.ai-dispatcher .ln-legend strong {
  margin-left: auto;
  font-family: var(--font-mono);
  font-size: 12.5px;
  font-weight: 500;
  color: var(--ink);
}

.ai-dispatcher .ln-key {
  width: 10px;
  height: 10px;
  border-radius: 3px;
  flex-shrink: 0;
}

.ai-dispatcher .ln-facts {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin-top: 20px;
  padding-top: 18px;
  border-top: 1px solid var(--rule-soft);
}

.ai-dispatcher .ln-fact {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.ai-dispatcher .ln-fact strong {
  font-size: 19px;
  font-weight: 500;
  letter-spacing: -0.03em;
  color: var(--ink);
}

.ai-dispatcher .ln-fact span {
  font-size: 12.5px;
  line-height: 1.35;
  color: var(--muted);
}

.ai-dispatcher .ln-decisions {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ai-dispatcher .ln-decision {
  flex: 1;
  padding: 18px 20px;
  border-radius: 14px;
  background: var(--surface);
  border: 1px solid var(--rule-soft);
}

.ai-dispatcher .ln-decision h3 {
  margin: 0 0 6px;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.015em;
  color: var(--ink);
}

.ai-dispatcher .ln-decision p {
  margin: 0;
  font-size: 14px;
  line-height: 1.55;
  color: var(--ad-prose);
}

.ai-dispatcher .ln-decision .ln-tradeoff {
  margin-top: 10px;
  display: flex;
  align-items: baseline;
  gap: 8px;
  color: var(--ink);
}

.ai-dispatcher .ln-tradeoff span {
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}

/* ==========================================================================
   Section 07: What I Learned
   ========================================================================== */

.ai-dispatcher .ls-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-top: 1px solid var(--ink);
}

.ai-dispatcher .ls-item {
  padding: 22px 26px 6px 0;
}

.ai-dispatcher .ls-item + .ls-item {
  padding-left: 26px;
  border-left: 1px solid var(--rule);
}

.ai-dispatcher .ls-num {
  display: inline-grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 99px;
  border: 1.5px solid var(--ink);
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 600;
  color: var(--ink);
}

.ai-dispatcher .ls-item h3 {
  margin: 16px 0 10px;
  font-size: clamp(19px, 1.8vw, 22px);
  font-weight: 500;
  letter-spacing: -0.028em;
  line-height: 1.22;
  color: var(--ink);
}

.ai-dispatcher .ls-item p {
  margin: 0;
  font-size: 15px;
  line-height: 1.62;
  color: var(--ad-prose);
}

/* Built-with strip (replaces the full Tech Stack section) */

.ai-dispatcher .bw {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: start;
  gap: 18px;
  margin: 26px 0 0;
  padding-top: 20px;
  border-top: 1px solid var(--rule-soft);
}

.ai-dispatcher .bw .hiw-behind-label {
  margin: 9px 0 0;
}

.ai-dispatcher .bw-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ai-dispatcher .bw-item {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 12px 6px 8px;
  border-radius: 99px;
  background: var(--surface);
  border: 1px solid var(--rule-soft);
  font-size: 13px;
}

.ai-dispatcher .bw-icon {
  display: inline-flex;
  color: var(--ink);
}

.ai-dispatcher .bw-name {
  font-weight: 500;
  color: var(--ink);
}

.ai-dispatcher .bw-role {
  display: none;
}

@media (max-width: 960px) {
  .ai-dispatcher .ev-flow {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .ai-dispatcher .ev-flow-arrow {
    display: none;
  }

  .ai-dispatcher .ev-grid,
  .ai-dispatcher .ev-grid-2,
  .ai-dispatcher .ln-grid {
    grid-template-columns: 1fr;
  }

  .ai-dispatcher .ev-routes,
  .ai-dispatcher .ls-grid {
    grid-template-columns: 1fr;
  }

  .ai-dispatcher .ls-item,
  .ai-dispatcher .ls-item + .ls-item {
    padding: 20px 0;
    border-left: 0;
  }

  .ai-dispatcher .ls-item + .ls-item {
    border-top: 1px solid var(--rule);
  }
}

@media (max-width: 560px) {
  .ai-dispatcher .ev-shell {
    padding: 16px 14px;
  }

  .ai-dispatcher .ev-stat {
    padding: 12px 10px;
  }

  .ai-dispatcher .ev-stat strong {
    font-size: 18px;
  }

  .ai-dispatcher .ln-facts {
    grid-template-columns: 1fr;
  }

  .ai-dispatcher .ev-bar-row {
    grid-template-columns: 104px minmax(0, 1fr) 22px;
    gap: 8px;
    font-size: 12px;
  }

  .ai-dispatcher .bw {
    grid-template-columns: 1fr;
    gap: 10px;
  }

}

/* ==========================================================================
   Section 05: Technology Stack (Editorial Hairline Index)
   ========================================================================== */

.ai-dispatcher .stack-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 28px 44px;
}

.ai-dispatcher .stack-group-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 9px;
  border-bottom: 1px solid var(--rule);
}

.ai-dispatcher .stack-group-label {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 10.5px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--muted);
}

.ai-dispatcher .stack-scope-pill {
  font-family: var(--font-mono);
  font-size: 9.5px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--muted);
  padding: 2px 7px;
  border-radius: 99px;
  border: 1px solid var(--rule);
  background: rgba(255, 255, 255, 0.55);
}

.ai-dispatcher .stack-list {
  display: flex;
  flex-direction: column;
}

.ai-dispatcher .stack-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 13px 0;
  border-bottom: 1px solid var(--rule-soft);
}

.ai-dispatcher .stack-row-left {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  min-width: 0;
}

.ai-dispatcher .stack-row-icon {
  width: 30px;
  height: 30px;
  border-radius: 7px;
  border: 1px solid var(--rule-soft);
  background: rgba(255, 255, 255, 0.72);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--ink);
  flex-shrink: 0;
}

.ai-dispatcher .stack-svg {
  width: 16px;
  height: 16px;
  display: inline-flex;
}

.ai-dispatcher .stack-row-name {
  font-size: 14.5px;
  font-weight: 500;
  color: var(--ink);
}

.ai-dispatcher .stack-row-role {
  font-size: 13px;
  color: var(--muted);
  text-align: right;
}

/* ==========================================================================
   Section 06: Expandable Technical Details (Collapsed by Default)
   ========================================================================== */

.ai-dispatcher .accordion-group {
  border-top: 1px solid var(--rule);
  border-bottom: 1px solid var(--rule);
}

.ai-dispatcher .accordion-item {
  border-bottom: 1px solid var(--rule-soft);
}

.ai-dispatcher .accordion-item:last-child {
  border-bottom: 0;
}

.ai-dispatcher .accordion-trigger {
  list-style: none;
  padding: 20px 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  transition: opacity 160ms ease;
}

.ai-dispatcher .accordion-trigger::-webkit-details-marker {
  display: none;
}

.ai-dispatcher .accordion-trigger:hover .accordion-title {
  opacity: 0.72;
}

.ai-dispatcher .accordion-trigger-main {
  display: flex;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
}

.ai-dispatcher .accordion-title {
  font-size: 18px;
  font-weight: 500;
  letter-spacing: -0.02em;
  color: var(--ink);
  transition: opacity 160ms ease;
}

.ai-dispatcher .accordion-meta {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--muted);
}

.ai-dispatcher .dd-toggle-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 13px;
  border-radius: 99px;
  border: 1px solid var(--rule);
  background: rgba(255, 255, 255, 0.72);
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--ink);
  flex-shrink: 0;
  transition:
    border-color 160ms ease,
    background-color 160ms ease;
}

.ai-dispatcher .accordion-trigger:hover .dd-toggle-pill {
  border-color: var(--ink);
  background: var(--surface-solid);
}

.ai-dispatcher .dd-toggle-close {
  display: none;
}

.ai-dispatcher .accordion-item[open] .dd-toggle-open {
  display: none;
}

.ai-dispatcher .accordion-item[open] .dd-toggle-close {
  display: inline;
}

.ai-dispatcher .accordion-chevron {
  width: 14px;
  height: 14px;
  display: inline-flex;
  color: var(--muted);
  transition: transform 220ms var(--ease-micro);
}

.ai-dispatcher .accordion-item[open] .accordion-chevron {
  transform: rotate(180deg);
  color: var(--ink);
}

.ai-dispatcher .accordion-body {
  padding: 4px 0 28px;
  border-top: 1px solid var(--rule-soft);
}

.ai-dispatcher .accordion-lead {
  margin: 16px 0 18px;
  font-size: 14.5px;
  color: var(--ad-prose);
  line-height: 1.62;
  max-width: 74ch;
}

.ai-dispatcher .accordion-footnote {
  margin: 16px 0 0;
  font-size: 13.5px;
  color: var(--ad-prose);
  line-height: 1.58;
  max-width: 78ch;
}

/* Inside the 7 n8n Workflows Schematic */

.ai-dispatcher .wf-schematic {
  margin-top: 14px;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--rule-soft);
  border-radius: 12px;
  background: var(--surface);
  overflow: hidden;
}

.ai-dispatcher .wf-row {
  display: grid;
  grid-template-columns: minmax(210px, 245px) minmax(0, 1fr) minmax(185px, 240px);
  gap: 14px;
  align-items: start;
  padding: 13px 16px;
  border-bottom: 1px solid var(--rule-soft);
}

.ai-dispatcher .wf-row:last-child {
  border-bottom: 0;
}

.ai-dispatcher .wf-id-col {
  display: flex;
  align-items: baseline;
  gap: 9px;
}

.ai-dispatcher .wf-code {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  color: var(--ink);
  background: var(--paper);
  border: 1px solid var(--rule);
  border-radius: 5px;
  padding: 1px 6px;
  flex-shrink: 0;
}

.ai-dispatcher .wf-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--ink);
}

.ai-dispatcher .wf-desc {
  margin: 0;
  font-size: 13.5px;
  color: var(--ad-prose);
  line-height: 1.5;
}

.ai-dispatcher .wf-safeguard {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--muted);
  line-height: 1.42;
  text-align: right;
}

/* Model Selection & Evaluation Horizontal Bar Chart */

.ai-dispatcher .eval-chart {
  background: var(--surface);
  border: 1px solid var(--rule-soft);
  border-radius: 14px;
  padding: 18px 20px;
}

.ai-dispatcher .eval-chart-caption {
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 16px;
}

.ai-dispatcher .eval-rows {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ai-dispatcher .eval-row {
  display: grid;
  grid-template-columns: minmax(175px, 220px) minmax(0, 1fr) auto;
  gap: 12px 18px;
  align-items: center;
  padding-bottom: 11px;
  border-bottom: 1px solid var(--rule-soft);
}

.ai-dispatcher .eval-row:last-child {
  padding-bottom: 0;
  border-bottom: 0;
}

.ai-dispatcher .eval-model-col {
  display: flex;
  flex-direction: column;
  line-height: 1.3;
}

.ai-dispatcher .eval-model-name {
  font-size: 14px;
  font-weight: 500;
  color: var(--ad-prose);
}

.ai-dispatcher .eval-row.is-selected .eval-model-name {
  color: var(--ink);
  font-weight: 600;
}

.ai-dispatcher .eval-model-role {
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--muted);
}

.ai-dispatcher .eval-bar-col {
  display: flex;
  align-items: center;
  gap: 12px;
}

.ai-dispatcher .eval-bar-track {
  flex: 1;
  height: 12px;
  border-radius: 99px;
  background: rgba(var(--ink-rgb), 0.055);
  overflow: hidden;
}

.ai-dispatcher .eval-bar-fill {
  height: 100%;
  border-radius: 99px;
  background: var(--ad-bar-muted);
}

.ai-dispatcher .eval-row.is-selected .eval-bar-fill {
  background: var(--ink);
}

.ai-dispatcher .eval-points {
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 600;
  min-width: 52px;
  text-align: right;
  font-variant-numeric: tabular-nums;
  color: var(--ink);
}

.ai-dispatcher .eval-stats-col {
  display: inline-flex;
  gap: 18px;
  font-family: var(--font-mono);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.ai-dispatcher .eval-stat {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  line-height: 1.25;
}

.ai-dispatcher .eval-stat span {
  font-size: 9.5px;
  color: var(--muted);
}

.ai-dispatcher .eval-stat strong {
  font-weight: 500;
  color: var(--ad-prose);
}

/* Operational Controls */

.ai-dispatcher .controls-grid {
  margin-top: 14px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.ai-dispatcher .control-item {
  background: var(--surface);
  border: 1px solid var(--rule-soft);
  border-radius: 12px;
  padding: 15px 16px;
}

.ai-dispatcher .control-title {
  margin: 0 0 6px;
  font-size: 14px;
  font-weight: 600;
  color: var(--ink);
}

.ai-dispatcher .control-detail {
  margin: 0;
  font-size: 13px;
  color: var(--ad-prose);
  line-height: 1.5;
}

.ai-dispatcher .cost-note {
  margin: 16px 0 0;
  padding: 13px 16px;
  background: rgba(255, 255, 255, 0.56);
  border-left: 2.5px solid var(--ink);
  font-size: 13.5px;
  color: var(--ad-prose);
  line-height: 1.55;
  max-width: 78ch;
}

/* Development Status */

.ai-dispatcher .status-asof {
  margin: 14px 0 12px;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--muted);
}

.ai-dispatcher .status-columns {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.ai-dispatcher .status-col {
  background: var(--surface);
  border: 1px solid var(--rule-soft);
  border-radius: 12px;
  padding: 16px 18px;
}

.ai-dispatcher .status-col-heading {
  margin: 0 0 11px;
  font-family: var(--font-mono);
  font-size: 10.5px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--ink);
}

.ai-dispatcher .status-list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ai-dispatcher .status-list li {
  position: relative;
  padding-left: 16px;
  font-size: 13.5px;
  color: var(--ad-prose);
  line-height: 1.48;
}

.ai-dispatcher .status-list-done li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 7px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--status-green);
}

.ai-dispatcher .status-list-pending li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 7px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  border: 1.5px solid var(--muted);
}

/* ==========================================================================
   Section 07: Minimal Closing CTA + Portfolio Case Footer
   ========================================================================== */

.ai-dispatcher .closing-section {
  padding-bottom: 0;
}

.ai-dispatcher .closing-box {
  background: var(--surface);
  border: 1px solid var(--rule-soft);
  border-radius: 16px;
  padding: clamp(24px, 3.5vw, 34px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px 32px;
  flex-wrap: wrap;
}

.ai-dispatcher .closing-copy {
  max-width: 580px;
}

.ai-dispatcher .closing-heading {
  margin: 0;
  font-size: clamp(22px, 2.5vw, 30px);
  font-weight: 500;
  letter-spacing: -0.032em;
  line-height: 1.15;
  color: var(--ink);
}

.ai-dispatcher .closing-description {
  margin: 8px 0 0;
  font-size: 15px;
  color: var(--ad-prose);
  line-height: 1.6;
}

.ai-dispatcher .case-footer {
  margin-top: 30px;
  padding-top: 24px;
  border-top: 1px solid var(--rule-soft);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px;
}

/* Prototype Navigation Toast */

.ai-dispatcher .proto-toast {
  position: fixed;
  left: 50%;
  bottom: 20px;
  transform: translateX(-50%) translateY(16px);
  background: rgba(var(--ink-rgb), 0.92);
  color: var(--paper);
  font-family: var(--font-mono);
  font-size: 11.5px;
  padding: 8px 16px;
  border-radius: 99px;
  opacity: 0;
  pointer-events: none;
  z-index: 80;
  transition:
    opacity 220ms ease,
    transform 220ms var(--ease-micro);
}

.ai-dispatcher .proto-toast.show {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

/* ==========================================================================
   Responsive Breakpoints
   ========================================================================== */

@media (max-width: 960px) {
  .ai-dispatcher .wf-row {
    grid-template-columns: 1fr;
    gap: 6px;
  }

  .ai-dispatcher .wf-safeguard {
    text-align: left;
  }

  .ai-dispatcher .controls-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 820px) {
  .ai-dispatcher .ed-main {
    padding-top: 112px;
  }

  .ai-dispatcher .kpi-strip {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .ai-dispatcher .kpi-cell {
    padding: 18px 16px 18px 0;
  }

  .ai-dispatcher .kpi-cell + .kpi-cell {
    padding-left: 16px;
  }

  .ai-dispatcher .kpi-cell:nth-child(3) {
    padding-left: 0;
    border-left: 0;
  }

  .ai-dispatcher .kpi-cell:nth-child(1),
  .ai-dispatcher .kpi-cell:nth-child(2) {
    border-bottom: 1px solid var(--rule-soft);
  }

  .ai-dispatcher .overview-grid {
    grid-template-columns: 1fr;
  }

  .ai-dispatcher .viz-stage {
    padding: 16px;
  }

  /* Compact horizontal mobile tabs for X Showcase */
  .ai-dispatcher .carousel-layout {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .ai-dispatcher .format-rail {
    flex-direction: row;
    gap: 6px;
  }

  .ai-dispatcher .format-tab {
    padding: 10px 6px;
    grid-template-columns: 1fr;
    justify-items: center;
    text-align: center;
    border-radius: 10px;
  }

  .ai-dispatcher .format-tab-top {
    flex-direction: column;
    gap: 5px;
  }

  .ai-dispatcher .format-title {
    font-size: 11.5px;
    line-height: 1.2;
  }

  .ai-dispatcher .format-purpose,
  .ai-dispatcher .format-chev {
    display: none;
  }

  .ai-dispatcher .mobile-series-summary {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
    margin-bottom: 10px;
    padding: 0 2px;
  }

  .ai-dispatcher .mobile-series-title {
    font-size: 14px;
    font-weight: 600;
    color: var(--ink);
  }

  .ai-dispatcher .mobile-series-purpose {
    font-size: 13px;
    color: var(--muted);
  }

  .ai-dispatcher .x-post-card {
    padding: 18px 18px 14px;
  }

  .ai-dispatcher .x-post-footer {
    font-size: 10px;
    gap: 8px;
  }

  .ai-dispatcher .x-excerpt-tag {
    padding: 2px 7px;
  }

  .ai-dispatcher .stack-grid,
  .ai-dispatcher .status-columns,
  .ai-dispatcher .controls-grid {
    grid-template-columns: 1fr;
  }

  .ai-dispatcher .eval-row {
    grid-template-columns: 1fr;
    gap: 8px;
  }

  .ai-dispatcher .eval-stats-col {
    justify-content: flex-start;
  }

  .ai-dispatcher .eval-stat {
    align-items: flex-start;
  }

  .ai-dispatcher .accordion-title {
    font-size: 16px;
  }
}

@media (max-width: 560px) {
  .ai-dispatcher .ed-main {
    padding-top: 122px;
  }

  .ai-dispatcher .status-pill {
    border-radius: 14px;
    align-items: flex-start;
  }

  .ai-dispatcher .status-pill .st-dot {
    margin-top: 5px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ai-dispatcher *,
  .ai-dispatcher *::before,
  .ai-dispatcher *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }

  .ai-dispatcher .reveal {
    opacity: 1 !important;
    transform: none !important;
  }
}

/* ── React port ──────────────────────────────────────────────────────────────
   All four X cards share one grid cell, so the tallest sets the frame height and switching
   series never shifts the layout. Replaces the prototype's hidden-probe measurement. */
.ai-dispatcher .x-stage-frame {
  display: grid;
}

.ai-dispatcher .x-stage-frame > .x-post-card {
  grid-area: 1 / 1;
  min-height: 0;
}

.ai-dispatcher .x-stage-frame > .x-post-card.is-stacked {
  visibility: hidden;
  pointer-events: none;
}
`
