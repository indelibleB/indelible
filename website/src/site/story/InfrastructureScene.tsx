import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import StoryCanvas from './StoryCanvas'
import SplatCloud, { type SplatFx } from './splats/SplatCloud'
import { preloadSplats } from './splats/splatFile'
import { BONE, LOGO_ELEVATION, MARK_URL, coatMark, cubeTiming, lerp, placeCube, restPos, restScale, seg, settleMark } from './kit'
import type { SceneProps } from './ScrollStory'

// indelible.Infrastructure's story (Steward, 1 to 2 October 2026), drawn from scroll progress.
// The model is the Steward's own capture of a hillside of red rock and pine, a 3D Gaussian splat
// prepared by docs/products/brand/3d/tools/prep-web-splat.mjs. The drone is drawn in code. Its light,
// its capture frames and the arriving splats are bone: cyan names Infrastructure and is never decoration.
// Explanation, not a claim: it shows no method of ours, and there is no product yet.
//
//   0.00 to 0.42  A drone makes one pass; the model arrives where its captures land.
//   0.42 to 0.56  The model, whole. Decisions rest on models like it.
//   0.56 to 0.74  The trees vanish from the model, and nothing shows it. The limit.
//   0.74 to 0.92  The model gathers into the blob, and the cube forms around it.
//   0.92 to 1.00  The mark settles at the logo's angle.

const SPLATS = '/3d/redrocks-splats.bin'
const SPLATS_COMPACT = '/3d/redrocks-splats-compact.bin'
// The model's own frame: ground at y 0, about 36 units across; the pass runs along x.
const REVEAL_X: [number, number] = [-18, 18]
const FADE: [number, number] = [14.5, 18]
const EDIT_Y = 3 // above the boulders: the trees
const MARK = new THREE.Vector3(0, 4, 0)
const MARK_AT: [number, number, number] = [0, 4, 0]
const DRONE_Y = 14
const PASS = [0.06, 0.4] as const

type Rig = { az: number; el: number; r: number; ty: number; tz: number }
const WIDE: Rig = { az: -0.55, el: 0.62, r: 40, ty: 3, tz: -3 }
// Close enough that each splat covers real pixels: the model reads crisp, as in a phone viewer.
const LOW: Rig = { az: 0.35, el: 0.28, r: 22, ty: 4, tz: -6 }
const LOGO: Rig = { az: 0, el: LOGO_ELEVATION, r: 7.2, ty: MARK.y, tz: MARK.z }

function CameraRig({ progress, compact }: { progress: SceneProps['progress']; compact: boolean }) {
  const { camera } = useThree()
  const target = useMemo(() => new THREE.Vector3(), [])
  useFrame(() => {
    const p = progress.current
    // Wide over the pass, drifting round; lower and closer for the model; then in to the mark.
    const a = seg(p, 0.0, 0.42), b = seg(p, 0.4, 0.56), c = seg(p, 0.76, 0.92)
    const far = compact ? 1.35 : 1
    const az = lerp(lerp(lerp(WIDE.az, -0.2, a), LOW.az, b) + seg(p, 0.56, 0.76) * 0.25, LOGO.az, c)
    const el = lerp(lerp(WIDE.el, LOW.el, b), LOGO.el, c)
    const r = lerp(lerp(WIDE.r, LOW.r, b) * far, LOGO.r, c)
    target.set(0, lerp(lerp(WIDE.ty, LOW.ty, b), LOGO.ty, c), lerp(lerp(WIDE.tz, LOW.tz, b), LOGO.tz, c))
    camera.position.set(target.x + Math.sin(az) * Math.cos(el) * r, target.y + Math.sin(el) * r, target.z + Math.cos(az) * Math.cos(el) * r)
    camera.lookAt(target)
  })
  return null
}

