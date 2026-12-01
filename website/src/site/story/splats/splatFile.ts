// Reads the site's compact splat file, written by docs/products/brand/3d/tools/prep-web-splat.mjs
// (the layout is documented there), into what the renderer draws from:
//
//   data     two RGBA32UI texels a splat, in a texture TEX_WIDTH wide:
//            [center x, y, z as float bits, color rgba8] [covariance as six half floats, 0]
//   centers  float x, y, z a splat, for depth sorting
//   sh       when the file keeps view-dependent color: one RGBA32UI texel a splat, its nine bytes
//            packed into three words (the r, g and b vectors), scaled by shScale
//
// Covariance is scaled by COV_SCALE before it is packed, so the smallest splats keep their
// precision in half floats; the shader divides it back out.

export const TEX_WIDTH = 2048
export const COV_SCALE = 1000

export type SplatData = { count: number; data: Uint32Array; height: number; centers: Float32Array; sh: Uint32Array | null; shHeight: number; shScale: number }

const f32 = new Float32Array(1)
const u32 = new Uint32Array(f32.buffer)

/** IEEE half float bits, round to nearest; subnormals flushed to zero. */
function half(v: number) {
  f32[0] = v
  const x = u32[0]
  const sign = (x >>> 16) & 0x8000
  const e = ((x >>> 23) & 0xff) - 127 + 15
  if (e <= 0) return sign
  if (e >= 31) return sign | 0x7c00
  // Adding the rounding bit to the whole lets a mantissa overflow carry into the exponent.
  return (sign | (e << 10) | ((x >>> 13) & 0x3ff)) + ((x >>> 12) & 1)
}
const pack2 = (a: number, b: number) => (half(a) | (half(b) << 16)) >>> 0

