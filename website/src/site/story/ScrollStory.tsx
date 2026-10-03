import { Suspense, useEffect, useRef, useState, type ComponentType, type LazyExoticComponent, type MutableRefObject, type ReactNode } from 'react'
import './story.css'

// The shell every 3D story shares: a tall section whose sticky viewport holds the scene, with the
// captions as real text over it. The page scrolls normally and the scene follows its progress.
// With reduced motion or no WebGL, the same story is read as text beside the still mark.
// The captions are the story; the 3D draws it. Explanation, not a product claim (Steward).

export type Beat = { at: number; title: string; line?: string }
export type SceneProps = {
  progress: MutableRefObject<number>
  pointer: MutableRefObject<{ x: number; y: number }>
  active: boolean
  compact: boolean
}

function canRender3D(): boolean {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

export default function ScrollStory({ beats, Scene, label, className = '', fallback }: {
  beats: Beat[]
  Scene: LazyExoticComponent<ComponentType<SceneProps>>
  label: string
  className?: string
  /** Shown instead of the beats beside the still mark, with reduced motion or no WebGL. */
  fallback?: ReactNode
}) {
  const section = useRef<HTMLElement>(null)
  const progress = useRef(0)
  const pointer = useRef({ x: 0, y: 0 })
  const [beat, setBeat] = useState(0)
  const [near, setNear] = useState(false)
  const [visible, setVisible] = useState(false)
  const [use3D] = useState(canRender3D)
  const [compact] = useState(() => window.matchMedia('(max-width: 820px)').matches)

  // Load the scene as the section approaches; run frames only while it is on screen.
  useEffect(() => {
    const el = section.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      setVisible(e.isIntersecting)
      if (e.isIntersecting) setNear(true)
    }, { rootMargin: '600px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Scroll progress through the section, without re-rendering on every scroll.
  useEffect(() => {
    let frame = 0
    const update = () => {
      const el = section.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const total = r.height - window.innerHeight
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, total)))
      progress.current = p
      let b = 0
      beats.forEach((x, i) => { if (progress.current >= x.at) b = i })
      setBeat((prev) => (prev === b ? prev : b))
    }
    const onScroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(frame) }
  }, [beats])

  // A slight lean toward the pointer, fine pointers only.
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const onMove = (e: PointerEvent) => {
      pointer.current.x = e.clientX / window.innerWidth - 0.5
      pointer.current.y = e.clientY / window.innerHeight - 0.5
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  if (!use3D && fallback) return <>{fallback}</>
  if (!use3D) {
    return (
      <section className="story story-static band" aria-label={label}>
        <div className="wrap story-static-grid">
          <ol className="story-static-list">
            {beats.map((b) => (
              <li key={b.at}><strong>{b.title}</strong>{b.line && <> {b.line}</>}</li>
            ))}
          </ol>
          <img src="/brand/indelible-mark-opaline-cube-256.webp" alt="" width={256} height={256} />
        </div>
      </section>
    )
  }

  return (
    <section ref={section} className={`story ${className}`} aria-label={label}>
      <div className="story-sticky">
        <div className="story-canvas" aria-hidden>
          {near && (
            <Suspense fallback={null}>
              <Scene progress={progress} pointer={pointer} active={visible} compact={compact} />
            </Suspense>
          )}
        </div>
        <div className="wrap story-captions">
          {beats.map((b, i) => (
            <div key={b.at} className={`story-beat ${i === beat ? 'is-on' : ''}`} aria-hidden={i !== beat}>
              <p className="story-title">{b.title}</p>
              {b.line && <p className="story-line">{b.line}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
