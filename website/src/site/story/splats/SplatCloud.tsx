import { useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { COV_SCALE, TEX_WIDTH, loadSplats, type SplatData } from './splatFile'

// A 3D Gaussian splat scene, drawn in the story's own canvas so it shares depth with the meshes
// around it. Each splat is a quad facing the camera, shaped by its covariance projected to the
// screen; splats are sorted back to front off the main thread and blended in that order.
//
// What the story drives, per frame, through `fx`:
//   reveal    0 to 1, a sweep along x: splats arrive as it passes, small and cyan, then take
//             their own size and color (the drone's pass)
//   edit      0 to 1, everything above editY fades out (the model changed without anyone seeing)
//   collapse  0 to 1, every splat travels to collapseTo and shrinks (into the blob)
//   opacity   overall
//
// When the file keeps view-dependent color (the first order of the capture's spherical harmonics),
// each splat's color shifts with the direction it is seen from, as in the capture app's own viewer.

export type SplatFx = { reveal: number; edit: number; collapse: number; opacity: number }

const VERTEX = /* glsl */ `
precision highp float;
precision highp int;
precision highp usampler2D;
uniform usampler2D uData;
uniform usampler2D uSH;
uniform float uSHScale;
uniform vec3 uCamPos;
uniform vec2 uViewport;
uniform float uReveal;
uniform vec2 uRevealX;
uniform float uOpacity;
uniform float uEditY;
uniform float uEdit;
uniform float uCollapse;
uniform vec3 uCollapseTo;
uniform vec2 uFade;
uniform vec3 uTint;
in float splatIndex;
out vec4 vColor;
out vec2 vPos;

float hash(uint x) { x ^= x >> 16; x *= 0x7feb352du; x ^= x >> 15; x *= 0x846ca68bu; x ^= x >> 16; return float(x) / 4294967295.0; }

void main() {
  uint i = uint(splatIndex);
  ivec2 t = ivec2(int((i * 2u) & ${TEX_WIDTH - 1}u), int((i * 2u) / ${TEX_WIDTH}u));
  uvec4 a = texelFetch(uData, t, 0);
  uvec4 b = texelFetch(uData, t + ivec2(1, 0), 0);
  vec3 center = uintBitsToFloat(a.xyz);
  vec4 color = vec4(float(a.w & 0xffu), float((a.w >> 8) & 0xffu), float((a.w >> 16) & 0xffu), float(a.w >> 24)) / 255.0;
  // View-dependent color: per channel, C1 times the view direction dotted with that channel's vector.
  if (uSHScale > 0.0) {
    uvec4 s = texelFetch(uSH, ivec2(int(i & ${TEX_WIDTH - 1}u), int(i / ${TEX_WIDTH}u)), 0);
    vec3 d = normalize(center - uCamPos);
    vec3 vr = vec3(float(s.x & 255u), float((s.x >> 8) & 255u), float((s.x >> 16) & 255u)) - 128.0;
    vec3 vg = vec3(float(s.x >> 24), float(s.y & 255u), float((s.y >> 8) & 255u)) - 128.0;
    vec3 vb = vec3(float((s.y >> 16) & 255u), float(s.y >> 24), float(s.z & 255u)) - 128.0;
    color.rgb = clamp(color.rgb + 0.4886025 * (uSHScale / 127.0) * vec3(dot(d, vr), dot(d, vg), dot(d, vb)), 0.0, 1.0);
  }
  float h = hash(i);

  // The pass: arrive as the sweep reaches you, a little early or late at random.
  float sweep = (center.x - uRevealX.x) / (uRevealX.y - uRevealX.x);
  float r = smoothstep(0.0, 0.07, uReveal * 1.12 - sweep - h * 0.05);
  // A soft edge to the capture, so it reads as a piece of a place.
  float edge = 1.0 - smoothstep(uFade.x, uFade.y, max(abs(center.x), abs(center.z)));
  float edit = uEdit * smoothstep(uEditY, uEditY + 1.5, center.y);
  float alpha = color.a * r * edge * (1.0 - edit) * uOpacity;
  float size = mix(0.35, 1.0, r);
  color.rgb = mix(uTint, color.rgb, smoothstep(0.3, 1.0, r));
  // Into the blob, staggered.
  float c = smoothstep(h * 0.4, h * 0.4 + 0.6, uCollapse);
  center = mix(center, uCollapseTo, c);
  size *= 1.0 - c * 0.9;
  alpha *= 1.0 - smoothstep(0.6, 1.0, c);

  vec4 cam = modelViewMatrix * vec4(center, 1.0);
  vec4 clip = projectionMatrix * cam;
  float bound = 1.2 * clip.w;
  if (alpha < 0.004 || clip.z < -clip.w || clip.x < -bound || clip.x > bound || clip.y < -bound || clip.y > bound) {
    gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
    return;
  }

  // Covariance in the model, then projected to the screen (the standard EWA projection).
  vec2 c01 = unpackHalf2x16(b.x), c23 = unpackHalf2x16(b.y), c45 = unpackHalf2x16(b.z);
  mat3 sigma = mat3(c01.x, c01.y, c23.x, c01.y, c23.y, c45.x, c23.x, c45.x, c45.y) * (size * size / ${COV_SCALE}.0);
  float fx = projectionMatrix[0][0] * uViewport.x * 0.5, fy = projectionMatrix[1][1] * uViewport.y * 0.5, z = cam.z;
  mat3 J = mat3(-fx / z, 0.0, 0.0, 0.0, -fy / z, 0.0, fx * cam.x / (z * z), fy * cam.y / (z * z), 0.0);
  mat3 T = J * mat3(modelViewMatrix);
  mat3 cov = T * sigma * transpose(T);
  float d00 = cov[0][0] + 0.3, d01 = cov[0][1], d11 = cov[1][1] + 0.3;
  float mid = 0.5 * (d00 + d11), rad = length(vec2(0.5 * (d00 - d11), d01));
  float l1 = mid + rad, l2 = max(mid - rad, 0.1);
  vec2 dir = abs(d01) > 1e-6 ? normalize(vec2(d01, l1 - d00)) : (d00 >= d11 ? vec2(1.0, 0.0) : vec2(0.0, 1.0));
  // The minor axis is the major turned a quarter counter-clockwise, so each quad keeps its
  // front face toward the camera; turned the other way, every splat is culled as a back face.
  vec2 major = min(sqrt(l1), 512.0) * dir, minor = min(sqrt(l2), 512.0) * vec2(-dir.y, dir.x);
  vec2 offset = (position.x * major + position.y * minor) * 2.0 / uViewport;
  gl_Position = vec4(clip.xy / clip.w + offset, clip.z / clip.w, 1.0);
  vPos = position.xy;
  vColor = vec4(color.rgb, alpha);
}`

const FRAGMENT = /* glsl */ `
precision highp float;
in vec4 vColor;
in vec2 vPos;
out vec4 fragColor;
void main() {
  float r2 = dot(vPos, vPos);
  if (r2 > 9.0) discard;
  float a = vColor.a * exp(-0.5 * r2);
  if (a < 0.004) discard;
  fragColor = vec4(vColor.rgb, a);
}`

function build(d: SplatData, opts: { revealX: [number, number]; fade: [number, number]; editY: number; collapseTo: [number, number, number]; tint: THREE.Color }) {
  const tex = new THREE.DataTexture(d.data, TEX_WIDTH, d.height, THREE.RGBAIntegerFormat, THREE.UnsignedIntType)
  tex.internalFormat = 'RGBA32UI'
  tex.minFilter = tex.magFilter = THREE.NearestFilter
  tex.generateMipmaps = false
  tex.needsUpdate = true
  // The view-dependent color, or a 1 x 1 stand-in: an integer sampler needs a texture bound either way.
  const sh = d.sh ? new THREE.DataTexture(d.sh, TEX_WIDTH, d.shHeight, THREE.RGBAIntegerFormat, THREE.UnsignedIntType) : new THREE.DataTexture(new Uint32Array(4), 1, 1, THREE.RGBAIntegerFormat, THREE.UnsignedIntType)
  sh.internalFormat = 'RGBA32UI'
  sh.minFilter = sh.magFilter = THREE.NearestFilter
  sh.generateMipmaps = false
  sh.needsUpdate = true

  const geo = new THREE.InstancedBufferGeometry()
  // Three standard deviations each way.
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-3, -3, 0, 3, -3, 0, 3, 3, 0, -3, 3, 0]), 3))
  geo.setIndex([0, 1, 2, 0, 2, 3])
  const order = new THREE.InstancedBufferAttribute(new Float32Array(d.count), 1)
  order.setUsage(THREE.DynamicDrawUsage)
  geo.setAttribute('splatIndex', order)
  geo.instanceCount = 0 // nothing is drawn until the first sort arrives

  const mat = new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    vertexShader: VERTEX,
    fragmentShader: FRAGMENT,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.NormalBlending,
    side: THREE.DoubleSide, // a splat has no back
    uniforms: {
      uData: { value: tex },
      uSH: { value: sh },
      uSHScale: { value: d.sh ? d.shScale : 0 },
      uCamPos: { value: new THREE.Vector3() },
      uViewport: { value: new THREE.Vector2(1, 1) },
      uReveal: { value: 0 },
      uRevealX: { value: new THREE.Vector2(...opts.revealX) },
      uOpacity: { value: 1 },
      uEditY: { value: opts.editY },
      uEdit: { value: 0 },
      uCollapse: { value: 0 },
      uCollapseTo: { value: new THREE.Vector3(...opts.collapseTo) },
      uFade: { value: new THREE.Vector2(...opts.fade) },
      uTint: { value: opts.tint },
    },
  })
  return { tex, sh, geo, mat, order }
}

