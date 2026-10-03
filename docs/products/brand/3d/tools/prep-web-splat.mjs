// No packages needed. Usage:
//   node --max-old-space-size=4096 prep-web-splat.mjs <master.ply> <web.bin> <count> [radius] [areaPower] [sh]
// Turns a 3D Gaussian splat capture (the standard .ply layout) into the site's compact splat file.
//
//   1. Up is made +y: the capture is stored y-down, so it is turned half a turn about x.
//   2. The ground is leveled: a plane is fitted to the opaque, low splats and turned flat.
//   3. The sky shell and floaters go: only splats inside a box of the given half-width around the
//      ground's center are kept, and none faint (opacity under 0.1) or huge (over 1.5 units).
//   4. The most visible <count> splats are kept, ranked by opacity times projected area raised to
//      areaPower (default 1). Below 1, small sharp splats survive the cut more often than large soft
//      ones, which keeps fine detail when a budget is tight. A count above what passes keeps them all.
//   5. Only the base color is kept (the view-dependent terms are dropped), and everything is
//      quantized: position 3 x u16 in the box, scale 3 x u8 in log space, rotation 4 x u8,
//      color and opacity 4 x u8. 17 bytes a splat, written column by column so it compresses well.
//   6. With `sh`, the first order of view-dependent color is kept too: for each color channel, the
//      three degree-1 coefficients as one vector v, so the channel gains C1 * dot(view direction, v).
//      They rotate like any vector, so they are turned with the scene; 9 x i8, scaled, +9 bytes.
//
// File layout, little-endian: 'IDSP', u32 version 2, u32 count, f32 min[3], f32 max[3],
// f32 logScaleMin, f32 logScaleMax, f32 shScale (0 without sh), then the columns: x, y, z (u16 each),
// scales (3 x u8), rotations (4 x u8, w x y z, mapped from -1..1), colors (4 x u8, r g b a), and with
// sh, 9 x u8 a splat (r, g, b vectors; value = (byte - 128) / 127 * shScale).
// Splats are written in Morton order, so neighbors in the file are neighbors in space.
import fs from 'fs'

const [src, out, countArg, radiusArg] = process.argv.slice(2)
const COUNT = +countArg || 300000
const R = +radiusArg || 20
const AREA_POW = +process.argv[6] || 1
const SH = process.argv[7] === 'sh'
const buf = fs.readFileSync(src)
const hEnd = buf.indexOf('end_header\n') + 11
const header = buf.subarray(0, hEnd).toString()
const n = +header.match(/element vertex (\d+)/)[1]
const props = [...header.matchAll(/property float (\w+)/g)].map((m) => m[1])
const P = props.length
const I = Object.fromEntries(props.map((p, i) => [p, i]))
const f = new Float32Array(buf.buffer.slice(buf.byteOffset + hEnd, buf.byteOffset + hEnd + n * P * 4))
const C0 = 0.28209479177387814
const sigmoid = (v) => 1 / (1 + Math.exp(-v))

// 1. Half a turn about x: (x, y, z) -> (x, -y, -z); the rotation q becomes (1,0,0,0 as w,x,y,z = 0,1,0,0) * q.
const pos = new Float32Array(n * 3), quat = new Float32Array(n * 4)
// The whole turn applied to the scene, row-major, for the view-dependent color: the half turn first.
let TURN = [1, 0, 0, 0, -1, 0, 0, 0, -1]
for (let i = 0; i < n; i++) {
  const o = i * P
  pos[i * 3] = f[o + I.x]; pos[i * 3 + 1] = -f[o + I.y]; pos[i * 3 + 2] = -f[o + I.z]
  const w = f[o + I.rot_0], x = f[o + I.rot_1], y = f[o + I.rot_2], z = f[o + I.rot_3]
  quat.set([-x, w, -z, y], i * 4)
}

