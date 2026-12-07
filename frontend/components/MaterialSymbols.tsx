/**
 * Material Symbols stylesheet, loaded only by routes that still render
 * `.material-symbols-outlined` icons (the hidden internal pages, plus public
 * pages awaiting their Warm Paper rewrite). The redesigned public chrome uses
 * inline SVG instead, so the font is no longer requested site-wide.
 */
export default function MaterialSymbols() {
  return (
    // eslint-disable-next-line @next/next/no-page-custom-font
    <link
      rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
    />
  )
}
