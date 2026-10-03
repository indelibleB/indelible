// Event cards: the unlisted pages a business card's QR code opens.
//
// Everything here ships in the public site bundle and is served from Walrus,
// where old versions stay retrievable until their storage expires. Put nothing
// here that could not be printed on the card itself.
//
// URL scheme (Steward, 1 October 2026): #/eventcards/<event>. Naming is always
// explicit. Nothing on the main site links to these pages: the path is one way.

import { SITE_URL, taggedBookingUrl } from './links'

export type Endeavor = 'Infrastructure' | 'Imagery'

/** One person a card holder can reach, and the contact file they can save. */
export interface CardPerson {
  /** Shown on the page and used in button labels, e.g. "Jeremy". */
  displayName: string
  /** The full name for the saved contact. Falls back to displayName. */
  fullName?: string
  /** Given and family name, for the contact's sort order. */
  givenName?: string
  familyName?: string
  title?: string
  email: string
  phone?: string
  /** Extra links for the saved contact, e.g. a professional profile. */
  links?: { label: string; url: string }[]
}

export interface EventCardEntry {
  /** As it should read on the page, e.g. "R-CON 2026". */
  eventName: string
  /** The endeavor whose lockup leads the page. */
  endeavor: Endeavor
  people: CardPerson[]
}

/** The contact photo, fetched only when someone saves a contact, so the page stays light. */
export const CONTACT_PHOTO_URL = '/brand/indelible-mark-dark-cube-contact-photo.jpg'

export const EVENT_CARDS: Record<string, EventCardEntry> = {
  rcon26: {
    eventName: 'R-CON 2026',
    endeavor: 'Infrastructure',
    people: [
      {
        displayName: 'Jeremy',
        givenName: 'Jeremy',
        familyName: 'Jeffay',
        title: 'Founding Member: Process & Product',
        email: 'jeremy.indelible@proton.me',
      },
      {
        displayName: 'Joe',
        givenName: 'Joe',
        familyName: 'Alexander',
        title: 'Founding Member: People & Process',
        email: 'joe.indelible@proton.me',
      },
    ],
  },
}

/** The booking link, tagged so each booking shows which card it came from. */
export function bookingUrl(event: string): string {
  return taggedBookingUrl('eventcard', 'qr', event)
}

function escapeVCard(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1')
}

/** RFC 2425 line folding: lines over 75 octets continue on the next line after a space. */
function fold(line: string): string {
  if (line.length <= 75) return line
  const parts = [line.slice(0, 75)]
  for (let i = 75; i < line.length; i += 74) parts.push(' ' + line.slice(i, i + 74))
  return parts.join('\r\n')
}

/** A vCard 3.0, which both iOS and Android import from a download. */
export function buildVCard(person: CardPerson, endeavor: Endeavor, eventName: string, photoJpegBase64?: string): string {
  const fullName = person.fullName ?? ([person.givenName, person.familyName].filter(Boolean).join(' ') || person.displayName)
  const given = person.givenName ?? person.displayName
  const family = person.familyName ?? ''
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${escapeVCard(fullName)}`,
    `N:${escapeVCard(family)};${escapeVCard(given)};;;`,
    `ORG:${escapeVCard(`indelible.${endeavor}`)}`,
  ]
  if (person.title) lines.push(`TITLE:${escapeVCard(person.title)}`)
  lines.push(`EMAIL;TYPE=INTERNET,WORK:${person.email}`)
  if (person.phone) lines.push(`TEL;TYPE=CELL:${person.phone}`)
  lines.push(`URL:${SITE_URL}`)
  for (const link of person.links ?? []) lines.push(`URL:${link.url}`)
  lines.push(`NOTE:${escapeVCard(`Met at ${eventName}.`)}`)
  // ENCODING=BASE64 rather than 3.0's ENCODING=b: Outlook-family importers on Windows
  // ignore the photo under "b", and iOS and Android accept both.
  if (photoJpegBase64) lines.push(`PHOTO;ENCODING=BASE64;TYPE=JPEG:${photoJpegBase64}`)
  lines.push('END:VCARD')
  return lines.map(fold).join('\r\n') + '\r\n'
}
