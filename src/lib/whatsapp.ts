import { SITE } from '../content'

/** Build a wa.me link to the company WhatsApp with a prefilled message. */
export function waLink(text: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`
}

/** Open WhatsApp in a new tab. Call it straight from a click/submit handler so
 *  the browser does not treat it as a pop-up. */
export function openWhatsApp(text: string) {
  window.open(waLink(text), '_blank', 'noopener,noreferrer')
}
