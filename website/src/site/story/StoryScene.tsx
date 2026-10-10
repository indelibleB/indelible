import { useEffect, useMemo, useRef, type MutableRefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { EXIT_X } from './handoff'
import StoryCanvas from './StoryCanvas'
import { CYAN, LAVENDER, LOGO_ELEVATION, MARK_URL, coatMark, lerp, markPosts, placeCube, restPos, restScale, seg, settleMark } from './kit'
import type { SceneProps } from './ScrollStory'

// The home page story, version 2 (Steward, 1 October 2026), drawn from scroll
// progress (0 to 1). The blob is the photon.
//
//   0.00 to 0.18  The camera, then the dive through its lens.
//   0.18 to 0.40  The sensor: a photon arrives and light becomes data.
//   0.40 to 0.62  The moment, then its copies, retold until the original is lost.
//   0.62 to 0.90  The cube assembles around the original, then settles at the
//                 logo's angle.
//   0.90 to 1.00  Light leaves for the two endeavors.
//
// Models are the Steward's, prepared by docs/products/brand/3d/tools/. What the
// stories share (easing, the mark, the cube's assembly, the canvas) is in kit.ts
// and StoryCanvas.tsx.

const CAMERA_URL = '/3d/camera-mirrorless.glb'

const BAYER = [new THREE.Color('#5A1430'), new THREE.Color('#164A2E'), new THREE.Color('#164A2E'), new THREE.Color('#1B2A6B')]

const TMP = new THREE.Vector3()
const SENSOR_Z = -9
const MARK = new THREE.Vector3(0, 0, SENSOR_Z)

type Progress = MutableRefObject<number>
type Pointer = MutableRefObject<{ x: number; y: number }>

function CameraRig({ progress }: { progress: Progress }) {
  const { camera } = useThree()
  const pos = useMemo(() => new THREE.Vector3(), [])
  const look = useMemo(() => new THREE.Vector3(), [])
  useFrame(() => {
    const p = progress.current
    // The dive: from in front of the camera, through the lens, to just short of the sensor.
    const dive = seg(p, 0.02, 0.2)
    pos.set(0, 0, lerp(10, SENSOR_Z + 4.2, dive))
    look.set(0, 0, lerp(0, SENSOR_Z, dive))
    // Then up and around to the logo's view of the mark.
    const orbit = seg(p, 0.38, 0.5)
    const d = lerp(4.2, 7.2, orbit)
    const el = lerp(0, LOGO_ELEVATION, orbit)
    pos.lerp(new THREE.Vector3(0, Math.sin(el) * d, SENSOR_Z + Math.cos(el) * d), orbit)
    look.lerp(MARK, orbit)
    camera.position.copy(pos)
    camera.lookAt(look)
  })
  return null
}

/** The Steward's camera, its lens front at the origin, facing the viewer. */
function CameraModel({ progress }: { progress: Progress }) {
  const { scene } = useGLTF(CAMERA_URL, false, true)
  const group = useRef<THREE.Group>(null)
  useFrame(() => {
    if (group.current) group.current.visible = progress.current < 0.13
  })
  // Lens axis near x 0.18, y 0.51, front glass at z 0.70, in model units.
  return (
    <group ref={group} scale={3.2} position={[-0.18 * 3.2, -0.51 * 3.2, -0.7 * 3.2]}>
      <primitive object={scene} />
    </group>
  )
}

/** Inside the lens: glass elements and an aperture that opens as we pass. */
function LensInterior({ progress }: { progress: Progress }) {
  const blades = useRef<THREE.Mesh[]>([])
  const group = useRef<THREE.Group>(null)
  const N = 7
  useFrame(() => {
    const p = progress.current
    if (group.current) group.current.visible = p > 0.08 && p < 0.26
    const open = seg(p, 0.1, 0.17)
    blades.current.forEach((b, i) => {
      if (!b) return
      const a = (i / N) * Math.PI * 2
      const r = lerp(0.35, 1.25, open)
      b.position.set(Math.cos(a) * r, Math.sin(a) * r, -3)
      b.rotation.z = a + Math.PI / 2 + lerp(0.6, 0, open)
    })
  })
  return (
    <group ref={group}>
      {[-1, -2, -4.5, -6].map((z, i) => (
        <mesh key={z} position={[0, 0, z]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.25 - i * 0.12, 1.25 - i * 0.12, 0.12, 64, 1, true]} />
          {/* Tinted, not transmissive: transmission renders the whole scene a second time each frame. */}
          <meshPhysicalMaterial color="#BFE9FF" roughness={0.05} iridescence={0.8} transparent opacity={0.35} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
      ))}
      {Array.from({ length: N }, (_, i) => (
        <mesh key={i} ref={(m) => { if (m) blades.current[i] = m }}>
          <boxGeometry args={[1.6, 0.9, 0.02]} />
          <meshStandardMaterial color="#0B0F22" metalness={0.8} roughness={0.35} />
        </mesh>
      ))}
    </group>
  )
}

