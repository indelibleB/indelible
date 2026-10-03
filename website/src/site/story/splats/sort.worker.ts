// Sorts splats back to front for blending, off the main thread: a 16-bit counting sort on
// each splat's depth in view space. Receives the centers once, then a model-view matrix per sort,
// and answers with the draw order as floats (exact for any index under 2^24).

let centers: Float32Array | null = null
const counts = new Uint32Array(65536)

self.onmessage = (e: MessageEvent<{ centers?: Float32Array; view?: Float32Array; id?: number }>) => {
  if (e.data.centers) { centers = e.data.centers; return }
  const m = e.data.view
  if (!centers || !m) return
  const n = centers.length / 3
  const depth = new Float32Array(n)
  let lo = Infinity, hi = -Infinity
  for (let i = 0; i < n; i++) {
    // View-space z; the camera looks down -z, so the most negative is the farthest.
    const z = m[2] * centers[i * 3] + m[6] * centers[i * 3 + 1] + m[10] * centers[i * 3 + 2] + m[14]
    depth[i] = z
    if (z < lo) lo = z
    if (z > hi) hi = z
  }
  const k = 65535 / Math.max(1e-6, hi - lo)
  const keys = new Uint16Array(n)
  counts.fill(0)
  for (let i = 0; i < n; i++) { keys[i] = ((depth[i] - lo) * k) | 0; counts[keys[i]]++ }
  for (let i = 1; i < 65536; i++) counts[i] += counts[i - 1]
  const order = new Float32Array(n)
  for (let i = n - 1; i >= 0; i--) order[--counts[keys[i]]] = i
  ;(self as unknown as Worker).postMessage({ order, id: e.data.id }, [order.buffer])
}
