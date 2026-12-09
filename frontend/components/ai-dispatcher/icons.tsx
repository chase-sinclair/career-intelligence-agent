import type { AdIcon } from '@/lib/ai-dispatcher-data'

/**
 * Inline SVG marks from the prototype's ICONS map. The X, Telegram, n8n, Claude, Gemini,
 * Grok, Docker, Supabase and GitHub glyphs are third-party marks drawn in currentColor.
 * Static, trusted strings, so they render through innerHTML exactly as in the prototype.
 */
export const ICONS: Record<AdIcon, string> = {
  x: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
  n8n: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="4.5" cy="12" r="2.25"/><circle cx="12" cy="12" r="2.25"/><circle cx="19.5" cy="7" r="2.25"/><circle cx="19.5" cy="17" r="2.25"/><path d="M6.75 12h3"/><path d="M14.25 11.2 17.4 8.2"/><path d="M14.25 12.8 17.4 15.8"/></svg>`,
  claude: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><line x1="12" y1="3" x2="12" y2="21"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="5.6" y1="5.6" x2="18.4" y2="18.4"/><line x1="18.4" y1="5.6" x2="5.6" y2="18.4"/></svg>`,
  gemini: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.25c.78 4.92 4.83 8.97 9.75 9.75-4.92.78-8.97 4.83-9.75 9.75-.78-4.92-4.83-8.97-9.75-9.75 4.92-.78 8.97-4.83 9.75-9.75Z"/></svg>`,
  grok: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16.5 7.5A7 7 0 1 0 19 12.8"/><path d="M9.5 14.5 19.5 4.5"/></svg>`,
  supabase: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.54 21.24c-.56.71-1.7.32-1.72-.59l-.2-8.21h7.39c1.34 0 2.09 1.54 1.26 2.59l-6.73 6.21Z"/><path d="M10.46 2.76c.56-.71 1.7-.32 1.72.59l.14 8.21H4.99c-1.34 0-2.09-1.54-1.26-2.59l6.73-6.21Z" opacity="0.65"/></svg>`,
  telegram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 4.5 2.75 11.45c-.62.24-.6 1.12.03 1.33l4.64 1.54 1.74 5.22c.2.61.96.76 1.37.27l2.58-3.03 4.82 3.55c.54.4 1.31.11 1.47-.54L21.96 5.5c.14-.65-.49-1.2-.96-1Z"/><path d="m7.42 14.32 10.2-7.1"/></svg>`,
  docker: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="10" width="3" height="2.6"/><rect x="7.8" y="10" width="3" height="2.6"/><rect x="11.6" y="10" width="3" height="2.6"/><rect x="7.8" y="6.8" width="3" height="2.6"/><rect x="11.6" y="6.8" width="3" height="2.6"/><path d="M2.5 13.8h15.2c1.4 0 2.5-.5 3.3-1.6.5.9.5 2-.1 3-1.2 2-3.5 3.3-6.9 3.3H8.2c-3.3 0-5.7-1.9-5.7-4.7Z"/></svg>`,
  github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2.25a9.75 9.75 0 0 0-3.08 19c.49.09.67-.21.67-.47v-1.66c-2.72.59-3.29-1.31-3.29-1.31-.45-1.13-1.09-1.43-1.09-1.43-.89-.61.07-.6.07-.6.98.07 1.5 1.01 1.5 1.01.87 1.5 2.29 1.07 2.85.82.09-.63.34-1.07.62-1.31-2.17-.25-4.46-1.09-4.46-4.84 0-1.07.38-1.94 1.01-2.63-.1-.25-.44-1.24.1-2.59 0 0 .82-.26 2.68 1a9.35 9.35 0 0 1 4.88 0c1.86-1.26 2.68-1 2.68-1 .54 1.35.2 2.34.1 2.59.63.69 1.01 1.56 1.01 2.63 0 3.76-2.29 4.59-4.47 4.83.35.3.66.9.66 1.81v2.68c0 .26.18.57.68.47A9.75 9.75 0 0 0 12 2.25Z"/></svg>`,
  web: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8"/><path d="M12 3a13.5 13.5 0 0 1 0 18 13.5 13.5 0 0 1 0-18Z"/></svg>`,
  arrowUpRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>`,
  arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>`,
  chevronDown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`,
}

/** `<span class={className}>` wrapping one icon, matching the prototype's renderIcon(). */
export function Icon({ name, className = 'icon' }: { name: AdIcon; className?: string }) {
  return <span className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS[name] }} />
}

/** The small check mark the prototype's hiwCheck() draws. */
export function Check() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m3.5 8.5 3 3 6-7" />
    </svg>
  )
}
