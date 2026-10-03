import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useGLTF, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import StoryCanvas from './StoryCanvas'
import { ANCHOR, BONE, MARK_URL, SLATE, blobAlone, blobWidth, cloneMark, coatMark, cubeTiming, lerp, placeCube, restPos, restScale, seg, settleMark } from './kit'
import type { SceneProps } from './ScrollStory'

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
const CHECK_URL = '/3d/howitworks-check.glb'

type Progress = SceneProps['progress']
const V = new THREE.Vector3()
const V2 = new THREE.Color()
const GROUND = new THREE.Color('#0A0E27') // the kit's deep space, the page behind the scene

// Where things stand, in the scene. The phone's model stands on its base, 1.9 tall, screen to +z.
const PHONE_AT = new THREE.Vector3(0, -0.25, 0)
const SCREEN_BLOB = new THREE.Vector3(0, 0.72, 0.2) // the photo, on the phone's screen
const MARK_AT = new THREE.Vector3(0, 0.85, 0) // the photo, held in the mark
const MARK_SCALE = 0.75
const BROWSER_AT = new THREE.Vector3(0, 0.2, 0) // the browser's model stands on its base, 1.36 tall
const PANE_PHOTO = new THREE.Vector3(-0.455, 0.98, 0.335) // the photo taken, centered on its pane
const PANE_FILE = new THREE.Vector3(0.435, 0.98, 0.335) // the photo received, centered on its pane
const STRIP_URL = '/imagery/fingerprint-strip.webp' // the slide's own pattern, the same on both
const PANE_WHITE = '#F3F5F8'
const PANE_BLOB_WIDTH = 0.3

/** Fades every material under an object. Materials are the scene's own, so this is safe to do. */
function fade(o: THREE.Object3D, opacity: number) {
  o.visible = opacity > 0.01
  o.traverse((c) => {
    const mat = (c as THREE.Mesh).material as THREE.Material | THREE.Material[] | undefined
    if (!mat) return
    for (const m of Array.isArray(mat) ? mat : [mat]) {
      m.transparent = opacity < 0.999
      m.opacity = opacity
    }
  })
}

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

/** A flat plate from an outline, with a slight bevel, its face at z 0. */
function plate(s: THREE.Shape, depth = 0.05) {
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, bevelSegments: 2, curveSegments: 10 })
  g.translate(0, 0, -depth - 0.006)
  return g
}
function roundedRect(w: number, h: number, r: number, cut = 0) {
  // Centered; cut takes a corner off at top right, for a page with its corner folded.
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r)
  if (cut) { s.lineTo(x + w, y + h - cut); s.lineTo(x + w - cut, y + h) } else { s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h) }
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y)
  return s
}

/** The panes and strips, built cleanly at the generated parts' sizes and places, under their names.
 *  The generator had modeled the blob into the panes and drawn the two strips a little differently;
 *  these panes are blank, and both strips carry the slide's one pattern, so they match exactly. */
function Panes() {
  const strip = useTexture(STRIP_URL, (t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8 })
  const g = useMemo(() => {
    // Each strip has its own materials, so each fades on its own; the pattern is on the front face (+z).
    const faces = () => [0, 1, 2, 3, 4, 5].map((i) => new THREE.MeshStandardMaterial(i === 4 ? { map: strip, roughness: 0.6 } : { color: PANE_WHITE, roughness: 0.55 }))
    const fold = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(-0.1, 0), new THREE.Vector2(0, -0.1)])
    return {
      phone: plate(roundedRect(0.41, 0.68, 0.05)),
      notch: plate(roundedRect(0.12, 0.03, 0.012), 0.01),
      file: plate(roundedRect(0.49, 0.68, 0.03, 0.1)),
      fold: new THREE.ShapeGeometry(fold),
      strip: new THREE.BoxGeometry(0.68, 0.19, 0.06),
      stripPhone: faces(),
      stripFile: faces(),
    }
  }, [strip])
  return (
    <>
      <group name="Phone_Pane" position={[-0.455, 0.78, 0.21]}>
        <mesh geometry={g.phone}><meshStandardMaterial color={PANE_WHITE} roughness={0.55} /></mesh>
        <mesh geometry={g.notch} position={[0, 0.3, 0.012]}><meshStandardMaterial color="#C9D0DC" roughness={0.6} /></mesh>
      </group>
      <group name="File_Pane" position={[0.435, 0.78, 0.21]}>
        <mesh geometry={g.file}><meshStandardMaterial color={PANE_WHITE} roughness={0.55} /></mesh>
        <mesh geometry={g.fold} position={[0.245, 0.34, 0.002]}><meshStandardMaterial color="#D9DEE7" roughness={0.6} side={THREE.DoubleSide} /></mesh>
      </group>
      <mesh name="Strip_Phone" geometry={g.strip} material={g.stripPhone} position={[-0.61, 0.245, 0.18]} />
      <mesh name="Strip_File" geometry={g.strip} material={g.stripFile} position={[0.61, 0.245, 0.18]} />
    </>
  )
}

