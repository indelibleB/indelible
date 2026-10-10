// Run from a folder with these packages installed: @gltf-transform/core, @gltf-transform/functions,
// @gltf-transform/extensions, meshoptimizer, sharp. Usage:
//   node prep-web-utility.mjs <3d folder> <out folder>
// Prepares the Steward's utility use-case models (roninUtilityUseCaseStep1Capture, ...Step2Record, each
// base_basic_pbr.glb, 9 October 2026), made from the R-CON deck's illustrations, for
// indelible.Infrastructure's use-case story:
//
//   capture   the corridor: ground, two poles and their line, four trees, the drone, its capture cone
//             and the photo it takes. The photo's painted teal disc is cut away by its texture color,
//             so the brand's 3D blob can sit in the frame on the site.
//   record    the clock, one camera and one map pin: when, on which device, where. The second camera
//             and the red-and-cyan pin are dropped: red is the kit's refusal color, which reports a
//             failed check and nothing else.
//
// Step 3 (Verify) is not prepared here: its panes, blobs, equals sign and strips were generated as one
// fused face, and the two strips differ. The site uses the Imagery browser instead
// (howitworks-check.glb, from prep-web-howitworks.mjs) with its clean panes, so both endeavors' checks
// are drawn the same way (Steward, 9 October 2026).
//
// Each part is simplified to a web budget, textures compressed to 1024 px WebP, geometry with meshopt.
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
  {
    folder: 'roninUtilityUseCaseStep1Capture', out: 'utility-capture.glb',
    parts: {
      'root.0': ['Ground', 0.12], 'root.1': ['Cone', 0.3], 'root.4': ['Drone', 0.25], 'root.5': ['Photo', 0.3], 'root.8': ['Line', 0.2],
      'root.9': ['Pole_A', 0.3], 'root.10': ['Pole_B', 0.3], 'root.11': ['Corridor_Hardware', 0.3], 'root.12': ['Corridor_12', 0.2], 'root.13': ['Corridor_13', 0.2],
      'root.14': ['Corridor_Rocks', 0.2], 'root.15': ['Corridor_15', 0.5], 'root.16': ['Corridor_16', 0.5],
      'root.2': ['Tree_1', 0.08], 'root.3': ['Tree_2', 0.08], 'root.6': ['Tree_3', 0.1], 'root.7': ['Tree_4', 0.1],
    },
    cutTeal: 'Photo',
  },
  {
    folder: 'roninUtilityUseCaseStep2Record', out: 'utility-record.glb',
    parts: { 'root.0': ['Clock', 0.05], 'root.1': ['Camera', 0.25], 'root.4': ['Pin', 0.25] },
    drop: ['root.2', 'root.3'],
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
    if (step.cutTeal === name) await cutTeal(prim)
    const before = prim.getIndices().getCount() / 3
    simplifyPrimitive(prim, { simplifier: MeshoptSimplifier, ratio, error: 0.002 })
    console.log(' ', name, Math.round(before), '->', Math.round(prim.getIndices().getCount() / 3))
  }
  await doc.transform(dedup({ propertyTypes: [PropertyType.ACCESSOR, PropertyType.TEXTURE] }), prune(), textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [1024, 1024], quality: 84 }), meshopt({ encoder: MeshoptEncoder, level: 'medium' }))
  await io.write(path.join(outDir, step.out), doc)
}
