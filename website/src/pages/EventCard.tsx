import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CalendarDays, Check, Copy, UserPlus } from 'lucide-react'
import { CONTACT_PHOTO_URL, EVENT_CARDS, bookingUrl, buildVCard, type CardPerson, type Endeavor } from '../data/eventcards'
import './eventcard.css'

const SYMBOL = '/brand/indelible-mark-opaline-cube-256.webp'

function prefersMotion(): boolean {
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** The symbol leans a few degrees toward the pointer. Fine pointers only, never under reduced motion. */
function useTilt<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !prefersMotion() || !window.matchMedia('(pointer: fine)').matches) return
    let frame = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const x = e.clientX / window.innerWidth - 0.5
        const y = e.clientY / window.innerHeight - 0.5
        el.style.setProperty('--tilt-x', `${(-y * 12).toFixed(2)}deg`)
        el.style.setProperty('--tilt-y', `${(x * 12).toFixed(2)}deg`)
      })
    }
    window.addEventListener('pointermove', onMove)
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [])
  return ref
}

function Lockup({ endeavor }: { endeavor?: Endeavor }) {
  const symbol = useTilt<HTMLImageElement>()
  return (
    <div className="ec-lockup">
      <img ref={symbol} className="ec-symbol" src={SYMBOL} alt="" width={84} height={84} />
      <span className="ec-name" aria-label={endeavor ? `indelible.${endeavor}` : 'indelible.'}>
        <span>indelible<span className="ec-period">.</span></span>
        {endeavor && <span className={`ec-endeavor-${endeavor}`}>{endeavor}</span>}
      </span>
    </div>
  )
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Older browsers, or a page not served over https.
    const field = document.createElement('textarea')
    field.value = text
    field.setAttribute('readonly', '')
    field.style.position = 'fixed'
    field.style.opacity = '0'
    document.body.appendChild(field)
    field.select()
    const ok = document.execCommand('copy')
    field.remove()
    return ok
  }
}

/** The contact photo as base64. A failed fetch saves the contact without it rather than not at all. */
async function contactPhoto(): Promise<string | undefined> {
  try {
    const response = await fetch(CONTACT_PHOTO_URL)
    if (!response.ok) return undefined
    const bytes = new Uint8Array(await response.arrayBuffer())
    let binary = ''
    for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
    return btoa(binary)
  } catch {
    return undefined
  }
}

async function saveContact(person: CardPerson, endeavor: Endeavor, eventName: string) {
  const blob = new Blob([buildVCard(person, endeavor, eventName, await contactPhoto())], { type: 'text/vcard' })
  const href = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = href
  a.download = `${person.displayName}-indelible-${endeavor}.vcf`
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(href), 1000)
}

type CopyState = 'idle' | 'copied' | 'failed'

function CopyEmail({ person, announce }: { person: CardPerson; announce: (message: string) => void }) {
  const [state, setState] = useState<CopyState>('idle')
  const timer = useRef<number>(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const onClick = async () => {
    const ok = await copyText(person.email)
    setState(ok ? 'copied' : 'failed')
    announce(ok ? `${person.email} copied. Paste it anywhere.` : `Copy failed. ${person.displayName}'s email is ${person.email}.`)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState('idle'), 4000)
  }

  return (
    <button type="button" className={`ec-btn ec-btn-copy is-${state}`} onClick={onClick}>
      <span className="ec-phase ec-phase-idle" aria-hidden={state !== 'idle'}>
        <Copy size={18} aria-hidden /> Copy {person.displayName}&rsquo;s email
      </span>
      <span className="ec-phase ec-phase-done" aria-hidden={state === 'idle'}>
        <span className="ec-phase-label">
          {state === 'failed' ? 'Copy blocked: here it is' : <><Check size={13} aria-hidden /> Copied</>}
        </span>
        <span className="ec-phase-email">{person.email}</span>
      </span>
    </button>
  )
}

function Person({ person, endeavor, eventName, announce }: {
  person: CardPerson; endeavor: Endeavor; eventName: string; announce: (message: string) => void
}) {
  return (
    <section className="ec-person" aria-label={person.displayName}>
      <div className="ec-person-head">
        <span className="ec-person-id">
          <span className="ec-person-name">{[person.givenName, person.familyName].filter(Boolean).join(' ') || person.displayName}</span>
          {person.title && <span className="ec-person-title">{person.title}</span>}
        </span>
        <button
          type="button"
          className="ec-save"
          onClick={() => saveContact(person, endeavor, eventName)}
          aria-label={`Save ${person.displayName}'s contact`}
        >
          <UserPlus size={16} aria-hidden /> Save contact
        </button>
      </div>
      <CopyEmail person={person} announce={announce} />
    </section>
  )
}

export default function EventCard() {
  const { event = '' } = useParams()
  const entry = EVENT_CARDS[event]
  const [message, setMessage] = useState('')

  useEffect(() => {
    document.title = entry ? `indelible.${entry.endeavor} | ${entry.eventName}` : 'indelible.'
    // Match the page when a phone over-scrolls past its edge.
    const previous = document.body.style.background
    document.body.style.background = '#0A0E27'
    return () => { document.body.style.background = previous }
  }, [entry])

  return (
    <main className="ec">
      {/* One way only: the card links to the site, and nothing on the site links back here. */}
      <Link to="/" className="ec-home" aria-label="indelible. home">
        <img src={SYMBOL} alt="" width={28} height={28} />
        <span>indelible<span className="ec-period">.</span></span>
      </Link>

      <div className="ec-inner">
        <Lockup endeavor={entry?.endeavor} />

        <h1>{entry ? <>It was lovely to meet you at <span className="ec-nowrap">{entry.eventName}.</span></> : 'It was lovely to meet you.'}</h1>
        <p className="ec-lead">{entry ? 'Book a time to talk, or keep our details for later.' : 'Book a time to talk.'}</p>

        <a
          className="ec-btn ec-btn-primary"
          href={bookingUrl(entry ? event : 'unlisted')}
          target="_blank"
          rel="noopener noreferrer"
        >
          <CalendarDays size={20} aria-hidden /> Book a meeting
        </a>

        {entry && entry.people.length > 0 && (
          <div className="ec-people">
            {entry.people.map((person) => (
              <Person key={person.email} person={person} endeavor={entry.endeavor} eventName={entry.eventName} announce={setMessage} />
            ))}
          </div>
        )}
      </div>

      <p className="ec-sr" aria-live="polite">{message}</p>
    </main>
  )
}
