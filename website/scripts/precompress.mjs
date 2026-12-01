// Prepares a production build for Walrus Sites (run by `npm run release`, after `vite build`).
//
// Walrus serves every file exactly as stored and compresses nothing itself (`content-encoding:
// identity` on the live site, 9 October 2026), so the site stores its files pre-compressed with
// Brotli and tells the portal so through `ws-resources.json` headers, as the Walrus Sites docs
// describe ("Specifying HTTP headers"). Nothing is lost: the browser restores the exact bytes.
// Measured on the 9 October build: JavaScript and CSS 71 to 87 percent smaller, the 3D models and
// splats 19 to 26 percent, 37.0 MB to 29.7 MB in all.
//
// It also sets caching. Files under /assets/ carry a hash of their contents in their names, so they
// are kept for a year. The 3D models, fonts and images are kept for 30 days: they are the slowest
// files to read from Walrus when not cached (up to 14 seconds each, measured 1 December 2026), and
// the portal's cache (Cloudflare, in front of wal.app) keeps a file only as long as this says.
// So a changed model, font or image must get a NEW FILE NAME, or visitors keep the old one for up to
// 30 days. Everything else is kept for a day; index.html and the worker files are always checked.
//
// After this runs, `dist/` is for Walrus only: `vite preview` would send the compressed bytes without
// the header. Preview with `npm run build && npm run preview` instead.
import fs from 'fs'
import path from 'path'
import zlib from 'zlib'

const DIST = path.resolve('dist')
const COMPRESS = new Set(['.js', '.css', '.html', '.json', '.svg', '.glb', '.bin', '.webmanifest', '.txt', '.vcf', '.ply'])
const TYPES = {
  '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html; charset=utf-8', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.glb': 'model/gltf-binary', '.bin': 'application/octet-stream', '.webmanifest': 'application/manifest+json',
  '.txt': 'text/plain; charset=utf-8', '.vcf': 'text/vcard', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.woff2': 'font/woff2', '.ico': 'image/x-icon',
}
const YEAR = 'public, max-age=31536000, immutable'
const DAY = 'public, max-age=86400'
const MONTH = 'public, max-age=2592000'
const LONG = /^\/(3d|fonts|brand|imagery|infrastructure)\//

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]))

const resourcesPath = path.join(DIST, 'ws-resources.json')
const resources = JSON.parse(fs.readFileSync(resourcesPath, 'utf8'))
const headers = {}
let before = 0, after = 0

for (const file of walk(DIST)) {
  const rel = '/' + path.relative(DIST, file).split(path.sep).join('/')
  if (rel === '/ws-resources.json') continue
  const ext = path.extname(file).toLowerCase()
  const h = {}
  if (TYPES[ext]) h['Content-Type'] = TYPES[ext]
  h['Cache-Control'] = rel === '/index.html' || rel === '/registerSW.js' || rel === '/sw.js' ? 'no-cache' : rel.startsWith('/assets/') ? YEAR : LONG.test(rel) ? MONTH : DAY
  const raw = fs.readFileSync(file)
  before += raw.length
  if (COMPRESS.has(ext) && raw.length > 1024) {
    const br = zlib.brotliCompressSync(raw, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11, [zlib.constants.BROTLI_PARAM_SIZE_HINT]: raw.length } })
    // Only where it pays: already-compressed images and fonts stay as they are.
    if (br.length < raw.length * 0.95) {
      fs.writeFileSync(file, br)
      h['Content-Encoding'] = 'br'
      after += br.length
      headers[rel] = h
      continue
    }
  }
  after += raw.length
  headers[rel] = h
}

resources.headers = headers
fs.writeFileSync(resourcesPath, JSON.stringify(resources, null, 2) + '\n')
const n = Object.values(headers).filter((h) => h['Content-Encoding']).length
console.log(`precompress: ${n} files stored with Brotli; ${(before / 1e6).toFixed(1)} MB to ${(after / 1e6).toFixed(1)} MB. Headers for ${Object.keys(headers).length} files in dist/ws-resources.json.`)