/** A small quadcopter, built from primitives, with the frame of each capture flashing beneath it. */
function Drone({ progress }: { progress: SceneProps['progress'] }) {
  const group = useRef<THREE.Group>(null)
  const rotors = useRef<(THREE.Mesh | null)[]>([])
  const frame = useRef<THREE.LineSegments>(null)
  const frustum = useMemo(() => {
    // From the camera under the drone to a rectangle on the ground.
    const o = [0, -0.3, 0], w = 4.5, d = 3, y = -DRONE_Y
    const c = [[-w, y, -d], [w, y, -d], [w, y, d], [-w, y, d]]
    const v: number[] = []
    c.forEach((p, i) => { v.push(...o, ...p, ...p, ...c[(i + 1) % 4]) })
    return new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(v, 3))
  }, [])
  const ARMS = [[0.64, 0.64], [-0.64, 0.64], [-0.64, -0.64], [0.64, -0.64]]

  useFrame((_, dt) => {
    const g = group.current
    if (!g) return
    const p = progress.current
    const pass = seg(p, PASS[0], PASS[1])
    const leave = seg(p, 0.4, 0.5)
    g.visible = p < 0.5
    // In from the left, along the pass with the sweep, then up and away.
    const enter = seg(p, 0, PASS[0])
    const x = lerp(lerp(-34, REVEAL_X[0], enter), REVEAL_X[1], pass * 1.12 - 0.035) + leave * 16
    g.position.set(x, DRONE_Y + leave * 10 + Math.sin(p * 90) * 0.08, -2)
    g.rotation.z = -0.12 * (1 - leave) // leaning into its travel
    rotors.current.forEach((r, i) => { if (r) r.rotation.y += dt * (i % 2 ? 40 : -40) })
    const f = frame.current
    if (f) {
      // A capture every short stretch of the pass: the frame flashes and fades.
      const flashing = pass > 0.001 && pass < 0.999
      const t = (p * 70) % 1
      ;(f.material as THREE.LineBasicMaterial).opacity = flashing ? Math.max(0, 1 - t * 3) * 0.7 : 0
    }
  })

  return (
    <group ref={group} scale={1.3}>
      <mesh><boxGeometry args={[0.8, 0.22, 0.5]} /><meshStandardMaterial color="#1A2033" metalness={0.6} roughness={0.35} /></mesh>
      {[Math.PI / 4, -Math.PI / 4].map((r) => (
        <mesh key={r} rotation-y={r}><boxGeometry args={[1.8, 0.06, 0.08]} /><meshStandardMaterial color="#232A40" metalness={0.5} roughness={0.4} /></mesh>
      ))}
      {ARMS.map(([x, z], i) => (
        <group key={i} position={[x, 0.09, z]}>
          <mesh><cylinderGeometry args={[0.05, 0.05, 0.12, 12]} /><meshStandardMaterial color="#232A40" /></mesh>
          <mesh ref={(m) => { rotors.current[i] = m }} position-y={0.07}>
            <cylinderGeometry args={[0.34, 0.34, 0.01, 32]} />
            <meshBasicMaterial color="#BFEFFF" transparent opacity={0.22} depthWrite={false} />
          </mesh>
        </group>
      ))}
      <mesh position={[0.32, -0.2, 0]}><sphereGeometry args={[0.1, 16, 16]} /><meshStandardMaterial color="#0B0F22" metalness={0.8} roughness={0.2} /></mesh>
      <mesh position={[0.41, 0.02, 0]}><sphereGeometry args={[0.04, 12, 12]} /><meshBasicMaterial color={BONE} toneMapped={false} /></mesh>
      <lineSegments ref={frame} geometry={frustum} scale={1 / 1.3}>
        <lineBasicMaterial color={BONE} transparent opacity={0} depthWrite={false} toneMapped={false} />
      </lineSegments>
    </group>
  )
}

/** The model, then the mark. The model shrinks about the mark's place as its splats gather there. */
function Place({ progress, pointer, compact }: Omit<SceneProps, 'active'>) {
  const { scene } = useGLTF(MARK_URL, false, true)
  useMemo(() => coatMark(scene), [scene])
  const place = useRef<THREE.Group>(null)
  const mark = useRef<THREE.Group>(null)
  const fx = useRef<SplatFx>({ reveal: 0, edit: 0, collapse: 0, opacity: 1 })

  useFrame((_, dt) => {
    const p = progress.current
    fx.current.reveal = seg(p, PASS[0], PASS[1])
    // The trees go quietly, stay gone through the limit, and are back before the model is kept.
    fx.current.edit = seg(p, 0.57, 0.64) * (1 - seg(p, 0.73, 0.77))
    fx.current.collapse = seg(p, 0.77, 0.88)
    fx.current.opacity = 1

    const pl = place.current
    if (pl) {
      const s = lerp(1, 0.08, seg(p, 0.76, 0.88))
      pl.scale.setScalar(s)
      pl.position.copy(MARK).multiplyScalar(1 - s)
    }

    const g = mark.current
    if (!g) return
    g.visible = p > 0.76
    const blob = g.getObjectByName('Blob')
    if (blob) {
      blob.position.copy(restPos(blob))
      blob.scale.copy(restScale(blob)).multiplyScalar(lerp(0.05, 1, seg(p, 0.8, 0.88)))
    }
    placeCube(g, cubeTiming(p, 0.82, 0.92))
    settleMark(g, seg(p, 0.92, 0.97), dt, pointer.current)
  })

  return (
    <>
      <group ref={place}>
        <SplatCloud url={compact ? SPLATS_COMPACT : SPLATS} fx={fx} revealX={REVEAL_X} fade={FADE} editY={EDIT_Y} collapseTo={MARK_AT} tint={BONE} />
      </group>
      <group ref={mark} position={MARK} visible={false}>
        <primitive object={scene} />
      </group>
    </>
  )
}

useGLTF.preload(MARK_URL, false, true)
// The splats are the story's largest file; start reading them as soon as this scene's code arrives.
preloadSplats(window.matchMedia('(max-width: 820px)').matches ? SPLATS_COMPACT : SPLATS)

export default function InfrastructureScene({ progress, pointer, active, compact }: SceneProps) {
  return (
    <StoryCanvas active={active} compact={compact} far={200}>
      <CameraRig progress={progress} compact={compact} />
      <Drone progress={progress} />
      <Place progress={progress} pointer={pointer} compact={compact} />
    </StoryCanvas>
  )
}
