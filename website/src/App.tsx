import { lazy, Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'

// Separate bundles, each loaded only when its pages are opened.
//
// Event cards load alone, without the site's header, 3D scene or anything
// else, because they are opened from a business card on a phone.
const EventCard = lazy(() => import('./pages/EventCard'))
const Site = lazy(() => import('./site/Site'))

// indelible.Media's skeleton and the old indelible.Blob features, local dev
// server only. import.meta.env.DEV is false in a production build, so this
// import is removed and none of media/ (wallet code included) is deployed.
const LegacySite = import.meta.env.DEV ? lazy(() => import('./media/legacy/LegacySite')) : null
const LEGACY_PATHS = ['/media', '/legacy', '/verify', '/transparency', '/research', '/guides', '/teepin', '/session-bind-guide', '/sovereign-guide']

function App() {
  const { pathname } = useLocation()
  const legacy = LegacySite && LEGACY_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`))

  return (
    <Suspense fallback={<div className="min-h-screen" style={{ background: 'var(--ground)' }} />}>
      {legacy && LegacySite ? (
        <LegacySite />
      ) : (
        <Routes>
          <Route path="/eventcards/:event" element={<EventCard />} />
          <Route path="/eventcards" element={<EventCard />} />
          <Route path="/*" element={<Site />} />
        </Routes>
      )}
    </Suspense>
  )
}

export default App
