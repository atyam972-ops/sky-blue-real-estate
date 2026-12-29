import { ArrowUpRight, Bath, BedDouble, Heart, Maximize } from 'lucide-react'
import { Link } from 'react-router'

import { AGENTS, LISTING_STATUS_LABEL, OFFICES, type Agent, type Development, type Listing } from '../content'
import { L, useLang } from '../i18n'
import { cx } from '../lib/cx'
import { count, listingPrice, shortMoney } from '../lib/format'
import { useStore } from '../lib/store'
import { Avatar } from './Avatar'
import { Badge } from './Layout'
import { Photo } from './Photo'
import { useToast } from './Toast'

export function SaveButton({ id, title, className, tone = 'photo', ...rest }: { id: string; title: string; className?: string; tone?: 'photo' | 'plain'; 'data-force'?: string }) {
  const { isSaved, toggleHome } = useStore()
  const { t, lang } = useLang()
  const toast = useToast()
  const saved = isSaved(id)
  const name = t(title)
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? L(lang, `Remove ${title} from saved`, `إزالة ${name} من المحفوظات`) : L(lang, `Save ${title}`, `حفظ ${name}`)}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        const now = toggleHome(id)
        toast(now ? L(lang, `${title} saved`, `تم حفظ ${name}`) : L(lang, `${title} removed from saved`, `تمت إزالة ${name} من المحفوظات`))
      }}
      className={cx(
        'inline-flex size-11 items-center justify-center transition-colors duration-150',
        tone === 'photo' ? 'bg-paper/95 text-ink hover:bg-signal data-[force=hover]:bg-signal' : 'border border-line-strong text-ink hover:border-ink data-[force=hover]:border-ink',
        className,
      )}
      {...rest}
    >
      <Heart className={cx('size-5 transition-transform', saved && 'scale-110 fill-signal-deep text-signal-deep')} aria-hidden />
    </button>
  )
}

export function Facts({ l, className }: { l: Listing; className?: string }) {
  const { lang } = useLang()
  const items =
    l.mode === 'commercial' || l.type === 'parking'
      ? [{ icon: Maximize, label: `${count(l.sqft)} m²` }]
      : [
          { icon: BedDouble, label: L(lang, `${l.beds} bd`, `${l.beds} غرف`) },
          { icon: Bath, label: L(lang, `${l.baths} ba`, `${l.baths} حمام`) },
          { icon: Maximize, label: `${count(l.sqft)} m²` },
        ]
  return (
    <ul className={cx('flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted', className)}>
      {items.map(({ icon: Icon, label }) => (
        <li key={label} className="inline-flex items-center gap-1.5 tabular">
          <Icon className="size-4" strokeWidth={1.6} aria-hidden />
          {label}
        </li>
      ))}
    </ul>
  )
}

