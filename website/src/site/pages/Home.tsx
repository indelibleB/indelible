import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays, ClipboardList } from 'lucide-react'
import { taggedBookingUrl } from '../../data/links'
import { HOME } from '../copy'
import { SYMBOL_DARK } from '../Header'
import HomeStory from '../story/HomeStory'
import EndeavorLights from '../story/EndeavorLights'

// The root page: indelible. at a glance, its vision and values, the story in 3D,
// the way into each endeavor, and the survey. One page, by Steward ruling.

const ENDEAVORS = [
  { to: '/infrastructure', word: 'Infrastructure', tone: 'cyan' },
  { to: '/imagery', word: 'Imagery', tone: 'imagery' },
] as const

export default function Home() {
  const endeavors = useRef<HTMLElement>(null)
  const cards = useRef<(HTMLElement | null)[]>([])
  const dots = useRef<(HTMLElement | null)[]>([])
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">indelible.</p>
            <h1 className="hero-title">{HOME.hero.title}</h1>
            <p className="lead hero-lead">{HOME.hero.lead}</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={taggedBookingUrl('website', 'cta', 'home-hero')} target="_blank" rel="noopener noreferrer">
                <CalendarDays size={20} aria-hidden /> Start a conversation
              </a>
              <a className="btn btn-ghost" href="#endeavors" onClick={(e) => { e.preventDefault(); document.getElementById('endeavors')?.scrollIntoView({ behavior: 'smooth' }) }}>
                Explore the endeavors <ArrowRight size={18} aria-hidden />
              </a>
            </div>
          </div>
          <div className="hero-mark" aria-hidden>
            {/* Phase 2 replaces this still with the 3D mark; the still stays as its fallback. */}
            <img src={SYMBOL_DARK} alt="" width={256} height={256} />
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap narrow">
          <div className="center">
            <h2 className="h2">{HOME.values.title}</h2>
            <p className="lead">{HOME.values.lead}</p>
          </div>
          <ol className="values">
            {HOME.values.items.map((v) => (
              <li key={v.name}><strong>{v.name}.</strong> {v.line}</li>
            ))}
          </ol>
        </div>
      </section>

      <HomeStory />

      <section className="band band-endeavors" id="endeavors" ref={endeavors}>
        <EndeavorLights section={endeavors} cards={cards} dots={dots} />
        {ENDEAVORS.map((e, i) => (
          <span key={e.to} className={`elight tone-${e.tone}`} aria-hidden ref={(d) => { dots.current[i] = d }} />
        ))}
        <div className="wrap">
          <h2 className="h2">{HOME.endeavors.title}</h2>
          <div className="cards">
            {ENDEAVORS.map((e, i) => (
              <Link key={e.to} to={e.to} className="card-endeavor" data-tone={e.tone} ref={(c) => { cards.current[i] = c }}>
                <span className="lockup-stack">
                  <img src={SYMBOL_DARK} alt="" width={64} height={64} />
                  <span className="lockup-name">
                    <span>indelible<span className="pd">.</span></span>
                    <span className={`tone-${e.tone}`}>{e.word}</span>
                  </span>
                </span>
                <p className="card-line">{HOME.endeavors[e.word]}</p>
                <span className="card-go">Explore {e.word} <ArrowRight size={18} aria-hidden /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-survey">
        <div className="wrap narrow center">
          <ClipboardList size={32} aria-hidden className="survey-icon" />
          <h2 className="h2">Tell us what your industry needs</h2>
          <p className="lead">A short survey, by industry, that shapes what we build next.</p>
          <Link className="btn btn-primary" to="/survey">Take the survey</Link>
        </div>
      </section>

      <section className="band band-close">
        <div className="wrap narrow center">
          <h2 className="h2">Talk with us</h2>
          <a className="btn btn-primary" href={taggedBookingUrl('website', 'cta', 'home-close')} target="_blank" rel="noopener noreferrer">
            <CalendarDays size={20} aria-hidden /> Start a conversation
          </a>
        </div>
      </section>
    </>
  )
}