/** The sensor: photosites under their color filters. One lights when the photon lands, and the light spreads as data. */
function Sensor({ progress, compact }: { progress: Progress; compact: boolean }) {
  const COLS = compact ? 26 : 40
  const ROWS = compact ? 18 : 26
  const SIZE = 0.2
  const mesh = useRef<THREE.InstancedMesh>(null)
  const base = useMemo(() => Array.from({ length: COLS * ROWS }, (_, i) => BAYER[((Math.floor(i / COLS) % 2) * 2) + (i % 2)]), [COLS, ROWS])
  const color = useMemo(() => new THREE.Color(), [])
  const hit = Math.floor(ROWS / 2) * COLS + Math.floor(COLS / 2)

  useEffect(() => {
    const m = mesh.current
    if (!m) return
    const o = new THREE.Object3D()
    for (let i = 0; i < COLS * ROWS; i++) {
      o.position.set((i % COLS - (COLS - 1) / 2) * SIZE, (Math.floor(i / COLS) - (ROWS - 1) / 2) * SIZE, SENSOR_Z)
      o.updateMatrix()
      m.setMatrixAt(i, o.matrix)
      m.setColorAt(i, base[i])
    }
    m.instanceMatrix.needsUpdate = true
  }, [COLS, ROWS, base])

  useFrame(() => {
    const m = mesh.current
    if (!m) return
    const p = progress.current
    m.visible = p > 0.14 && p < 0.5
    const land = seg(p, 0.29, 0.31)
    const spread = seg(p, 0.31, 0.4)
    const fade = 1 - seg(p, 0.4, 0.48)
    const hx = hit % COLS, hy = Math.floor(hit / COLS)
    for (let i = 0; i < COLS * ROWS; i++) {
      const dx = (i % COLS) - hx, dy = Math.floor(i / COLS) - hy
      const dist = Math.sqrt(dx * dx + dy * dy) / Math.max(COLS, ROWS)
      const wave = Math.max(0, 1 - Math.abs(dist - spread * 0.9) * 9) * spread
      const lit = i === hit ? land : wave * 0.8
      color.copy(base[i]).lerp(CYAN, lit).multiplyScalar(fade)
      m.setColorAt(i, color)
    }
    if (m.instanceColor) m.instanceColor.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, COLS * ROWS]}>
      <boxGeometry args={[SIZE * 0.9, SIZE * 0.9, 0.05]} />
      <meshStandardMaterial toneMapped={false} roughness={0.4} metalness={0.2} />
    </instancedMesh>
  )
}

/** The photon: a small bright blob that travels in and lands on the sensor. */
function Photon({ progress, blob }: { progress: Progress; blob: THREE.Mesh }) {
  const ref = useRef<THREE.Group>(null)
  const geo = blob.geometry
  useFrame((_, dt) => {
    const g = ref.current
    if (!g) return
    const p = progress.current
    const travel = seg(p, 0.2, 0.3)
    g.visible = p > 0.18 && p < 0.31
    g.position.set(0, 0, lerp(-2, SENSOR_Z + 0.15, travel))
    g.rotation.y += dt * 1.5
    g.scale.setScalar(0.18)
  })
  return (
    <group ref={ref}>
      <mesh geometry={geo}><meshBasicMaterial color={CYAN} toneMapped={false} /></mesh>
      <pointLight color={CYAN} intensity={6} distance={4} />
    </group>
  )
}

