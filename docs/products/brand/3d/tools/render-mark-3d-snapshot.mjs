// Saved from the 5 October 2026 render, which the Steward approved for the brand kit.
// Renders the 3D mark the way the website draws it (StoryCanvas.tsx lighting, kit.ts coatMark glass,
// the logo angle), at a given size, on a transparent ground. Usage: node render.mjs <glb> <out.png> <size>
import { chromium } from 'playwright-core'
import fs from 'fs'; import path from 'path'
const [glb, out, size] = process.argv.slice(2)
const T = '/home/theil/indelible/node_modules/three'
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
const page = await browser.newPage()
page.on('console', (m) => console.log('[c]', m.text().slice(0, 300)))
page.on('pageerror', (e) => console.log('[err]', e.message))
await page.route('http://x/**', (r) => {
  const u = new URL(r.request().url()).pathname
  if (u === '/') return r.fulfill({ contentType: 'text/html', body: `<html><body style="margin:0"><script type="importmap">{"imports":{"three":"/three/build/three.module.js","three/addons/":"/three/examples/jsm/"}}</script></body></html>` })
  if (u === '/model.glb') return r.fulfill({ body: fs.readFileSync(glb), contentType: 'model/gltf-binary' })
  const f = path.join(T, u.slice(7)); r.fulfill({ body: fs.readFileSync(f), contentType: 'text/javascript' })
})
await page.goto('http://x/')
const png = await page.evaluate(async (S) => {
  const THREE = await import('three'); const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js'); const { MeshoptDecoder } = await import('three/addons/libs/meshopt_decoder.module.js')
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); r.setPixelRatio(1); r.setSize(S, S)
  r.toneMapping = THREE.ACESFilmicToneMapping; r.outputColorSpace = THREE.SRGBColorSpace; r.setClearColor(0x000000, 0)
  const scene = new THREE.Scene()
  // The site's lights (StoryCanvas.tsx).
  scene.add(new THREE.AmbientLight(0xffffff, 0.4))
  const d1 = new THREE.DirectionalLight('#BFEFFF', 2.2); d1.position.set(-4, 5, 3); scene.add(d1)
  const d2 = new THREE.DirectionalLight('#9D82FF', 1.6); d2.position.set(5, -2, -4); scene.add(d2)
  // The site's environment: four Lightformers facing the origin, captured by a 128 px cube camera.
  const env = new THREE.Scene()
  const former = (form, color, intensity, pos, scale) => {
    const g = form === 'circle' ? new THREE.RingGeometry(0, 0.5, 64) : new THREE.PlaneGeometry(1, 1)
    const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), side: THREE.DoubleSide, toneMapped: false })
    const o = new THREE.Mesh(g, m); o.position.set(...pos); o.scale.set(...(Array.isArray(scale) ? [scale[0], scale[1], 1] : [scale, scale, scale])); o.lookAt(0, 0, 0); env.add(o)
  }
  former('rect', '#7FF6FF', 3, [0, 4, 6], [10, 2]); former('rect', '#B79BFF', 2.5, [-6, 0, 2], [8, 3]); former('circle', '#FFFFFF', 2.2, [5, -2, 4], 2.5); former('rect', '#FFFFFF', 1.5, [0, -5, -6], [10, 10])
  const rt = new THREE.WebGLCubeRenderTarget(128, { type: THREE.HalfFloatType }); const cc = new THREE.CubeCamera(1, 1000, rt); cc.update(r, env)
  scene.environment = rt.texture
  // The model, centered and sized to a 2-unit cube as the web copy is; the cube parts in the site's coat.
  const L = new GLTFLoader(); L.setMeshoptDecoder(MeshoptDecoder)
  const g = (await L.loadAsync('/model.glb')).scene
  const meshes = []; g.traverse((o) => { if (o.isMesh) meshes.push(o) })
  const blob = meshes.find((m) => m.name === 'Blob') || meshes[0]
  const cubeParts = meshes.filter((m) => m !== blob)
  const glass = cubeParts[0].material
  const coated = new THREE.MeshPhysicalMaterial({ map: glass.map, normalMap: glass.normalMap, roughnessMap: glass.roughnessMap, metalnessMap: glass.metalnessMap,
    metalness: 0.35, roughness: 0.55, clearcoat: 1, clearcoatRoughness: 0.08, iridescence: 0.55, iridescenceIOR: 1.35 })
  cubeParts.forEach((m) => { m.material = coated })
  const box = new THREE.Box3().setFromObject(g); const c = box.getCenter(new THREE.Vector3()); const sz = box.getSize(new THREE.Vector3())
  const k = 2 / Math.max(sz.x, sz.y, sz.z); g.position.copy(c).multiplyScalar(-k); g.scale.setScalar(k)
  const holder = new THREE.Group(); holder.add(g); scene.add(holder)
  // The site's settle: camera at azimuth 0, elevation 35.26 degrees, 7.2 away, field of view 40.
  const el = Math.atan(1 / Math.SQRT2)
  const cam = new THREE.PerspectiveCamera(40, 1, 0.05, 80); cam.position.set(0, Math.sin(el) * 7.2, Math.cos(el) * 7.2); cam.lookAt(0, 0, 0)
  r.render(scene, cam)
  return r.domElement.toDataURL('image/png')
}, +size)
fs.writeFileSync(out, Buffer.from(png.split(',')[1], 'base64')); console.log('wrote', out)
await browser.close()