// 2. Level the ground: least-squares plane y = a x + b z + c through opaque splats in the lowest
// third of the central region, then turn by the plane's tilt about z and x.
const opacity = (i) => sigmoid(f[i * P + I.opacity])
{
  const ys = []
  for (let i = 0; i < n; i++) if (Math.abs(pos[i * 3]) < R && Math.abs(pos[i * 3 + 2]) < R && Math.abs(pos[i * 3 + 1]) < R && opacity(i) > 0.6) ys.push(pos[i * 3 + 1])
  ys.sort((a, b) => a - b)
  const yLo = ys[Math.floor(ys.length * 0.05)], yHi = ys[Math.floor(ys.length * 0.4)]
  let sxx = 0, sxz = 0, szz = 0, sx = 0, sz = 0, sy = 0, sxy = 0, szy = 0, m = 0
  for (let i = 0; i < n; i++) {
    const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2]
    if (Math.abs(x) > R || Math.abs(z) > R || y < yLo || y > yHi || opacity(i) < 0.6) continue
    sxx += x * x; sxz += x * z; szz += z * z; sx += x; sz += z; sy += y; sxy += x * y; szy += z * y; m++
  }
  // Solve the 3x3 normal equations by Cramer's rule.
  const A = [[sxx, sxz, sx], [sxz, szz, sz], [sx, sz, m]], B = [sxy, szy, sy]
  const det = (M) => M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0])
  const D = det(A)
  const col = (k) => A.map((row, r) => row.map((v, c) => (c === k ? B[r] : v)))
  const a = det(col(0)) / D, b = det(col(1)) / D
  // The plane's normal is (-a, 1, -b); turn it onto +y.
  const nl = Math.hypot(a, 1, b), nx = -a / nl, ny = 1 / nl, nz = -b / nl
  // Rotation taking (nx, ny, nz) to (0, 1, 0): axis = n x up, angle = acos(ny).
  const ax = -nz, az = nx, s = Math.hypot(ax, az), ang = Math.acos(ny)
  console.log(`level: ${m} ground splats, tilt ${(ang * 180 / Math.PI).toFixed(1)} degrees`)
  if (s > 1e-6) {
    const ux = ax / s, uz = az / s, sh = Math.sin(ang / 2), qw = Math.cos(ang / 2), qx = ux * sh, qz = uz * sh
    const c = Math.cos(ang), sn = Math.sin(ang)
    // The leveling turn as a matrix (Rodrigues, axis (ux, 0, uz)), composed after the half turn.
    const L = [
      c + ux * ux * (1 - c), -uz * sn, ux * uz * (1 - c),
      uz * sn, c, -ux * sn,
      uz * ux * (1 - c), ux * sn, c + uz * uz * (1 - c),
    ]
    TURN = [0, 1, 2].flatMap((r) => [0, 1, 2].map((k) => L[r * 3] * TURN[k] + L[r * 3 + 1] * TURN[3 + k] + L[r * 3 + 2] * TURN[6 + k]))
    for (let i = 0; i < n; i++) {
      const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2]
      // Rodrigues, axis (ux, 0, uz).
      const dot = ux * x + uz * z
      const cx = -uz * y, cy = uz * x - ux * z, cz = ux * y
      pos[i * 3] = x * c + cx * sn + ux * dot * (1 - c)
      pos[i * 3 + 1] = y * c + cy * sn
      pos[i * 3 + 2] = z * c + cz * sn + uz * dot * (1 - c)
      // Compose: q' = (qw, qx, 0, qz) * q.
      const w = quat[i * 4], x2 = quat[i * 4 + 1], y2 = quat[i * 4 + 2], z2 = quat[i * 4 + 3]
      quat[i * 4] = qw * w - qx * x2 - qz * z2
      quat[i * 4 + 1] = qw * x2 + qx * w - qz * y2
      quat[i * 4 + 2] = qw * y2 + qz * x2 - qx * z2
      quat[i * 4 + 3] = qw * z2 + qz * w + qx * y2
    }
  }
}

// Center on the ground: the median of opaque splats in x and z, and their 5th percentile in y.
const median = (a, q = 0.5) => { const s = Float32Array.from(a).sort(); return s[Math.floor(q * (s.length - 1))] }
{
  const xs = [], ys = [], zs = []
  for (let i = 0; i < n; i++) if (Math.abs(pos[i * 3]) < R && Math.abs(pos[i * 3 + 2]) < R && Math.abs(pos[i * 3 + 1]) < R && opacity(i) > 0.6) { xs.push(pos[i * 3]); ys.push(pos[i * 3 + 1]); zs.push(pos[i * 3 + 2]) }
  const cx = median(xs), cy = median(ys, 0.05), cz = median(zs)
  for (let i = 0; i < n; i++) { pos[i * 3] -= cx; pos[i * 3 + 1] -= cy; pos[i * 3 + 2] -= cz }
  console.log(`center: ${cx.toFixed(2)} ${cy.toFixed(2)} ${cz.toFixed(2)}`)
}

// 3 and 4. Crop, filter, rank.
const keep = []
for (let i = 0; i < n; i++) {
  const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2]
  if (Math.abs(x) > R || Math.abs(z) > R || y < -R * 0.25 || y > R * 1.25) continue
  const o = i * P, op = opacity(i)
  const s0 = f[o + I.scale_0], s1 = f[o + I.scale_1], s2 = f[o + I.scale_2]
  if (op < 0.1 || Math.exp(Math.max(s0, s1, s2)) > 1.5) continue
  // Projected area, roughly: the two largest axes.
  const e = [s0, s1, s2].sort((a, b) => b - a)
  keep.push({ i, score: op * Math.exp((e[0] + e[1]) * AREA_POW) })
}
keep.sort((a, b) => b.score - a.score)
const sel = keep.slice(0, COUNT).map((k) => k.i)
console.log(`kept ${sel.length} of ${n} (${keep.length} passed the crop and filters)`)