/** The carrier's browser: the photo taken and the photo received, and their fingerprints, side by side. */
function Browser({ progress, fileBlob }: { progress: Progress; fileBlob: THREE.Object3D }) {
  const { scene } = useGLTF(CHECK_URL, false, true)
  const group = useRef<THREE.Group>(null)
  const file = useRef<THREE.Group>(null)
  const join = useRef<THREE.Mesh>(null)
  useFrame(() => {
    const p = progress.current, g = group.current
    if (!g) return
    const rise = seg(p, 0.6, 0.68)
    g.position.copy(BROWSER_AT).add(V.set(0, -0.25 * (1 - rise), 0))
    fade(g.getObjectByName('Browser_Body')!, rise)
    fade(g.getObjectByName('Browser_Bar')!, rise)
    fade(g.getObjectByName('Phone_Pane')!, rise)
    // The photo received arrives from the side, already the same photo.
    const arrive = seg(p, 0.66, 0.72)
    const pane = g.getObjectByName('File_Pane')
    if (pane) { pane.position.copy(restPos(pane)).x += 1.4 * (1 - arrive); fade(pane, arrive) }
    if (file.current) { file.current.position.copy(PANE_FILE).sub(BROWSER_AT).x += 1.4 * (1 - arrive); file.current.visible = arrive > 0.01 }
    // Each fingerprint slides up beneath its photo.
    ;[['Strip_Phone', 0.72], ['Strip_File', 0.745]].forEach(([n, at]) => {
      const s = g.getObjectByName(n as string), t = seg(p, at as number, (at as number) + 0.035)
      if (s) { s.position.copy(restPos(s)).y -= 0.25 * (1 - t); fade(s, t) }
    })
    // Equal: a line drawn between them, in the kit's anchor green, its color for an exact match
    // re-derived by the person checking. No glow: the kit adds none, and it washed the browser out.
    const eq = seg(p, 0.78, 0.82)
    if (join.current) { join.current.scale.x = Math.max(0.001, eq); join.current.visible = eq > 0.001 }
  })
  return (
    <group ref={group} position={BROWSER_AT}>
      <primitive object={scene} />
      <Panes />
      <group ref={file}><primitive object={fileBlob} /></group>
      <mesh ref={join} position={[0, 0.245, 0.23]} visible={false}>
        <boxGeometry args={[0.54, 0.012, 0.012]} />
        <meshBasicMaterial color={ANCHOR} toneMapped={false} />
      </mesh>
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
      <Browser progress={progress} fileBlob={parts.fileBlob} />
    </>
  )
}

useGLTF.preload(PHONE_URL, false, true)
useGLTF.preload(PRINT_URL, false, true)
useGLTF.preload(CHECK_URL, false, true)
useTexture.preload(STRIP_URL)

export default function HowItWorksScene({ progress, pointer, active, compact }: SceneProps) {
  return (
    <StoryCanvas active={active} compact={compact}>
      <Story progress={progress} pointer={pointer} compact={compact} />
    </StoryCanvas>
  )
}
