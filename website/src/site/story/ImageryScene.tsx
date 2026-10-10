import { useMemo, useRef, type RefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import StoryCanvas from './StoryCanvas'
import { ANCHOR, BONE, LOGO_ELEVATION, REFUSE, SLATE, MARK_URL, coatMark, cubeTiming, lerp, placeCube, restPos, restScale, seg, settleMark } from './kit'
import type { SceneProps } from './ScrollStory'

// indelible.Imagery's story (Steward, 1 to 2 October 2026), drawn from scroll progress. It draws
// only what Imagery's claim law calls proven: capture refused to software posing as a phone, a
// fingerprint of the exact file on a public record, and anyone recomputing it. Explanation, not a
// claim. A fingerprint is drawn as a row of bars; a changed file gets an entirely different row,
// because one changed pixel changes the whole fingerprint, not one part of it.
//
//   0.00 to 0.26  Two identical blobs: one taken, one generated.
//   0.26 to 0.38  Capture: the real one is framed and taken.
//   0.40 to 0.52  Fingerprint: its bars rise onto the public record.
//   0.54 to 0.72  Anyone checks: recomputed, equal. The generated one has nothing to match.
//   0.72 to 0.84  An edited copy: its fingerprint no longer matches.
//   0.84 to 1.00  The real one is kept in the mark, settled at the logo's angle.

type Progress = SceneProps['progress']
type BarState = { x: number; y: number; grow: number; scale: number; color: THREE.Color; opacity: number }

const GAP = 1.4
const BARS = 16
const RECORD_Y = 1.9
const CHECK_Y = 1.2
const START_Y = 0.72 // just above each photo, so a fingerprint never passes through one
const RECORD_SCALE = 0.55
// Colors from the brand kit: bone for what is neither a name nor a verdict, anchor green when a
// check matches, the refusal color when a check finds nothing to match or a changed file.
const FLASH = new THREE.Color('#FFFFFF')

/** A fingerprint's bar heights, from a seed. Different seeds share nothing. */
function pattern(seed: number) {
  let s = seed
  return Array.from({ length: BARS }, () => { s = (s * 1664525 + 1013904223) >>> 0; return 0.25 + (s / 4294967296) * 0.75 })
}
const REAL = pattern(7), GENERATED = pattern(1931), EDITED = pattern(424242)

const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3()
const TINT = new THREE.Color()

/** One fingerprint: a row of bars, placed each frame from the story's progress. */
function Bars({ heights, progress, drive }: { heights: number[]; progress: Progress; drive: (p: number) => BarState }) {
  const mesh = useRef<THREE.InstancedMesh>(null)
  useFrame(() => {
    const m = mesh.current
    if (!m) return
    const d = drive(progress.current)
    m.visible = d.opacity > 0.01 && d.grow > 0.01
    if (!m.visible) return
    const mat = m.material as THREE.MeshBasicMaterial
    mat.color.copy(d.color)
    mat.opacity = d.opacity
    const w = 0.07 * d.scale
    heights.forEach((h, i) => {
      const hh = Math.max(0.001, h * 0.55 * d.grow * d.scale)
      P.set(d.x + (i - (BARS - 1) / 2) * w * 1.6, d.y + hh / 2, 0)
      S.set(w, hh, w)
      m.setMatrixAt(i, M.compose(P, Q, S))
    })
    m.instanceMatrix.needsUpdate = true
  })
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, BARS]} visible={false}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial transparent toneMapped={false} depthWrite={false} />
    </instancedMesh>
  )
}

/** The public record: a row of entries, the middle one the real photo's. */
function Record({ progress }: { progress: Progress }) {
  const group = useRef<THREE.Group>(null)
  const mats = useRef<(THREE.MeshBasicMaterial | null)[]>([])
  useFrame(() => {
    const p = progress.current
    const shown = seg(p, 0.4, 0.45) * (1 - seg(p, 0.84, 0.9))
    if (group.current) group.current.visible = shown > 0.01
    // The real entry brightens as the fingerprint lands, and turns anchor green while a check matches it.
    const landed = seg(p, 0.48, 0.52), matched = seg(p, 0.58, 0.6) * (1 - seg(p, 0.63, 0.66))
    mats.current.forEach((m, i) => {
      if (!m) return
      m.opacity = shown * (i === 2 ? 0.16 + Math.max(landed * 0.12, matched * 0.3) : 0.08)
      m.color.copy(i === 2 ? TINT.copy(SLATE).lerp(BONE, landed * 0.5).lerp(ANCHOR, matched) : SLATE)
    })
  })
  return (
    <group ref={group} position={[0, RECORD_Y + 0.18, -0.05]} visible={false}>
      {[-2, -1, 0, 1, 2].map((k, i) => (
        <mesh key={k} position={[k * 1.25, 0, 0]}>
          <boxGeometry args={[1.1, 0.62, 0.04]} />
          <meshBasicMaterial ref={(m) => { mats.current[i] = m }} transparent opacity={0} depthWrite={false} toneMapped={false} />
        </mesh>
      ))}
    </group>
  )
}

