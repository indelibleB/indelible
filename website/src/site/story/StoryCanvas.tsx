import { Suspense, useEffect, type ReactNode } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import type * as THREE from 'three'

// Where a scene's focus lands on screen, as fractions across and down. Captions sit bottom left on a
// wide screen and across the bottom on a narrow one, so the focus is drawn up and to the right, or up,
// clear of them. It is a shift of the projection, so anything placed by projecting to the screen (the
// home story's hand-off lights) still lands exactly.
const FOCUS = { wide: { x: 0.62, y: 0.4 }, narrow: { x: 0.5, y: 0.34 } }

function Framing({ compact }: { compact: boolean }) {
  const { camera, size } = useThree()
  useEffect(() => {
    const f = compact ? FOCUS.narrow : FOCUS.wide
    const cam = camera as THREE.PerspectiveCamera
    cam.setViewOffset(size.width, size.height, -(f.x - 0.5) * size.width, (0.5 - f.y) * size.height, size.width, size.height)
    return () => cam.clearViewOffset()
  }, [camera, size, compact])
  return null
}

/** Compiles every material in the scene as soon as its models have loaded, while it is still off
 *  screen, so the first frame drawn on arrival does not stall on shader compilation. Parts the story
 *  shows later start hidden, so for the moment of compiling everything is made visible, then restored.
 *  Measured lossless: it changes when shaders compile, not what they draw. */
function Precompile() {
  const { gl, scene, camera } = useThree()
  useEffect(() => {
    // Only where the GPU compiles in parallel; elsewhere compiling ahead would stall the page just the same.
    if (!gl.extensions.has('KHR_parallel_shader_compile')) return
    const hidden: THREE.Object3D[] = []
    scene.traverse((o) => { if (!o.visible) { hidden.push(o); o.visible = true } })
    const done = gl.compileAsync(scene, camera)
    hidden.forEach((o) => { o.visible = false })
    done.catch(() => {})
  }, [gl, scene, camera])
  return null
}

/** Tells the story its scene can be drawn: everything above it has loaded, and two frames have
 *  passed. The story's still placeholder fades out on this (ScrollStory.tsx). */
function Ready() {
  const { gl } = useThree()
  useEffect(() => {
    let b = 0
    const a = requestAnimationFrame(() => {
      b = requestAnimationFrame(() => gl.domElement.dispatchEvent(new Event('story-ready', { bubbles: true })))
    })
    return () => { cancelAnimationFrame(a); cancelAnimationFrame(b) }
  }, [gl])
  return null
}

// The canvas every 3D story draws in. Lighting is built from Lightformers, so nothing is fetched
// from a third party; models load with meshopt decoded locally and Draco off, for the same reason.
export default function StoryCanvas({ active, compact, far = 80, children }: { active: boolean; compact: boolean; far?: number; children: ReactNode }) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      // Capped at 1.5 everywhere: at 2, a large desktop screen draws nearly twice the pixels, and
      // the reviewers' desktops lost the scene where phones held it (6 October 2026).
      dpr={[1, 1.5]}
      camera={{ fov: 40, near: 0.05, far, position: [0, 0, 10] }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.4} />
      {/* A rim of light to pull dark models off the dark ground. */}
      <directionalLight position={[-4, 5, 3]} intensity={2.2} color="#BFEFFF" />
      <directionalLight position={[5, -2, -4]} intensity={1.6} color="#9D82FF" />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={3} color="#7FF6FF" position={[0, 4, 6]} scale={[10, 2, 1]} />
        <Lightformer form="rect" intensity={2.5} color="#B79BFF" position={[-6, 0, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer form="circle" intensity={2.2} color="#FFFFFF" position={[5, -2, 4]} scale={2.5} />
        <Lightformer form="rect" intensity={1.5} color="#FFFFFF" position={[0, -5, -6]} rotation-x={-Math.PI / 2} scale={[10, 10, 1]} />
      </Environment>
      <Framing compact={compact} />
      {/* Precompile and Ready mount only once every model above them has loaded. */}
      <Suspense fallback={null}>
        {children}
        <Precompile />
        <Ready />
      </Suspense>
    </Canvas>
  )
}
