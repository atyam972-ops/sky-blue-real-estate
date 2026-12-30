import { ChevronDown, Search as SearchIcon } from 'lucide-react'
import { useId, type FormEvent } from 'react'

import { LOCATIONS, PRICE_BANDS, PROPERTY_TYPES, ROOMS, SEARCH_BAR } from '../content'
import { useLang } from '../i18n'
import { cx } from '../lib/cx'
import type { Search } from '../lib/search'

/** One field of the black bar: a small grey label over a native select. */
export function BarSelect({
  label,
  value,
  onChange,
  options,
  className,
  disabled,
  ...rest
}: {
  label: string
  value: string
  onChange: (v: string) => void
  options: readonly { id: string; label: string }[]
  className?: string
  disabled?: boolean
  'data-force'?: string
}) {
  const id = useId()
  const { t } = useLang()
  return (
    <div className={cx('group relative flex min-w-0 flex-col justify-center', className)} data-force={rest['data-force']}>
      <label htmlFor={id} className="mb-1.5 text-[0.875rem] leading-none text-night-muted">
        {t(label)}
      </label>
      <div className="relative min-w-0">
        <select
          id={id}
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          className="peer h-10 w-full max-w-full cursor-pointer appearance-none overflow-hidden text-ellipsis whitespace-nowrap border-b border-transparent bg-transparent pe-8 text-[0.9375rem] leading-none text-white transition-colors hover:border-night-muted group-data-[force=hover]:border-night-muted focus-visible:border-white group-data-[force=focus]:border-white disabled:cursor-not-allowed disabled:opacity-50 sm:text-[1.125rem] [&>option]:bg-night [&>option]:text-white"
        >
          {options.map((o) => (
            <option key={o.id} value={o.id}>
              {t(o.label)}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 end-0 size-4 -translate-y-1/2 text-white transition-transform peer-focus-visible:rotate-180" aria-hidden />
      </div>
    </div>
  )
}

/**
 * The reference's black search bar: location, price, type, rooms and Search.
 * `value` is the whole search; the parent owns it (the URL on /search).
 */
export function SearchBar({
  value,
  onChange,
  onSubmit,
  className,
  submitLabel,
}: {
  value: Search
  onChange: (next: Search) => void
  onSubmit: () => void
  className?: string
  submitLabel?: string
}) {
  const { t } = useLang()
  const set = (patch: Partial<Search>) => onChange({ ...value, ...patch })
  const commercial = value.mode === 'commercial'
  const types = PROPERTY_TYPES.filter((t) => (commercial ? ['any', 'office', 'retail'].includes(t.id) : !['office', 'retail'].includes(t.id)))
  const submit = (e: FormEvent) => {
    e.preventDefault()
    onSubmit()
  }
  return (
    <form role="search" aria-label={t('Property search')} onSubmit={submit} className={cx('on-dark bg-night text-white', className)}>
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-x-5 gap-y-4 px-4 py-5 sm:px-8 sm:py-6 md:grid-cols-4 md:gap-x-6 md:gap-y-5 lg:grid-cols-[repeat(4,minmax(0,1fr))_minmax(9rem,0.9fr)] lg:gap-x-[2.6%] lg:px-[4.2%] lg:py-0">
        <BarSelect
          className="col-span-2 md:col-span-1 lg:h-[7rem]"
          label={SEARCH_BAR.location}
          value={value.location}
          onChange={(location) => set({ location })}
          options={LOCATIONS}
        />
        <BarSelect className="lg:h-[7rem]" label={SEARCH_BAR.price} value={value.price} onChange={(price) => set({ price })} options={PRICE_BANDS[value.mode]} />
        <BarSelect
          className="lg:h-[7rem]"
          label={SEARCH_BAR.type}
          value={types.some((t) => t.id === value.type) ? value.type : 'any'}
          onChange={(type) => set({ type })}
          options={types}
        />
        <BarSelect className="lg:h-[7rem]" label={SEARCH_BAR.rooms} value={value.rooms} onChange={(rooms) => set({ rooms })} options={ROOMS} disabled={commercial} />
        <button
          type="submit"
          className="inline-flex h-[3.25rem] items-center justify-center gap-2.5 self-end bg-signal px-3 text-[1.125rem] font-normal text-ink transition-colors hover:bg-white md:col-span-4 md:h-12 md:gap-3 md:text-[1.25rem] lg:col-span-1 lg:h-auto lg:justify-end lg:bg-transparent lg:pe-[9%] lg:text-[1.375rem] lg:text-white lg:hover:bg-transparent lg:hover:text-signal"
        >
          <SearchIcon className="size-5 lg:size-[1.35rem]" strokeWidth={1.6} aria-hidden />
          {submitLabel ? t(submitLabel) : t(SEARCH_BAR.submit)}
        </button>
      </div>
    </form>
  )
}
