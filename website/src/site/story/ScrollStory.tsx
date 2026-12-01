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

// Set once any story's GPU context is lost. Browsers that lose a context more than once tend to
// block WebGL for the whole site, after which every later visit sees only the fallback (Steward's
// review, 6 October 2026); so after one loss, every story on this visit reads as text instead.
let contextLost = false

function canRender3D(): boolean {
  if (contextLost) return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    const c = document.createElement('canvas')
    const gl = c.getContext('webgl2') || c.getContext('webgl')
    // The probe is released at once: a browser holds only a few contexts, and a leaked one counts.
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return !!gl
  } catch {
    return false
  }
}

export default function ScrollStory({ beats, Scene, label, className = '', fallback, prefetch }: {
  beats: Beat[]
  Scene: LazyExoticComponent<ComponentType<SceneProps>>
  label: string
  className?: string
  /** Shown instead of the beats beside the still mark, with reduced motion or no WebGL. */
  fallback?: ReactNode
  /** Loads the scene's code and models ahead of time. A story lower on a page passes its own loader, so
   *  its download starts while the browser is idle, not when the visitor reaches it. */
  prefetch?: () => Promise<unknown>
}) {
  const section = useRef<HTMLElement>(null)
  const progress = useRef(0)
  const pointer = useRef({ x: 0, y: 0 })
  const [beat, setBeat] = useState(0)
  const [near, setNear] = useState(false)
  const [visible, setVisible] = useState(false)
  const [use3D, setUse3D] = useState(canRender3D)
  const [compact] = useState(() => window.matchMedia('(max-width: 820px)').matches)
  // Set when the scene can draw; the placeholder then fades out, and leaves once faded.
  const [ready, setReady] = useState(false)
  const [placeholderGone, setPlaceholderGone] = useState(false)

  useEffect(() => {
    const el = section.current
    if (!el || !use3D) return
    const onReady = () => setReady(true)
    el.addEventListener('story-ready', onReady)
    return () => el.removeEventListener('story-ready', onReady)
  }, [use3D])
  useEffect(() => {
    if (!ready) return
    const t = setTimeout(() => setPlaceholderGone(true), 900)
    return () => clearTimeout(t)
  }, [ready])

  // Prefetch once the page has settled: the scene module's own preload calls fetch its models into the
  // shared cache, and nothing is drawn or mounted until the visitor comes near. It waits a few seconds
  // first, so the story at the top of the page, which loads at once, has the connection to itself.
  useEffect(() => {
    if (!use3D || !prefetch) return
    let idle = 0
    const run = () => { prefetch().catch(() => {}) }
    const t = setTimeout(() => {
      if ('requestIdleCallback' in window) idle = window.requestIdleCallback(run, { timeout: 4000 })
      else run()
    }, 3500)
    return () => { clearTimeout(t); if (idle) window.cancelIdleCallback(idle) }
  }, [use3D, prefetch])

  // If the GPU drops the scene's context, the story falls back to text rather than blank space.
  // The event does not bubble, so it is caught on the way down.
  useEffect(() => {
    const el = section.current
    if (!el || !use3D) return
    const onLost = () => { contextLost = true; setUse3D(false) }
    el.addEventListener('webglcontextlost', onLost, true)
    return () => el.removeEventListener('webglcontextlost', onLost, true)
  }, [use3D])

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
        {/* While the scene's files load, the still mark holds the frame, so it is never empty. */}
        {!placeholderGone && (
          <div className={`story-placeholder ${ready ? 'is-done' : ''}`} aria-hidden>
            <img src="/brand/indelible-mark-opaline-cube-256.webp" alt="" width={256} height={256} />
          </div>
        )}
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
              {/* One size, no subheading (review of 6 October 2026): a beat's line continues its title. */}
              <p className="story-title">{b.title}{b.line && <> {b.line}</>}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