export async function loadSplats(url: string, signal?: AbortSignal): Promise<SplatData> {
  const res = await fetch(url, { signal })
  if (!res.ok) throw new Error(`splats: ${res.status} for ${url}`)
  const buf = await res.arrayBuffer()
  const dv = new DataView(buf)
  if (String.fromCharCode(dv.getUint8(0), dv.getUint8(1), dv.getUint8(2), dv.getUint8(3)) !== 'IDSP') throw new Error('splats: not a splat file')
  const version = dv.getUint32(4, true)
  const n = dv.getUint32(8, true)
  const min = [0, 1, 2].map((k) => dv.getFloat32(12 + k * 4, true))
  const max = [0, 1, 2].map((k) => dv.getFloat32(24 + k * 4, true))
  const lsMin = dv.getFloat32(36, true), lsMax = dv.getFloat32(40, true)
  const shScale = version >= 2 ? dv.getFloat32(44, true) : 0
  let o = version >= 2 ? 48 : 44
  const col16 = () => { const a = new Uint16Array(buf.slice(o, o + n * 2)); o += n * 2; return a }
  const px = col16(), py = col16(), pz = col16()
  const sc = new Uint8Array(buf, o, n * 3); o += n * 3
  const rt = new Uint8Array(buf, o, n * 4); o += n * 4
  const co = new Uint8Array(buf, o, n * 4); o += n * 4
  const shBytes = shScale > 0 ? new Uint8Array(buf, o, n * 9) : null

  const height = Math.ceil((n * 2) / TEX_WIDTH)
  const data = new Uint32Array(TEX_WIDTH * height * 4)
  const centers = new Float32Array(n * 3)
  const fdata = new Float32Array(data.buffer)
  const ext = [max[0] - min[0], max[1] - min[1], max[2] - min[2]]
  for (let i = 0; i < n; i++) {
    const x = min[0] + (px[i] / 65535) * ext[0], y = min[1] + (py[i] / 65535) * ext[1], z = min[2] + (pz[i] / 65535) * ext[2]
    centers[i * 3] = x; centers[i * 3 + 1] = y; centers[i * 3 + 2] = z
    // Scale and rotation to covariance: M = R S, sigma = M M^T.
    const s = [0, 1, 2].map((k) => Math.exp(lsMin + (sc[i * 3 + k] / 255) * (lsMax - lsMin)))
    let qw = rt[i * 4] / 127.5 - 1, qx = rt[i * 4 + 1] / 127.5 - 1, qy = rt[i * 4 + 2] / 127.5 - 1, qz = rt[i * 4 + 3] / 127.5 - 1
    const ql = Math.hypot(qw, qx, qy, qz) || 1
    qw /= ql; qx /= ql; qy /= ql; qz /= ql
    const R = [
      1 - 2 * (qy * qy + qz * qz), 2 * (qx * qy - qw * qz), 2 * (qx * qz + qw * qy),
      2 * (qx * qy + qw * qz), 1 - 2 * (qx * qx + qz * qz), 2 * (qy * qz - qw * qx),
      2 * (qx * qz - qw * qy), 2 * (qy * qz + qw * qx), 1 - 2 * (qx * qx + qy * qy),
    ]
    const M = [R[0] * s[0], R[1] * s[1], R[2] * s[2], R[3] * s[0], R[4] * s[1], R[5] * s[2], R[6] * s[0], R[7] * s[1], R[8] * s[2]]
    const c = COV_SCALE
    const xx = (M[0] * M[0] + M[1] * M[1] + M[2] * M[2]) * c
    const xy = (M[0] * M[3] + M[1] * M[4] + M[2] * M[5]) * c
    const xz = (M[0] * M[6] + M[1] * M[7] + M[2] * M[8]) * c
    const yy = (M[3] * M[3] + M[4] * M[4] + M[5] * M[5]) * c
    const yz = (M[3] * M[6] + M[4] * M[7] + M[5] * M[8]) * c
    const zz = (M[6] * M[6] + M[7] * M[7] + M[8] * M[8]) * c
    const t = i * 8
    fdata[t] = x; fdata[t + 1] = y; fdata[t + 2] = z
    data[t + 3] = (co[i * 4] | (co[i * 4 + 1] << 8) | (co[i * 4 + 2] << 16) | (co[i * 4 + 3] << 24)) >>> 0
    data[t + 4] = pack2(xx, xy); data[t + 5] = pack2(xz, yy); data[t + 6] = pack2(yz, zz)
  }
  const shHeight = Math.ceil(n / TEX_WIDTH)
  let sh: Uint32Array | null = null
  if (shBytes) {
    sh = new Uint32Array(TEX_WIDTH * shHeight * 4)
    for (let i = 0; i < n; i++) {
      const b = i * 9
      sh[i * 4] = (shBytes[b] | (shBytes[b + 1] << 8) | (shBytes[b + 2] << 16) | (shBytes[b + 3] << 24)) >>> 0
      sh[i * 4 + 1] = (shBytes[b + 4] | (shBytes[b + 5] << 8) | (shBytes[b + 6] << 16) | (shBytes[b + 7] << 24)) >>> 0
      sh[i * 4 + 2] = shBytes[b + 8]
    }
  }
  return { count: n, data, height, centers, sh, shHeight, shScale }
}

// The story waits for its splats the way it waits for its models (React Suspense), so a story's
// placeholder still stays up until the splats can be drawn. One read a file, kept for the visit.
const reads = new Map<string, { done: boolean; data: SplatData | null; wait: Promise<void> }>()

/** Returns the file's splats, suspending until they have loaded; null if they could not be read. */
export function readSplats(url: string): SplatData | null {
  let r = reads.get(url)
  if (!r) {
    const entry = { done: false, data: null as SplatData | null, wait: Promise.resolve() }
    entry.wait = loadSplats(url).then(
      (d) => { entry.data = d },
      (e) => { console.warn(e) },
    ).finally(() => { entry.done = true })
    reads.set(url, entry)
    r = entry
  }
  if (!r.done) throw r.wait
  return r.data
}

/** Starts reading a file ahead of time, for a story's prefetch. */
export function preloadSplats(url: string) {
  try { readSplats(url) } catch { /* still loading */ }
}