// Bounds and log-scale range.
const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity]
let lsMin = Infinity, lsMax = -Infinity
for (const i of sel) {
  for (let k = 0; k < 3; k++) { min[k] = Math.min(min[k], pos[i * 3 + k]); max[k] = Math.max(max[k], pos[i * 3 + k]) }
  for (const s of ['scale_0', 'scale_1', 'scale_2']) { const v = f[i * P + I[s]]; lsMin = Math.min(lsMin, v); lsMax = Math.max(lsMax, v) }
}
lsMin = Math.max(lsMin, -12)

// Morton order.
const q16 = (v, k) => Math.round(((v - min[k]) / (max[k] - min[k])) * 65535)
const spread = (v) => { v &= 0x3ff; v = (v | (v << 16)) & 0x30000ff; v = (v | (v << 8)) & 0x300f00f; v = (v | (v << 4)) & 0x30c30c3; return (v | (v << 2)) & 0x9249249 }
const morton = (i) => spread(q16(pos[i * 3], 0) >> 6) | (spread(q16(pos[i * 3 + 1], 1) >> 6) << 1) | (spread(q16(pos[i * 3 + 2], 2) >> 6) << 2)
sel.sort((a, b) => morton(a) - morton(b))

// 5. Write.
const N = sel.length
const head = Buffer.alloc(4 + 4 + 4 + 24 + 8 + 4)
head.write('IDSP', 0); head.writeUInt32LE(2, 4); head.writeUInt32LE(N, 8)
min.forEach((v, k) => head.writeFloatLE(v, 12 + k * 4)); max.forEach((v, k) => head.writeFloatLE(v, 24 + k * 4))
head.writeFloatLE(lsMin, 36); head.writeFloatLE(lsMax, 40)
const px = new Uint16Array(N), py = new Uint16Array(N), pz = new Uint16Array(N)
const sc = new Uint8Array(N * 3), rt = new Uint8Array(N * 4), co = new Uint8Array(N * 4)
const u8 = (v) => Math.max(0, Math.min(255, Math.round(v)))
sel.forEach((i, j) => {
  const o = i * P
  px[j] = q16(pos[i * 3], 0); py[j] = q16(pos[i * 3 + 1], 1); pz[j] = q16(pos[i * 3 + 2], 2)
  ;['scale_0', 'scale_1', 'scale_2'].forEach((s, k) => { sc[j * 3 + k] = u8(((Math.max(lsMin, f[o + I[s]]) - lsMin) / (lsMax - lsMin)) * 255) })
  const q = quat.subarray(i * 4, i * 4 + 4), ql = Math.hypot(...q) || 1
  for (let k = 0; k < 4; k++) rt[j * 4 + k] = u8((q[k] / ql) * 127.5 + 127.5)
  for (let k = 0; k < 3; k++) co[j * 4 + k] = u8((0.5 + C0 * f[o + I['f_dc_' + k]]) * 255)
  co[j * 4 + 3] = u8(opacity(i) * 255)
})
// 6. The view-dependent color: per channel, v = (-c2, -c0, c1) from the degree-1 coefficients (the
// basis is -y, z, -x), turned with the scene. Scaled by their 99.9th percentile magnitude.
const parts = [head, Buffer.from(px.buffer), Buffer.from(py.buffer), Buffer.from(pz.buffer), Buffer.from(sc), Buffer.from(rt), Buffer.from(co)]
if (SH) {
  const v = new Float32Array(N * 9)
  sel.forEach((i, j) => {
    for (let ch = 0; ch < 3; ch++) {
      const o = i * P + I[`f_rest_${ch * 15}`]
      const a = [-f[o + 2], -f[o], f[o + 1]]
      for (let r = 0; r < 3; r++) v[j * 9 + ch * 3 + r] = TURN[r * 3] * a[0] + TURN[r * 3 + 1] * a[1] + TURN[r * 3 + 2] * a[2]
    }
  })
  const mags = Float32Array.from(v, Math.abs).sort()
  const shScale = mags[Math.floor(mags.length * 0.999)] || 1
  head.writeFloatLE(shScale, 44)
  parts.push(Buffer.from(Uint8Array.from(v, (x) => u8(Math.max(-1, Math.min(1, x / shScale)) * 127 + 128))))
  console.log(`view-dependent color kept, scale ${shScale.toFixed(3)}`)
}
const file = Buffer.concat(parts)
fs.writeFileSync(out, file)
console.log(`wrote ${out}: ${N} splats, ${(file.length / 1e6).toFixed(2)} MB; box ${min.map((v) => v.toFixed(1))} to ${max.map((v) => v.toFixed(1))}`)
