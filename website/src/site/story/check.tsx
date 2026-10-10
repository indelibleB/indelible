import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { ANCHOR, fade, plate, restPos, roundedRect, seg } from './kit'
import type { SceneProps } from './ScrollStory'

// The check, as both endeavors draw it: a browser with the record on the left and the copy received
// on the right, their fingerprints beneath, and a line between them, equal. Made for indelible.Imagery's
// How it works (2 October 2026) and shared with indelible.Infrastructure's use case (9 October 2026),
// whose own generated browser fused its panes and strips into one face (Steward: use whatever makes
// the flow slickest). The browser model is prepared by docs/products/brand/3d/tools/prep-web-howitworks.mjs.

export const CHECK_URL = '/3d/howitworks-check.glb'
export const BROWSER_AT = new THREE.Vector3(0, 0.2, 0) // the browser's model stands on its base, 1.36 tall
export const PANE_PHOTO = new THREE.Vector3(-0.455, 0.98, 0.335) // the record, centered on its pane
export const PANE_FILE = new THREE.Vector3(0.435, 0.98, 0.335) // the copy received, centered on its pane
export const STRIP_URL = '/imagery/fingerprint-strip.webp' // the slide's own pattern, the same on both
export const PANE_BLOB_WIDTH = 0.3
const PANE_WHITE = '#F3F5F8'
const V = new THREE.Vector3()

/** What the left pane is: a phone's photo (Imagery), or a file like the right one (Infrastructure). */
export type LeftPane = 'phone' | 'file'

/** A page with its corner folded, as a group. */
function FilePane({ name, x, file, fold }: { name: string; x: number; file: THREE.BufferGeometry; fold: THREE.BufferGeometry }) {
  return (
    <group name={name} position={[x, 0.78, 0.21]}>
      <mesh geometry={file}><meshStandardMaterial color={PANE_WHITE} roughness={0.55} /></mesh>
      <mesh geometry={fold} position={[0.245, 0.34, 0.002]}><meshStandardMaterial color="#D9DEE7" roughness={0.6} side={THREE.DoubleSide} /></mesh>
    </group>
  )
}

/** The panes and strips, built cleanly at the generated parts' sizes and places, under their names.
 *  The generator had modeled the blob into the panes and drawn the two strips a little differently;
 *  these panes are blank, and both strips carry the slide's one pattern, so they match exactly. */
function Panes({ left }: { left: LeftPane }) {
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
      stripLeft: faces(),
      stripFile: faces(),
    }
  }, [strip])
  return (
    <>
      {left === 'phone' ? (
        <group name="Left_Pane" position={[-0.455, 0.78, 0.21]}>
          <mesh geometry={g.phone}><meshStandardMaterial color={PANE_WHITE} roughness={0.55} /></mesh>
          <mesh geometry={g.notch} position={[0, 0.3, 0.012]}><meshStandardMaterial color="#C9D0DC" roughness={0.6} /></mesh>
        </group>
      ) : (
        <FilePane name="Left_Pane" x={-0.455} file={g.file} fold={g.fold} />
      )}
      <FilePane name="File_Pane" x={0.435} file={g.file} fold={g.fold} />
      <mesh name="Strip_Left" geometry={g.strip} material={g.stripLeft} position={[-0.61, 0.245, 0.18]} />
      <mesh name="Strip_File" geometry={g.strip} material={g.stripFile} position={[0.61, 0.245, 0.18]} />
    </>
  )
}

/** The browser of whoever checks: the record and the copy received, and their fingerprints, side by
 *  side. Its timing is the one both stories share: it rises at 0.6, the copy arrives at 0.66, the
 *  fingerprints slide in at 0.72, and equal is drawn at 0.78. */
export function Browser({ progress, fileBlob, left }: { progress: SceneProps['progress']; fileBlob: THREE.Object3D; left: LeftPane }) {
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
    fade(g.getObjectByName('Left_Pane')!, rise)
    // The copy received arrives from the side, already the same photo.
    const arrive = seg(p, 0.66, 0.72)
    const pane = g.getObjectByName('File_Pane')
    if (pane) { pane.position.copy(restPos(pane)).x += 1.4 * (1 - arrive); fade(pane, arrive) }
    if (file.current) { file.current.position.copy(PANE_FILE).sub(BROWSER_AT).x += 1.4 * (1 - arrive); file.current.visible = arrive > 0.01 }
    // Each fingerprint slides up beneath its photo.
    ;[['Strip_Left', 0.72], ['Strip_File', 0.745]].forEach(([n, at]) => {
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
      <Panes left={left} />
      <group ref={file}><primitive object={fileBlob} /></group>
      <mesh ref={join} position={[0, 0.245, 0.23]} visible={false}>
        <boxGeometry args={[0.54, 0.012, 0.012]} />
        <meshBasicMaterial color={ANCHOR} toneMapped={false} />
      </mesh>
    </group>
  )
}

useGLTF.preload(CHECK_URL, false, true)
useTexture.preload(STRIP_URL)
