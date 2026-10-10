import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import StoryCanvas from './StoryCanvas'
import { Browser, PANE_BLOB_WIDTH, PANE_PHOTO } from './check'
import { MARK_URL, SLATE, blobAlone, blobWidth, cloneMark, coatMark, cubeTiming, fade, lerp, placeCube, restPos, restScale, seg, settleMark } from './kit'
import type { SceneProps } from './ScrollStory'

// indelible.Infrastructure's use case, as one vegetation record on one utility corridor (Steward,
// 9 October 2026): an illustration, never a real case, and roadmap. The models are the Steward's,
// made from the R-CON deck's capture and record illustrations and prepared by
// docs/products/brand/3d/tools/prep-web-utility.mjs; the check is the browser both endeavors share
// (check.tsx). The blob is the brand's mark throughout. Timed like indelible.Imagery's How it works,
// so the two checks land at the same points.
//
//   0.00 to 0.36  The corridor after clearance. The drone's survey: the cone lights, and the photo
//                 appears in its frame as the blob.
//   0.36 to 0.60  The photo lifts out, the cube forms around it, and its record docks: when (the clock),
//                 which device (the camera), where (the pin).
//   0.60 to 0.86  After a fire, the auditor's browser: the record, the copy received, their
//                 fingerprints, and a line between them: equal.
//   0.86 to 1.00  Held.

const CAPTURE_URL = '/3d/utility-capture.glb'
const RECORD_URL = '/3d/utility-record.glb'

type Progress = SceneProps['progress']
const V = new THREE.Vector3()

// The corridor model stands on its ground, 1.9 wide; scaled up and set a little low.
const CORRIDOR_AT = new THREE.Vector3(0, -0.05, -0.2)
const CORRIDOR_SCALE = 2.3
// The photo's frame in the corridor model, where its painted disc was cut away.
const FRAME = new THREE.Vector3(0.168, 0.754, -0.287)
const PHOTO_BLOB = FRAME.clone().multiplyScalar(CORRIDOR_SCALE).add(CORRIDOR_AT).add(new THREE.Vector3(0, 0, 0.06))
const PHOTO_BLOB_WIDTH = 0.3
const MARK_AT = new THREE.Vector3(0, 0.95, 0)
const MARK_SCALE = 0.75

// The record's three details, docked around the mark, at the deck's places: when above, where and
// which device below, either side. Each is centered on itself and sized by its height.
const DETAILS = [
  { name: 'Clock', at: new THREE.Vector3(0, 2.05, 0), height: 0.5 },
  { name: 'Pin', at: new THREE.Vector3(-1.2, 0.45, 0), height: 0.42 },
  { name: 'Camera', at: new THREE.Vector3(1.2, 0.5, 0), height: 0.38 },
] as const

/** The corridor: the line, the trees, the drone's survey, and the frame its photo appears in. */
function Corridor({ progress }: { progress: Progress }) {
  const { scene } = useGLTF(CAPTURE_URL, false, true)
  const group = useRef<THREE.Group>(null)
  const flash = useRef<THREE.PointLight>(null)
  useFrame(({ clock }) => {
    const p = progress.current, g = group.current
    if (!g) return
    // A short rise into place as it fades in, held through the survey, then a short drop as it goes.
    const rise = seg(p, 0.02, 0.12), leave = seg(p, 0.38, 0.44)
    g.position.copy(CORRIDOR_AT).add(V.set(0, -0.35 * (1 - rise) - 0.35 * leave, 0))
    const shown = rise * (1 - leave)
    g.visible = shown > 0.01
    fade(g, shown)
    // The survey: the cone lights as the photo is taken, and the frame holds it.
    const cone = g.getObjectByName('Cone'), photo = g.getObjectByName('Photo'), drone = g.getObjectByName('Drone')
    if (cone) fade(cone, shown * 0.6 * seg(p, 0.18, 0.24))
    if (photo) fade(photo, shown * seg(p, 0.24, 0.28))
    if (drone) drone.position.copy(restPos(drone)).y += Math.sin(clock.elapsedTime * 2.2) * 0.006
    const shutter = seg(p, 0.24, 0.25) * (1 - seg(p, 0.25, 0.3))
    if (flash.current) flash.current.intensity = shutter * 10
  })
  return (
    <group ref={group} scale={CORRIDOR_SCALE} visible={false}>
      <primitive object={scene} />
      <pointLight ref={flash} color="#FFFFFF" intensity={0} distance={2} position={[0.03, 0.62, 0.3]} />
    </group>
  )
}

