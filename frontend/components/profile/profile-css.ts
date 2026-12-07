/**
 * Stylesheet for the Profile page. Every rule is scoped under `.profile-page`,
 * which only /about renders. Emitted through a plain <style> tag (the
 * case-study chrome precedent) because it is a module constant.
 *
 * Colors come from globals.css tokens only.
 */
export const PROFILE_CSS = `
.profile-page {
  position: relative;
  min-height: 100vh;
  color: var(--ink);
  background: var(--paper);
  letter-spacing: -0.01em;
  overflow-x: clip;
}

/* ── Column + sections ─────────────────────────────────────────────────── */
.profile-page .ed-main {
  position: relative;
  z-index: 2;
  max-width: 1260px;
  margin: 0 auto;
  padding: 126px var(--gutter) 88px;
}
.profile-page .ed-section {
  padding: 52px 0;
  border-top: 1px solid var(--rule);
  scroll-margin-top: 84px;
}
.profile-page .ed-section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: 28px;
}
.profile-page .ed-sec-num {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted);
  margin: 0;
}
.profile-page .ed-sec-num b { color: var(--ink); font-weight: 600; margin-right: 8px; }
.profile-page .ed-sec-title {
  margin: 8px 0 0;
  font-size: clamp(26px, 2.8vw, 38px);
  font-weight: 500;
  letter-spacing: -0.035em;
  line-height: 1.08;
  color: var(--ink);
}
.profile-page .muted { color: var(--lede); font-weight: 400; }
.profile-page .ed-aside {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--muted);
}
.profile-page .mono-note {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--lede);
}

.profile-page .reveal {
  opacity: 0;
  transform: translateY(14px);
  transition: opacity 620ms var(--ease-out), transform 620ms var(--ease-out);
}
.profile-page .reveal.in { opacity: 1; transform: none; }

/* ── Masthead ──────────────────────────────────────────────────────────── */
.profile-page .masthead {
  display: grid;
  grid-template-columns: 1.32fr 1fr;
  gap: 56px;
  align-items: end;
  padding-bottom: 44px;
}
@media (max-width: 960px) {
  .profile-page .masthead { grid-template-columns: 1fr; gap: 36px; align-items: start; }
}
.profile-page .mh-name {
  margin: 0;
  font-size: clamp(46px, 5.4vw, 76px);
  font-weight: 500;
  letter-spacing: -0.045em;
  line-height: 0.96;
  color: var(--ink);
  display: flex;
  flex-wrap: wrap;
  gap: 0.22em;
}
.profile-page .mh-ws {
  display: inline-block;
  clip-path: inset(-0.14em -0.25em 0);
  overflow: hidden;
  vertical-align: bottom;
}
.profile-page .mh-wi {
  display: inline-block;
  transform: translateY(108%);
  transition: transform 780ms cubic-bezier(.19, 1, .22, 1);
}
.profile-page.entered .mh-wi { transform: translateY(0%); }

.profile-page .mh-lede {
  margin: 22px 0 0;
  font-size: clamp(18px, 1.85vw, 24px);
  font-weight: 400;
  line-height: 1.38;
  letter-spacing: -0.025em;
  color: var(--lede);
  max-width: 44ch;
}
.profile-page .mh-lede em { font-style: normal; color: var(--ink); }
.profile-page .mh-w {
  display: inline-block;
  opacity: 0;
  filter: blur(4px);
  transform: translateY(0.12em);
  transition:
    opacity 680ms cubic-bezier(.19, 1, .22, 1),
    filter 680ms cubic-bezier(.19, 1, .22, 1),
    transform 680ms cubic-bezier(.19, 1, .22, 1);
}
.profile-page.entered .mh-w { opacity: 1; filter: blur(0); transform: translateY(0); }

.profile-page .mh-fade {
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 560ms var(--ease-out), transform 560ms var(--ease-out);
}
.profile-page.entered .mh-fade { opacity: 1; transform: translateY(0); }

.profile-page .mh-cta-row {
  margin-top: 26px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}
.profile-page .cta-ghost-pill svg {
  color: var(--muted);
  transition: color 180ms ease, transform 200ms var(--ease-micro);
}
.profile-page .cta-ghost-pill:hover svg { color: var(--ink); transform: translateY(1.5px); }

.profile-page .mh-contact-strip {
  margin-top: 16px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px 14px;
}
.profile-page .mh-sep { color: var(--rule); font-size: 12px; user-select: none; }
.profile-page .ed-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 13.5px;
  color: var(--muted);
  text-decoration: none;
  transition: color 180ms ease;
}
.profile-page .ed-link-text { position: relative; }
.profile-page .ed-link-text::after,
.profile-page .jump-link::after,
.profile-page .exp-rag-btn::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -2px;
  height: 1px;
  background: var(--ink);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 240ms var(--ease-micro);
}
.profile-page .ed-link:hover { color: var(--ink); }
.profile-page .ed-link:hover .ed-link-text::after { transform: scaleX(1); }

/* At a Glance */
.profile-page .glance-head {
  position: relative;
  display: block;
  font-family: var(--font-mono);
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
  padding-bottom: 10px;
  margin: 0;
  opacity: 0;
  transition: opacity 480ms var(--ease-out) 140ms;
}
.profile-page .glance-head::after,
.profile-page .glance-row::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: var(--rule);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 700ms cubic-bezier(.19, 1, .22, 1) 160ms;
}
.profile-page .glance-row::after {
  background: var(--rule-soft);
  transition-delay: var(--d, 220ms);
}
.profile-page.entered .glance-head { opacity: 1; }
.profile-page.entered .glance-head::after,
.profile-page.entered .glance-row::after { transform: scaleX(1); }
.profile-page .glance-row {
  position: relative;
  display: grid;
  grid-template-columns: 108px 1fr;
  gap: 14px;
  padding: 13px 0;
  margin: 0;
  align-items: baseline;
  opacity: 0;
  transform: translateY(6px);
  transition: opacity 520ms var(--ease-out), transform 520ms var(--ease-out);
}
.profile-page.entered .glance-row { opacity: 1; transform: translateY(0); }
.profile-page .glance-k {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}
.profile-page .glance-v { margin: 0; font-size: 14px; font-weight: 500; color: var(--ink); line-height: 1.4; }
.profile-page .glance-sub { display: block; font-size: 12.5px; font-weight: 400; color: var(--muted); margin-top: 2px; }

/* Jump bar */
.profile-page .jump-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px 24px;
  padding: 14px 0;
  border-top: 1px solid var(--rule-soft);
}
.profile-page .jump-links { display: flex; align-items: center; flex-wrap: wrap; gap: 10px 26px; }
.profile-page .jump-link {
  position: relative;
  display: inline-flex;
  align-items: baseline;
  gap: 7px;
  padding: 3px 0;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--muted);
  text-decoration: none;
  transition: color 180ms ease;
}
.profile-page .jump-link::after { bottom: 0; }
.profile-page .jump-link b { color: var(--lede); font-weight: 500; transition: color 180ms ease; }
.profile-page .jump-link:hover, .profile-page .jump-link:hover b { color: var(--ink); }
.profile-page .jump-link:hover::after { transform: scaleX(1); }
.profile-page .jump-hint { font-family: var(--font-mono); font-size: 10.5px; color: var(--lede); }

/* ── Visual stage (only the two data visuals) ──────────────────────────── */
.profile-page .viz-stage {
  background: var(--surface);
  border: 1px solid var(--rule-soft);
  border-radius: 14px;
  padding: 20px 24px 16px;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}
@media (max-width: 600px) {
  .profile-page .viz-stage { padding: 16px 14px 14px; }
}
.profile-page .stage-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 6px;
}

/* ── §01 Trajectory ────────────────────────────────────────────────────── */
.profile-page .traj-legend { display: flex; align-items: center; gap: 10px 14px; flex-wrap: wrap; }
.profile-page .traj-leg-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 10px;
  border-radius: 99px;
  border: 1px solid var(--rule-soft);
  background: var(--panel-2);
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--muted);
  cursor: pointer;
  transition: border-color 160ms ease, color 160ms ease, background 160ms ease;
}
.profile-page .traj-leg-btn:hover,
.profile-page .traj-leg-btn.active { border-color: var(--ink); color: var(--ink); background: var(--surface-solid); }
.profile-page .leg-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }

.profile-page .traj-canvas-scroll { width: 100%; overflow-x: auto; padding-bottom: 4px; }
.profile-page .traj-svg {
  width: 100%;
  min-width: 680px;
  height: auto;
  max-height: 300px;
  display: block;
  overflow: visible;
}
.profile-page .traj-node { cursor: pointer; outline: none; }
.profile-page .traj-node:focus-visible .traj-ring { stroke-width: 2.6; }
.profile-page .traj-node-inner {
  opacity: 0;
  transform: scale(0.65);
  transform-box: fill-box;
  transform-origin: center;
  transition: opacity 420ms var(--ease-out), transform 460ms var(--ease-out);
}
.profile-page .traj-stage.drawn .traj-node-inner { opacity: 1; transform: scale(1); }
.profile-page .traj-halo { transition: opacity 200ms ease; }
.profile-page .traj-area { opacity: 0; transition: opacity 750ms ease 260ms; }
.profile-page .traj-stage.drawn .traj-area { opacity: 1; }
.profile-page .traj-proj-line { opacity: 0; transition: opacity 480ms ease 780ms; }
.profile-page .traj-stage.drawn .traj-proj-line { opacity: 1; }

.profile-page .milestone-readout-bar {
  margin-top: 14px;
  padding-top: 18px;
  border-top: 1px solid var(--rule-soft);
}
.profile-page .mr-top-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}
.profile-page .mr-eyebrow {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  margin: 0;
}
.profile-page .mr-stepper { display: inline-flex; align-items: center; gap: 6px; }
.profile-page .mr-counter {
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--muted);
  margin-right: 4px;
  font-variant-numeric: tabular-nums;
}
.profile-page .mr-step-btn {
  width: 28px;
  height: 28px;
  border-radius: 99px;
  border: 1px solid var(--rule);
  background: var(--surface);
  color: var(--ink);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 150ms ease, border-color 150ms ease, color 150ms ease, opacity 150ms ease;
}
.profile-page .mr-step-btn:hover:not(:disabled) { background: var(--ink); border-color: var(--ink); color: var(--paper); }
.profile-page .mr-step-btn:disabled { opacity: 0.3; cursor: not-allowed; }
.profile-page .milestone-readout {
  display: grid;
  grid-template-columns: 0.9fr 1.3fr;
  gap: 32px;
  align-items: start;
  min-height: 112px;
  transition: opacity 180ms var(--ease-out), transform 180ms var(--ease-out);
}
.profile-page .milestone-readout.swapping { opacity: 0; transform: translateY(5px); }
@media (max-width: 820px) {
  .profile-page .milestone-readout { grid-template-columns: 1fr; gap: 14px; }
}
.profile-page .mr-title { font-size: 19px; font-weight: 500; letter-spacing: -0.02em; color: var(--ink); margin: 0; }
.profile-page .mr-period { font-family: var(--font-mono); font-size: 10.5px; color: var(--muted); margin: 6px 0 0; }
.profile-page .mr-summary { font-size: 14px; line-height: 1.58; color: var(--muted); margin: 0 0 12px; }
.profile-page .mr-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px 20px;
}
@media (max-width: 640px) {
  .profile-page .mr-list { grid-template-columns: 1fr; }
}
.profile-page .mr-list li {
  position: relative;
  padding-left: 16px;
  font-size: 13.5px;
  line-height: 1.5;
  color: var(--ink);
}
.profile-page .mr-list li::before {
  content: "→";
  position: absolute;
  left: 0;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 11px;
}

/* ── §02 Experience ────────────────────────────────────────────────────── */
.profile-page .exp-split {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 44px;
  align-items: start;
}
@media (max-width: 920px) {
  .profile-page .exp-split { grid-template-columns: 1fr; gap: 28px; }
}
.profile-page .exp-index { display: flex; flex-direction: column; border-top: 1px solid var(--rule-soft); }
.profile-page .exp-idx-btn {
  position: relative;
  width: 100%;
  text-align: left;
  padding: 15px 10px 15px 16px;
  border: none;
  border-bottom: 1px solid var(--rule-soft);
  background: transparent;
  cursor: pointer;
  font-family: var(--font-sans);
  transition: background 180ms ease;
}
.profile-page .exp-idx-btn::before {
  content: "";
  position: absolute;
  left: 0;
  top: 12px;
  bottom: 12px;
  width: 2px;
  background: var(--ink);
  transform: scaleY(0);
  transition: transform 220ms var(--ease-micro);
}
.profile-page .exp-idx-btn:hover { background: rgba(var(--ink-rgb), 0.025); }
.profile-page .exp-idx-btn.active { background: rgba(var(--ink-rgb), 0.03); }
.profile-page .exp-idx-btn.active::before { transform: scaleY(1); }
.profile-page .exp-idx-top { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }
.profile-page .exp-idx-title { font-size: 14.5px; font-weight: 500; color: var(--muted); }
.profile-page .exp-idx-btn.active .exp-idx-title { font-weight: 600; color: var(--ink); }
.profile-page .exp-idx-year { font-family: var(--font-mono); font-size: 10px; color: var(--lede); flex-shrink: 0; }
.profile-page .exp-idx-co { display: block; font-size: 13px; color: var(--muted); margin-top: 3px; }
.profile-page .exp-idx-btn.active .exp-idx-co { color: var(--ink); }
.profile-page .exp-idx-loc { display: block; font-family: var(--font-mono); font-size: 10px; color: var(--lede); margin-top: 3px; }

.profile-page .exp-detail {
  border-left: 1px solid var(--rule-soft);
  padding-left: 40px;
  min-height: 360px;
}
@media (max-width: 920px) {
  .profile-page .exp-detail { border-left: none; padding-left: 0; min-height: 0; }
}
.profile-page .exp-eyebrow {
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted);
  margin: 0 0 8px;
}
.profile-page .exp-title {
  font-size: 26px;
  font-weight: 500;
  letter-spacing: -0.03em;
  margin: 0;
  color: var(--ink);
  line-height: 1.15;
}
.profile-page .exp-title span { color: var(--lede); font-weight: 400; }
.profile-page .exp-when { font-family: var(--font-mono); font-size: 11px; color: var(--muted); margin: 8px 0 18px; }
.profile-page .exp-proj-title { font-size: 18px; font-weight: 500; letter-spacing: -0.02em; color: var(--ink); margin: 0 0 6px; }
.profile-page .exp-proj-summary { font-size: 14px; line-height: 1.55; color: var(--muted); margin: 0 0 10px; max-width: 62ch; }
.profile-page .exp-placeholder { font-size: 13.5px; color: var(--lede); margin: 0; }

.profile-page .seg-toggle {
  display: inline-flex;
  padding: 3px;
  border-radius: 99px;
  background: var(--pill);
}
.profile-page .seg-btn {
  font-family: var(--font-mono);
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 6px 15px;
  border-radius: 99px;
  border: none;
  background: transparent;
  color: var(--muted);
  cursor: pointer;
  transition: background 180ms ease, color 180ms ease;
}
.profile-page .seg-btn:hover:not(.active) { color: var(--ink); }
.profile-page .seg-btn.active { background: var(--ink); color: var(--paper); }
.profile-page .exp-detail .seg-toggle { margin-bottom: 18px; }

.profile-page .client-subtabs {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 24px;
  border-bottom: 1px solid var(--rule-soft);
  margin-bottom: 20px;
}
.profile-page .client-subtab {
  position: relative;
  display: inline-flex;
  align-items: baseline;
  gap: 7px;
  padding: 6px 0 11px;
  border: none;
  background: transparent;
  font-family: var(--font-sans);
  font-size: 13.5px;
  font-weight: 450;
  color: var(--muted);
  cursor: pointer;
  transition: color 160ms ease;
}
.profile-page .client-subtab b {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  color: var(--lede);
  transition: color 160ms ease;
}
.profile-page .client-subtab::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 1.5px;
  background: var(--ink);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 240ms var(--ease-micro);
}
.profile-page .client-subtab:hover { color: var(--ink); }
.profile-page .client-subtab.active { color: var(--ink); font-weight: 550; }
.profile-page .client-subtab.active b { color: var(--ink); }
.profile-page .client-subtab.active::after { transform: scaleX(1); }

.profile-page .exp-body-stage { transition: opacity 150ms var(--ease-out), transform 150ms var(--ease-out); }
.profile-page .exp-body-stage.swapping { opacity: 0; transform: translateY(5px); }
.profile-page .exp-meta-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 10px;
  padding: 8px 0 12px;
  margin-bottom: 14px;
  border-bottom: 1px solid var(--rule-soft);
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--muted);
}
.profile-page .exp-meta-dot { color: var(--rule); }
.profile-page .exp-bullets {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.profile-page .exp-bullets li {
  position: relative;
  padding-left: 16px;
  font-size: 14.5px;
  line-height: 1.62;
  color: rgba(var(--ink-rgb), 0.84);
  opacity: 0;
  transform: translateY(6px);
  animation: profileBulletIn 340ms var(--ease-out) forwards;
}
.profile-page .exp-bullets li::before {
  content: "";
  position: absolute;
  left: 2px;
  top: 0.68em;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--muted);
}
.profile-page .exp-bullets strong { font-weight: 600; color: var(--ink); }
@keyframes profileBulletIn { to { opacity: 1; transform: translateY(0); } }

.profile-page .exp-group { margin-bottom: 24px; }
.profile-page .exp-group:last-of-type { margin-bottom: 0; }
.profile-page .exp-group-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 4px 12px;
  padding-bottom: 7px;
  margin-bottom: 11px;
  border-bottom: 1px solid var(--rule-soft);
}
.profile-page .exp-group-title {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink);
  margin: 0;
}
.profile-page .exp-group-sub { font-family: var(--font-mono); font-size: 10px; color: var(--muted); }

.profile-page .exp-rag-link {
  margin-top: 22px;
  padding-top: 14px;
  border-top: 1px solid var(--rule-soft);
  display: flex;
}
.profile-page .exp-rag-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 2px 0;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.05em;
  color: var(--muted);
  text-decoration: none;
  transition: color 160ms ease;
}
.profile-page .exp-rag-btn::after { bottom: -1px; }
.profile-page .exp-rag-btn:hover { color: var(--ink); }
.profile-page .exp-rag-btn:hover::after { transform: scaleX(1); }
.profile-page .exp-rag-btn svg { transition: transform 180ms var(--ease-micro); }
.profile-page .exp-rag-btn:hover svg { transform: translate(2px, -2px); }

/* ── §03 Skills ────────────────────────────────────────────────────────── */
.profile-page .sk-view-pane { transition: opacity 180ms var(--ease-out), transform 180ms var(--ease-out); }
.profile-page .sk-view-pane.swapping { opacity: 0; transform: translateY(6px); }
.profile-page .sk-count {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
}
.profile-page .sk-info { font-family: var(--font-mono); font-size: 10.5px; color: var(--muted); }
.profile-page .sk-svg-wrap { position: relative; }
.profile-page .sk-svg {
  width: 100%;
  height: 420px;
  display: block;
}
@media (max-width: 760px) {
  .profile-page .sk-svg { height: auto; aspect-ratio: 1310 / 540; min-height: 220px; }
}
.profile-page .sk-node { cursor: pointer; transition: opacity 500ms var(--ease-out); }
.profile-page .sk-node-in {
  opacity: 0;
  transform: scale(0.55);
  transform-box: fill-box;
  transform-origin: center;
  transition: opacity 420ms var(--ease-out), transform 460ms var(--ease-out);
}
.profile-page .sk-stage.entered .sk-node-in { opacity: 1; transform: scale(1); }
.profile-page .sk-node .sk-halo { opacity: 0; transition: opacity 160ms ease; }
.profile-page .sk-node .sk-dot { fill-opacity: 0.22; transition: fill-opacity 160ms ease; }
.profile-page .sk-node text { fill: var(--muted); transition: fill 160ms ease; }
.profile-page .sk-node.hover .sk-halo { opacity: 0.16; }
.profile-page .sk-node.hover .sk-dot { fill-opacity: 0.52; }
.profile-page .sk-node.hover text { fill: var(--ink); }
.profile-page .sk-edges-group { opacity: 0; transition: opacity 620ms ease 260ms; }
.profile-page .sk-stage.entered .sk-edges-group { opacity: 1; }
.profile-page .sk-edges-group line { transition: stroke-opacity 500ms var(--ease-out); }
.profile-page .sk-cluster-label {
  cursor: pointer;
  opacity: 0;
  transition: opacity 450ms ease;
}
.profile-page .sk-stage.entered .sk-cluster-label { opacity: 0.78; }
.profile-page .sk-stage.entered .sk-cluster-label:hover { opacity: 1; }
.profile-page .sk-stage.focused .sk-cluster-label { opacity: 0 !important; pointer-events: none; }

.profile-page .sk-cat-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px solid var(--rule-soft);
}
.profile-page .sk-cat-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 12px 6px 10px;
  border-radius: 99px;
  border: 1px solid var(--rule);
  background: transparent;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 10.5px;
  cursor: pointer;
  transition: background 180ms ease, color 180ms ease, border-color 180ms ease;
}
.profile-page .sk-cat-btn:hover { border-color: var(--ink); color: var(--ink); }
.profile-page .sk-cat-btn.active { color: var(--paper); }
.profile-page .sk-cat-btn.active .sk-cat-dot { background: var(--paper) !important; }
.profile-page .sk-cat-btn.reset { border-color: var(--ink); color: var(--ink); }
.profile-page .sk-cat-dot { width: 8px; height: 8px; border-radius: 99px; flex-shrink: 0; }
.profile-page .sk-focus-overlay {
  position: absolute;
  left: 10px;
  top: 6px;
  pointer-events: none;
  z-index: 3;
  opacity: 0;
  transform: translateY(-4px);
  transition: opacity 400ms ease, transform 400ms ease;
}
.profile-page .sk-focus-overlay.show { opacity: 1; transform: none; }
.profile-page .sk-focus-k {
  font-family: var(--font-mono);
  font-size: 9.5px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
  margin: 0;
}
.profile-page .sk-focus-title { font-size: 26px; font-weight: 500; letter-spacing: -0.03em; line-height: 1.1; margin: 3px 0 0; }
.profile-page .sk-focus-count { font-family: var(--font-mono); font-size: 10px; color: var(--muted); margin: 4px 0 0; }
@media (max-width: 600px) {
  .profile-page .sk-focus-title { font-size: 18px; }
}

.profile-page .sk-list-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 34px 40px;
}
@media (max-width: 960px) {
  .profile-page .sk-list-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 580px) {
  .profile-page .sk-list-grid { grid-template-columns: 1fr; }
}
.profile-page .sk-list-head {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 9px;
  margin-bottom: 2px;
  border-bottom: 1px solid var(--rule);
  font-family: var(--font-mono);
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink);
}
.profile-page .sk-list-head .n { margin-left: auto; color: var(--lede); }
.profile-page .sk-list-items {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  column-gap: 20px;
}
.profile-page .sk-list-items li {
  font-size: 14px;
  font-weight: 450;
  line-height: 1.4;
  color: var(--ink);
  padding: 8px 0;
  border-bottom: 1px solid var(--rule-soft);
}

/* ── §04 Certifications ────────────────────────────────────────────────── */
.profile-page .cert-tabs { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 22px; }
.profile-page .cert-tab {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 14px;
  border-radius: 99px;
  border: none;
  background: var(--pill);
  color: var(--ink);
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background 180ms ease, color 180ms ease;
}
.profile-page .cert-tab:hover:not(.active) { background: var(--pill-hover); }
.profile-page .cert-tab.active { background: var(--ink); color: var(--paper); }
.profile-page .cert-count { font-size: 10px; opacity: 0.72; }
.profile-page .cert-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  column-gap: 40px;
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--rule-soft);
  transition: opacity 130ms var(--ease-out), transform 130ms var(--ease-out);
}
.profile-page .cert-grid.swapping { opacity: 0; transform: translateY(4px); }
@media (max-width: 720px) {
  .profile-page .cert-grid { grid-template-columns: 1fr; }
}
.profile-page .cert-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid var(--rule-soft);
  font-size: 14px;
  color: var(--ink);
  opacity: 0;
  transform: translateY(4px);
  animation: profileCertIn 280ms var(--ease-out) forwards;
}
@keyframes profileCertIn { to { opacity: 1; transform: translateY(0); } }
.profile-page .cert-row-left { display: flex; align-items: center; gap: 10px; min-width: 0; }
.profile-page .cert-check { color: var(--status-green); flex-shrink: 0; display: inline-flex; }
.profile-page .cert-issuer-tag {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
  flex-shrink: 0;
}

/* ── Closing strip ─────────────────────────────────────────────────────── */
.profile-page .close-strip {
  padding-top: 44px;
  border-top: 1px solid var(--rule);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px;
}
.profile-page .close-q { font-size: 18px; font-weight: 500; letter-spacing: -0.02em; margin: 0; color: var(--ink); }
.profile-page .close-sub { font-size: 14px; color: var(--muted); margin: 4px 0 0; }
.profile-page .close-actions { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; }
.profile-page .frost-pill {
  display: inline-flex;
  align-items: center;
  height: 40px;
  padding: 0 18px;
  border-radius: 99px;
  background: var(--pill);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  color: var(--ink);
  font-size: 13.5px;
  font-weight: 500;
  text-decoration: none;
  transition: background 180ms ease, transform 200ms var(--ease-micro);
}
.profile-page .frost-pill:hover { background: var(--pill-hover); transform: translateY(-1px); }

/* Focus rings for every custom control */
.profile-page button:focus-visible,
.profile-page a:focus-visible {
  outline: 2px solid var(--ink);
  outline-offset: 2px;
}

/* ── Reduced motion: show everything at rest, keep state changes instant ── */
@media (prefers-reduced-motion: reduce) {
  .profile-page .reveal,
  .profile-page .mh-wi,
  .profile-page .mh-w,
  .profile-page .mh-fade,
  .profile-page .glance-head,
  .profile-page .glance-row,
  .profile-page .traj-node-inner,
  .profile-page .traj-area,
  .profile-page .traj-proj-line,
  .profile-page .sk-node-in,
  .profile-page .sk-edges-group {
    opacity: 1 !important;
    transform: none !important;
    filter: none !important;
    transition: none !important;
  }
  .profile-page .glance-head::after,
  .profile-page .glance-row::after { transform: scaleX(1) !important; transition: none !important; }
  .profile-page .exp-bullets li,
  .profile-page .cert-row { opacity: 1; transform: none; animation: none; }
  .profile-page .milestone-readout,
  .profile-page .exp-body-stage,
  .profile-page .sk-view-pane,
  .profile-page .cert-grid { transition: none; }
}
`
