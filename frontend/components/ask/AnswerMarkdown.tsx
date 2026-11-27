import { Fragment, type ReactNode } from 'react'

/**
 * Light Markdown for live answers: paragraphs, bullet and numbered lists,
 * **bold**, `code`, and [n] citation pills. Built as React elements, never
 * innerHTML, so model output cannot inject markup.
 *
 * The generation prompt ends every answer with a "Sources: [1], [2]" line.
 * That line is dropped here because the Evals drawer lists the same sources;
 * the inline [n] markers stay in the text and become clickable.
 */

type Block =
  | { kind: 'p'; text: string }
  | { kind: 'ul' | 'ol'; items: string[] }
  | { kind: 'h'; text: string }

const SOURCES_LINE = /^\s*\**sources?\**\s*:.*$/i
const BULLET = /^\s*[-*•]\s+(.*)$/
const ORDERED = /^\s*\d+[.)]\s+(.*)$/
const HEADING = /^\s*#{1,6}\s+(.*)$/

/** The answer body with the trailing Sources line removed. */
export function answerBody(raw: string): string {
  const lines = raw.replace(/\r\n/g, '\n').split('\n')
  while (lines.length && !lines[lines.length - 1].trim()) lines.pop()
  if (lines.length && SOURCES_LINE.test(lines[lines.length - 1])) lines.pop()
  return lines.join('\n').trimEnd()
}

function parseBlocks(md: string): Block[] {
  const blocks: Block[] = []
  let para: string[] = []
  const flush = () => {
    if (para.length) blocks.push({ kind: 'p', text: para.join(' ') })
    para = []
  }
  for (const raw of md.split('\n')) {
    const line = raw.trim()
    if (!line) { flush(); continue }
    const b = BULLET.exec(line)
    const o = b ? null : ORDERED.exec(line)
    const h = b || o ? null : HEADING.exec(line)
    if (b || o) {
      flush()
      const kind = b ? 'ul' : 'ol'
      const last = blocks[blocks.length - 1]
      const item = (b ?? o)![1]
      if (last && last.kind === kind) last.items.push(item)
      else blocks.push({ kind, items: [item] })
    } else if (h) {
      flush()
      blocks.push({ kind: 'h', text: h[1] })
    } else {
      para.push(line)
    }
  }
  flush()
  return blocks
}

const INLINE = /\*\*(.+?)\*\*|`([^`]+)`|\[(\d+(?:\s*,\s*\d+)*)\]/g

function inline(
  text: string,
  onCite: ((n: number) => void) | undefined,
  allowBold = true,
): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  let key = 0
  INLINE.lastIndex = 0
  for (let m = INLINE.exec(text); m; m = INLINE.exec(text)) {
    if (m.index > last) out.push(text.slice(last, m.index))
    if (m[1] !== undefined) {
      out.push(
        allowBold
          ? <strong key={key++}>{inline(m[1], onCite, false)}</strong>
          : m[0],
      )
    } else if (m[2] !== undefined) {
      out.push(<code key={key++}>{m[2]}</code>)
    } else {
      const nums = m[3].split(',').map(s => parseInt(s.trim(), 10))
      out.push(
        <Fragment key={key++}>
          {nums.map(n =>
            onCite ? (
              <button
                key={n}
                type="button"
                className="cite-badge"
                onClick={() => onCite(n)}
                aria-label={`Show source ${n}`}
              >
                [{n}]
              </button>
            ) : (
              <span key={n} className="cite-badge">[{n}]</span>
            ),
          )}
        </Fragment>,
      )
    }
    last = m.index + m[0].length
    // Bold inside the nested pass is printed raw, so restart the shared regex
    // from where this match ended.
    INLINE.lastIndex = last
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

export default function AnswerMarkdown({
  text,
  onCite,
}: {
  /** Answer body, already passed through answerBody(). */
  text: string
  /** Makes [n] badges clickable. Omit while the answer is still typing. */
  onCite?: (n: number) => void
}) {
  // While typing, an unclosed ** would flash raw asterisks; hold it back.
  const safe = (text.match(/\*\*/g)?.length ?? 0) % 2 ? text.replace(/\*\*(?![\s\S]*\*\*)/, '') : text
  return (
    <>
      {parseBlocks(safe).map((b, i) => {
        if (b.kind === 'p') return <p key={i}>{inline(b.text, onCite)}</p>
        if (b.kind === 'h') return <p key={i}><strong>{inline(b.text, onCite, false)}</strong></p>
        const List = b.kind
        return (
          <List key={i}>
            {b.items.map((item, j) => <li key={j}>{inline(item, onCite)}</li>)}
          </List>
        )
      })}
    </>
  )
}

/** Plain text for the clipboard: no Markdown syntax, no [n] markers. */
export function answerPlainText(raw: string): string {
  return answerBody(raw)
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s*\[\d+(?:\s*,\s*\d+)*\]/g, '')
    .replace(/^\s*[-*•]\s+/gm, '• ')
    .replace(/^\s*#{1,6}\s+/gm, '')
}
