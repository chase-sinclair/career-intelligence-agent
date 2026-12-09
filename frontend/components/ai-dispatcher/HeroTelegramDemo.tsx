'use client'

import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '@/components/profile/hooks'
import { HD_KEYS, HERO_SCENES, type HeroStep } from '@/lib/ai-dispatcher-data'
import { Icon } from './icons'

function esc(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function botHtml(step: Extract<HeroStep, { t: 'bot' }>) {
  const lines = step.lines.map((l) => `<span class="hd-line">${esc(l)}</span>`).join('')
  const badge = step.badge ? `<span class="hd-badge">${esc(step.badge)}</span>` : ''
  const meter = step.meter ? `<span class="hd-meter"><span style="width:${Math.round(step.meter * 100)}%"></span></span>` : ''
  const preview = step.preview
    ? `<span class="hd-preview">${step.preview
        .map((p, i) => `<span class="${i === 0 ? 'hd-preview-cap' : ''}">${esc(p)}</span>`)
        .join('')}</span>`
    : ''
  const keys = step.keys
    ? `<span class="hd-keys">${HD_KEYS.map(
        (k) => `<span class="hd-key ${k.startsWith('✅') ? 'hd-key-go' : ''}" data-key="${esc(k)}">${esc(k)}</span>`,
      ).join('')}</span>`
    : ''
  return `<div class="hd-msg hd-bot"><strong class="hd-line">${esc(step.title)}</strong>${badge}${lines}${meter}${preview}${keys}</div>`
}

interface Engine {
  play: (from: number) => void
  toggle: () => void
  scene: () => number
}

const N = HERO_SCENES.length

/**
 * The hero's illustrative Telegram conversation: seven scenes in a fixed-height chat.
 *
 * Ported from the prototype's mountHeroDemo(), with the rules from the final review:
 * 1. A jump (segment, prev, next, replay) rebuilds the chat instantly up to the chosen scene.
 *    Paused stays paused, showing that scene in full.
 * 2. Reduced motion starts paused on scene 5 (Revise), fully rendered; playing advances
 *    without typing or fades.
 * 3. Every run carries an id. A new jump bumps it, so the old run's waits throw and its
 *    timers never interleave with the new one. Unmount bumps it too and clears the timers.
 *
 * The chat log is written imperatively (React renders it empty and never touches it), the
 * same way the prototype appends messages; the controls are React state.
 */
export default function HeroTelegramDemo() {
  const boxRef = useRef<HTMLDivElement>(null)
  const chatRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLSpanElement>(null)
  const phRef = useRef<HTMLSpanElement>(null)
  const engine = useRef<Engine | null>(null)
  const [scene, setScene] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const box = boxRef.current
    const chat = chatRef.current
    const input = inputRef.current
    const ph = phRef.current
    if (!box || !chat || !input || !ph) return

    const reduced = prefersReducedMotion()
    const animate = !reduced && typeof Element.prototype.animate === 'function'
    const timers = new Set<number>()
    let current = 0
    let run = 0
    let isPaused = reduced
    let visible = true
    let alive = true

    const sleep = (ms: number) =>
      new Promise<void>((resolve) => {
        const t = window.setTimeout(() => { timers.delete(t); resolve() }, ms)
        timers.add(t)
      })
    const cancelled = (id: number) => id !== run || !alive
    async function wait(ms: number, id: number) {
      let left = ms
      while (left > 0) {
        if (cancelled(id)) throw new Error('cancel')
        if (!isPaused && visible && !document.hidden) left -= 50
        await sleep(50)
      }
      if (cancelled(id)) throw new Error('cancel')
    }

    function fadeIn(el: Element, delay = 0) {
      if (animate)
        el.animate([{ opacity: 0, transform: 'translateY(5px)' }, { opacity: 1, transform: 'none' }], {
          duration: 300, delay, easing: 'ease-out', fill: 'backwards',
        })
    }

    function add(html: string) {
      chat!.insertAdjacentHTML('beforeend', html)
      while (chat!.children.length > 8) chat!.firstElementChild?.remove()
      return chat!.lastElementChild as HTMLElement
    }

    let typed = ''
    function setInput(text = '', mode = '') {
      typed = text
      input!.textContent = text.length > 40 ? `…${text.slice(-39)}` : text
      input!.className = `hd-input-text ${mode}`
      ph!.hidden = !!text
    }

    function paint() {
      setScene(current)
      setPaused(isPaused)
    }

    function latestKeys() {
      const all = chat!.querySelectorAll('.hd-keys:not(.is-stale)')
      return all[all.length - 1]
    }

    async function doStep(step: HeroStep, id: number, instant: boolean) {
      if (step.t === 'cmd' || step.t === 'feedback') {
        const mode = step.t === 'feedback' ? 'is-feedback' : ''
        if (!instant) {
          const speed = step.t === 'feedback' ? 22 : 45
          for (const ch of step.text) {
            setInput(typed + ch, mode)
            await wait(speed, id)
          }
          await wait(220, id)
        }
        setInput()
        const el = add(
          step.t === 'cmd'
            ? `<div class="hd-msg hd-me">${esc(step.text)}</div>`
            : `<div class="hd-msg hd-feedback"><span class="hd-feedback-tag">Editor feedback</span>${esc(step.text)}</div>`,
        )
        if (!instant) fadeIn(el)
        return
      }
      if (step.t === 'tap') {
        const keys = latestKeys()
        const key = keys && Array.from(keys.children).find((k) => (k as HTMLElement).dataset.key === step.key)
        if (key && !instant) {
          key.classList.add('is-pressed')
          await wait(420, id)
          key.classList.remove('is-pressed')
        }
        if (key) key.classList.add('is-chosen')
        const el = add(`<div class="hd-tap">Tapped <strong>${esc(step.key)}</strong></div>`)
        if (!instant) fadeIn(el)
        return
      }
      if (!instant) {
        await wait(180, id)
        const typing = add('<div class="hd-msg hd-bot hd-typing"><span></span><span></span><span></span></div>')
        await wait(620, id)
        typing.remove()
      }
      if (step.keys) chat!.querySelectorAll('.hd-keys').forEach((k) => k.classList.add('is-stale'))
      const el = add(botHtml(step))
      if (!instant) Array.from(el.children).forEach((c, n) => fadeIn(c, n * 110))
      if (!instant) await wait(step.hold || 700 + el.children.length * 230, id)
    }

    // Paused: the selected scene renders at once and waits. Playing: scenes run in order
    // and loop. Reduced motion: same controls, but every scene renders without typing or fades.
    async function play(from: number) {
      const id = ++run
      current = from
      chat!.innerHTML = ''
      setInput()
      try {
        for (let s = 0; s < from; s++) for (const step of HERO_SCENES[s].steps) await doStep(step, id, true)
        paint()
        for (;;) {
          const instant = isPaused || reduced
          for (const step of HERO_SCENES[current].steps) await doStep(step, id, instant)
          while (isPaused) {
            if (cancelled(id)) return
            await sleep(100)
          }
          await wait(reduced ? 3200 : 900, id)
          if (current === N - 1) {
            await wait(reduced ? 0 : 1400, id)
            current = 0
            chat!.innerHTML = ''
          } else {
            current += 1
          }
          paint()
        }
      } catch {
        /* cancelled by a newer run or by unmount */
      }
    }

    engine.current = {
      play: (from) => { void play(from) },
      toggle: () => { isPaused = !isPaused; paint() },
      scene: () => current,
    }

    const io = new IntersectionObserver((entries) => { visible = entries[0].isIntersecting })
    io.observe(box)

    void play(reduced ? 4 : 0)

    return () => {
      alive = false
      run += 1
      io.disconnect()
      timers.forEach(clearTimeout)
      timers.clear()
      engine.current = null
    }
  }, [])

  const go = (n: number) => engine.current?.play(((n % N) + N) % N)
  const at = () => engine.current?.scene() ?? scene

  return (
    <div className="hd" ref={boxRef}>
      <div className="hd-head">
        <Icon name="telegram" className="hiw-chip-icon" />
        <span className="hd-head-name">
          Dispatcher Editorial Bot<span className="hd-head-sub">Private Telegram bot</span>
        </span>
        <span className="hd-head-tag"><span className="hd-tag-tg">Telegram · </span>Illustrative output</span>
      </div>
      <p className="sr-only">
        An animated example conversation: checking status, running research, drafting with Claude Opus,
        reviewing sources, requesting a revision from Claude Sonnet, approving a dry run and checking API spend.
      </p>
      <div className="hd-chat" ref={chatRef} aria-hidden="true" />
      <div className="hd-input" aria-hidden="true">
        <span className="hd-input-text" ref={inputRef} />
        <span className="hd-caret" />
        <span className="hd-placeholder" ref={phRef}>Message</span>
        <span className="hd-send"><Icon name="arrowRight" className="hiw-chip-icon" /></span>
      </div>
      <div className="hd-foot">
        <div className="hd-segs">
          {HERO_SCENES.map((s, i) => (
            <button
              key={s.label}
              type="button"
              className={`hd-seg${i < scene ? ' is-done' : ''}${i === scene ? ' is-on' : ''}`}
              aria-label={`Scene ${i + 1}: ${s.label}`}
              aria-current={i === scene ? 'step' : undefined}
              onClick={() => go(i)}
            >
              <span />
            </button>
          ))}
        </div>
        <span className="hd-scene-label">{`${scene + 1}/${N} · ${HERO_SCENES[scene].label}`}</span>
        <div className="hd-ctrls">
          <button type="button" className="hd-ctrl" aria-label="Previous scene" onClick={() => go(at() - 1)}>‹</button>
          <button
            type="button"
            className="hd-ctrl"
            aria-label={paused ? 'Play' : 'Pause'}
            onClick={() => engine.current?.toggle()}
          >
            {paused ? '▶' : '❚❚'}
          </button>
          <button type="button" className="hd-ctrl" aria-label="Next scene" onClick={() => go(at() + 1)}>›</button>
          <button type="button" className="hd-ctrl" aria-label="Replay from the start" onClick={() => go(0)}>↺</button>
        </div>
      </div>
    </div>
  )
}
