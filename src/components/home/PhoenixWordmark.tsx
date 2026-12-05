import { Fragment, useEffect, useRef } from 'react'

const LETTERS = ['P', 'H', 'O', 'E', 'N', 'I', 'X'] as const

/**
 * The PHOENIX wordmark. Letters respond to the pointer by changing the variable
 * font's width and weight axes — the closer the pointer, the wider and heavier.
 * The "O" is an ember: a red disc with a slowly turning orbit.
 *
 * Performance: no React re-renders on pointer move. Values are written to CSS
 * custom properties inside requestAnimationFrame. Disabled for coarse pointers
 * and reduced motion (the static wordmark is shown instead).
 */
export function PhoenixWordmark() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return

    const letters = Array.from(root.querySelectorAll<HTMLElement>('[data-letter]'))
    const hero = root.closest('section') ?? root
    let frame = 0
    let px = -1

    const update = () => {
      frame = 0
      for (const el of letters) {
        const r = el.getBoundingClientRect()
        const d = px < 0 ? 1 : Math.min(1, Math.abs(px - (r.left + r.width / 2)) / (window.innerWidth * 0.32))
        const t = 1 - d * d // ease
        // Width is redistributed, not just added: near letters widen, far ones condense,
        // so the word keeps roughly the same total width and never overflows.
        el.style.setProperty('--w', String(70 + t * 50)) // 70 → 120
        el.style.setProperty('--g', String(760 + t * 140)) // 760 → 900
      }
    }
    const onMove = (e: PointerEvent) => {
      px = e.clientX
      hero.style.setProperty('--mx', `${e.clientX}px`)
      hero.style.setProperty('--my', `${e.clientY - hero.getBoundingClientRect().top}px`)
      if (!frame) frame = requestAnimationFrame(update)
    }
    const onLeave = () => {
      px = -1
      for (const el of letters) {
        el.style.removeProperty('--w')
        el.style.removeProperty('--g')
      }
    }
    hero.addEventListener('pointermove', onMove)
    hero.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      hero.removeEventListener('pointermove', onMove)
      hero.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div ref={ref} className="wordmark" aria-hidden="true">
      {LETTERS.map((l, i) =>
        l === 'O' ? (
          <Fragment key={i}>
            <span className="wordmark-ember" style={{ ['--i' as string]: i }}>
              <span className="ember-core" />
              <svg viewBox="0 0 100 100" className="ember-orbit">
                <circle cx="50" cy="50" r="47" fill="none" strokeDasharray="2 5" />
              </svg>
            </span>
            {/* On phones the word breaks here into two stacked lines. */}
            <span className="wordmark-break" />
          </Fragment>
        ) : (
          <span key={i} data-letter className="wordmark-letter" style={{ ['--i' as string]: i }}>
            {l}
          </span>
        ),
      )}
    </div>
  )
}
