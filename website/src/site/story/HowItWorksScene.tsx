import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import StoryCanvas from './StoryCanvas'
import { BONE, MARK_URL, SLATE, fade, blobAlone, blobWidth, cloneMark, coatMark, cubeTiming, lerp, placeCube, restPos, restScale, seg, settleMark } from './kit'
import type { SceneProps } from './ScrollStory'
import { Browser, PANE_BLOB_WIDTH, PANE_PHOTO } from './check'

// indelible.Imagery's How it works, as one claim at one house (Steward, 2 October 2026). The models
// are the Steward's, made from the Startup World Cup slide's illustrations and prepared by
// docs/products/brand/3d/tools/prep-web-howitworks.mjs; the blob is the brand's mark throughout.
// The story above this one is general (taken or generated); this one is the insurance case.
//
//   0.00 to 0.36  Damage at a house. The phone rises; the photo is taken: the blob, on its screen.
//   0.36 to 0.60  The photo lifts out, the cube forms around it, and its fingerprint is pressed on,
//                 its thread running up to the public record.
//   0.60 to 0.86  The carrier's browser. The photo it received arrives beside the one taken; their
//                 fingerprints slide in beneath, and a line joins them: equal.
//   0.86 to 1.00  Held.

const PHONE_URL = '/3d/howitworks-capture.glb'
const PRINT_URL = '/3d/howitworks-fingerprint.glb'

type Progress = SceneProps['progress']
const V = new THREE.Vector3()
const V2 = new THREE.Color()
const GROUND = new THREE.Color('#0A0E27') // the kit's deep space, the page behind the scene

// Where things stand, in the scene. The phone's model stands on its base, 1.9 tall, screen to +z.
const PHONE_AT = new THREE.Vector3(0, -0.25, 0)
const SCREEN_BLOB = new THREE.Vector3(0, 0.72, 0.2) // the photo, on the phone's screen
const MARK_AT = new THREE.Vector3(0, 0.85, 0) // the photo, held in the mark
const MARK_SCALE = 0.75
/** The house, in the slide's thin line style, and the damage: a crack through a window and down the wall. */
function House({ progress }: { progress: Progress }) {
  const house = useRef<THREE.LineSegments>(null)
  const crack = useRef<THREE.LineSegments>(null)
  const geo = useMemo(() => {
    const pairs = (pts: number[][]) => pts.slice(1).flatMap((p, i) => [...pts[i], 0, ...p, 0])
    const outline = [
      ...pairs([[-1.6, -0.2], [-1.6, 1.9]]), ...pairs([[1.6, -0.2], [1.6, 1.9]]),
      ...pairs([[-2.0, 1.6], [0, 3.3], [2.0, 1.6]]),
      ...pairs([[0.9, 2.535], [0.9, 3.0], [1.3, 3.0], [1.3, 2.195]]), // the chimney
      ...pairs([[-1.2, 0.6], [-0.5, 0.6], [-0.5, 1.3], [-1.2, 1.3], [-1.2, 0.6]]), // the window
      ...pairs([[0.6, -0.2], [0.6, 0.9], [1.1, 0.9], [1.1, -0.2]]), // the door
      ...pairs([[-2.4, -0.2], [2.4, -0.2]]), // the ground
    ]
    const damage = [
      ...pairs([[-1.2, 1.24], [-1.02, 1.02], [-0.92, 1.12], [-0.76, 0.86], [-0.62, 0.92], [-0.5, 0.62]]),
      ...pairs([[-0.92, 1.12], [-0.86, 1.3]]),
      ...pairs([[-0.5, 0.62], [-0.42, 0.38], [-0.47, 0.14], [-0.33, -0.08]]),
    ]
    const g = (v: number[]) => new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(v, 3))
    return { outline: g(outline), damage: g(damage) }
  }, [])
  useFrame(() => {
    const p = progress.current
    const gone = 1 - seg(p, 0.36, 0.42)
    // Each draws in, line by line, then fades as the photo leaves the scene.
    const h = house.current, c = crack.current
    if (h) { h.geometry.setDrawRange(0, Math.ceil(seg(p, 0, 0.08) * h.geometry.attributes.position.count / 2) * 2); fade(h, gone * 0.75) }
    if (c) { c.geometry.setDrawRange(0, Math.ceil(seg(p, 0.07, 0.14) * c.geometry.attributes.position.count / 2) * 2); fade(c, gone) }
  })
  return (
    <group position={[0, 0, -1.4]}>
      <lineSegments ref={house} geometry={geo.outline}><lineBasicMaterial color={SLATE} transparent toneMapped={false} /></lineSegments>
      <lineSegments ref={crack} geometry={geo.damage}><lineBasicMaterial color={BONE} transparent toneMapped={false} /></lineSegments>
    </group>
  )
}

