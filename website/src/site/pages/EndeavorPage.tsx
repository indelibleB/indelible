import { useEffect } from 'react'
import { CalendarDays } from 'lucide-react'
import { taggedBookingUrl } from '../../data/links'
import { IMAGERY, INFRASTRUCTURE } from '../copy'
import { SYMBOL_DARK } from '../Header'
import EndeavorStory from '../story/EndeavorStory'
import HowItWorksStory from '../story/HowItWorksStory'

type Endeavor = 'Infrastructure' | 'Imagery'

// Each endeavor's home. It says only what its own foundation documents and claim
// law support, and its 3D story is its own (Steward, 1 October 2026). The words
// are in ../copy.ts.
const TONE: Record<Endeavor, string> = { Infrastructure: 'cyan', Imagery: 'imagery' }

function Infrastructure() {
  return (
    <section className="band">
      <div className="wrap narrow">
        <h2 className="h2">{INFRASTRUCTURE.status.title}</h2>
        <p className="first-limit">{INFRASTRUCTURE.status.first}</p>
        <ul className="roadmap">
          {INFRASTRUCTURE.status.items.map((i) => (
            <li key={i.line}><span className={`tag ${i.tag === 'Roadmap' ? 'tag-roadmap' : 'tag-now'}`}>{i.tag}</span> {i.line}</li>
          ))}
        </ul>
        <p className="limit">{INFRASTRUCTURE.status.limit}</p>
      </div>
    </section>
  )
}

function Imagery() {
  return (
    <>
      <section className="band band-how">
        <div className="wrap">
          <p className="eyebrow">{IMAGERY.steps.title}</p>
          <h2 className="h2 how-title">
            <span>{IMAGERY.steps.headline}</span>
            <span className="how-sub">{IMAGERY.steps.subhead}</span>
          </h2>
        </div>
        <HowItWorksStory fallback={
          <div className="wrap">
            <ol className="steps">
              {IMAGERY.steps.items.map((s) => (
                <li key={s.n}>
                  <span className="step-art"><img src={s.image} alt={s.alt} width={960} height={640} loading="lazy" decoding="async" /></span>
                  <span className="step-n">{s.n}</span>
                  <strong>{s.name}</strong>
                  <span className="step-line">{s.line}</span>
                </li>
              ))}
            </ol>
          </div>
        } />
      </section>
      <section className="band">
        <div className="wrap narrow">
          <div className="priorities">
            <h2 className="h2">{IMAGERY.priorities.title}</h2>
            <p className="priorities-lead">{IMAGERY.priorities.lead}</p>
            <ul>
              {IMAGERY.priorities.items.map((i) => (
                <li key={i.name}><strong>{i.name}.</strong> {i.line}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}

export default function EndeavorPage({ endeavor }: { endeavor: Endeavor }) {
  const copy = endeavor === 'Imagery' ? IMAGERY : INFRASTRUCTURE
  useEffect(() => {
    document.title = `indelible.${endeavor}`
    return () => { document.title = 'indelible.' }
  }, [endeavor])

  return (
    <>
      <section className="hero hero-endeavor">
        <div className="wrap">
          <h1 className="lockup-stack lockup-xl">
            <img src={SYMBOL_DARK} alt="" width={120} height={120} />
            <span className="lockup-name">
              <span>indelible<span className="pd">.</span></span>
              <span className={`tone-${TONE[endeavor]}`}>{endeavor}</span>
            </span>
          </h1>
          <div className="endeavor-intro">
            <p className="endeavor-lead">{copy.lead}</p>
            {copy.body.map((para) => <p key={para.slice(0, 24)} className="lead">{para}</p>)}
          </div>
        </div>
      </section>

      <EndeavorStory key={endeavor} endeavor={endeavor} />

      {endeavor === 'Imagery' ? <Imagery /> : <Infrastructure />}

      <section className="band band-close">
        <div className="wrap narrow center">
          <h2 className="h2">Talk with us about {endeavor}</h2>
          <a className="btn btn-primary" href={taggedBookingUrl('website', 'cta', endeavor.toLowerCase())} target="_blank" rel="noopener noreferrer">
            <CalendarDays size={20} aria-hidden /> Start a conversation
          </a>
        </div>
      </section>
    </>
  )
}