/** When, which device, where: the record's details, docked around the mark on fine threads. */
function Details({ progress }: { progress: Progress }) {
  const { scene } = useGLTF(RECORD_URL, false, true)
  const group = useRef<THREE.Group>(null)
  const threads = useRef<THREE.LineSegments>(null)
  const parts = useMemo(() => DETAILS.map((d) => {
    const node = scene.getObjectByName(d.name)!.clone(true)
    const box = new THREE.Box3().setFromObject(node)
    const s = d.height / box.getSize(V).y
    const inner = new THREE.Group()
    inner.add(node)
    node.position.sub(box.getCenter(new THREE.Vector3()))
    inner.scale.setScalar(s)
    inner.position.copy(d.at)
    inner.name = `Detail_${d.name}`
    return inner
  }), [scene])
  const lines = useMemo(() => {
    const v: number[] = []
    // Each thread runs from the edge of the mark toward its detail, stopping short of it.
    DETAILS.forEach((d) => {
      const dir = d.at.clone().sub(MARK_AT).normalize()
      const a = MARK_AT.clone().addScaledVector(dir, 0.75), b = d.at.clone().addScaledVector(dir, -d.height * 0.7)
      v.push(a.x, a.y, a.z, b.x, b.y, b.z)
    })
    return new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(v, 3))
  }, [])
  useFrame(() => {
    const p = progress.current, g = group.current
    if (!g) return
    const out = 1 - seg(p, 0.6, 0.64)
    // Each docks in turn, from a little farther out: when, where, then which device.
    parts.forEach((part, i) => {
      const o = g.getObjectByName(part.name)
      if (!o) return
      const t = seg(p, 0.48 + i * 0.025, 0.54 + i * 0.025)
      o.position.copy(DETAILS[i].at).addScaledVector(V.copy(DETAILS[i].at).sub(MARK_AT).normalize(), 0.4 * (1 - t))
      fade(o, t * out)
    })
    if (threads.current) fade(threads.current, 0.7 * seg(p, 0.54, 0.58) * out)
  })
  return (
    <group ref={group}>
      {parts.map((o) => <primitive key={o.name} object={o} />)}
      <lineSegments ref={threads} geometry={lines} visible={false}><lineBasicMaterial color={SLATE} transparent toneMapped={false} /></lineSegments>
    </group>
  )
}

function CameraRig({ progress, compact }: { progress: Progress; compact: boolean }) {
  const { camera } = useThree()
  const look = useMemo(() => new THREE.Vector3(), [])
  useFrame(() => {
    const p = progress.current
    const b = seg(p, 0.36, 0.48), c = seg(p, 0.58, 0.7)
    const k = compact ? lerp(2.05, 1.7, c) : 1
    // Wide and a little above for the corridor; level and closer for the record; then the browser.
    const d = lerp(lerp(7.4, 6.0, b), 4.2, c) * k + seg(p, 0.86, 1) * 0.3
    look.set(0, lerp(lerp(0.85, 1.2, b), 0.88, c), lerp(-0.3, 0, b))
    const az = lerp(-0.18, 0.05, p), el = lerp(0.24, 0.1, b)
    camera.position.set(look.x + Math.sin(az) * Math.cos(el) * d, look.y + Math.sin(el) * d, look.z + Math.cos(az) * Math.cos(el) * d)
    camera.lookAt(look)
  })
  return null
}

function Story({ progress, pointer, compact }: Omit<SceneProps, 'active'>) {
  const mark = useGLTF(MARK_URL, false, true)
  // Its own copy of the mark: the story above draws the same model in its own canvas.
  const parts = useMemo(() => {
    coatMark(mark.scene)
    const copy = cloneMark(mark.scene)
    const blob = copy.getObjectByName('Blob') as THREE.Mesh
    return { copy, width: blobWidth(blob), blobRest: restPos(blob).clone(), fileBlob: blobAlone(blob, PANE_BLOB_WIDTH) }
  }, [mark.scene])
  const group = useRef<THREE.Group>(null)

  useFrame((_, dt) => {
    const p = progress.current, g = group.current
    if (!g) return
    const at = seg(p, 0.38, 0.48), pane = seg(p, 0.6, 0.7)
    // The photo: in the survey's frame, then held in the mark, then in the auditor's browser.
    const sFrame = PHOTO_BLOB_WIDTH / parts.width, sPane = PANE_BLOB_WIDTH / parts.width
    const s = lerp(lerp(sFrame, MARK_SCALE, at), sPane, pane)
    const target = V.copy(PHOTO_BLOB).lerp(MARK_AT, at).lerp(PANE_PHOTO, pane)
    // Placed so the blob itself, not the mark's center, lands on the target.
    g.scale.setScalar(s)
    g.position.copy(target).addScaledVector(parts.blobRest, -s)
    // Before the corridor settles it moves with it; it appears when the photo is taken.
    g.position.y -= 0.35 * (1 - seg(p, 0.02, 0.12))
    g.visible = p > 0.24
    const blob = g.getObjectByName('Blob')
    if (!blob) return
    blob.position.copy(restPos(blob))
    blob.scale.copy(restScale(blob)).multiplyScalar(Math.max(0.0001, seg(p, 0.24, 0.3)))
    // The cube forms in the hand-off, and clears as the photo goes into the browser, where it is a photo again.
    const t = cubeTiming(p, 0.44, 0.56)
    placeCube(g, { ...t, glass: t.glass * (1 - seg(p, 0.6, 0.66)) })
    if (p > 0.66) g.traverse((o) => { if (o.name.startsWith('Cube_')) o.visible = false })
    settleMark(g, 1, dt, pointer.current)
  })

  return (
    <>
      <CameraRig progress={progress} compact={compact} />
      <Corridor progress={progress} />
      <group ref={group} visible={false}><primitive object={parts.copy} /></group>
      <Details progress={progress} />
      <Browser progress={progress} fileBlob={parts.fileBlob} left="file" />
    </>
  )
}

useGLTF.preload(CAPTURE_URL, false, true)
useGLTF.preload(RECORD_URL, false, true)

export default function UtilityScene({ progress, pointer, active, compact }: SceneProps) {
  return (
    <StoryCanvas active={active} compact={compact}>
      <Story progress={progress} pointer={pointer} compact={compact} />
    </StoryCanvas>
  )
}