/** The phone. Its painted blob is covered by a blank screen, and the photo appears on it as the brand's blob. */
function Phone({ progress }: { progress: Progress }) {
  const { scene } = useGLTF(PHONE_URL, false, true)
  const group = useRef<THREE.Group>(null)
  const body = useRef<THREE.Group>(null)
  const screen = useRef<THREE.MeshBasicMaterial>(null)
  const flash = useRef<THREE.PointLight>(null)
  const shape = useMemo(() => {
    const w = 0.84, h = 1.56, r = 0.09, s = new THREE.Shape()
    s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r)
    s.lineTo(w / 2, h / 2 - r); s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2); s.lineTo(-w / 2 + r, h / 2)
    s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); s.lineTo(-w / 2, -h / 2 + r); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2)
    return new THREE.ShapeGeometry(s, 8)
  }, [])
  useFrame(() => {
    const p = progress.current, g = group.current
    if (!g) return
    // A short rise into place as it fades in, held while the photo is taken, then a short drop as it
    // fades out: never a long slide, which would cross the caption being read.
    const rise = seg(p, 0.08, 0.18), leave = seg(p, 0.38, 0.44)
    g.position.copy(PHONE_AT).add(V.set(0, -0.35 * (1 - rise) - 0.35 * leave, 0))
    const shown = rise * (1 - leave)
    g.visible = shown > 0.01
    if (body.current) fade(body.current, shown)
    // The screen stays opaque, fading from the page's navy instead, so the painted blob it covers
    // never shows through while the phone fades.
    const shutter = seg(p, 0.24, 0.25) * (1 - seg(p, 0.25, 0.3))
    if (screen.current) screen.current.color.copy(GROUND).lerp(V2.setRGB(0.93 + shutter * 0.07, 0.95 + shutter * 0.05, 0.97 + shutter * 0.03), shown)
    if (flash.current) flash.current.intensity = shutter * 12
  })
  return (
    <group ref={group} visible={false}>
      <group ref={body}><primitive object={scene} /></group>
      <mesh geometry={shape} position={[0, 0.95, 0.063]}><meshBasicMaterial ref={screen} color="#EEF2F7" toneMapped={false} /></mesh>
      <pointLight ref={flash} color="#FFFFFF" intensity={0} distance={3} position={[0, 1, 0.8]} />
    </group>
  )
}

function CameraRig({ progress, compact }: { progress: Progress; compact: boolean }) {
  const { camera } = useThree()
  const look = useMemo(() => new THREE.Vector3(), [])
  useFrame(() => {
    const p = progress.current
    const b = seg(p, 0.36, 0.48), c = seg(p, 0.58, 0.7)
    const k = compact ? 1.7 : 1
    const d = lerp(lerp(6.2, 4.6, b), 4.2, c) * k + seg(p, 0.86, 1) * 0.3
    look.set(0, lerp(lerp(1.1, 0.85, b), 0.88, c), lerp(-0.4, 0, b))
    const az = lerp(-0.12, 0.05, p), el = 0.12
    camera.position.set(look.x + Math.sin(az) * Math.cos(el) * d, look.y + Math.sin(el) * d, look.z + Math.cos(az) * Math.cos(el) * d)
    camera.lookAt(look)
  })
  return null
}