/** The Steward's mark: the moment (the blob), its copies, then the cube assembled around it. */
function Mark({ progress, pointer, copies }: { progress: Progress; pointer: Pointer; copies: number }) {
  const { scene } = useGLTF(MARK_URL, false, true)
  const group = useRef<THREE.Group>(null)
  const swirl = useRef<THREE.Group>(null)
  const drift = useRef(0)

  const parts = useMemo(() => {
    coatMark(scene)
    return { blob: scene.getObjectByName('Blob') as THREE.Mesh }
  }, [scene])

  const clones = useMemo(() => Array.from({ length: copies }, (_, i) => {
    const m = parts.blob.clone()
    const mat = (parts.blob.material as THREE.MeshStandardMaterial).clone()
    mat.color = new THREE.Color().setHSL(0.5 + (i / copies) * 0.25, 0.6, 0.75)
    m.userData.hue = mat.color.clone()
    m.material = mat
    m.name = `Blob_Copy_${i}`
    return m
  }), [parts, copies])

  useFrame((_, dt) => {
    const g = group.current
    if (!g) return
    const p = progress.current
    g.visible = p > 0.29

    // Scene objects are looked up here rather than mutated from render values.
    const find = (n: string) => g.getObjectByName(n)
    const blob = find('Blob')
    if (!blob) return
    // The posts arrive one at a time, front, right, back, left, each from its own side.
    const posts = markPosts(g)

    // The moment: the blob grows out of the lit photosite.
    const grown = lerp(0.05, 1, seg(p, 0.33, 0.44))

    // The cube's timing. The base lifts the crowd, each post fends off the copies on its side
    // as it slides in, and the top seals it.
    // The base enters on the same frame the caption turns to "So make the record..." (BEATS, 0.63), at its original speed.
    const rise = seg(p, 0.63, 0.69)
    const postStart = [0.64, 0.675, 0.71, 0.745]
    const slides = postStart.map((s) => seg(p, s, s + 0.045))
    const land = seg(p, 0.775, 0.82)
    const stragglers = seg(p, 0.8, 0.84)

    // Copies, retold until the original is lost among them, then driven off by the cube.
    // "Until the original is lost among the copies" (0.54, review of 6 October 2026): the original
    // shrinks to the copies' size and takes the empty place in their ring, all of them take one
    // color, and the ring turns a full circle, so nobody can say which came first. As the base
    // rises, the original comes back to the center at full size, and the cube forms around it.
    const appear = seg(p, 0.46, 0.53)
    const crowd = seg(p, 0.52, 0.6)
    const lost = seg(p, 0.54, 0.59) * (1 - seg(p, 0.63, 0.69))
    const SAME = 0.48
    const sw = swirl.current
    drift.current += dt * (0.2 + crowd) * (1 - rise * 0.8)
    if (sw) sw.rotation.y = drift.current + seg(p, 0.54, 0.63) * Math.PI * 2
    const ring = lerp(2.4, 1.25, crowd)
    blob.scale.copy(restScale(blob)).multiplyScalar(lerp(grown, SAME, lost))
    blob.position.copy(restPos(blob)).add(TMP.set(Math.cos(-(sw?.rotation.y ?? 0)) * ring * lost, 0, Math.sin(-(sw?.rotation.y ?? 0)) * ring * lost))
    const original = (blob as THREE.Mesh).material as THREE.MeshStandardMaterial
    sw?.children.forEach((child, i) => {
      // Place 0 in the ring is the original's.
      const a = ((i + 1) / (copies + 1)) * Math.PI * 2, s = lerp(0.4 + (i % 3) * 0.08, SAME, lost)
      const mat = (child as THREE.Mesh).material as THREE.MeshStandardMaterial
      mat.color.copy(child.userData.hue as THREE.Color).lerp(original.color, lost)
      // Where this copy sits now, as an angle in the mark's space (the swirl turns about y).
      const angle = a - sw.rotation.y
      let push = rise * 0.25
      posts.forEach((post, k) => {
        const out = post?.userData.out as THREE.Vector3 | undefined
        if (!out) return
        const facing = Math.max(0, Math.cos(angle - Math.atan2(out.z, out.x)))
        push += slides[k] * facing * facing * 1.6
      })
      push = Math.min(1.6, push) + stragglers * 1.6
      const r = lerp(2.4, 1.25, crowd) + push * 4.5
      child.position.copy(restPos(child)).add(TMP.set(Math.cos(a) * r, Math.sin(a * 2) * 0.4 * crowd + rise * 0.5, Math.sin(a) * r))
      const gone = Math.min(1, push / 1.6)
      child.scale.copy(restScale(child)).multiplyScalar(Math.max(0.0001, appear * s * (1 - gone)))
    })

    // The cube assembles from outside in (kit.ts), the glass fading in while the parts arrive.
    placeCube(g, { rise, slides, land, glass: seg(p, 0.6, 0.68) })

    // Turn slowly, then settle corner-on at the logo's angle, leaning toward the pointer.
    settleMark(g, seg(p, 0.83, 0.9), dt, pointer.current)
  })

  return (
    <group ref={group} position={MARK}>
      <primitive object={scene} />
      <group ref={swirl}>
        {clones.map((c, i) => <primitive key={i} object={c} />)}
      </group>
    </group>
  )
}

