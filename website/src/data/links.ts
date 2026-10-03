// Outbound links, kept in one place. Every booking link is tagged so a booking
// shows where it came from (Calendly records utm_* parameters on each event).

export const BOOKING_URL = 'https://calendly.com/indelible_collective/30min'
export const SITE_URL = 'https://indelible.wal.app'

/** The booking link with tracking tags. `source` names the surface, e.g. "website" or "eventcard". */
export function taggedBookingUrl(source: string, medium: string, campaign: string): string {
  const url = new URL(BOOKING_URL)
  url.searchParams.set('utm_source', source)
  url.searchParams.set('utm_medium', medium)
  url.searchParams.set('utm_campaign', campaign)
  return url.toString()
}

/** Newsletter and survey responses go to Formspree until the in-house survey replaces it. */
export const FORMSPREE_NEWSLETTER = 'https://formspree.io/f/mwvlpqvj'
