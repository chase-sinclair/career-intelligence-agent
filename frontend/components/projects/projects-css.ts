/**
 * Scoped stylesheet for /projects. Every rule sits under `.projects-page` so
 * nothing reaches another route, and every colour is a globals.css token.
 * Emitted through a plain <style> tag, like the case-study chrome.
 */
export const PROJECTS_CSS = `
.projects-page {
  position: relative;
  min-height: 100vh;
  color: var(--ink);
}

.projects-page .ed-main {
  position: relative;
  z-index: 2;
  max-width: 1340px;
  margin: 0 auto;
  padding: 112px var(--gutter) 84px;
}

/* ── Masthead + filters ─────────────────────────────────────────────────── */
.projects-page .proj-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px 40px;
  padding-bottom: 26px;
  border-bottom: 1px solid var(--rule);
}
.projects-page .mh-title {
  margin: 0;
  font-size: clamp(38px, 4.4vw, 58px);
  font-weight: 500;
  letter-spacing: -0.045em;
  line-height: 0.98;
  display: flex;
  flex-wrap: wrap;
  gap: 0.2em;
}
.projects-page .mh-title .muted { color: var(--lede); font-weight: 400; }
.projects-page .mh-ws {
  display: inline-block;
  clip-path: inset(-0.14em -0.25em 0);
  overflow: hidden;
  vertical-align: bottom;
}
.projects-page .mh-wi {
  display: inline-block;
  transform: translateY(108%);
  transition: transform 740ms cubic-bezier(.19, 1, .22, 1);
}
.projects-page.entered .mh-wi { transform: none; }

.projects-page .mh-sub,
.projects-page .filter-bar {
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 540ms ease, transform 540ms ease;
}
.projects-page .mh-sub { transition-delay: 240ms; }
.projects-page .filter-bar { transition-delay: 320ms; }
.projects-page.entered .mh-sub,
.projects-page.entered .filter-bar { opacity: 1; transform: none; }

.projects-page .mh-sub {
  margin: 12px 0 0;
  font-size: 15.5px;
  line-height: 1.5;
  color: var(--muted);
  max-width: 56ch;
}

.projects-page .filter-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}
.projects-page .filter-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 13px;
  border-radius: 99px;
  border: 1px solid var(--rule);
  background: rgba(255, 255, 255, 0.45);
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background 180ms ease, border-color 180ms ease, color 180ms ease;
}
.projects-page .filter-btn:hover {
  border-color: var(--ink);
  color: var(--ink);
  background: var(--surface-solid);
}
.projects-page .filter-btn[aria-pressed="true"] {
  background: var(--ink);
  border-color: var(--ink);
  color: var(--paper);
}
.projects-page .filter-btn .cnt { opacity: 0.58; font-size: 10px; }

/* ── Split ──────────────────────────────────────────────────────────────── */
.projects-page .work-split {
  display: grid;
  grid-template-columns: minmax(0, 48fr) minmax(0, 52fr);
  gap: clamp(32px, 4vw, 56px);
  align-items: start;
  padding-top: 10px;
}

/* ── Index ──────────────────────────────────────────────────────────────── */
.projects-page .index-col { display: flex; flex-direction: column; min-width: 0; }
.projects-page .tier-divider {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 0;
  padding: 22px 0 10px;
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 400;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--lede);
  border-bottom: 1px solid var(--rule);
}
.projects-page .tier-divider:first-child { padding-top: 14px; }
.projects-page .tier-divider strong { color: var(--ink); font-weight: 600; }

.projects-page .proj-row {
  position: relative;
  border-bottom: 1px solid var(--rule-soft);
  border-radius: 6px;
  transition: background 200ms ease;
}
.projects-page .row-link::before {
  content: "";
  position: absolute;
  left: 0;
  top: 22px;
  bottom: 22px;
  width: 2px;
  border-radius: 2px;
  background: var(--ink);
  opacity: 0;
  transform: scaleY(0.4);
  transition: opacity 220ms ease, transform 240ms var(--ease-out);
  pointer-events: none;
}
.projects-page .proj-row.active { background: rgba(255, 255, 255, 0.56); }
.projects-page .proj-row.active .row-link::before { opacity: 1; transform: scaleY(1); }
.projects-page .proj-row:hover:not(.active) { background: rgba(255, 255, 255, 0.34); }

.projects-page .row-link {
  position: relative;
  display: grid;
  grid-template-columns: 34px minmax(0, 1fr) auto;
  gap: 12px 14px;
  align-items: start;
  padding: 24px 14px 24px 8px;
  color: inherit;
  text-decoration: none;
  border-radius: 6px;
}
.projects-page .row-link:focus-visible {
  outline: 2px solid var(--ink);
  outline-offset: -2px;
}

.projects-page .row-num {
  font-family: var(--font-mono);
  font-size: 11px;
  padding: 5px 0 0 8px;
  color: var(--lede);
  transition: color 200ms ease;
}
.projects-page .proj-row.active .row-num { color: var(--ink); font-weight: 600; }

.projects-page .row-body { min-width: 0; }
.projects-page .row-top {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 6px 12px;
}
.projects-page .row-title {
  margin: 0;
  font-size: clamp(20px, 1.85vw, 24px);
  font-weight: 500;
  letter-spacing: -0.03em;
  line-height: 1.15;
  color: var(--muted);
  transition: color 220ms ease;
}
.projects-page .proj-row.active .row-title,
.projects-page .proj-row:hover .row-title { color: var(--ink); }
.projects-page .row-cat {
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--lede);
  transition: color 200ms ease;
}
.projects-page .proj-row.active .row-cat { color: var(--muted); }
.projects-page .row-tagline {
  margin: 7px 0 0;
  font-size: 13.5px;
  line-height: 1.5;
  color: var(--lede);
  max-width: 48ch;
  transition: color 200ms ease;
}
.projects-page .proj-row.active .row-tagline { color: rgba(var(--ink-rgb), 0.78); }
.projects-page .row-meta-foot {
  margin-top: 10px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 10px;
}
.projects-page .row-pill-live,
.projects-page .row-pill-featured {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-family: var(--font-mono);
  font-size: 10px;
  padding: 2px 8px;
  border-radius: 99px;
  font-weight: 500;
}
.projects-page .row-pill-live {
  background: var(--status-green-bg);
  color: var(--status-green-text);
}
.projects-page .row-pill-live::before {
  content: "";
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--status-green);
}
.projects-page .row-pill-featured {
  background: rgba(var(--ink-rgb), 0.07);
  color: var(--ink);
}
.projects-page .row-stack-inline {
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--lede);
}
.projects-page .row-arrow {
  padding-top: 4px;
  font-size: 16px;
  color: var(--rule);
  transition: color 200ms ease, transform 220ms var(--ease-out);
}
.projects-page .proj-row.active .row-arrow { color: var(--ink); transform: translateX(3px); }

/* Inline preview: the phone and tablet accordion. */
.projects-page .inline-preview { display: none; padding: 0 8px 18px; }

/* ── Preview dossier ────────────────────────────────────────────────────── */
.projects-page .preview-col {
  position: sticky;
  top: 86px;
  padding-top: 14px;
}
.projects-page .preview-stage {
  background: var(--surface);
  border: 1px solid var(--rule-soft);
  border-radius: 16px;
  padding: 20px 22px 22px;
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
}
.projects-page .inline-preview .preview-stage { padding: 16px; }

.projects-page .pv-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 12px;
  margin-bottom: 13px;
  border-bottom: 1px solid var(--rule-soft);
}
.projects-page .pv-kicker {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}
.projects-page .pv-kicker strong { color: var(--ink); font-weight: 600; }
.projects-page .pv-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 3px 9px;
  border-radius: 99px;
  background: rgba(var(--ink-rgb), 0.055);
  color: var(--muted);
}
.projects-page .pv-status.is-live {
  background: var(--status-green-bg);
  color: var(--status-green-text);
  font-weight: 500;
}
.projects-page .pv-status.is-accent {
  background: rgba(var(--mp-accent-rgb), 0.10);
  color: var(--mp-accent);
  font-weight: 500;
}
.projects-page .sdot { width: 6px; height: 6px; border-radius: 50%; }
.projects-page .sdot.filled { background: var(--status-green); }
.projects-page .sdot.hollow { border: 1.5px solid var(--muted); }

.projects-page .pv-content {
  transition: opacity 180ms ease, transform 200ms var(--ease-out);
}
.projects-page .pv-content.swapping { opacity: 0; transform: translateY(4px); }

.projects-page .pv-media {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 7.4;
  max-height: 184px;
  border-radius: 11px;
  border: 1px solid var(--rule-soft);
  background: rgba(var(--paper-rgb), 0.55);
  overflow: hidden;
  margin-bottom: 14px;
}
.projects-page .inline-preview .pv-media { max-height: none; margin-bottom: 14px; }
.projects-page .pv-media svg { width: 100%; height: 100%; display: block; }

.projects-page .pv-title {
  margin: 0;
  font-size: 25px;
  font-weight: 500;
  letter-spacing: -0.032em;
  line-height: 1.15;
}
.projects-page .pv-descriptor { margin: 3px 0 0; font-size: 14px; color: var(--muted); }
.projects-page .pv-summary {
  margin: 13px 0 0;
  font-size: 14px;
  line-height: 1.62;
  color: rgba(var(--ink-rgb), 0.8);
}
.projects-page .inline-preview .pv-summary { margin-top: 0; }

.projects-page .pv-stats {
  margin: 16px 0 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  border-top: 1px solid var(--rule-soft);
  border-bottom: 1px solid var(--rule-soft);
}
.projects-page .pv-stat { padding: 11px 12px 11px 0; margin: 0; }
.projects-page .pv-stat:nth-child(2) { padding-left: 16px; border-left: 1px solid var(--rule-soft); }
.projects-page .pv-stat-val {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.2;
}
.projects-page .pv-stat-lbl {
  margin: 3px 0 0;
  font-family: var(--font-mono);
  font-size: 9.5px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
}

.projects-page .pv-proof-box {
  margin-top: 14px;
  padding: 11px 14px;
  border-radius: 10px;
  background: rgba(var(--ink-rgb), 0.035);
  border: 1px solid var(--rule-soft);
}
.projects-page .pv-proof-kicker {
  margin: 0 0 6px;
  font-family: var(--font-mono);
  font-size: 9.5px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted);
}
.projects-page .pv-proof-text {
  margin: 0;
  font-size: 13px;
  line-height: 1.52;
  color: rgba(var(--ink-rgb), 0.86);
}
.projects-page .pv-nodes {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--muted);
}
.projects-page .pv-nodes li { display: inline-flex; align-items: center; gap: 6px; }
.projects-page .pv-node-chip {
  padding: 3px 8px;
  border-radius: 6px;
  background: var(--surface-solid);
  border: 1px solid var(--rule-soft);
  color: var(--ink);
}
.projects-page .pv-node-chip.is-end {
  background: var(--status-green-bg);
  border-color: var(--status-green-border);
  color: var(--status-green-text);
  font-weight: 500;
}
.projects-page .pv-node-arr { color: var(--lede); }

.projects-page .pv-stack {
  margin: 14px 0 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.projects-page .stack-chip {
  font-family: var(--font-mono);
  font-size: 10.5px;
  padding: 4px 9px;
  border-radius: 6px;
  border: 1px solid var(--rule-soft);
  background: var(--surface);
  color: rgba(var(--ink-rgb), 0.78);
}

.projects-page .pv-actions {
  margin-top: 18px;
  padding-top: 15px;
  border-top: 1px solid var(--rule-soft);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
}
.projects-page .pv-cta-group { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; }
.projects-page .pv-actions .cta-dark-pill,
.projects-page .pv-actions .cta-ghost-pill { height: 38px; font-size: 13.5px; padding: 0 16px; }
.projects-page .source-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
  text-decoration: none;
  transition: color 180ms ease;
}
.projects-page .source-link:hover { color: var(--ink); }
.projects-page .source-link:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; border-radius: 3px; }

/* ── Footer ─────────────────────────────────────────────────────────────── */
.projects-page .page-footer {
  margin-top: 44px;
  padding-top: 22px;
  border-top: 1px solid var(--rule);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--muted);
}
.projects-page .hint-touch { display: none; }

/* ── Preview plates ─────────────────────────────────────────────────────── */
.projects-page .pl-card { fill: var(--surface-solid); stroke: var(--rule-soft); }
.projects-page .pl-card-strong { fill: var(--surface-solid); stroke: var(--rule); }
.projects-page .pl-chip { fill: var(--paper); }
.projects-page .pl-tint { fill: rgba(var(--ink-rgb), 0.08); }
.projects-page .pl-dark { fill: var(--ink); }
.projects-page .pl-rule { fill: var(--rule-soft); }
.projects-page .pl-rule-strong { fill: var(--rule); }
.projects-page .pl-green-box { fill: rgba(var(--status-green-rgb), 0.10); stroke: var(--status-green); }
.projects-page .pl-green-chip { fill: var(--status-green-bg); }
.projects-page .pl-warn-box {
  fill: color-mix(in srgb, var(--sk-data) 11%, transparent);
  stroke: color-mix(in srgb, var(--sk-data) 35%, transparent);
}
.projects-page .pl-bar-ink { fill: var(--ink); }
.projects-page .pl-bar-ink-72 { fill: rgba(var(--ink-rgb), 0.72); }
.projects-page .pl-bar-lede { fill: var(--lede); }
.projects-page .pl-bar-green { fill: var(--status-green); }
.projects-page .pl-bar-warn { fill: var(--sk-data); }
.projects-page .ln-ink { stroke: rgba(var(--ink-rgb), 0.3); fill: none; }
.projects-page .ln-ink-strong { stroke: rgba(var(--ink-rgb), 0.6); }
.projects-page .ln-green { stroke: var(--status-green); fill: none; }
.projects-page .ln-rule { stroke: var(--rule-soft); }
.projects-page .t-mono { font-family: var(--font-mono); }
.projects-page .t-sans { font-family: var(--font-sans); }
.projects-page .t-ink { fill: var(--ink); }
.projects-page .t-body { fill: rgba(var(--ink-rgb), 0.78); }
.projects-page .t-muted { fill: var(--muted); }
.projects-page .t-lede { fill: var(--lede); }
.projects-page .t-paper { fill: var(--paper); }
.projects-page .t-soft { fill: rgba(var(--paper-rgb), 0.66); }
.projects-page .t-green { fill: var(--status-green-text); }
.projects-page .t-warn { fill: var(--sk-data); }
/* ModelPilot terminal plate (Option B) */
.projects-page .mp-bg { fill: var(--mp-term-bg); }
.projects-page .mp-chrome { fill: var(--mp-term-chrome); }
.projects-page .mp-hair { stroke: rgba(var(--paper-rgb), 0.09); }
.projects-page .mp-dot { fill: rgba(var(--paper-rgb), 0.22); }
.projects-page .mp-badge { fill: rgba(var(--mp-term-accent-rgb), 0.14); }
.projects-page .mp-cmd { fill: rgba(var(--mp-term-accent-rgb), 0.09); stroke: rgba(var(--mp-term-accent-rgb), 0.26); }
.projects-page .mp-panel { fill: var(--mp-term-panel); stroke: rgba(var(--paper-rgb), 0.11); }
.projects-page .mp-tile { fill: rgba(255, 255, 255, 0.025); stroke: rgba(var(--paper-rgb), 0.15); }
.projects-page .mp-tile-rec { fill: rgba(var(--mp-accent-rgb), 0.28); stroke: rgba(var(--mp-term-accent-rgb), 0.55); }
.projects-page .mp-t-muted { fill: var(--mp-term-muted); }
.projects-page .mp-t-dim { fill: var(--mp-term-dim); }
.projects-page .mp-t-white { fill: var(--surface-solid); }
.projects-page .mp-t-green { fill: var(--mp-term-green); }
.projects-page .mp-t-accent { fill: var(--mp-term-accent); }
.projects-page .mp-t-accent-soft { fill: var(--mp-term-accent-soft); }
.projects-page .mp-t-accent-bright { fill: var(--mp-term-accent-bright); }
.projects-page .mp-t-accent-strong { fill: var(--mp-term-accent-strong); }

/* ── Phone and tablet: the dossier opens inline under its row ───────────── */
@media (max-width: 1020px) {
  .projects-page .ed-main { padding-top: 104px; }
  .projects-page .work-split { grid-template-columns: minmax(0, 1fr); gap: 24px; }
  .projects-page .preview-col { display: none; }
  .projects-page .proj-row.open .inline-preview { display: block; }
  .projects-page .proj-row.open .row-arrow { transform: rotate(90deg); color: var(--ink); }
  .projects-page .hint-desk { display: none; }
  .projects-page .hint-touch { display: inline; }
}
@media (max-width: 560px) {
  .projects-page .ed-main { padding-top: 126px; }
  .projects-page .row-link { grid-template-columns: 26px minmax(0, 1fr) auto; gap: 10px; padding: 20px 8px 20px 4px; }
  .projects-page .row-num { padding-left: 4px; }
  .projects-page .inline-preview { padding: 0 0 16px; }
  .projects-page .pv-actions { align-items: flex-start; }
}

@media (prefers-reduced-motion: reduce) {
  .projects-page .mh-wi { transform: none; transition: none; }
  .projects-page .mh-sub,
  .projects-page .filter-bar { opacity: 1; transform: none; transition: none; }
  .projects-page .pv-content,
  .projects-page .proj-row,
  .projects-page .row-link::before,
  .projects-page .row-arrow { transition: none; }
}
`
