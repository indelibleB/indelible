import * as THREE from 'three'

// What every 3D story shares: easing, the brand colors, the mark's parts, and the cube's
// assembly from outside in. The home story is the worked example (Steward approved, 1 October
// 2026); the endeavor stories end the same way, in the mark.

export const MARK_URL = '/3d/indelible-mark-opaline.glb'
export const CYAN = new THREE.Color('#00FFFF')
export const LAVENDER = new THREE.Color('#E3D8FF')
// The brand kit's text and verdict colors (section 05). Verdict colors report results and nothing
// else: anchor for an exact match the person checking re-derived, refusal where the system will not
// give a verdict. Bone and slate are the neutrals for everything that is not a name or a verdict.
export const BONE = new THREE.Color('#F2F4FF')
export const SLATE = new THREE.Color('#8891C2')
export const ANCHOR = new THREE.Color('#00FF88')
export const REFUSE = new THREE.Color('#FF006E')
export const LOGO_ELEVATION = Math.atan(1 / Math.SQRT2) // 35.26 degrees: the logo's corner-on view

/** 0 before a, 1 after b, eased in between. */
export function seg(p: number, a: number, b: number) {
  const t = Math.min(1, Math.max(0, (p - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
export const lerp = THREE.MathUtils.lerp

// The compressed models store each part's position and scale on the part itself, so parts are
// always moved and sized relative to where they rest, never set outright.
export const restPos = (o: THREE.Object3D) => (o.userData.restPos ??= o.position.clone()) as THREE.Vector3
export const restScale = (o: THREE.Object3D) => (o.userData.restScale ??= o.scale.clone()) as THREE.Vector3

export const POST_NAMES = ['Cube_Post_Front', 'Cube_Post_Right', 'Cube_Post_Back', 'Cube_Post_Left'] as const
const CUBE_NAMES = ['Cube_Base', 'Cube_Top', ...POST_NAMES]

const coatedFor = new WeakMap<THREE.Object3D, THREE.MeshPhysicalMaterial>()

/** Gives the cube its glass once per loaded model: a light clear coat over the painted finish, so
 *  reflections move as it turns (kept painted: real glass read worse). Returns the glass. */
export function coatMark(scene: THREE.Object3D) {
  const known = coatedFor.get(scene)
  if (known) return known
  const cube = CUBE_NAMES.map((n) => scene.getObjectByName(n) as THREE.Mesh)
  const glass = cube[0].material as THREE.MeshStandardMaterial
  const coated = new THREE.MeshPhysicalMaterial({
    map: glass.map, normalMap: glass.normalMap, roughnessMap: glass.roughnessMap, metalnessMap: glass.metalnessMap,
    metalness: 0.35, roughness: 0.55, clearcoat: 1, clearcoatRoughness: 0.08, iridescence: 0.55, iridescenceIOR: 1.35,
    transparent: true, opacity: 0, depthWrite: true,
  })
  cube.forEach((c) => { c.material = coated })
  coatedFor.set(scene, coated)
  return coated
}

/** The four posts, in arrival order, with each one's outward direction measured once, in the
 *  mark's own space, while the parts are still at rest. */
export function markPosts(g: THREE.Object3D) {
  const posts = POST_NAMES.map((n) => g.getObjectByName(n))
  posts.forEach((post) => {
    if (post && !post.userData.out) {
      const c = new THREE.Box3().setFromObject(post).getCenter(new THREE.Vector3())
      g.worldToLocal(c)
      post.userData.out = new THREE.Vector3(c.x, 0, c.z).normalize()
    }
  })
  return posts
}

const TMP = new THREE.Vector3()
const snap = (x: number) => 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2)
const LIFT = [0.5, -0.4, 0.3, -0.5]

/** Assembles the cube from outside in, so no part ever crosses the blob, and every part lands
 *  exactly where it sits in the model: the base from below (rise), each post from its own side
 *  with a slight overshoot and settle (slides, front, right, back, left), the top from above
 *  (land). The glass fades in while the parts arrive, then renders solid. */
export function placeCube(g: THREE.Object3D, t: { rise: number; slides: number[]; land: number; glass: number }) {
  const base = g.getObjectByName('Cube_Base'), top = g.getObjectByName('Cube_Top')
  if (!base || !top) return
  const posts = markPosts(g)
  base.visible = t.rise > 0.001
  base.position.copy(restPos(base)).y -= 3 * (1 - t.rise)
  posts.forEach((post, k) => {
    if (!post) return
    const e = snap(t.slides[k])
    post.visible = t.slides[k] > 0.001
    post.position.copy(restPos(post))
      .addScaledVector(post.userData.out as THREE.Vector3, 2.6 * (1 - e))
      .add(TMP.set(0, LIFT[k] * (1 - t.slides[k]), 0))
  })
  top.visible = t.land > 0.001
  top.position.copy(restPos(top)).y += 3 * (1 - t.land)
  const glass = (base as THREE.Mesh).material as THREE.MeshPhysicalMaterial
  glass.opacity = t.glass
  glass.transparent = glass.opacity < 0.999
}

/** The cube's timing over one stretch of progress, a to b, in the home story's proportions. */
export function cubeTiming(p: number, a: number, b: number) {
  const at = (x: number) => a + (b - a) * x
  return {
    rise: seg(p, at(0), at(0.32)),
    slides: [0.05, 0.24, 0.42, 0.61].map((s) => seg(p, at(s), at(s + 0.24))),
    land: seg(p, at(0.76), at(1)),
    glass: seg(p, at(-0.16), at(0.26)),
  }
}

/** Turns the mark slowly, then settles it corner-on at the logo's angle, leaning toward the pointer. */
export function settleMark(g: THREE.Object3D, settle: number, dt: number, pointer: { x: number; y: number }) {
  if (settle < 0.01) g.rotation.y += dt * 0.3
  else g.rotation.y = lerp(g.rotation.y, Math.round(g.rotation.y / (Math.PI * 2)) * Math.PI * 2 + pointer.x * 0.4, 0.08)
  g.rotation.x = lerp(g.rotation.x, -pointer.y * 0.2, 0.06)
}

/** A copy of the mark for a second scene on the same page: a loaded model can sit in only one scene
 *  at a time. Geometry is shared; materials are copied, one copy per original, so the cube's six
 *  parts still share one glass. Call coatMark on the original first. Rest transforms come along. */
export function cloneMark(scene: THREE.Object3D) {
  const copies = new Map<THREE.Material, THREE.Material>()
  const copy = scene.clone(true)
  copy.traverse((o) => {
    // Cloning copies userData as plain data; the saved rest transforms are made vectors again.
    for (const k of ['restPos', 'restScale', 'out']) if (o.userData[k]) o.userData[k] = new THREE.Vector3().copy(o.userData[k])
    const m = o as THREE.Mesh
    if (!m.isMesh) return
    const mat = m.material as THREE.Material
    if (!copies.has(mat)) copies.set(mat, mat.clone())
    m.material = copies.get(mat)!
  })
  return copy
}

/** The blob alone, centered at its group's origin and sized to a given width, with its own material. */
export function blobAlone(blob: THREE.Mesh, width: number) {
  const m = new THREE.Mesh(blob.geometry, (blob.material as THREE.Material).clone())
  blob.geometry.computeBoundingBox()
  const box = blob.geometry.boundingBox!
  const size = box.getSize(new THREE.Vector3()), center = box.getCenter(new THREE.Vector3())
  const s = width / size.x
  m.scale.setScalar(s)
  m.position.copy(center).multiplyScalar(-s)
  const g = new THREE.Group()
  g.add(m)
  return g
}

/** The blob's width in the mark's own units, at rest. */
export function blobWidth(blob: THREE.Mesh) {
  blob.geometry.computeBoundingBox()
  return blob.geometry.boundingBox!.getSize(new THREE.Vector3()).x * restScale(blob).x
}

// Shared by the check scenes (check.tsx) and the use-case stories.

/** Fades every material under an object. Materials are the scene's own, so this is safe to do. */
export function fade(o: THREE.Object3D, opacity: number) {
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

/** A flat plate from an outline, with a slight bevel, its face at z 0. */
export function plate(s: THREE.Shape, depth = 0.05) {
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, bevelSegments: 2, curveSegments: 10 })
  g.translate(0, 0, -depth - 0.006)
  return g
}
export function roundedRect(w: number, h: number, r: number, cut = 0) {
  // Centered; cut takes a corner off at top right, for a page with its corner folded.
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r)
  if (cut) { s.lineTo(x + w, y + h - cut); s.lineTo(x + w - cut, y + h) } else { s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h) }
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y)
  return s
}