export function ListingCard({
  l,
  layout = 'grid',
  active,
  onHover,
  className,
  ...rest
}: {
  l: Listing
  layout?: 'grid' | 'row'
  active?: boolean
  onHover?: (id: string | null) => void
  className?: string
  'data-force'?: string
}) {
  const { t, lang } = useLang()
  return (
    <article
      className={cx('group relative', layout === 'row' && 'grid grid-cols-[minmax(0,42%)_1fr] gap-4 sm:gap-5', className)}
      onMouseEnter={() => onHover?.(l.id)}
      onMouseLeave={() => onHover?.(null)}
      data-active={active || undefined}
      {...rest}
    >
      <div className="relative">
        <Photo image={l.image} className={cx('photo-zoom', layout === 'grid' ? 'aspect-[4/3]' : 'aspect-[4/3] h-full')} sizes="(min-width: 1024px) 33vw, 100vw" />
        {l.status && (
          <Badge tone={l.status === 'new' || l.status === 'open-house' ? 'signal' : 'ink'} className="absolute top-3 left-3">
            {t(LISTING_STATUS_LABEL[l.status])}
          </Badge>
        )}
        <SaveButton id={l.id} title={l.title} className="absolute top-2 right-2 z-10" />
        <span className={cx('pointer-events-none absolute inset-0 ring-inset transition-shadow', active ? 'ring-4 ring-signal' : 'ring-0')} aria-hidden />
      </div>
      <div className={cx(layout === 'grid' ? 'pt-4' : 'py-1')}>
        <p className="text-sm text-muted">
          {t(l.area)}, {t(l.address.split(',')[0])}
        </p>
        <h3 className="mt-1 text-[1.3125rem] leading-tight font-medium tracking-[-0.025em]">
          <Link to={`/property/${l.id}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none [&:focus-visible]:after:outline-2 [&:focus-visible]:after:outline-offset-4 [&:focus-visible]:after:outline-ink">
            {t(l.title)}
          </Link>
        </h3>
        <p className="mt-2 text-lg font-medium tracking-[-0.02em] tabular">{listingPrice(l, lang)}</p>
        <Facts l={l} className="mt-2" />
      </div>
    </article>
  )
}

export function AgentCard({ a, className, ...rest }: { a: Agent; className?: string; 'data-force'?: string }) {
  const { t } = useLang()
  const office = OFFICES.find((o) => o.id === a.office)!
  return (
    <article className={cx('group relative', className)} {...rest}>
      <div className="flex aspect-[4/5] items-center justify-center border border-line bg-surface">
        <Avatar
          name={a.name}
          index={AGENTS.indexOf(a)}
          className="size-[52%] text-3xl transition-transform duration-500 group-hover:scale-105 sm:text-4xl"
        />
      </div>
      <div className="flex items-start justify-between gap-3 pt-4">
        <div className="min-w-0">
          <h3 className="text-[1.1875rem] leading-tight font-medium tracking-[-0.02em]">
            <Link to={`/agents/${a.id}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none [&:focus-visible]:after:outline-2 [&:focus-visible]:after:outline-offset-4 [&:focus-visible]:after:outline-ink">
              {t(a.name)}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-muted">
            {t(a.role)}, {t(office.name)}
          </p>
        </div>
        <ArrowUpRight className="mt-0.5 size-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-data-[force=hover]:translate-x-0.5" aria-hidden />
      </div>
    </article>
  )
}

export function DevelopmentCard({ d, className, ...rest }: { d: Development; className?: string; 'data-force'?: string }) {
  const { t, lang } = useLang()
  const available = d.units.filter((u) => u.status === 'available').length
  return (
    <article className={cx('group relative flex flex-col', className)} {...rest}>
      <div className="relative">
        <Photo image={d.image} className="photo-zoom aspect-[3/4]" sizes="(min-width: 1024px) 33vw, 100vw" />
        <Badge tone={d.stage === 'Move-in ready' ? 'signal' : 'ink'} className="absolute top-3 left-3">
          {t(d.stage)}
        </Badge>
      </div>
      <div className="pt-4">
        <p className="text-sm text-muted">
          {L(lang, `${d.area}, completion ${d.completion.toLowerCase()}`, `${t(d.area)}، التسليم ${t(d.completion)}`)}
        </p>
        <h3 className="mt-1 text-[1.75rem] leading-none font-medium tracking-[-0.04em]">
          <Link to={`/developments/${d.id}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none [&:focus-visible]:after:outline-2 [&:focus-visible]:after:outline-offset-4 [&:focus-visible]:after:outline-ink">
            {t(d.name)}
          </Link>
        </h3>
        <p className="mt-3 text-[0.9375rem] text-ink-2">{t(d.summary)}</p>
        <p className="mt-3 text-sm font-medium tabular">
          {L(
            lang,
            `From ${shortMoney(d.from)}, ${available} of ${d.units.length} released homes available`,
            `تبدأ من ${shortMoney(d.from, 'ar')}، ${available} من ${d.units.length} وحدة متاحة`,
          )}
        </p>
      </div>
    </article>
  )
}

export function AgentMini({ id, className }: { id: string; className?: string }) {
  const { t } = useLang()
  const a = AGENTS.find((x) => x.id === id)
  if (!a) return null
  return (
    <div className={cx('flex items-center gap-4', className)}>
      <Avatar name={a.name} index={AGENTS.indexOf(a)} className="size-16 shrink-0 text-lg" />
      <div className="min-w-0 leading-tight">
        <Link to={`/agents/${a.id}`} className="link-line inline-flex min-h-10 items-center text-[1.0625rem] font-medium">
          {t(a.name)}
        </Link>
        <p className="text-sm text-muted">{t(a.role)}</p>
        <a href={`tel:${a.phone.replace(/\s/g, '')}`} className="inline-flex min-h-10 items-center text-sm tabular hover:underline">
          {a.phone}
        </a>
      </div>
    </div>
  )
}
