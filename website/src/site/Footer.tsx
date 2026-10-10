import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FORMSPREE_NEWSLETTER } from '../data/links'
import { SYMBOL_DARK } from './Header'

type Status = 'idle' | 'sending' | 'done' | 'error'

/** The stay-up-to-speed list. Formspree, the same form and payload as before; it reports real failures. */
function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setStatus('sending')
    try {
      const response = await fetch(FORMSPREE_NEWSLETTER, {
        method: 'POST',
        body: JSON.stringify({ email, type: 'newsletter_signup' }),
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      })
      if (!response.ok) throw new Error(String(response.status))
      setStatus('done')
      setEmail('')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className="ftr-news" onSubmit={onSubmit}>
      <label htmlFor="ftr-email" className="ftr-news-label">Stay up to speed with us</label>
      <div className="ftr-news-row">
        <input
          id="ftr-email" type="email" required autoComplete="email" placeholder="you@example.com"
          value={email} onChange={(e) => { setEmail(e.target.value); if (status !== 'sending') setStatus('idle') }}
        />
        <button type="submit" className="btn btn-secondary" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending' : 'Sign up'}
        </button>
      </div>
      <p className={`ftr-news-status is-${status}`} aria-live="polite">
        {status === 'done' && 'You are on the list.'}
        {status === 'error' && 'That did not go through. Please try again in a moment.'}
      </p>
    </form>
  )
}

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap ftr-grid">
        <div className="ftr-brand">
          <Link to="/" className="hdr-home" aria-label="indelible. home">
            <img src={SYMBOL_DARK} alt="" width={30} height={30} />
            <span>indelible<span className="pd">.</span></span>
          </Link>
          <p className="ftr-line">indelible. and its endeavors.</p>
        </div>
        <nav className="ftr-links" aria-label="Footer">
          <Link to="/infrastructure">indelible.Infrastructure</Link>
          <Link to="/imagery">indelible.Imagery</Link>
          <Link to="/survey">Survey</Link>
        </nav>
        <Newsletter />
      </div>
      {/* "All rights reserved" (review of 6 October 2026). Naming each endeavor as a holder waits on
          the Steward with L1 and L2: who holds the copyright is open (blocker 3). */}
      <div className="wrap ftr-legal">&copy; {new Date().getFullYear()} indelible. All rights reserved.</div>
    </footer>
  )
}