/** Light leaving the mark for the two endeavors: cyan for Infrastructure, lavender for Imagery.
 *  They leave the screen at 35 and 65 percent across its bottom edge, where the lights in the
 *  endeavors section (EndeavorLights in Home.tsx) pick them up and carry them to the cards. */
function Departures({ progress }: { progress: Progress }) {
  const { camera } = useThree()
  const refs = useRef<(THREE.Mesh | null)[]>([])
  const v = useMemo(() => new THREE.Vector3(), [])
  useFrame(() => {
    const t = seg(progress.current, 0.92, 1)
    const depth = v.copy(MARK).project(camera).z
    refs.current.forEach((m, i) => {
      if (!m) return
      m.visible = t > 0.01
      // Straight from the mark to the bottom edge, in screen space, so the hand-off point is exact.
      const x = lerp(0, EXIT_X[i] * 2 - 1, t), y = lerp(0, -1.08, t)
      m.position.copy(v.set(x, y, depth).unproject(camera))
      m.scale.setScalar(0.09)
    })
  })
  return (
    <>
      {[CYAN, LAVENDER].map((c, i) => (
        <mesh key={i} ref={(m) => { refs.current[i] = m }} visible={false}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshBasicMaterial color={c} toneMapped={false} />
        </mesh>
      ))}
    </>
  )
}

function Story({ progress, pointer, compact }: { progress: Progress; pointer: Pointer; compact: boolean }) {
  const { scene } = useGLTF(MARK_URL, false, true)
  const blob = scene.getObjectByName('Blob') as THREE.Mesh
  return (
    <>
      <CameraRig progress={progress} />
      <CameraModel progress={progress} />
      <LensInterior progress={progress} />
      <Sensor progress={progress} compact={compact} />
      <Photon progress={progress} blob={blob} />
      <Mark progress={progress} pointer={pointer} copies={compact ? 5 : 7} />
      <Departures progress={progress} />
    </>
  )
}

useGLTF.preload(CAMERA_URL, false, true)
useGLTF.preload(MARK_URL, false, true)

export default function StoryScene({ progress, pointer, active, compact }: SceneProps) {
  return (
    <StoryCanvas active={active} compact={compact}>
      <Story progress={progress} pointer={pointer} compact={compact} />
    </StoryCanvas>
  )
}
