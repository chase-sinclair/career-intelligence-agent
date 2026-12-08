// Scoped stylesheet for /projects/modelpilot, ported from
// docs/redesign-handoff/prototypes/05-modelpilot.html. Every rule is prefixed with
// .modelpilot so nothing reaches another route. Colors come from tokens in globals.css.
export const MODELPILOT_CSS = String.raw`
.modelpilot {
      /* Warm Paper Editorial Design System */
      --p-paper: var(--paper);
      --p-paper-rgb: var(--paper-rgb);
      --p-stage: var(--surface);
      --p-surface-solid: var(--surface-solid);
      --p-ink: var(--ink);
      --p-ink-rgb: var(--ink-rgb);
      --p-muted: var(--muted);
      --p-lede: var(--lede);
      --p-rule: var(--rule);
      --p-rule-soft: var(--rule-soft);

      /* ModelPilot Muted Slate-Blue Accent */
      --mp-accent-tint: rgba(var(--mp-accent-rgb), 0.10);
      --mp-accent-border: rgba(var(--mp-accent-rgb), 0.28);

      /* Semantic Status Tokens (always paired with icon + text) */
      --p-green: var(--status-green);
      --p-green-text: var(--status-green-text);
      --p-green-tint: rgba(var(--status-green-rgb), 0.12);
      --p-green-ring: rgba(var(--status-green-rgb), 0.18);
      --p-dev: var(--mp-warn);
      --p-dev-tint: rgba(var(--mp-warn-rgb), 0.11);
      --p-unk: var(--muted);
      --p-unk-tint: rgba(var(--ink-rgb), 0.06);

      /* Contained Dark Terminal Surfaces */
      --term-bg: var(--mp-term-bg);
      --term-chrome: var(--mp-term-chrome);
      --term-panel: var(--mp-term-panel);
      --term-border: rgba(var(--paper-rgb), 0.11);
      --term-ink: var(--paper);
      --term-muted: var(--mp-term-muted);
      --term-accent: var(--mp-term-accent);
      --term-green: var(--mp-term-green);

      --p-gutter: clamp(20px, 2.8vw, 40px);
      --p-font-sans: var(--font-sans);
      --p-font-mono: var(--font-mono);

      position: relative;
      overflow-x: clip;
      font-family: var(--p-font-sans);
      color: var(--p-ink);
      background: var(--p-paper);
      letter-spacing: -0.01em;
    }

    /* Focus rings for keyboard accessibility */
    .modelpilot button:focus-visible, .modelpilot a:focus-visible, .modelpilot select:focus-visible, .modelpilot [tabindex]:focus-visible {
      outline: 2px solid var(--mp-accent);
      outline-offset: 2px;
    }



    /* ── Main Editorial Column ──────────────────────────────────────────── */
    .modelpilot .ed-main {
      position: relative;
      z-index: 2;
      max-width: 1220px;
      margin: 0 auto;
      padding: 106px var(--p-gutter) 84px;
    }

    .modelpilot .crumb-bar {
      display: flex; align-items: center; justify-content: space-between;
      flex-wrap: wrap; gap: 10px 20px;
      padding-bottom: 24px;
      font-family: var(--p-font-mono); font-size: 11px;
      letter-spacing: 0.08em; text-transform: uppercase; color: var(--p-muted);
    }
    .modelpilot .crumb-back {
      display: inline-flex; align-items: center; gap: 7px;
      color: var(--p-muted); text-decoration: none; transition: color 180ms ease;
    }
    .modelpilot .crumb-back:hover { color: var(--p-ink); }

    .modelpilot .ed-section {
      padding: 54px 0;
      border-top: 1px solid var(--p-rule);
      scroll-margin-top: 84px;
    }
    .modelpilot .sec-kicker {
      font-family: var(--p-font-mono); font-size: 11px; font-weight: 500;
      letter-spacing: 0.12em; text-transform: uppercase; color: var(--p-muted); margin: 0;
    }
    .modelpilot .sec-kicker b { color: var(--p-ink); font-weight: 600; margin-right: 8px; }
    .modelpilot .sec-title {
      margin: 10px 0 0;
      font-size: clamp(26px, 2.9vw, 38px); font-weight: 500;
      letter-spacing: -0.036em; line-height: 1.09; color: var(--p-ink);
      max-width: 28ch;
    }
    .modelpilot .sec-title .muted { color: var(--p-lede); font-weight: 400; }
    .modelpilot .sub-title {
      margin: 0 0 10px;
      font-size: clamp(20px, 2vw, 24px); font-weight: 500;
      letter-spacing: -0.028em; line-height: 1.2; color: var(--p-ink);
    }
    .modelpilot .ed-prose {
      font-size: 15.5px; line-height: 1.68; color: var(--mp-prose);
      margin: 0 0 14px; max-width: 60ch;
    }
    .modelpilot .ed-prose:last-child { margin-bottom: 0; }
    .modelpilot .ed-prose strong { color: var(--p-ink); font-weight: 500; }
    .modelpilot .ed-prose code {
      font-family: var(--p-font-mono); font-size: 13px; color: var(--p-ink);
      background: rgba(var(--ink-rgb), 0.055); padding: 1px 6px; border-radius: 5px;
    }
    .modelpilot .ed-link-inline {
      color: var(--mp-accent); text-decoration: underline;
      text-underline-offset: 3px; text-decoration-color: rgba(var(--mp-accent-rgb), 0.35);
      transition: text-decoration-color 180ms ease;
    }
    .modelpilot .ed-link-inline:hover { text-decoration-color: var(--mp-accent); }

    /* Reveals */
    .modelpilot .reveal {
      opacity: 0; transform: translateY(12px);
      transition: opacity 520ms cubic-bezier(.16,1,.3,1), transform 520ms cubic-bezier(.16,1,.3,1);
    }
    .modelpilot .reveal.in { opacity: 1; transform: none; }

    /* Visual Stage */
    .modelpilot .viz-stage {
      min-width: 0;
      max-width: 100%;
      background: var(--p-stage);
      border: 1px solid var(--p-rule-soft);
      border-radius: 16px;
      padding: 20px 22px 16px;
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
    }
    .modelpilot .viz-stage svg {
      display: block;
      width: 100%;
      max-width: 100%;
      height: auto;
    }
    .modelpilot .viz-head {
      display: flex; align-items: center; justify-content: space-between;
      flex-wrap: wrap; gap: 10px;
      padding-bottom: 12px; margin-bottom: 14px;
      border-bottom: 1px solid var(--p-rule-soft);
    }
    .modelpilot .viz-kicker {
      font-family: var(--p-font-mono); font-size: 10.5px;
      letter-spacing: 0.09em; text-transform: uppercase; color: var(--p-muted);
      display: flex; align-items: center; gap: 8px;
    }
    .modelpilot .viz-kicker strong { color: var(--p-ink); font-weight: 600; }


    .modelpilot .split-2 {
      display: grid;
      grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
      gap: 44px;
      align-items: start;
      margin-top: 22px;
    }
    @media (max-width: 920px) { .modelpilot .split-2 { grid-template-columns: 1fr; gap: 26px; } }

    /* ── §01 HERO + ANIMATED CODING CONVERSATION ────────────────────────── */
    .modelpilot .hero-grid {
      display: grid;
      grid-template-columns: minmax(0, 0.96fr) minmax(0, 1.04fr);
      gap: 42px;
      align-items: start;
      padding-bottom: 38px;
    }
    .modelpilot .hero-grid > *, .modelpilot .split-2 > *, .modelpilot .eval-row > * { min-width: 0; }
    @media (max-width: 980px) { .modelpilot .hero-grid { grid-template-columns: 1fr; gap: 28px; } }
    @media (max-width: 560px) { .modelpilot .ed-main { padding-top: 122px; } }

    .modelpilot .hero-title {
      margin: 0;
      font-size: clamp(44px, 5.1vw, 66px); font-weight: 500;
      letter-spacing: -0.048em; line-height: 0.96; color: var(--p-ink);
    }
    .modelpilot .hero-subtitle {
      margin: 12px 0 0;
      font-size: clamp(20px, 1.9vw, 25px); font-weight: 500;
      letter-spacing: -0.025em; line-height: 1.24; color: var(--mp-accent);
    }
    .modelpilot .hero-lead {
      margin: 16px 0 0;
      font-size: 16px; line-height: 1.64; color: var(--mp-prose); max-width: 50ch;
    }
    .modelpilot .hero-actions {
      margin-top: 24px; display: flex; align-items: center; flex-wrap: wrap; gap: 10px;
    }

    /* Contained Dark Native Coding Conversation (Hero Graphic) */
    .modelpilot .hero-chat-shell {
      background: var(--term-bg);
      color: var(--term-ink);
      border-radius: 15px;
      border: 1px solid rgba(var(--ink-rgb), 0.20);
      overflow: hidden;
      box-shadow: 0 20px 46px rgba(var(--ink-rgb), 0.12);
    }
    .modelpilot .hc-top {
      display: flex; align-items: center; justify-content: space-between;
      flex-wrap: wrap; gap: 8px;
      padding: 10px 14px;
      background: var(--term-chrome);
      border-bottom: 1px solid var(--term-border);
    }
    .modelpilot .hc-left {
      display: flex; align-items: center; gap: 10px;
    }
    .modelpilot .hc-dots { display: flex; gap: 5px; }
    .modelpilot .hc-dots span { width: 8.5px; height: 8.5px; border-radius: 50%; background: rgba(var(--paper-rgb), 0.22); }
    .modelpilot .hc-host-switch {
      display: inline-flex; padding: 2px; border-radius: 99px;
      background: rgba(255, 255, 255, 0.06); border: 1px solid var(--term-border);
    }
    .modelpilot .hc-host-btn {
      border: none; background: transparent; color: var(--term-muted);
      font-family: var(--p-font-mono); font-size: 10px; padding: 4px 9px;
      border-radius: 99px; cursor: pointer; transition: all 160ms ease;
    }
    .modelpilot .hc-host-btn[aria-pressed="true"] {
      background: rgba(var(--paper-rgb), 0.14); color: var(--term-ink); font-weight: 500;
    }
    .modelpilot .hc-right {
      display: flex; align-items: center; gap: 8px;
    }
    .modelpilot .hc-active-model {
      font-family: var(--p-font-mono); font-size: 10px;
      padding: 3px 8px; border-radius: 6px;
      background: rgba(255, 255, 255, 0.06); color: var(--mp-term-soft);
    }
    .modelpilot .hc-replay-btn {
      border: 1px solid var(--term-border); background: transparent; color: var(--term-muted);
      font-family: var(--p-font-mono); font-size: 10px; padding: 3px 8px;
      border-radius: 99px; cursor: pointer; transition: color 160ms ease, border-color 160ms ease;
    }
    .modelpilot .hc-replay-btn:hover { color: var(--term-ink); border-color: rgba(var(--paper-rgb), 0.35); }

    .modelpilot .hc-body {
      padding: 16px 18px 16px;
      display: flex; flex-direction: column; gap: 11px;
      min-height: 368px;
    }
    .modelpilot .hc-msg {
      opacity: 0; transform: translateY(6px);
      transition: opacity 280ms ease, transform 280ms cubic-bezier(.16,1,.3,1);
    }
    .modelpilot .hc-msg.show { opacity: 1; transform: none; }
    .modelpilot .hc-role {
      font-family: var(--p-font-mono); font-size: 9.5px;
      letter-spacing: 0.1em; text-transform: uppercase;
      color: var(--term-muted); margin-bottom: 4px;
      display: flex; align-items: center; gap: 7px;
    }
    .modelpilot .hc-role.is-dev { color: var(--mp-term-soft); }
    .modelpilot .hc-role.is-mp  { color: var(--term-accent); }
    .modelpilot .hc-bubble-dev {
      background: rgba(255, 255, 255, 0.055);
      border: 1px solid var(--term-border);
      border-radius: 9px;
      padding: 9px 12px;
      font-size: 13.5px; line-height: 1.5; color: var(--term-ink);
    }
    .modelpilot .hc-bubble-agent {
      padding: 2px 0 2px 11px;
      border-left: 2px solid rgba(var(--paper-rgb), 0.22);
      font-size: 13px; line-height: 1.5; color: var(--mp-term-soft);
    }
    .modelpilot .hc-cmd-row {
      display: flex; align-items: center; gap: 8px;
      padding: 8px 12px; border-radius: 8px;
      background: rgba(var(--mp-term-accent-rgb), 0.08);
      border: 1px solid rgba(var(--mp-term-accent-rgb), 0.24);
      font-family: var(--p-font-mono); font-size: 13px; color: var(--term-ink);
    }
    .modelpilot .hc-cmd-prompt { color: var(--term-accent); font-weight: 600; }
    .modelpilot .hc-cursor {
      display: inline-block; width: 6.5px; height: 13px;
      background: var(--term-accent); vertical-align: -2px; margin-left: 2px; opacity: 0;
    }
    .modelpilot .hc-cursor.blink { opacity: 1; animation: mp-curBlink 0.85s step-end infinite; }
    @keyframes mp-curBlink { 50% { opacity: 0; } }

    .modelpilot .hc-status {
      font-family: var(--p-font-mono); font-size: 10.5px; color: var(--term-green);
      display: flex; align-items: center; gap: 6px;
    }
    .modelpilot .hc-rec-box {
      background: var(--term-panel);
      border: 1px solid rgba(var(--paper-rgb), 0.12);
      border-radius: 10px;
      padding: 13px 15px;
    }
    .modelpilot .hc-rec-model {
      font-size: 16px; font-weight: 600; color: var(--surface-solid);
      letter-spacing: -0.02em; margin: 0 0 11px; line-height: 1.2;
    }
    .modelpilot .hc-effort-compare {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 22px minmax(0, 1fr);
      gap: 8px;
      align-items: center;
      margin-bottom: 12px;
    }
    @media (max-width: 440px) {
      .modelpilot .hc-effort-compare { grid-template-columns: 1fr; }
      .modelpilot .hc-effort-arr { transform: rotate(90deg); justify-self: center; }
    }
    .modelpilot .hc-effort-tile {
      padding: 10px 12px;
      border-radius: 9px;
      border: 1px solid rgba(var(--paper-rgb), 0.14);
      background: rgba(255, 255, 255, 0.025);
    }
    .modelpilot .hc-effort-tile.is-rec {
      border-color: rgba(var(--mp-term-accent-rgb), 0.50);
      background: rgba(var(--mp-accent-rgb), 0.24);
    }
    @keyframes mp-recBlueFlash {
      0%   { box-shadow: 0 0 0 0 rgba(var(--mp-term-accent-rgb), 0.55); border-color: var(--mp-term-accent-strong); background: rgba(var(--mp-accent-rgb), 0.42); }
      60%  { box-shadow: 0 0 0 6px rgba(var(--mp-term-accent-rgb), 0.08); border-color: var(--mp-term-accent); background: rgba(var(--mp-accent-rgb), 0.30); }
      100% { box-shadow: 0 0 0 0 rgba(var(--mp-term-accent-rgb), 0); border-color: rgba(var(--mp-term-accent-rgb), 0.50); background: rgba(var(--mp-accent-rgb), 0.24); }
    }
    .modelpilot .hc-effort-tile.is-rec.pulse-highlight {
      animation: mp-recBlueFlash 1.15s cubic-bezier(.16, 1, .3, 1) forwards;
    }
    .modelpilot .hc-effort-lbl {
      font-size: 11px; color: var(--term-muted); margin-bottom: 4px; line-height: 1.2;
    }
    .modelpilot .hc-effort-tile.is-rec .hc-effort-lbl { color: var(--mp-term-accent-soft); }
    .modelpilot .hc-effort-val {
      font-size: 20px; font-weight: 600; letter-spacing: -0.025em;
      color: var(--mp-term-dim); line-height: 1.15;
    }
    .modelpilot .hc-effort-tile.is-rec .hc-effort-val { color: var(--mp-term-accent-bright); }
    .modelpilot .hc-effort-arr {
      text-align: center; font-family: var(--p-font-mono);
      font-size: 15px; color: var(--term-accent); font-weight: 600;
    }
    .modelpilot .hc-rec-why {
      margin: 0 0 9px; font-size: 13px; line-height: 1.5; color: var(--mp-term-soft);
    }
    .modelpilot .hc-rec-rollback {
      margin: 0; padding-top: 8px; border-top: 1px solid var(--term-border);
      font-size: 12px; line-height: 1.48; color: var(--term-muted);
    }
    .modelpilot .hc-foot {
      display: flex; align-items: center; justify-content: space-between;
      flex-wrap: wrap; gap: 8px;
      padding: 9px 16px;
      background: var(--ink);
      border-top: 1px solid var(--term-border);
      font-family: var(--p-font-mono); font-size: 10px; color: var(--term-muted);
    }
    .modelpilot .hc-foot .manual-tag { color: var(--mp-term-soft); }

    /* ── HERO KPI STRIP (Readable Plain-English Support Text) ───────────── */
    .modelpilot .kpi-strip {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      border-top: 1px solid var(--p-rule);
      border-bottom: 1px solid var(--p-rule-soft);
    }
    @media (max-width: 780px) { .modelpilot .kpi-strip { grid-template-columns: 1fr; } }
    .modelpilot .kpi-cell { padding: 22px 26px 22px 0; }
    .modelpilot .kpi-cell + .kpi-cell {
      padding-left: 26px; border-left: 1px solid var(--p-rule-soft);
    }
    @media (max-width: 780px) {
      .modelpilot .kpi-cell + .kpi-cell {
        padding-left: 0; border-left: none; border-top: 1px solid var(--p-rule-soft);
      }
    }
    .modelpilot .kpi-val {
      font-size: clamp(32px, 3.2vw, 42px); font-weight: 500;
      letter-spacing: -0.04em; line-height: 1; color: var(--p-ink);
    }
    .modelpilot .kpi-val.accent { color: var(--mp-accent); }
    .modelpilot .kpi-lbl {
      margin-top: 8px; font-size: 15px; font-weight: 600; color: var(--p-ink);
    }
    .modelpilot .kpi-desc {
      margin: 6px 0 0; font-size: 13.5px; line-height: 1.55; color: var(--mp-prose);
    }
    .modelpilot .kpi-footnote {
      padding: 11px 0 0; font-size: 12.5px; color: var(--p-muted);
    }

    /* Jump Bar */
    .modelpilot .jump-bar {
      margin-top: 20px; padding: 13px 0;
      border-top: 1px solid var(--p-rule-soft);
      display: flex; align-items: center; justify-content: space-between;
      flex-wrap: wrap; gap: 10px 22px;
    }
    .modelpilot .jump-links { display: flex; align-items: center; flex-wrap: wrap; gap: 10px 22px; }
    .modelpilot .jump-link {
      font-family: var(--p-font-mono); font-size: 11px;
      letter-spacing: 0.06em; text-transform: uppercase;
      color: var(--p-muted); text-decoration: none; transition: color 160ms ease;
    }
    .modelpilot .jump-link b { color: var(--p-lede); font-weight: 500; margin-right: 5px; }
    .modelpilot .jump-link:hover, .modelpilot .jump-link:hover b { color: var(--p-ink); }

    /* ── §02 INTERACTIVE TASK COMPLEXITY CURVE ──────────────────────────── */
    .modelpilot .curve-path {
      stroke-dasharray: 460;
      stroke-dashoffset: 460;
      transition: stroke-dashoffset 950ms cubic-bezier(.22, 1, .36, 1);
    }
    .modelpilot .curve-band {
      opacity: 0;
      transition: opacity 700ms ease 250ms;
    }
    .modelpilot .curve-active .curve-path { stroke-dashoffset: 0; }
    .modelpilot .curve-active .curve-band { opacity: 1; }

    .modelpilot .cx-node {
      cursor: pointer;
      opacity: 0;
      transition: opacity 320ms ease;
    }
    .modelpilot .curve-active .cx-node { opacity: 1; }
    .modelpilot .cx-node .cx-ring {
      transition: r 200ms ease, opacity 200ms ease;
      opacity: 0;
    }
    .modelpilot .cx-node.is-selected .cx-ring, .modelpilot .cx-node:hover .cx-ring {
      opacity: 1;
    }
    .modelpilot .cx-node.is-selected .cx-dot {
      fill: var(--mp-accent);
      stroke: var(--ink);
      stroke-width: 2;
    }
    .modelpilot .cx-node.is-selected .cx-lbl {
      fill: var(--ink);
      font-weight: 600;
    }

    .modelpilot .cx-inspector {
      margin-top: 8px;
      padding: 11px 14px;
      border-radius: 10px;
      background: var(--surface-solid);
      border: 1px solid var(--p-rule-soft);
      border-left: 3px solid var(--mp-accent);
    }
    .modelpilot .cx-ins-head {
      display: flex; align-items: baseline; justify-content: space-between;
      flex-wrap: wrap; gap: 8px; margin-bottom: 4px;
    }
    .modelpilot .cx-ins-title { font-size: 14.5px; font-weight: 600; color: var(--p-ink); }
    .modelpilot .cx-ins-step {
      font-family: var(--p-font-mono); font-size: 10px;
      letter-spacing: 0.08em; text-transform: uppercase; color: var(--mp-accent);
    }
    .modelpilot .cx-ins-examples {
      margin: 0 0 5px; font-size: 12.5px; color: var(--p-muted);
    }
    .modelpilot .cx-ins-explain {
      margin: 0; font-size: 13.5px; line-height: 1.5; color: var(--mp-prose);
    }

    /* ── §03A AGENT SKILLS EQUATION (2 ROWS: #1 + #2 / = #3 WITH ICONS) ─── */
    .modelpilot .skills-eq-2row {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .modelpilot .skills-eq-top {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 26px minmax(0, 1fr);
      gap: 8px;
      align-items: stretch;
    }
    @media (max-width: 560px) {
      .modelpilot .skills-eq-top { grid-template-columns: 1fr; }
    }
    .modelpilot .skills-eq-bot {
      display: grid;
      grid-template-columns: 26px minmax(0, 1fr);
      gap: 8px;
      align-items: center;
    }
    @media (max-width: 560px) {
      .modelpilot .skills-eq-bot { grid-template-columns: 1fr; }
    }
    .modelpilot .eq-card {
      padding: 14px 15px;
      border-radius: 12px;
      background: var(--surface-solid);
      border: 1px solid var(--p-rule-soft);
      display: flex; flex-direction: column; justify-content: center;
      transition: transform 240ms ease, border-color 240ms ease, box-shadow 240ms ease;
    }
    .modelpilot .eq-card-head {
      display: flex; align-items: center; gap: 10px; margin-bottom: 6px;
    }
    .modelpilot .eq-icon {
      width: 32px; height: 32px; border-radius: 8px; flex-shrink: 0;
      display: inline-flex; align-items: center; justify-content: center;
      background: rgba(var(--mp-accent-rgb), 0.09); color: var(--mp-accent);
    }
    .modelpilot .eq-card.is-skill .eq-icon {
      background: rgba(var(--mp-term-accent-rgb), 0.16); color: var(--mp-term-accent-soft);
    }
    .modelpilot .eq-card.is-result .eq-icon {
      background: var(--mp-accent); color: var(--surface-solid);
    }
    .modelpilot .eq-card.is-lit {
      border-color: var(--mp-accent);
      box-shadow: 0 6px 20px rgba(var(--mp-accent-rgb), 0.10);
    }
    .modelpilot .eq-card.is-skill {
      background: var(--ink); border-color: var(--ink); color: var(--paper);
      cursor: pointer; text-align: left; width: 100%; font-family: inherit;
    }
    .modelpilot .eq-card.is-skill:hover { opacity: 0.92; }
    .modelpilot .eq-card.is-result {
      background: rgba(var(--mp-accent-rgb), 0.06);
      border-color: var(--mp-accent-border);
    }
    .modelpilot .eq-kicker {
      font-family: var(--p-font-mono); font-size: 9px;
      letter-spacing: 0.1em; text-transform: uppercase; color: var(--p-muted);
      margin-bottom: 2px;
    }
    .modelpilot .eq-card.is-skill .eq-kicker { color: var(--mp-term-accent-soft); }
    .modelpilot .eq-card.is-result .eq-kicker { color: var(--mp-accent); font-weight: 600; }
    .modelpilot .eq-title {
      font-size: 14.5px; font-weight: 600; color: var(--p-ink); line-height: 1.22;
    }
    .modelpilot .eq-card.is-skill .eq-title { color: var(--surface-solid); }
    .modelpilot .eq-sub {
      margin-top: 2px; font-size: 12.5px; line-height: 1.44; color: var(--p-muted);
    }
    .modelpilot .eq-card.is-skill .eq-sub {
      color: var(--mp-term-soft); display: flex; align-items: center; justify-content: space-between; gap: 6px;
    }
    .modelpilot .eq-op {
      display: flex; align-items: center; justify-content: center;
      font-family: var(--p-font-mono); font-size: 17px; font-weight: 600; color: var(--p-lede);
    }

    /* ── §03B FIVE WAYS COMMAND GUIDE + TERMINAL SPLIT ──────────────────── */
    .modelpilot .action-split {
      margin-top: 22px;
      display: grid;
      grid-template-columns: minmax(0, 44fr) minmax(0, 56fr);
      gap: 28px;
      align-items: start;
    }
    @media (max-width: 960px) { .modelpilot .action-split { grid-template-columns: 1fr; gap: 22px; } }
    .modelpilot .cmd-guide {
      background: var(--p-stage);
      border: 1px solid var(--p-rule-soft);
      border-radius: 14px;
      padding: 18px 18px 14px;
    }
    .modelpilot .cmd-guide-head h4 {
      margin: 0; font-size: 16.5px; font-weight: 600; letter-spacing: -0.02em; color: var(--p-ink);
    }
    .modelpilot .cmd-guide-head p {
      margin: 4px 0 12px; font-size: 13px; color: var(--p-muted);
    }
    .modelpilot .cmd-list {
      display: flex; flex-direction: column; gap: 7px;
    }
    .modelpilot .cmd-row {
      width: 100%; border: 1px solid var(--p-rule-soft);
      background: rgba(255, 255, 255, 0.52); text-align: left; cursor: pointer;
      display: grid; grid-template-columns: 30px 1fr 14px; gap: 6px 12px;
      align-items: center; padding: 11px 12px; border-radius: 10px;
      font-family: inherit; transition: background 160ms ease, border-color 160ms ease;
    }
    .modelpilot .cmd-row:hover { background: var(--surface-solid); border-color: var(--p-rule); }
    .modelpilot .cmd-row[aria-selected="true"] {
      background: var(--surface-solid);
      border-color: var(--mp-accent);
      box-shadow: 0 4px 16px rgba(var(--mp-accent-rgb), 0.08);
    }
    .modelpilot .cmd-icon {
      width: 30px; height: 30px; border-radius: 8px;
      display: inline-flex; align-items: center; justify-content: center;
      color: var(--mp-accent); background: rgba(var(--mp-accent-rgb), 0.08);
    }
    .modelpilot .cmd-row[aria-selected="true"] .cmd-icon {
      background: var(--mp-accent); color: var(--surface-solid);
    }
    .modelpilot .cmd-name-line {
      display: flex; align-items: baseline; flex-wrap: wrap; gap: 6px 8px;
    }
    .modelpilot .cmd-name {
      font-size: 14px; font-weight: 600; color: var(--p-ink); line-height: 1.25;
    }
    .modelpilot .cmd-scope {
      font-size: 11.5px; font-weight: 400; color: var(--p-muted);
    }
    .modelpilot .cmd-q {
      display: block; margin-top: 3px; font-size: 12.5px; color: var(--mp-prose); line-height: 1.38;
    }
    .modelpilot .cmd-code {
      display: inline-block; margin-top: 4px;
      font-family: var(--p-font-mono); font-size: 10.5px; color: var(--mp-accent);
    }
    .modelpilot .cmd-chev {
      font-family: var(--p-font-mono); font-size: 13px; color: var(--p-rule);
      text-align: right; transition: color 160ms ease, transform 160ms ease;
    }
    .modelpilot .cmd-row[aria-selected="true"] .cmd-chev {
      color: var(--mp-accent); transform: translateX(2px);
    }
    .modelpilot .cmd-footnote {
      margin: 12px 0 0; padding-top: 10px; border-top: 1px solid var(--p-rule-soft);
      font-size: 12px; line-height: 1.48; color: var(--p-muted);
    }

    /* Terminal Mode-Specific Comparison Cards (Next & Global) */
    .modelpilot .term-next-grid, .modelpilot .term-global-grid {
      display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px;
    }
    @media (max-width: 540px) { .modelpilot .term-next-grid, .modelpilot .term-global-grid { grid-template-columns: 1fr; } }
    .modelpilot .term-next-grid[hidden], .modelpilot .term-global-grid[hidden], .modelpilot .term-queued[hidden] { display: none; }
    .modelpilot .term-subcard {
      padding: 11px 13px; border-radius: 9px;
      border: 1px solid rgba(var(--paper-rgb), 0.13);
      background: rgba(255, 255, 255, 0.03);
    }
    .modelpilot .term-subcard.is-focus {
      border-color: rgba(var(--mp-term-accent-rgb), 0.48);
      background: rgba(var(--mp-accent-rgb), 0.22);
    }
    .modelpilot .term-sc-lbl {
      font-family: var(--p-font-mono); font-size: 9.5px; letter-spacing: 0.1em;
      text-transform: uppercase; color: var(--term-muted); margin-bottom: 5px;
    }
    .modelpilot .term-subcard.is-focus .term-sc-lbl { color: var(--mp-term-accent-soft); }
    .modelpilot .term-sc-title {
      font-size: 13.5px; font-weight: 600; color: var(--surface-solid); line-height: 1.3;
    }
    .modelpilot .term-sc-meta {
      margin-top: 5px; font-family: var(--p-font-mono); font-size: 11.5px; color: var(--term-muted);
    }
    .modelpilot .term-subcard.is-focus .term-sc-meta { color: var(--mp-term-accent-soft); }
    .modelpilot .term-sc-note {
      margin-top: 5px; font-size: 11.5px; color: var(--term-muted);
    }
    .modelpilot .term-sc-note.is-retain { color: var(--term-green); font-weight: 500; }

    .modelpilot .skill-drawer {
      margin-top: 12px;
      border-radius: 11px;
      border: 1px solid var(--p-rule-soft);
      background: var(--surface-solid);
      overflow: hidden;
    }
    .modelpilot .skill-drawer[hidden] { display: none; }
    .modelpilot .skill-file-row {
      display: grid; grid-template-columns: 116px 1fr; gap: 10px;
      padding: 10px 14px; border-bottom: 1px solid var(--p-rule-soft);
      font-size: 13.5px; align-items: baseline;
    }
    .modelpilot .skill-file-row:last-child { border-bottom: none; }
    .modelpilot .skill-file-name {
      font-family: var(--p-font-mono); font-size: 12px; font-weight: 600; color: var(--mp-accent);
    }
    .modelpilot .skill-file-desc { color: var(--mp-prose); }

    /* ── §03B MODELPILOT IN ACTION (INTERACTIVE 5-MODE TERMINAL) ────────── */
    .modelpilot .terminal-wrap { margin-top: 42px; padding-top: 34px; border-top: 1px solid var(--p-rule-soft); }
    .modelpilot .term-disclaimer { font-size: 12.5px; color: var(--p-muted); }

    .modelpilot .terminal-shell {
      background: var(--term-bg); color: var(--term-ink);
      border-radius: 14px; border: 1px solid rgba(var(--ink-rgb), 0.22);
      overflow: hidden; box-shadow: 0 18px 42px rgba(var(--ink-rgb), 0.11);
    }
    .modelpilot .term-chrome {
      display: flex; align-items: center; justify-content: space-between;
      gap: 12px; padding: 11px 16px;
      border-bottom: 1px solid var(--term-border); background: var(--term-chrome);
    }
    .modelpilot .term-title { font-family: var(--p-font-mono); font-size: 11px; color: var(--term-muted); }
    .modelpilot .term-body { padding: 20px 22px 22px; min-height: 312px; }
    .modelpilot .term-queued {
      padding-bottom: 14px; margin-bottom: 14px;
      border-bottom: 1px solid var(--term-border);
    }
    .modelpilot .term-queued-lbl {
      font-family: var(--p-font-mono); font-size: 9.5px;
      letter-spacing: 0.12em; text-transform: uppercase; color: var(--term-muted);
    }
    .modelpilot .term-queued-text { margin-top: 5px; font-size: 15.5px; color: var(--term-ink); }
    .modelpilot .term-cmd-line {
      display: flex; align-items: center; gap: 8px;
      font-family: var(--p-font-mono); font-size: 14px; color: var(--term-ink); margin-bottom: 10px;
    }
    .modelpilot .term-status {
      font-family: var(--p-font-mono); font-size: 11.5px; color: var(--term-green);
      margin-bottom: 14px; opacity: 0; transition: opacity 220ms ease;
    }
    .modelpilot .term-status.show { opacity: 1; }
    .modelpilot .term-rec-card {
      background: var(--term-panel); border: 1px solid var(--term-border);
      border-radius: 10px; padding: 15px 17px;
      opacity: 0; transform: translateY(5px);
      transition: opacity 260ms ease, transform 260ms cubic-bezier(.16,1,.3,1);
    }
    .modelpilot .term-rec-card.show { opacity: 1; transform: none; }
    .modelpilot .term-rec-head {
      display: flex; align-items: center; justify-content: space-between;
      flex-wrap: wrap; gap: 8px; margin-bottom: 8px;
    }
    .modelpilot .term-rec-kicker {
      font-family: var(--p-font-mono); font-size: 9.5px;
      letter-spacing: 0.12em; text-transform: uppercase; color: var(--term-accent);
    }
    .modelpilot .term-change-badge {
      font-family: var(--p-font-mono); font-size: 10px;
      padding: 2px 9px; border-radius: 99px;
      background: rgba(var(--mp-term-accent-rgb), 0.16); color: var(--mp-term-accent-soft);
    }
    .modelpilot .term-change-badge.is-keep {
      background: rgba(var(--paper-rgb), 0.10); color: var(--mp-term-soft);
    }
    .modelpilot .term-rec-pair {
      font-size: 16.5px; font-weight: 500; color: var(--term-ink);
      display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 11px;
    }
    .modelpilot .term-pair-from { color: var(--term-muted); font-weight: 400; }
    .modelpilot .term-pair-to {
      padding: 2px 10px; border-radius: 6px;
      background: rgba(var(--mp-term-accent-rgb), 0.16); color: var(--mp-term-accent-bright);
    }
    .modelpilot .term-rec-detail { font-size: 14px; line-height: 1.58; color: var(--mp-term-soft); margin: 0 0 9px; }
    .modelpilot .term-rec-trigger {
      font-size: 13px; line-height: 1.52; color: var(--term-muted);
      margin: 0; padding-top: 9px; border-top: 1px solid var(--term-border);
    }
    .modelpilot .term-rec-trigger strong { color: var(--mp-term-soft); font-weight: 500; }
    .modelpilot .term-foot {
      margin-top: 12px; display: flex; align-items: center; justify-content: space-between;
      flex-wrap: wrap; gap: 8px 16px;
      font-family: var(--p-font-mono); font-size: 10.5px; color: var(--term-muted);
      opacity: 0; transition: opacity 260ms ease;
    }
    .modelpilot .term-foot.show { opacity: 1; }
    .modelpilot .term-foot a { color: var(--term-accent); text-decoration: underline; text-underline-offset: 2px; }

    /* ── §04 SIMPLIFIED ARCHITECTURE ────────────────────────────────────── */
    .modelpilot .arch-node { cursor: pointer; }
    .modelpilot .arch-node rect { transition: stroke 160ms ease, stroke-width 160ms ease; }
    .modelpilot .arch-node:hover rect, .modelpilot .arch-node.is-active rect { stroke: var(--ink) !important; stroke-width: 1.6 !important; }
    @keyframes mp-flowMove { to { stroke-dashoffset: -20; } }

    .modelpilot .arch-inspector {
      margin-top: 12px; padding: 12px 15px; border-radius: 10px;
      background: var(--surface-solid); border: 1px solid var(--p-rule-soft);
      font-size: 13.5px; line-height: 1.55; color: var(--mp-prose);
    }
    .modelpilot .arch-inspector strong {
      font-family: var(--p-font-mono); font-size: 10.5px;
      letter-spacing: 0.08em; text-transform: uppercase;
      color: var(--mp-accent); margin-right: 8px;
    }
    .modelpilot .tech-tags { margin-top: 20px; display: flex; flex-wrap: wrap; gap: 6px; }
    .modelpilot .tech-tag {
      font-family: var(--p-font-mono); font-size: 11px;
      padding: 4px 10px; border-radius: 6px;
      border: 1px solid var(--p-rule-soft); background: rgba(255, 255, 255, 0.68); color: var(--mp-prose);
    }

    /* ── §05 COMPARATIVE EVALUATION (3 CLEAN EDITORIAL ROWS) ────────────── */

    /* Simplified 3 Comparator Cards */
    .modelpilot .arm-cards {
      margin-top: 24px;
      display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px;
    }
    @media (max-width: 820px) { .modelpilot .arm-cards { grid-template-columns: 1fr; } }
    .modelpilot .arm-card {
      padding: 18px 20px; border-radius: 13px;
      background: rgba(255, 255, 255, 0.60);
      border: 1px solid var(--p-rule-soft); border-top: 2.5px solid var(--p-rule);
    }
    .modelpilot .arm-card.is-mp {
      background: rgba(255, 255, 255, 0.88);
      border-color: var(--mp-accent-border); border-top: 2.5px solid var(--mp-accent);
    }
    .modelpilot .arm-card-name { margin: 0 0 7px; font-size: 16px; font-weight: 600; color: var(--p-ink); }
    .modelpilot .arm-card.is-mp .arm-card-name { color: var(--mp-accent); }
    .modelpilot .arm-card-desc { margin: 0; font-size: 14px; line-height: 1.56; color: var(--mp-prose); }

    /* Evaluation Scenario Pair (after Comparator Cards) */
    .modelpilot .eval-scenarios {
      margin-top: 18px;
      display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px;
    }
    @media (max-width: 780px) { .modelpilot .eval-scenarios { grid-template-columns: 1fr; } }
    .modelpilot .eval-scen-card {
      padding: 16px 18px; border-radius: 12px;
      background: rgba(255, 255, 255, 0.48);
      border: 1px solid var(--p-rule-soft);
      border-left: 2.5px solid var(--p-ink);
    }
    .modelpilot .eval-scen-kicker {
      font-family: var(--p-font-mono); font-size: 10px;
      letter-spacing: 0.12em; text-transform: uppercase;
      color: var(--mp-accent); font-weight: 600; margin: 0 0 4px;
    }
    .modelpilot .eval-scen-title { margin: 0 0 6px; font-size: 15.5px; font-weight: 600; color: var(--p-ink); }
    .modelpilot .eval-scen-desc { margin: 0 0 7px; font-size: 13.5px; line-height: 1.54; color: var(--mp-prose); }
    .modelpilot .eval-scen-obj { margin: 0; font-size: 13px; line-height: 1.48; color: var(--p-muted); }
    .modelpilot .eval-scen-obj strong { color: var(--p-ink); font-weight: 500; }

    /* Compact Evaluation Design Math Strip (2 × 2 × 3 = 12) */
    .modelpilot .eval-design-strip {
      margin-top: 16px;
      padding: 15px 22px 17px;
      border-radius: 13px;
      background: var(--p-stage);
      border: 1px solid var(--p-rule-soft);
    }
    .modelpilot .eval-design-kicker {
      font-family: var(--p-font-mono); font-size: 10px;
      letter-spacing: 0.12em; text-transform: uppercase;
      color: var(--p-muted); margin: 0 0 10px;
    }
    .modelpilot .eval-design-eq {
      display: grid;
      grid-template-columns: minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr);
      gap: 10px 14px;
      align-items: center;
      text-align: center;
    }
    @media (max-width: 680px) {
      .modelpilot .eval-design-eq { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
      .modelpilot .eval-design-op { display: none; }
    }
    .modelpilot .eval-design-num {
      font-size: clamp(24px, 2.4vw, 30px); font-weight: 500;
      letter-spacing: -0.03em; line-height: 1.05; color: var(--p-ink);
    }
    .modelpilot .eval-design-num.accent { color: var(--mp-accent); font-weight: 600; }
    .modelpilot .eval-design-lbl { margin-top: 4px; font-size: 12.5px; color: var(--mp-prose); }
    .modelpilot .eval-design-op {
      font-family: var(--p-font-mono); font-size: 15px; color: var(--p-lede);
    }

    /* Compact Independent Update Strip inside Architecture Stage */
    .modelpilot .arch-update-strip {
      margin-top: 12px; padding: 11px 13px; border-radius: 10px;
      background: rgba(var(--paper-rgb), 0.75); border: 1px dashed var(--p-rule);
      display: flex; align-items: center; gap: 11px;
      cursor: pointer; transition: border-color 160ms ease, background 160ms ease;
    }
    .modelpilot .arch-update-strip:hover, .modelpilot .arch-update-strip.is-active {
      border-color: var(--p-ink); background: var(--surface-solid);
    }
    .modelpilot .arch-update-icon {
      width: 28px; height: 28px; border-radius: 7px; flex-shrink: 0;
      display: inline-flex; align-items: center; justify-content: center;
      background: rgba(var(--ink-rgb), 0.06); color: var(--p-ink);
    }
    .modelpilot .arch-update-strip strong { display: block; font-size: 13px; color: var(--p-ink); }
    .modelpilot .arch-update-strip span { display: block; font-size: 12px; color: var(--p-muted); margin-top: 1px; }

    /* Row 3 Single 4/4 Callout Strip */
    .modelpilot .comp-callout-44 {
      margin-top: 14px; padding: 12px 15px; border-radius: 10px;
      background: rgba(var(--status-green-rgb), 0.08); border: 1px solid rgba(var(--status-green-rgb), 0.28);
      display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap;
    }
    .modelpilot .comp-callout-44 strong {
      font-family: var(--p-font-mono); font-size: 20px; font-weight: 600;
      color: var(--p-green-text); line-height: 1;
    }
    .modelpilot .comp-callout-44 span { font-size: 13.5px; color: var(--mp-prose); line-height: 1.45; }

    /* Independent Evaluation Rows (Text Left 42% · Visual Right 58%) */
    .modelpilot .eval-row {
      margin-top: 38px;
      padding-top: 38px;
      border-top: 1px solid var(--p-rule-soft);
      display: grid;
      grid-template-columns: minmax(0, 42fr) minmax(0, 58fr);
      gap: 40px;
      align-items: start;
    }
    @media (max-width: 960px) { .modelpilot .eval-row { grid-template-columns: 1fr; gap: 22px; } }
    .modelpilot .eval-row-kicker {
      font-family: var(--p-font-mono); font-size: 10.5px;
      letter-spacing: 0.1em; text-transform: uppercase;
      color: var(--mp-accent); margin: 0 0 8px;
    }
    .modelpilot .eval-row-title {
      margin: 0 0 14px; font-size: clamp(21px, 2.1vw, 26px);
      font-weight: 500; letter-spacing: -0.03em; line-height: 1.18; color: var(--p-ink);
    }
    .modelpilot .eval-note {
      margin-top: 14px; padding-top: 12px;
      border-top: 1px solid var(--p-rule-soft);
      font-size: 13.5px; line-height: 1.55; color: var(--p-muted);
    }

    /* Row 1: Latency Bar Chart with Exact 0/15/30/45/60 Axis Ticks */
    .modelpilot .dash-select {
      height: 34px; padding: 0 12px; border-radius: 99px;
      border: 1px solid var(--p-rule); background: var(--surface-solid); color: var(--p-ink);
      font-family: var(--p-font-mono); font-size: 11px; cursor: pointer;
    }
    .modelpilot .bar-chart-wrap { position: relative; }
    .modelpilot .bar-row {
      display: grid; grid-template-columns: 136px 1fr 62px; gap: 12px;
      align-items: center; padding: 10px 0;
    }
    @media (max-width: 560px) {
      .modelpilot .bar-row { grid-template-columns: 1fr 60px; gap: 4px 10px; }
      .modelpilot .bar-arm-lbl { grid-column: 1 / -1; }
    }
    .modelpilot .bar-arm-lbl { font-size: 14px; font-weight: 500; color: var(--p-muted); }
    .modelpilot .bar-arm-lbl.is-mp { color: var(--mp-accent); font-weight: 600; }
    .modelpilot .bar-track {
      position: relative; height: 30px; border-radius: 7px;
      background: rgba(var(--ink-rgb), 0.045); overflow: hidden;
    }
    .modelpilot .bar-gridline {
      position: absolute; top: 0; bottom: 0; width: 1px;
      background: rgba(var(--ink-rgb), 0.08); pointer-events: none;
    }
    .modelpilot .bar-fill {
      position: relative; z-index: 1; height: 100%; width: 0%;
      border-radius: 7px; transition: width 360ms cubic-bezier(.22,1,.36,1);
    }
    .modelpilot .bar-fill.is-mp { background: var(--mp-accent); }
    .modelpilot .bar-fill.is-picker { background: var(--mp-bar-picker); }
    .modelpilot .bar-fill.is-web { background: var(--mp-bar-web); }
    .modelpilot .bar-val {
      text-align: right; font-family: var(--p-font-mono); font-size: 13.5px;
      font-weight: 600; color: var(--p-ink);
    }
    .modelpilot .bar-axis-row {
      display: grid; grid-template-columns: 136px 1fr 62px; gap: 12px;
      margin-top: 4px;
    }
    @media (max-width: 560px) { .modelpilot .bar-axis-row { grid-template-columns: 1fr 60px; } .modelpilot .bar-axis-spacer { display: none; } }
    .modelpilot .bar-axis-ticks {
      position: relative; height: 18px;
      font-family: var(--p-font-mono); font-size: 10px; color: var(--p-muted);
    }
    .modelpilot .bar-tick {
      position: absolute; top: 0; transform: translateX(-50%); white-space: nowrap;
    }
    .modelpilot .bar-tick.t0   { left: 0%; transform: none; }
    .modelpilot .bar-tick.t15  { left: 25%; }
    .modelpilot .bar-tick.t30  { left: 50%; }
    .modelpilot .bar-tick.t45  { left: 75%; }
    .modelpilot .bar-tick.t60  { left: 100%; transform: translateX(-100%); }

    .modelpilot .delta-pair {
      margin-top: 16px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px;
    }
    @media (max-width: 540px) { .modelpilot .delta-pair { grid-template-columns: 1fr; } }
    .modelpilot .delta-tile {
      padding: 13px 15px; border-radius: 10px;
      background: var(--surface-solid); border: 1px solid var(--p-rule-soft);
    }
    .modelpilot .delta-tile.primary {
      border-color: var(--mp-accent-border); background: rgba(var(--mp-accent-rgb), 0.045);
    }
    .modelpilot .delta-num {
      font-size: 26px; font-weight: 600; letter-spacing: -0.035em; line-height: 1; color: var(--p-ink);
    }
    .modelpilot .delta-tile.primary .delta-num { color: var(--mp-accent); }
    .modelpilot .delta-lbl { margin-top: 5px; font-size: 12.8px; line-height: 1.4; color: var(--mp-prose); }

    /* Row 2: Converging Agreement Visual + Compact Quality Bars */
    .modelpilot .conv-path {
      stroke-dasharray: 220; stroke-dashoffset: 0;
      transition: stroke-dashoffset 420ms cubic-bezier(.22,1,.36,1);
    }
    .modelpilot .conv-anim .conv-path { stroke-dashoffset: 220; }

    .modelpilot .qual-subpanel {
      margin-top: 16px; padding-top: 14px;
      border-top: 1px solid var(--p-rule-soft);
    }
    .modelpilot .qual-subhead {
      display: flex; align-items: baseline; justify-content: space-between;
      flex-wrap: wrap; gap: 6px; margin-bottom: 10px;
    }
    .modelpilot .qual-subhead strong { font-size: 13.5px; color: var(--p-ink); }
    .modelpilot .qual-subhead span { font-size: 12px; color: var(--p-muted); }
    .modelpilot .qual-grid {
      display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px;
    }
    @media (max-width: 580px) { .modelpilot .qual-grid { grid-template-columns: 1fr; } }
    .modelpilot .qual-card {
      padding: 12px 14px; border-radius: 10px;
      background: var(--surface-solid); border: 1px solid var(--p-rule-soft);
    }
    .modelpilot .qual-title { font-size: 13px; font-weight: 600; color: var(--p-ink); margin-bottom: 8px; }
    .modelpilot .qual-bar-row {
      display: grid; grid-template-columns: 78px 1fr 36px; gap: 8px;
      align-items: center; margin-bottom: 5px; font-size: 12px;
    }
    .modelpilot .qual-bar-row:last-child { margin-bottom: 0; }
    .modelpilot .qual-track { height: 10px; border-radius: 4px; background: rgba(var(--ink-rgb), 0.055); overflow: hidden; }
    .modelpilot .qual-fill-mp { height: 100%; background: var(--mp-accent); border-radius: 4px; }
    .modelpilot .qual-fill-web { height: 100%; background: var(--mp-bar-web); border-radius: 4px; }

    /* Row 3: Approachable Compliance Matrix (Spelled-Out Labels + Interactive Inspector) */
    .modelpilot .comp-table-wrap { width: 100%; max-width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch; }
    .modelpilot .comp-table { width: 100%; border-collapse: collapse; min-width: 440px; }
    .modelpilot .comp-table th {
      font-family: var(--p-font-mono); font-size: 10px; letter-spacing: 0.06em;
      text-transform: uppercase; color: var(--p-muted); font-weight: 500;
      padding: 6px 5px 10px; text-align: center; border-bottom: 1px solid var(--p-rule);
    }
    .modelpilot .comp-table th:first-child { text-align: left; }
    .modelpilot .comp-table td {
      padding: 10px 5px; border-bottom: 1px solid var(--p-rule-soft); text-align: center;
    }
    .modelpilot .comp-table td:first-child {
      text-align: left; font-size: 13.5px; font-weight: 500; color: var(--p-ink);
      white-space: nowrap; padding-right: 10px;
    }
    .modelpilot .comp-table tr:last-child td { border-bottom: none; }

    .modelpilot .status-btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 4px;
      padding: 4px 8px; border-radius: 6px; border: 1px solid transparent;
      font-family: var(--p-font-mono); font-size: 10px; font-weight: 500;
      cursor: pointer; white-space: nowrap; transition: transform 140ms ease, border-color 140ms ease;
    }
    .modelpilot .status-btn:hover, .modelpilot .status-btn.is-selected { transform: translateY(-1px); border-color: currentColor; }
    .modelpilot .comp-count-box {
      padding: 10px 12px; border-radius: 9px;
      background: var(--surface-solid); border: 1px solid var(--p-rule-soft);
      font-size: 12.5px; color: var(--mp-prose);
    }
    .modelpilot .comp-count-box strong { display: block; font-size: 13px; color: var(--p-ink); margin-bottom: 2px; }

    .modelpilot .comp-inspector {
      margin-top: 12px; padding: 11px 14px; border-radius: 9px;
      background: rgba(var(--ink-rgb), 0.035); border: 1px solid var(--p-rule-soft);
      font-size: 13px; line-height: 1.5; color: var(--mp-prose);
    }
    .modelpilot .comp-inspector strong { color: var(--p-ink); }

    /* Limitations + Deep Dive CTA */
    .modelpilot .limits-box {
      margin-top: 34px; padding: 16px 20px;
      border-left: 2.5px solid var(--p-ink);
      background: rgba(255, 255, 255, 0.52);
      font-size: 14px; line-height: 1.62; color: var(--mp-prose); max-width: 74ch;
    }
    .modelpilot .deep-dive-cta {
      margin-top: 18px; display: inline-flex; align-items: center; gap: 8px;
      padding: 0 0 3px; border: none; border-bottom: 1.5px solid var(--mp-accent);
      background: none; color: var(--mp-accent);
      font-family: var(--p-font-sans); font-size: 15.5px; font-weight: 500;
      cursor: pointer; transition: gap 180ms ease, opacity 180ms ease;
    }
    .modelpilot .deep-dive-cta:hover { gap: 11px; opacity: 0.85; }

    /* ── §06 PRODUCT VALIDATION (COMPACT & PLAIN-LANGUAGE) ──────────────── */
    .modelpilot .improve-grid {
      margin-top: 24px;
      display: grid; grid-template-columns: repeat(3, minmax(0, 1fr));
      border-top: 1px solid var(--p-rule); border-bottom: 1px solid var(--p-rule-soft);
    }
    @media (max-width: 820px) { .modelpilot .improve-grid { grid-template-columns: 1fr; } }
    .modelpilot .improve-cell { padding: 20px 24px 20px 0; }
    .modelpilot .improve-cell + .improve-cell { padding-left: 24px; border-left: 1px solid var(--p-rule-soft); }
    @media (max-width: 820px) {
      .modelpilot .improve-cell + .improve-cell {
        padding-left: 0; border-left: none; border-top: 1px solid var(--p-rule-soft);
      }
    }
    .modelpilot .improve-title { margin: 0 0 6px; font-size: 15.5px; font-weight: 600; color: var(--p-ink); }
    .modelpilot .improve-desc { margin: 0; font-size: 14px; line-height: 1.58; color: var(--mp-prose); }

    .modelpilot .val-kpis-3 {
      margin-top: 26px;
      display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px;
    }
    @media (max-width: 720px) { .modelpilot .val-kpis-3 { grid-template-columns: 1fr; } }
    .modelpilot .val-card {
      padding: 18px 20px; border-radius: 12px;
      background: rgba(255, 255, 255, 0.68); border: 1px solid var(--p-rule-soft);
    }
    .modelpilot .val-num {
      font-size: 30px; font-weight: 500; letter-spacing: -0.04em; line-height: 1; color: var(--p-ink);
    }
    .modelpilot .val-lbl { margin-top: 7px; font-size: 14px; font-weight: 500; color: var(--p-ink); }
    .modelpilot .val-sub { margin-top: 4px; font-size: 12.5px; line-height: 1.45; color: var(--p-muted); }

    /* ── EVALUATION DEEP DIVE (COLLAPSED BY DEFAULT) ────────────────────── */
    .modelpilot .deep-dive-wrap {
      min-width: 0; max-width: 100%;
      border-top: 1px solid var(--p-rule); border-bottom: 1px solid var(--p-rule);
      scroll-margin-top: 90px;
    }
    .modelpilot .deep-dive-trigger {
      width: 100%; display: flex; align-items: center; justify-content: space-between;
      gap: 20px; padding: 24px 0; background: none; border: none;
      text-align: left; cursor: pointer; color: var(--p-ink);
    }
    .modelpilot .dd-title { margin: 0; font-size: 22px; font-weight: 500; letter-spacing: -0.025em; }
    .modelpilot .dd-sub { margin: 4px 0 0; font-size: 14px; color: var(--p-muted); }
    .modelpilot .dd-toggle-pill {
      display: inline-flex; align-items: center; gap: 7px;
      height: 36px; padding: 0 15px; border-radius: 99px;
      border: 1px solid var(--p-rule); background: rgba(255, 255, 255, 0.72);
      font-family: var(--p-font-mono); font-size: 11px; color: var(--p-ink); flex-shrink: 0;
    }
    .modelpilot .dd-toggle-pill .chev { transition: transform 240ms ease; display: inline-block; }
    .modelpilot .deep-dive-trigger[aria-expanded="true"] .chev { transform: rotate(180deg); }
    .modelpilot .deep-dive-body { padding: 6px 0 36px; border-top: 1px solid var(--p-rule-soft); }
    .modelpilot .deep-dive-body[hidden] { display: none; }
    .modelpilot .dd-subsec { padding: 26px 0; border-bottom: 1px solid var(--p-rule-soft); }
    .modelpilot .dd-subsec:last-child { border-bottom: none; padding-bottom: 0; }
    .modelpilot .dd-h3 { margin: 0 0 10px; font-size: 17.5px; font-weight: 500; color: var(--p-ink); }

    .modelpilot .table-scroll { width: 100%; max-width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch; margin-top: 12px; border-top: 1px solid var(--p-rule); }
    .modelpilot .ed-table { width: 100%; border-collapse: collapse; font-size: 13px; min-width: 520px; }
    .modelpilot .ed-table th {
      text-align: left; padding: 10px 10px 10px 0;
      font-family: var(--p-font-mono); font-size: 10px; letter-spacing: 0.08em;
      text-transform: uppercase; color: var(--p-muted); border-bottom: 1px solid var(--p-rule);
      white-space: nowrap;
    }
    .modelpilot .ed-table th.num, .modelpilot .ed-table td.num { text-align: right; font-family: var(--p-font-mono); }
    .modelpilot .ed-table td {
      padding: 10px 10px 10px 0; border-bottom: 1px solid var(--p-rule-soft);
      color: var(--mp-prose); vertical-align: top; line-height: 1.5;
    }
    .modelpilot .ed-table tr:last-child td { border-bottom: none; }
    .modelpilot .ed-table td strong { color: var(--p-ink); font-weight: 500; }

    .modelpilot .scenario-cols {
      display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; margin-top: 12px;
    }
    @media (max-width: 780px) { .modelpilot .scenario-cols { grid-template-columns: 1fr; } }
    .modelpilot .scenario-card {
      padding: 16px 18px; border-radius: 12px;
      background: rgba(255, 255, 255, 0.68); border: 1px solid var(--p-rule-soft);
    }
    .modelpilot .scenario-card h4 { margin: 0 0 8px; font-size: 14.5px; font-weight: 600; color: var(--p-ink); }
    .modelpilot .scenario-card p { margin: 0 0 9px; font-size: 13.5px; line-height: 1.58; color: var(--mp-prose); }
    .modelpilot .scenario-card p:last-child { margin-bottom: 0; color: var(--p-muted); }

    .modelpilot .outcome-strip { margin-top: 14px; display: flex; gap: 4px; height: 10px; }
    .modelpilot .seg-override { flex: 5; background: var(--mp-override); border-radius: 3px; }
    .modelpilot .seg-win      { flex: 1; background: var(--mp-accent); border-radius: 3px; }
    .modelpilot .seg-loss     { flex: 1; background: var(--lede); border-radius: 3px; }
    .modelpilot .seg-unres    { flex: 1; background: var(--rule); border-radius: 3px; }
    .modelpilot .outcome-legend {
      margin-top: 8px; display: flex; flex-wrap: wrap; gap: 8px 18px;
      font-family: var(--p-font-mono); font-size: 10.5px; color: var(--p-muted);
    }
    .modelpilot .outcome-legend span { display: inline-flex; align-items: center; gap: 6px; }
    .modelpilot .leg-dot { width: 8px; height: 8px; border-radius: 2px; display: inline-block; }

    /* Footer */
    .modelpilot .case-footer {
      padding-top: 32px; display: flex; align-items: center;
      justify-content: space-between; flex-wrap: wrap; gap: 14px;
    }


    .modelpilot .sr-only {
      position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
      overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0;
    }

    /* ── Additions for the React port (replace the prototype's inline styles) ── */
    .modelpilot .viz-hint { font-size: 11.5px; color: var(--p-muted); }
    .modelpilot .in-action-head {
      display: flex; align-items: baseline; justify-content: space-between;
      flex-wrap: wrap; gap: 8px 16px;
    }
    .modelpilot .term-pair-arrow { color: var(--term-accent); }
    .modelpilot .arch-callout {
      margin: 20px 0 0; padding: 14px 16px; max-width: 56ch;
      border-left: 2.5px solid var(--mp-accent); border-radius: 0 10px 10px 0;
      background: rgba(255, 255, 255, 0.55);
    }
    .modelpilot .arch-callout-title {
      margin: 0 0 6px; font-size: 15.5px; font-weight: 600; color: var(--p-ink); letter-spacing: -0.015em;
    }
    .modelpilot .arch-callout .ed-prose { margin: 0; font-size: 14.5px; line-height: 1.6; }
    .modelpilot .qual-arm { color: var(--p-muted); }
    .modelpilot .qual-arm.is-mp { color: var(--mp-accent); font-weight: 600; }
    .modelpilot .qual-score { text-align: right; font-family: var(--p-font-mono); }
    .modelpilot .qual-score.is-mp { font-weight: 600; }
    .modelpilot .comp-table tbody th.comp-approach {
      text-align: left; font-family: var(--p-font-sans); font-size: 13.5px; font-weight: 500;
      letter-spacing: normal; text-transform: none; color: var(--p-ink);
      white-space: nowrap; padding: 10px 10px 10px 5px; border-bottom: 1px solid var(--p-rule-soft);
    }
    .modelpilot .comp-table tbody th.comp-approach.is-mp { color: var(--mp-accent); font-weight: 600; }
    .modelpilot .comp-table tr:last-child th.comp-approach { border-bottom: none; }
    .modelpilot .val-num.accent { color: var(--mp-accent); }
    .modelpilot .leg-dot.is-override { background: var(--mp-override); }
    .modelpilot .leg-dot.is-win { background: var(--mp-accent); }
    .modelpilot .leg-dot.is-loss { background: var(--lede); }
    .modelpilot .leg-dot.is-unres { background: var(--rule); }
    .modelpilot .ed-table tr.dd-mean-row { background: rgba(var(--mp-accent-rgb), 0.05); }
    .modelpilot .case-footer-actions { display: flex; gap: 10px; flex-wrap: wrap; }

    @media (prefers-reduced-motion: reduce) {
      .modelpilot *, .modelpilot *::before, .modelpilot *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
      }
      .modelpilot .reveal, .modelpilot .hc-msg, .modelpilot .curve-band, .modelpilot .cx-node { opacity: 1 !important; transform: none !important; }
      .modelpilot .curve-path { stroke-dashoffset: 0 !important; }
    }
`;
