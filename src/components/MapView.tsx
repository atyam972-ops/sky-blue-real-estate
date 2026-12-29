import { X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { Link } from 'react-router'

import type { Listing } from '../content'
import { useLang } from '../i18n'
import { cx } from '../lib/cx'
import { listingPrice, pinPrice } from '../lib/format'
import { IconButton } from './Button'
import { Photo } from './Photo'

/**
 * A drawn, monochrome map of Alexandria with a price pin per listing. Pins sit
 * at each listing's x/y (percent). It is an illustration, not a survey: swap in
 * a real map library when you have an API key.
 */
export function MapView({
  listings,
  activeId,
  onSelect,
  className,
  label,
}: {
  listings: Listing[]
  activeId: string | null
  onSelect: (id: string | null) => void
  className?: string
  label?: string
}) {
  const { t, lang } = useLang()
  const active = listings.find((l) => l.id === activeId) ?? null
  return (
    <div
      className={cx('relative isolate overflow-hidden bg-[#e7ecef]', className)}
      role="region"
      aria-label={label ? t(label) : t('Map of listings')}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && activeId) {
          e.stopPropagation()
          onSelect(null)
        }
      }}
    >
      <MapArt />
      <ul className="absolute inset-0">
        {listings.map((l) => {
          const on = l.id === activeId
          return (
            <li key={l.id} className="absolute" style={{ left: `${l.x}%`, top: `${l.y}%`, zIndex: on ? 20 : 10 }}>
              <button
                type="button"
                onClick={() => onSelect(on ? null : l.id)}
                aria-pressed={on}
                aria-label={`${pinPrice(l, lang)}, ${t(l.title)}`}
                className={cx(
                  'relative inline-flex h-10 -translate-x-1/2 -translate-y-full items-center px-2.5 text-[0.8125rem] sm:h-8 font-semibold whitespace-nowrap shadow-[var(--shadow-pin)] transition-colors duration-150 tabular',
                  'after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-x-[6px] after:border-t-[7px] after:border-x-transparent after:content-[""]',
                  on ? 'bg-signal text-ink after:border-t-signal' : 'bg-ink text-white after:border-t-ink hover:bg-signal-deep hover:after:border-t-signal-deep',
                )}
              >
                {pinPrice(l, lang)}
              </button>
            </li>
          )
        })}
      </ul>
      <AnimatePresence>
        {active && (
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="absolute inset-x-3 bottom-3 z-30 flex gap-3 bg-surface p-2 pr-1 shadow-[var(--shadow-float)] sm:right-auto sm:w-[23rem]"
          >
            <Photo image={active.image} className="aspect-square w-24 shrink-0" />
            <div className="min-w-0 flex-1 py-1">
              <p className="truncate text-sm text-muted">{t(active.area)}</p>
              <Link to={`/property/${active.id}`} className="-my-1.5 block truncate py-1.5 text-[1.0625rem] leading-7 font-medium hover:underline">
                {t(active.title)}
              </Link>
              <p className="mt-1 font-medium tabular">{listingPrice(active, lang)}</p>
            </div>
            <IconButton aria-label={t('Close preview')} size="sm" onClick={() => onSelect(null)}>
              <X className="size-4" />
            </IconButton>
          </motion.div>
        )}
      </AnimatePresence>
      <p className="pointer-events-none absolute top-3 right-3 bg-paper/90 px-2 py-1 text-xs text-muted">{t('Illustrative map')}</p>
    </div>
  )
}

function MapArt() {
  const { t } = useLang()
  return (
    <>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
        <defs>
          <pattern id="hatch" width="2.4" height="2.4" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <line x1="0" y1="0" x2="0" y2="2.4" stroke="#c3cdd5" strokeWidth="0.5" />
          </pattern>
        </defs>
        {/* Mediterranean Sea */}
        <rect width="100" height="100" fill="#c6d6e0" />
        {/* Land: the Alexandria coast curving from Sidi Gaber round to Montaza */}
        <path d="M0 40C10 39 18 36 26 34C34 32 42 33 50 32C58 31 66 30 74 30C82 30 90 27 100 24V100H0Z" fill="#e8ecee" />
        <path d="M0 40C10 39 18 36 26 34C34 32 42 33 50 32C58 31 66 30 74 30C82 30 90 27 100 24L100 29C90 32 82 35 74 35C66 35 58 36 50 37C42 38 34 37 26 39C18 41 10 44 0 45Z" fill="url(#hatch)" />
        {/* Lake Mariout, bottom left */}
        <path d="M4 80C12 74 24 75 30 80C36 85 30 94 18 95C8 96 0 90 4 80Z" fill="#c6d6e0" />
        {/* Park at Montaza */}
        <path d="M80 36C86 34 94 34 97 38C96 43 86 44 80 41Z" fill="#d6dfe0" />
        {/* Roads */}
        <g stroke="#fbfcfd" strokeWidth="1.6" fill="none" vectorEffect="non-scaling-stroke" strokeLinecap="round">
          <path d="M0 46C14 45 26 42 40 41C54 40 68 38 100 34" vectorEffect="non-scaling-stroke" />
          <path d="M45 33L45 100" vectorEffect="non-scaling-stroke" />
          <path d="M26 37L22 100" vectorEffect="non-scaling-stroke" />
          <path d="M58 34L66 100" vectorEffect="non-scaling-stroke" />
          <path d="M0 66C20 63 40 65 62 62C76 60 88 58 100 56" vectorEffect="non-scaling-stroke" />
          <path d="M44 42L74 40" vectorEffect="non-scaling-stroke" />
        </g>
      </svg>
      {MAP_LABELS.map((m) => (
        <span key={m.text} className="pointer-events-none absolute text-[0.6875rem] font-medium whitespace-nowrap text-[#54687a] sm:text-xs" style={{ left: `${m.x}%`, top: `${m.y}%` }} aria-hidden>
          {t(m.text)}
        </span>
      ))}
    </>
  )
}

const MAP_LABELS = [
  { text: 'Mediterranean Sea', x: 6, y: 14 },
  { text: 'San Stefano', x: 12, y: 28 },
  { text: 'Gleem', x: 31, y: 30 },
  { text: 'Sidi Gaber', x: 46, y: 37 },
  { text: 'Sidi Bishr', x: 62, y: 26 },
  { text: 'Montaza', x: 78, y: 21 },
  { text: 'Roushdy', x: 24, y: 52 },
  { text: 'Smouha', x: 60, y: 58 },
  { text: 'Sidi Gaber station', x: 48, y: 47 },
]
