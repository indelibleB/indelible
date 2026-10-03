import { useEffect, type RefObject } from 'react'
import { EXIT_X } from './handoff'

/**
 * The second half of the story's departure. Two lights start at the top of the
 * endeavors section, exactly where the 3D scene's lights left the screen, and
 * travel with the scroll to the top of each card. Each card lights in its color
 * on arrival. With reduced motion the cards are simply lit.
 */
export default function EndeavorLights({ section, cards, dots }: {
  section: RefObject<HTMLElement | null>
  cards: RefObject<(HTMLElement | null)[]>
  dots: RefObject<(HTMLElement | null)[]>
}) {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      cards.current?.forEach((c) => c?.classList.add('is-lit'))
      return
    }
    let frame = 0
    const ease = (x: number) => x * x * (3 - 2 * x)
    const update = () => {
      const s = section.current
      if (!s) return
      const vh = window.innerHeight
      const sr = s.getBoundingClientRect()
      // 0 when the section's top meets the bottom of the screen (the hand-off), 1 when it reaches 40 percent down.
      const t = Math.min(1, Math.max(0, (vh - sr.top) / (vh * 0.6)))
      cards.current?.forEach((card, i) => {
        const dot = dots.current?.[i]
        if (!card || !dot) return
        const cr = card.getBoundingClientRect()
        const sx = window.innerWidth * EXIT_X[i] - sr.left, sy = 0
        const tx = cr.left - sr.left + cr.width / 2, ty = cr.top - sr.top
        const e = ease(t)
        dot.style.transform = `translate(${sx + (tx - sx) * e}px, ${sy + (ty - sy) * e}px)`
        dot.style.opacity = t > 0.001 && t < 0.995 ? '1' : '0'
        card.classList.toggle('is-lit', t >= 0.995)
      })
    }
    const onScroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(frame) }
  }, [section, cards, dots])

  return null
}