/** Corner brackets, a viewfinder, closing on the real blob as it is taken. Centered on the blob itself,
 *  not the mark's center (the blob sits off it in the model), and turned to face the camera, so the four
 *  corners land evenly around it on screen (Steward, 9 October 2026). */
function Viewfinder({ progress, mark }: { progress: Progress; mark: RefObject<THREE.Group> }) {
  const { camera } = useThree()
  const group = useRef<THREE.Group>(null)
  const mat = useRef<THREE.LineBasicMaterial>(null)
  const geo = useMemo(() => {
    const v: number[] = []
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      v.push(sx, sy, 0, sx - sx * 0.3, sy, 0, sx, sy, 0, sx, sy - sy * 0.3, 0)
    }
    return new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(v, 3))
  }, [])
  const center = useMemo(() => new THREE.Vector3(), [])
  const size = useMemo(() => new THREE.Vector3(), [])
  useFrame(() => {
    const p = progress.current, g = group.current
    const blob = mark.current?.getObjectByName('Blob') as THREE.Mesh | undefined
    if (!g || !mat.current || !blob) return
    const close = seg(p, 0.26, 0.32)
    const gone = seg(p, 0.37, 0.4)
    g.visible = close > 0.01 && gone < 0.99
    // The blob's own center, in the world, and half its larger side.
    const box = blob.geometry.boundingBox ?? (blob.geometry.computeBoundingBox(), blob.geometry.boundingBox!)
    blob.localToWorld(box.getCenter(center))
    box.getSize(size).multiply(blob.getWorldScale(P))
    const half = Math.max(size.x, size.y) / 2
    g.position.copy(center)
    g.quaternion.copy(camera.quaternion)
    g.scale.setScalar(half * lerp(2.1, 1.15, close))
    // The shutter: a bright flash as it is taken.
    const flash = seg(p, 0.32, 0.33) * (1 - seg(p, 0.33, 0.36))
    mat.current.opacity = (close * 0.8 + flash * 0.2) * (1 - gone)
    mat.current.color.copy(BONE).lerp(FLASH, flash)
  })
  return (
    <group ref={group} visible={false}>
      {/* Drawn over the blob, never hidden by it. */}
      <lineSegments geometry={geo} renderOrder={20}>
        <lineBasicMaterial ref={mat} color={BONE} transparent opacity={0} depthTest={false} toneMapped={false} />
      </lineSegments>
    </group>
  )
}

function CameraRig({ progress, compact }: { progress: Progress; compact: boolean }) {
  const { camera } = useThree()
  const look = useMemo(() => new THREE.Vector3(), [])
  useFrame(() => {
    const p = progress.current
    const c = seg(p, 0.84, 0.92)
    // Far enough back on a phone for both photos to fit across a narrow screen.
    const d = lerp(compact ? 13 : 8.5, 7.2, c)
    const el = lerp(0.08, LOGO_ELEVATION, c)
    // Aimed at the middle of what is on screen, the photos below and the record above, so the
    // framing (StoryCanvas) keeps both clear of the header and of the captions.
    // Before the record appears there is nothing above the photos, so they sit higher and a little to
    // the right, clear of the captions' panel; the view eases down as the record arrives.
    const early = 1 - seg(p, 0.36, 0.42)
    look.set(-0.6 * early * (compact ? 0 : 1), lerp(lerp(0.75, -0.35, early), 0, c), 0)
    camera.position.set(0, look.y + Math.sin(el) * d, Math.cos(el) * d)
    camera.lookAt(look)
  })
  return null
}

