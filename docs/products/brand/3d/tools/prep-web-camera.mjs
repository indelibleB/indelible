// Run from a folder with these packages installed: @gltf-transform/core, @gltf-transform/functions,
// @gltf-transform/extensions, meshoptimizer, sharp. Usage:
//   node prep-web-camera.mjs <master.glb> <web.glb>
// Names the camera's parts, keeps them separate (the story dives through the lens),
// simplifies to a web budget, compresses textures to 1024 px WebP and geometry with meshopt.
// Coordinates are kept as generated: the lens faces +z, its axis near x 0.18, y 0.51.
import { NodeIO, PropertyType } from '@gltf-transform/core'
import { ALL_EXTENSIONS } from '@gltf-transform/extensions'
import { simplifyPrimitive, weld, dedup, prune, textureCompress, meshopt } from '@gltf-transform/functions'
import { MeshoptSimplifier, MeshoptEncoder } from 'meshoptimizer'
import sharp from 'sharp'

const [src, out] = process.argv.slice(2)
const NAMES = ['Camera_Body', 'Lens_Barrel', 'Lens_Ring', 'Lens_Glass', 'Dial_Top_Left', 'Dial_Top_Right', 'Strap_Lug_Left', 'Hot_Shoe', 'Strap_Lug_Right']
const RATIO = [0.12, 0.1, 0.18, 0.4, 0.4, 0.5, 0.5, 0.4, 0.6]
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder })
const doc = await io.read(src)
const root = doc.getRoot()
await MeshoptSimplifier.ready
await doc.transform(weld())
root.listMeshes().forEach((m, i) => {
  const name = NAMES[i] ?? `Part_${i}`
  m.setName(name)
  root.listNodes().find((n) => n.getMesh() === m)?.setName(name)
  const prim = m.listPrimitives()[0]
  prim.getMaterial()?.setName(`${name}_Material`)
  const before = prim.getIndices().getCount() / 3
  simplifyPrimitive(prim, { simplifier: MeshoptSimplifier, ratio: RATIO[i] ?? 0.3, error: 0.0018 })
  console.log(name, Math.round(before), '->', Math.round(prim.getIndices().getCount() / 3))
})
await doc.transform(dedup({ propertyTypes: [PropertyType.ACCESSOR, PropertyType.TEXTURE] }), prune(), textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [1024, 1024], quality: 84 }), meshopt({ encoder: MeshoptEncoder, level: 'medium' }))
await io.write(out, doc)
