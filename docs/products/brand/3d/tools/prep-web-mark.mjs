// Run from a folder with these packages installed: @gltf-transform/core, @gltf-transform/functions,
// @gltf-transform/extensions, meshoptimizer, sharp, gl-matrix. Usage:
//   node prep-web-mark.mjs <master.glb> <web.glb>

// Prepares the Ronin marks for the web: named parts, a shared cube material,
// the model centered and scaled to a 2-unit cube, per-part simplification, compression.
import { NodeIO, PropertyType } from '@gltf-transform/core'
import { ALL_EXTENSIONS } from '@gltf-transform/extensions'
import { simplifyPrimitive, weld, dedup, prune, textureCompress, meshopt, transformMesh, getBounds } from '@gltf-transform/functions'
import { MeshoptSimplifier, MeshoptEncoder } from 'meshoptimizer'
import sharp from 'sharp'
import { mat4 } from 'gl-matrix'

const [src, out] = process.argv.slice(2)
const NAMES = ['Blob', 'Cube_Base', 'Cube_Top', 'Cube_Post_Back', 'Cube_Post_Left', 'Cube_Post_Right', 'Cube_Post_Front']
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder })
const doc = await io.read(src)
const root = doc.getRoot()
const meshes = root.listMeshes()

// Name parts; give the cube one material and the blob its own.
const blobMat = meshes[0].listPrimitives()[0].getMaterial().setName('Blob_Iridescent')
const cubeMat = meshes[1].listPrimitives()[0].getMaterial().setName('Cube_Glass')
meshes.forEach((m, i) => {
  m.setName(NAMES[i])
  root.listNodes().find((n) => n.getMesh() === m)?.setName(NAMES[i])
  if (i > 0) m.listPrimitives()[0].setMaterial(cubeMat)
})

// Centered, and scaled uniformly so the cube spans 2 units. The proportions stay as generated:
// the model was shaped to read correctly from the logo's angle, and squaring it makes it look tall.
const cube = { min: [Infinity, Infinity, Infinity], max: [-Infinity, -Infinity, -Infinity] }
meshes.slice(1).forEach((m) => { const n = root.listNodes().find((x) => x.getMesh() === m); const b = getBounds(n); for (let k = 0; k < 3; k++) { cube.min[k] = Math.min(cube.min[k], b.min[k]); cube.max[k] = Math.max(cube.max[k], b.max[k]) } })
const size = cube.max.map((v, k) => v - cube.min[k]); const center = cube.max.map((v, k) => (v + cube.min[k]) / 2)
const M = mat4.create(); mat4.scale(M, M, [1, 1, 1].map(() => 2 / Math.max(...size))); mat4.translate(M, M, center.map((c) => -c))
meshes.forEach((m) => transformMesh(m, M))
console.log('cube was', size.map((v) => v.toFixed(3)).join(' x '), 'centered from', center.map((v) => v.toFixed(3)).join(','))

await MeshoptSimplifier.ready
await doc.transform(weld())
// Simplify the blob and the cube parts to different budgets: the blob carries the detail.
for (const [i, m] of meshes.entries()) {
  const prim = m.listPrimitives()[0]
  const before = prim.getIndices().getCount() / 3
  simplifyPrimitive(prim, { simplifier: MeshoptSimplifier, ratio: i === 0 ? 0.22 : 0.08, error: 0.0012 })
  console.log(m.getName(), Math.round(before), '->', Math.round(prim.getIndices().getCount() / 3), 'tris')
}
// Materials stay distinct: the cube's must be replaceable on its own.
await doc.transform(dedup({ propertyTypes: [PropertyType.ACCESSOR, PropertyType.TEXTURE] }), prune(), textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [2048, 2048], quality: 84 }), meshopt({ encoder: MeshoptEncoder, level: 'medium' }))
await io.write(out, doc)
