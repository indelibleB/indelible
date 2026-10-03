import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import Home from './pages/Home'
import EndeavorPage from './pages/EndeavorPage'
import NotFound from './pages/NotFound'
import Survey from '../pages/Survey'
import './site.css'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function Site() {
  return (
    <div className="site">
      <a className="skip" href="#main">Skip to content</a>
      <ScrollToTop />
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/infrastructure" element={<EndeavorPage endeavor="Infrastructure" />} />
          <Route path="/imagery" element={<EndeavorPage endeavor="Imagery" />} />
          <Route path="/survey" element={<Survey />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
