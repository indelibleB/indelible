// Run from a folder with these packages installed: @gltf-transform/core, @gltf-transform/functions,
// @gltf-transform/extensions, meshoptimizer, sharp. Usage:
//   node prep-web-howitworks.mjs <3d folder> <out folder>
// Prepares the Steward's three How it works models (roninHowItWorksStep1Capture, ...Step2Fingerprint,
// ...Step3AnyoneVerifies, each base_basic_pbr.glb), made from the Startup World Cup slide's
// illustrations, for indelible.Imagery's How it works story:
//
//   capture      the phone, one part. Its painted blob is covered on the site by the brand's 3D blob.
//   fingerprint  the fingerprint and its thread only. Their cube and blob are dropped, because the
//                brand's mark is the blob in the cube; the patch of blob the fingerprint was modeled
//                on is cut away by its texture color.
//   check        the browser and its bar. The panes and fingerprint strips are dropped: the
//                generator modeled the blob into the panes' surface and drew the two strips a little
//                differently, so the site builds both panes cleanly and gives both strips the
//                slide's own, identical pattern. The equals sign is recolored from cyan to the brand
//                kit's anchor green, its color for an exact match.
//
// Each is simplified to a web budget, its textures compressed to 1024 px WebP, its geometry with meshopt.
import { NodeIO, PropertyType } from '@gltf-transform/core'
import { ALL_EXTENSIONS } from '@gltf-transform/extensions'
import { simplifyPrimitive, weld, dedup, prune, textureCompress, meshopt, compactPrimitive } from '@gltf-transform/functions'
import { MeshoptSimplifier, MeshoptEncoder } from 'meshoptimizer'
import sharp from 'sharp'
import path from 'path'

const [src, outDir] = process.argv.slice(2)
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder })
await MeshoptSimplifier.ready

const STEPS = [
  { folder: 'roninHowItWorksStep1Capture', out: 'howitworks-capture.glb', parts: { model: ['Phone', 0.08] } },
  { folder: 'roninHowItWorksStep2Fingerprint', out: 'howitworks-fingerprint.glb', parts: { 'root.2': ['Fingerprint', 0.2], 'root.3': ['Thread', 0.3] }, drop: ['root.0', 'root.1'], cutTeal: 'root.2' },
  {
    folder: 'roninHowItWorksStep3AnyoneVerifies', out: 'howitworks-check.glb',
    parts: { 'root.0': ['Browser_Body', 0.3], 'root.1': ['Browser_Bar', 0.2] },
    drop: ['root.2', 'root.3', 'root.4', 'root.5'],
    anchor: 'Browser_Body',
  },
]

/** Removes the triangles whose texture color, at their center, is the illustrations' teal. */
async function cutTeal(prim) {
  const tex = prim.getMaterial().getBaseColorTexture()
  const { data, info } = await sharp(Buffer.from(tex.getImage())).raw().toBuffer({ resolveWithObject: true })
  const uv = prim.getAttribute('TEXCOORD_0'), idx = prim.getIndices()
  const keep = []
  const a = [0, 0], b = [0, 0], c = [0, 0]
  for (let t = 0; t < idx.getCount(); t += 3) {
    const i = idx.getScalar(t), j = idx.getScalar(t + 1), k = idx.getScalar(t + 2)
    uv.getElement(i, a); uv.getElement(j, b); uv.getElement(k, c)
    const u = (a[0] + b[0] + c[0]) / 3, v = (a[1] + b[1] + c[1]) / 3
    const x = Math.min(info.width - 1, Math.max(0, Math.floor(u * info.width))), y = Math.min(info.height - 1, Math.max(0, Math.floor(v * info.height)))
    const o = (y * info.width + x) * info.channels
    const r = data[o], g = data[o + 1], bl = data[o + 2]
    if (!(g > r + 40 && bl > r + 40)) keep.push(i, j, k)
  }
  console.log(`  cut ${(idx.getCount() - keep.length) / 3} teal triangles of ${idx.getCount() / 3}`)
  idx.setArray(new Uint32Array(keep))
  compactPrimitive(prim)
}

/** Recolors a texture's cyan to the kit's anchor green (#00FF88), keeping each texel's shading. */
async function cyanToAnchor(tex) {
  const { data, info } = await sharp(Buffer.from(tex.getImage())).raw().toBuffer({ resolveWithObject: true })
  const C = info.channels
  let n = 0
  for (let o = 0; o < data.length; o += C) {
    const r = data[o], g = data[o + 1], b = data[o + 2]
    if (!(g - r > 25 && b - r > 25)) continue
    const t = Math.max(g, b) / 255
    data[o] = 0; data[o + 1] = Math.round(255 * t); data[o + 2] = Math.round(136 * t)
    n++
  }
  console.log(`  recolored ${n} cyan texels to anchor green`)
  tex.setImage(new Uint8Array(await sharp(data, { raw: { width: info.width, height: info.height, channels: C } }).png().toBuffer())).setMimeType('image/png')
}

for (const step of STEPS) {
  console.log(step.folder)
  const doc = await io.read(path.join(src, step.folder, 'base_basic_pbr.glb'))
  const root = doc.getRoot()
  for (const n of root.listNodes()) if (step.drop?.includes(n.getName())) n.dispose()
  await doc.transform(prune(), weld())
  for (const n of root.listNodes()) {
    const spec = step.parts[n.getName()], mesh = n.getMesh()
    if (!spec || !mesh) continue
    const [name, ratio] = spec
    n.setName(name); mesh.setName(name)
    const prim = mesh.listPrimitives()[0]
    prim.getMaterial()?.setName(`${name}_Material`)
    if (step.cutTeal === Object.keys(step.parts).find((k) => step.parts[k][0] === name)) await cutTeal(prim)
    const before = prim.getIndices().getCount() / 3
    simplifyPrimitive(prim, { simplifier: MeshoptSimplifier, ratio, error: 0.002 })
    console.log(' ', name, Math.round(before), '->', Math.round(prim.getIndices().getCount() / 3))
  }
  if (step.anchor) await cyanToAnchor(root.listNodes().find((n) => n.getName() === step.anchor).getMesh().listPrimitives()[0].getMaterial().getBaseColorTexture())
  await doc.transform(dedup({ propertyTypes: [PropertyType.ACCESSOR, PropertyType.TEXTURE] }), prune(), textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [1024, 1024], quality: 84 }), meshopt({ encoder: MeshoptEncoder, level: 'medium' }))
  await io.write(path.join(outDir, step.out), doc)
}
