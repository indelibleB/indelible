// Warms the portal's cache after a publish: requests every file once, so the first real visitor
// does not wait while the portal reads each file from Walrus.
//
//   npm run warm                                  https://indelibleblob.wal.app
//   npm run warm -- https://<another address>
//
// The portal's cache keeps each file as long as its Cache-Control header says (scripts/precompress.mjs):
// a year for /assets/, 30 days for models, fonts and images, a day for the rest. Run it after every
// publish; run it a second time a minute later and the times should drop to well under a second.
import fs from 'fs'
import path from 'path'

const base = (process.argv[2] || 'https://indelibleblob.wal.app').replace(/\/$/, '')
const DIST = path.resolve('dist')
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]))
const files = walk(DIST).map((f) => '/' + path.relative(DIST, f).split(path.sep).join('/')).filter((p) => p !== '/ws-resources.json')

console.log(`Warming ${files.length} files at ${base} ...`)
const results = []
let next = 0
await Promise.all(Array.from({ length: 6 }, async () => {
  while (next < files.length) {
    const p = files[next++]
    const t = Date.now()
    try {
      const res = await fetch(base + p, { headers: { 'Accept-Encoding': 'br, gzip' }, signal: AbortSignal.timeout(60000) })
      await res.arrayBuffer()
      results.push({ p, ms: Date.now() - t, status: res.status, cache: res.headers.get('cf-cache-status') || '' })
    } catch {
      results.push({ p, ms: Date.now() - t, status: 'timeout', cache: '' })
    }
  }
}))
results.sort((a, b) => b.ms - a.ms)
for (const r of results.slice(0, 12)) console.log(`  ${(r.ms / 1000).toFixed(1).padStart(5)} s  ${String(r.status).padEnd(7)} ${r.cache.padEnd(8)} ${r.p}`)
const failed = results.filter((r) => r.status !== 200)
console.log(`Done: ${results.length - failed.length} of ${results.length} files answered${failed.length ? `; failed: ${failed.map((r) => r.p).join(', ')}` : ''}.`)