function Story({ progress, pointer, compact }: Omit<SceneProps, 'active'>) {
  const { scene } = useGLTF(MARK_URL, false, true)
  const mark = useRef<THREE.Group>(null)
  const twin = useRef<THREE.Group>(null)
  const copy = useRef<THREE.Group>(null)
  const flash = useRef<THREE.PointLight>(null)

  // The generated twin and the edited copy are the same blob, so nobody could tell them apart by
  // looking; the copy carries one small changed spot.
  const blobs = useMemo(() => {
    coatMark(scene)
    const blob = scene.getObjectByName('Blob') as THREE.Mesh
    const make = () => {
      const m = blob.clone()
      m.material = (blob.material as THREE.Material).clone()
      m.position.copy(restPos(blob))
      m.scale.copy(restScale(blob))
      return m
    }
    return { twin: make(), copy: make() }
  }, [scene])

  useFrame((_, dt) => {
    const p = progress.current
    const g = mark.current, t = twin.current, c = copy.current
    if (!g || !t || !c) return
    // The real one: to the center as the cube forms around it.
    const keep = seg(p, 0.84, 0.9)
    g.position.x = lerp(-GAP, 0, keep)
    const blob = g.getObjectByName('Blob')
    if (blob) { blob.position.copy(restPos(blob)); blob.scale.copy(restScale(blob)) }
    placeCube(g, cubeTiming(p, 0.86, 0.96))
    // Identical, turning together, until the cube settles the real one at the logo's angle.
    settleMark(g, seg(p, 0.96, 0.99), dt, pointer.current)
    t.rotation.copy(g.rotation)
    c.rotation.copy(g.rotation)
    // The generated one leaves when the edited copy arrives.
    t.visible = p < 0.76
    t.scale.setScalar(1 - seg(p, 0.72, 0.76))
    // The edited copy slides out of the real one, then leaves once it fails to match.
    const out = seg(p, 0.72, 0.77)
    c.visible = out > 0.01 && p < 0.86
    c.position.x = lerp(-GAP, GAP, out)
    c.scale.setScalar(Math.max(0.0001, 1 - seg(p, 0.82, 0.86)))
    const spot = c.getObjectByName('Spot')
    if (spot) spot.visible = p > 0.765
    if (flash.current) flash.current.intensity = 30 * seg(p, 0.32, 0.33) * (1 - seg(p, 0.33, 0.36))
  })

  // Each fingerprint: where it starts (under its photo), where it goes, and how it ends.
  const real = (p: number): BarState => {
    const up = seg(p, 0.44, 0.5)
    return { x: lerp(-GAP, 0, up), y: lerp(START_Y, RECORD_Y, up), grow: seg(p, 0.4, 0.44), scale: lerp(1, RECORD_SCALE, up), color: BONE, opacity: 1 - seg(p, 0.84, 0.9) }
  }
  const check = (p: number): BarState => {
    const up = seg(p, 0.55, 0.59)
    const matched = seg(p, 0.58, 0.6)
    return { x: lerp(-GAP, 0, up), y: lerp(START_Y, CHECK_Y, up), grow: seg(p, 0.54, 0.56), scale: lerp(1, RECORD_SCALE, up), color: TINT.copy(BONE).lerp(ANCHOR, matched * (1 - seg(p, 0.6, 0.63))), opacity: 1 - seg(p, 0.63, 0.66) }
  }
  const generated = (p: number): BarState => {
    const up = seg(p, 0.65, 0.69)
    return { x: lerp(GAP, 0, up), y: lerp(START_Y, CHECK_Y, up), grow: seg(p, 0.64, 0.66), scale: lerp(1, RECORD_SCALE, up), color: TINT.copy(BONE).lerp(REFUSE, seg(p, 0.68, 0.7)), opacity: 1 - seg(p, 0.71, 0.73) }
  }
  const edited = (p: number): BarState => {
    const up = seg(p, 0.78, 0.81)
    return { x: lerp(GAP, 0, up), y: lerp(START_Y, CHECK_Y, up), grow: seg(p, 0.77, 0.79), scale: lerp(1, RECORD_SCALE, up), color: TINT.copy(BONE).lerp(REFUSE, seg(p, 0.805, 0.825)), opacity: 1 - seg(p, 0.83, 0.85) }
  }

  return (
    <>
      <CameraRig progress={progress} compact={compact} />
      <group ref={mark} position={[-GAP, 0, 0]}>
        <primitive object={scene} />
        <pointLight ref={flash} color="#FFFFFF" intensity={0} distance={5} position={[0, 0.5, 1.6]} />
      </group>
      <group ref={twin} position={[GAP, 0, 0]}>
        <primitive object={blobs.twin} />
      </group>
      <group ref={copy} visible={false}>
        <primitive object={blobs.copy} />
        {/* The one changed spot. */}
        <mesh name="Spot" position={[0.22, 0.18, 0.5]}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshBasicMaterial color={BONE} toneMapped={false} />
        </mesh>
      </group>
      <Viewfinder progress={progress} mark={mark} />
      <Record progress={progress} />
      <Bars heights={REAL} progress={progress} drive={real} />
      <Bars heights={REAL} progress={progress} drive={check} />
      <Bars heights={GENERATED} progress={progress} drive={generated} />
      <Bars heights={EDITED} progress={progress} drive={edited} />
    </>
  )
}

useGLTF.preload(MARK_URL, false, true)

export default function ImageryScene({ progress, pointer, active, compact }: SceneProps) {
  return (
    <StoryCanvas active={active} compact={compact}>
      <Story progress={progress} pointer={pointer} compact={compact} />
    </StoryCanvas>
  )
}
