import { useLang } from '../i18n'
import { cx } from '../lib/cx'

/** Soft tones taken from the brand palette, cycled by agent. */
const TONES = ['bg-signal-soft text-signal-deep', 'bg-ink text-paper', 'bg-signal text-ink', 'bg-stone text-ink-2']

/** First letters of the first and last word of a name, in the current language. */
function initials(name: string, lang: string) {
  const parts = name.trim().split(/\s+/)
  const first = parts[0]?.[0] ?? ''
  const last = parts.length > 1 ? (parts[parts.length - 1][0] ?? '') : ''
  return lang === 'ar' ? `${first}\u2009${last}` : `${first}${last}`.toUpperCase()
}

/** A round initials avatar used in place of a portrait photo. Decorative: the name is always next to it. */
export function Avatar({ name, index = 0, className }: { name: string; index?: number; className?: string }) {
  const { t, lang } = useLang()
  return (
    <span
      aria-hidden
      className={cx(
        'inline-flex shrink-0 items-center justify-center rounded-full font-medium tracking-[-0.02em] select-none',
        TONES[index % TONES.length],
        className,
      )}
    >
      {initials(t(name), lang)}
    </span>
  )
}
