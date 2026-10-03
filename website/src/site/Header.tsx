import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { taggedBookingUrl } from '../data/links'

export const SYMBOL_DARK = '/brand/indelible-mark-opaline-cube-256.webp'

const NAV = [
  { to: '/infrastructure', label: 'Infrastructure', tone: 'cyan' },
  { to: '/imagery', label: 'Imagery', tone: 'imagery' },
  { to: '/survey', label: 'Survey', tone: 'plain' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className={`hdr ${open ? 'is-open' : ''}`}>
      <div className="hdr-bar">
        <Link to="/" className="hdr-home" aria-label="indelible. home" onClick={close}>
          <img src={SYMBOL_DARK} alt="" width={30} height={30} />
          <span>indelible<span className="pd">.</span></span>
        </Link>

        <nav className="hdr-nav" aria-label="Main">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className={`hdr-link tone-${n.tone}`}>{n.label}</NavLink>
          ))}
        </nav>

        <a className="btn btn-primary hdr-cta" href={taggedBookingUrl('website', 'cta', 'header')} target="_blank" rel="noopener noreferrer">
          Start a conversation
        </a>

        <button type="button" className="hdr-toggle" aria-expanded={open} aria-controls="hdr-panel" onClick={() => setOpen((o) => !o)}>
          {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
          <span className="sr">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>

      <div id="hdr-panel" className="hdr-panel" hidden={!open}>
        {NAV.map((n) => (
          <NavLink key={n.to} to={n.to} className={`hdr-panel-link tone-${n.tone}`} onClick={close}>{n.label}</NavLink>
        ))}
        <a className="btn btn-primary" href={taggedBookingUrl('website', 'cta', 'menu')} target="_blank" rel="noopener noreferrer" onClick={close}>
          Start a conversation
        </a>
      </div>
    </header>
  )
}
