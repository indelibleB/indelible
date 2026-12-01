import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'

// On a page that opens with a 3D story, start loading that story's scene (and the 3D library it
// brings) now, alongside the site's own code, instead of waiting for the page to render it. Its
// models are already on their way from index.html; this overlaps the code with them.
const route = (window.location.hash || '#/').replace(/^#\/?/, '/').split(/[?#]/)[0]
if (route === '/') void import('./site/story/StoryScene')
else if (route === '/infrastructure') void import('./site/story/InfrastructureScene')
else if (route === '/imagery') void import('./site/story/ImageryScene')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)
