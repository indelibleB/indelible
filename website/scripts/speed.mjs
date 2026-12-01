// Times how fast every live file reads from Walrus when nothing is cached, and when storage expires.
//
//   npm run speed                  the site in public/ws-resources.json
//   npm run speed -- 0x<object>    another site
//
// Each read skips every cache, so this is what a visitor waits when the portal has to go to Walrus.
// Why some files are slow: Walrus reads a file from particular storage nodes, and when one of them
// does not answer, the read waits about 12 seconds before it is rebuilt from the others (measured
// 1 December 2026; the CoBuild website team found the same). Large files touch more nodes, so they
// are the ones it catches. It reads only; it changes and spends nothing. Needs site-builder.
import fs from 'fs'
import { spawnSync } from 'child_process'

const AGGREGATOR = 'https://aggregator.walrus-mainnet.walrus.space'
const SLOW = 4000
const objectId = process.argv.slice(2).find((a) => a.startsWith('0x')) || JSON.parse(fs.readFileSync('public/ws-resources.json', 'utf8')).object_id

const map = spawnSync('site-builder', ['sitemap', objectId], { encoding: 'utf8', maxBuffer: 1 << 24 })
const rows = (map.stdout || '').replace(/\x1b\[[0-9;]*m/g, '').split('\n').filter((l) => /^\s\//.test(l)).map((l) => {
  const [path, patchId, , expires] = l.trim().split(/\s+/)
  return { path, patchId, expires }
})
if (!rows.length) { console.error(`Could not read the site's file map.\n${map.stderr || map.stdout}`); process.exit(1) }

console.log(`Timing ${rows.length} files, uncached ...`)
let next = 0
await Promise.all(Array.from({ length: 6 }, async () => {
  while (next < rows.length) {
    const r = rows[next++]
    const t = Date.now()
    try {
      const res = await fetch(`${AGGREGATOR}/v1/blobs/by-quilt-patch-id/${r.patchId}?fresh=${Math.random()}`, { signal: AbortSignal.timeout(60000) })
      r.kb = Math.round((await res.arrayBuffer()).byteLength / 1024)
      r.status = res.status
    } catch { r.status = 'timeout' }
    r.ms = Date.now() - t
  }
}))

const slow = rows.filter((r) => r.ms > SLOW || r.status !== 200).sort((a, b) => b.ms - a.ms)
for (const r of slow) console.log(`  ${(r.ms / 1000).toFixed(1).padStart(5)} s  ${String(r.kb ?? '').padStart(5)} KB  ${r.path}`)
const ms = rows.map((r) => r.ms).sort((a, b) => a - b)
console.log(`${rows.length - slow.length} of ${rows.length} files under ${SLOW / 1000} s; median ${(ms[Math.floor(ms.length / 2)] / 1000).toFixed(2)} s.`)

const expiry = [...new Set(rows.map((r) => r.expires))].sort()
console.log(`Storage expires: ${expiry.join(', ')}.`)
if (rows.some((r) => new Date(r.expires) - Date.now() < 21 * 864e5)) console.log('WARNING: some files expire within three weeks; extend them with walrus extend.')