export default function SplatCloud({ url, fx, revealX, fade, editY, collapseTo, tint }: {
  url: string
  fx: MutableRefObject<SplatFx>
  revealX: [number, number]
  fade: [number, number]
  editY: number
  collapseTo: [number, number, number]
  tint: THREE.Color
}) {
  const [data, setData] = useState<SplatData | null>(null)
  const mesh = useRef<THREE.Mesh>(null)
  const { camera, gl } = useThree()

  useEffect(() => {
    const ac = new AbortController()
    loadSplats(url, ac.signal).then(setData).catch((e) => { if (!ac.signal.aborted) console.warn(e) })
    return () => ac.abort()
  }, [url])

  // The draw resources are built once per file. Pass the options as constants, so they are too.
  const parts = useMemo(() => (data ? build(data, { revealX, fade, editY, collapseTo, tint }) : null), [data, revealX, fade, editY, collapseTo, tint])
  useEffect(() => () => { if (parts) { parts.tex.dispose(); parts.sh.dispose(); parts.geo.dispose(); parts.mat.dispose() } }, [parts])

  // The sorter. One sort in flight at a time; a new one starts when the view has moved enough.
  const sorter = useRef<{ worker: Worker; busy: boolean; last: Float32Array } | null>(null)
  useEffect(() => {
    if (!data || !parts) return
    const worker = new Worker(new URL('./sort.worker.ts', import.meta.url), { type: 'module' })
    const state = { worker, busy: false, last: new Float32Array(16).fill(NaN) }
    worker.onmessage = (e: MessageEvent<{ order: Float32Array }>) => {
      ;(parts.order.array as Float32Array).set(e.data.order)
      parts.order.needsUpdate = true
      parts.geo.instanceCount = data.count
      state.busy = false
    }
    worker.postMessage({ centers: data.centers.slice() })
    sorter.current = state
    return () => { worker.terminate(); sorter.current = null }
  }, [data, parts])

  const view = useMemo(() => new THREE.Matrix4(), [])
  const size = useMemo(() => new THREE.Vector2(), [])
  useFrame(() => {
    const m = mesh.current, s = sorter.current
    if (!m) return
    // Reached through the mesh, so the frame loop never writes to what a hook returned.
    const u = (m.material as THREE.ShaderMaterial).uniforms
    gl.getDrawingBufferSize(size)
    u.uViewport.value.copy(size)
    // The camera, in the model's own space, for the view-dependent color.
    m.worldToLocal(u.uCamPos.value.copy(camera.position))
    u.uReveal.value = fx.current.reveal
    u.uEdit.value = fx.current.edit
    u.uCollapse.value = fx.current.collapse
    u.uOpacity.value = fx.current.opacity
    m.visible = fx.current.opacity > 0.001 && fx.current.reveal > 0.001
    if (!s || s.busy || !m.visible) return
    view.multiplyMatrices(camera.matrixWorldInverse, m.matrixWorld)
    // Only depth order matters, which is the matrix's third row.
    const e = view.elements
    const moved = Math.abs(e[2] - s.last[2]) + Math.abs(e[6] - s.last[6]) + Math.abs(e[10] - s.last[10]) > 0.004 || Math.abs(e[14] - s.last[14]) > 0.05
    if (!(moved || Number.isNaN(s.last[0]))) return
    s.last.set(e)
    s.busy = true
    s.worker.postMessage({ view: Float32Array.from(e) })
  })

  if (!parts) return null
  return <mesh ref={mesh} geometry={parts.geo} material={parts.mat} frustumCulled={false} renderOrder={10} />
}
