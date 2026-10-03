import { Link } from 'react-router-dom'

// indelible.Media, framed but unplugged. This page and everything under
// media/legacy/ exist on the local dev server only; the production build leaves
// them out, so nothing here is deployed with the core site.

const FEATURES = [
  { path: '/verify', name: 'Verify', note: 'Re-derive a capture from Sui and Walrus, or check a local file.' },
  { path: '/guides', name: 'Guides', note: 'TEEPIN, session binding and sovereign mode guides for the capture app.' },
  { path: '/research', name: 'Research', note: 'Research participation and its sources list. Sources are not ratified.' },
  { path: '/transparency', name: 'Transparency', note: 'The transparency dashboard.' },
  { path: '/legacy/survey', name: 'Survey, with Sovereign Mode', note: 'The original survey, kept for the in-house Walrus survey.' },
  { path: '/legacy', name: 'The old indelible.Blob landing page', note: 'For reference only.' },
]

export default function MediaSkeleton() {
  return (
    <main style={{ minHeight: '100vh', background: 'var(--ground)', color: 'var(--bone)', fontFamily: 'var(--sans)', padding: '120px var(--gutter) 80px' }}>
      <div style={{ maxWidth: 760, margin: '0 auto' }}>
        <p style={{ fontFamily: 'var(--mono)', fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--reach-t)', marginBottom: 16 }}>
          Local only &middot; not deployed
        </p>
        <h1 style={{ fontSize: 48, fontWeight: 600, letterSpacing: '-0.03em', margin: '0 0 12px' }}>
          indelible<span style={{ color: 'var(--cyan)' }}>.</span>Media
        </h1>
        <p style={{ color: 'var(--slate)', fontSize: 18, lineHeight: 1.5, margin: '0 0 40px' }}>
          The features below move to indelible.Media&rsquo;s own site. They are kept intact here and left out of the live build.
        </p>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, borderTop: '1px solid var(--rule)' }}>
          {FEATURES.map((f) => (
            <li key={f.path} style={{ borderBottom: '1px solid var(--rule)', padding: '16px 0' }}>
              <Link to={f.path} style={{ color: 'var(--cyan-t)', fontWeight: 600, fontSize: 18 }}>{f.name}</Link>
              <div style={{ color: 'var(--slate)', fontSize: 15, marginTop: 4 }}>{f.note}</div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}