function Story({ progress, pointer, compact }: Omit<SceneProps, 'active'>) {
  const mark = useGLTF(MARK_URL, false, true)
  const print = useGLTF(PRINT_URL, false, true)
  // Its own copy of the mark: the story above draws the same model in its own canvas.
  const parts = useMemo(() => {
    coatMark(mark.scene)
    const copy = cloneMark(mark.scene)
    const blob = copy.getObjectByName('Blob') as THREE.Mesh
    const width = blobWidth(blob)
    // The fingerprint, centered on itself, pressed onto the front of the blob; the thread runs on from it.
    const fp = print.scene.getObjectByName('Fingerprint')!
    const c = new THREE.Box3().setFromObject(fp).getCenter(new THREE.Vector3())
    const inner = print.scene.clone(true)
    inner.position.copy(c).multiplyScalar(-1)
    const fingerprint = new THREE.Group()
    fingerprint.name = 'Print'
    fingerprint.add(inner)
    fingerprint.position.copy(restPos(blob)).add(V.set(0.15, 0.2, width * 0.42))
    fingerprint.scale.setScalar(1.1)
    copy.add(fingerprint)
    return { copy, width, blobRest: restPos(blob).clone(), fileBlob: blobAlone(blob, PANE_BLOB_WIDTH) }
  }, [mark.scene, print.scene])
  const group = useRef<THREE.Group>(null)

  useFrame((_, dt) => {
    const p = progress.current, g = group.current
    if (!g) return
    const at = seg(p, 0.38, 0.48), pane = seg(p, 0.6, 0.7)
    // The photo: on the phone's screen, then held in the mark, then in the carrier's browser.
    const sScreen = 0.62 / parts.width, sPane = PANE_BLOB_WIDTH / parts.width
    const s = lerp(lerp(sScreen, MARK_SCALE, at), sPane, pane)
    const target = V.copy(SCREEN_BLOB).lerp(MARK_AT, at).lerp(PANE_PHOTO, pane)
    // Placed so the blob itself, not the mark's center, lands on the target.
    g.scale.setScalar(s)
    g.position.copy(target).addScaledVector(parts.blobRest, -s)
    // Before the phone settles it moves with it; it appears when the photo is taken.
    g.position.y -= 0.35 * (1 - seg(p, 0.08, 0.18))
    g.visible = p > 0.24
    // Scene objects are reached through the group, so the frame loop never writes to a hook's value.
    const blob = g.getObjectByName('Blob'), print = g.getObjectByName('Print')
    if (!blob || !print) return
    blob.position.copy(restPos(blob))
    blob.scale.copy(restScale(blob)).multiplyScalar(Math.max(0.0001, seg(p, 0.24, 0.3)))
    // The cube forms in the hand-off, and clears as the photo goes into the browser, where it is a photo again.
    const t = cubeTiming(p, 0.44, 0.56)
    placeCube(g, { ...t, glass: t.glass * (1 - seg(p, 0.6, 0.66)) })
    if (p > 0.66) g.traverse((o) => { if (o.name.startsWith('Cube_')) o.visible = false })
    // The fingerprint is pressed on, its thread running up to the record, and it goes as the browser arrives.
    const press = seg(p, 0.52, 0.56)
    print.scale.setScalar(1.1 * lerp(1.4, 1, press))
    fade(print, press * (1 - seg(p, 0.6, 0.64)))
    settleMark(g, 1, dt, pointer.current)
  })

  return (
    <>
      <CameraRig progress={progress} compact={compact} />
      <House progress={progress} />
      <Phone progress={progress} />
      <group ref={group} visible={false}><primitive object={parts.copy} /></group>
      <Browser progress={progress} fileBlob={parts.fileBlob} left="phone" />
    </>
  )
}

useGLTF.preload(PHONE_URL, false, true)
useGLTF.preload(PRINT_URL, false, true)

export default function HowItWorksScene({ progress, pointer, active, compact }: SceneProps) {
  return (
    <StoryCanvas active={active} compact={compact}>
      <Story progress={progress} pointer={pointer} compact={compact} />
    </StoryCanvas>
  )
}
