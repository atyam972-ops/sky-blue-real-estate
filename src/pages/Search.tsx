import { BellRing, Bookmark, List, Map as MapIcon, SearchX } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { ListingCard } from '../components/Cards'
import { Checkbox, Field, Input, Select } from '../components/Field'
import { Header } from '../components/Header'
import { Container, EmptyState } from '../components/Layout'
import { MapView } from '../components/MapView'
import { Modal } from '../components/Modal'
import { SearchBar } from '../components/SearchBar'
import { Segmented } from '../components/Segmented'
import { useToast } from '../components/Toast'
import { MODES, SITE, SORTS, type Mode } from '../content'
import { L, useLang } from '../i18n'
import { cx } from '../lib/cx'
import { plural } from '../lib/format'
import { DEFAULT_SEARCH, describeSearch, parseSearch, runSearch, searchHref, toParams, type Search as SearchState } from '../lib/search'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { openWhatsApp } from '../lib/whatsapp'
import type { FieldErrors } from '../shared/validation'

export function Search() {
  const [params, setParams] = useSearchParams()
  const { t, lang } = useLang()
  const applied = useMemo(() => parseSearch(params), [params])
  const [draft, setDraft] = useState<SearchState>(applied)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [view, setView] = useState<'list' | 'map'>('list')
  const [saveOpen, setSaveOpen] = useState(false)
  const { searches } = useStore()
  useDocumentTitle(applied.mode === 'rent' ? 'Rentals' : applied.mode === 'commercial' ? 'Commercial property' : 'Listings')

  useEffect(() => setDraft(applied), [applied])

  const results = useMemo(() => runSearch(applied), [applied])
  const apply = (s: SearchState, replace = false) => setParams(toParams(s), { replace, preventScrollReset: true })
  const setMode = (mode: Mode) => apply({ ...applied, mode, price: 'any', type: 'any', rooms: mode === 'commercial' ? 'any' : applied.rooms })

  const listRef = useRef<HTMLDivElement>(null)
  const selectPin = (id: string | null) => {
    setActiveId(id)
    if (id && view === 'list') listRef.current?.querySelector(`[data-listing="${id}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }

  return (
    <>
      <div className="bg-signal">
        <Header />
        <Container className="flex flex-wrap items-end justify-between gap-6 pt-10 pb-8 sm:pt-14">
          <h1 className="font-display text-display -ml-[0.06em] animate-rise">
            {t(applied.mode === 'rent' ? 'Rentals' : applied.mode === 'commercial' ? 'Commercial' : 'Listings')}
          </h1>
          <Segmented label="Search for" options={MODES} value={applied.mode} onChange={setMode} />
        </Container>
      </div>
      <SearchBar value={draft} onChange={setDraft} onSubmit={() => apply(draft)} />

      <Container className="pt-6 pb-20">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-line-strong pb-4">
          <p className="me-auto text-[0.9375rem]" aria-live="polite">
            <strong className="font-semibold">{plural(results.length, 'property', 'properties', lang)}</strong>
            <span className="text-muted"> {L(lang, 'for', '—')} {describeSearch(applied, lang)}</span>
          </p>
          <form
            role="search"
            aria-label={t('Filter by name or street')}
            onSubmit={(e) => e.preventDefault()}
            className="w-full sm:w-auto"
          >
            <label htmlFor="q" className="sr-only">
              {t('Filter by name or street')}
            </label>
            <Input id="q" type="search" placeholder={t('Street or neighbourhood')} value={applied.q} onChange={(e) => apply({ ...applied, q: e.target.value }, true)} className="h-10 sm:w-56" />
          </form>
          <label htmlFor="sort" className="sr-only">
            {t('Sort')}
          </label>
          <Select id="sort" value={applied.sort} onChange={(e) => apply({ ...applied, sort: e.target.value })} className="h-10 w-auto">
            {SORTS.map((s) => (
              <option key={s.id} value={s.id}>
                {t(s.label)}
              </option>
            ))}
          </Select>
          <Button variant="outline" size="sm" onClick={() => setSaveOpen(true)}>
            <Bookmark className="size-4" aria-hidden />
            {t('Save search')}
          </Button>
          <Segmented
            label="View"
            size="sm"
            className="lg:hidden"
            options={[
              { id: 'list', label: 'List' },
              { id: 'map', label: 'Map' },
            ]}
            value={view}
            onChange={setView}
          />
        </div>

        {searches.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 border-b border-line py-3 text-sm">
            <span className="text-muted">{t('Saved searches:')}</span>
            {searches.slice(0, 4).map((s) => (
              <Link key={s.id} to={searchHref(s.search)} className="inline-flex h-10 items-center gap-1.5 border border-line-strong px-3 hover:border-ink">
                {s.alert && <BellRing className="size-3.5" aria-label={t('Alerts on')} />}
                {s.name}
              </Link>
            ))}
            <Link to="/saved" className="link-line ms-1 inline-flex h-10 items-center">
              {t('Manage')}
            </Link>
          </div>
        )}

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,1fr)]">
          <div ref={listRef} className={cx(view === 'map' && 'hidden lg:block')}>
            {results.length ? (
              <ul className="grid gap-x-5 gap-y-10 sm:grid-cols-2">
                {results.map((l) => (
                  <li key={l.id} data-listing={l.id}>
                    <ListingCard l={l} active={l.id === activeId} onHover={setActiveId} />
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState
                icon={<SearchX className="size-8" aria-hidden />}
                title={t('No properties match')}
                body={t('Try a wider price band, another neighbourhood or fewer rooms. Or save this search and we will message you when one comes up.')}
                action={
                  <div className="flex flex-wrap gap-3">
                    <Button variant="solid" size="sm" onClick={() => apply({ ...DEFAULT_SEARCH, mode: applied.mode })}>
                      {t('Clear filters')}
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setSaveOpen(true)}>
                      {t('Save this search')}
                    </Button>
                  </div>
                }
              />
            )}
          </div>
          <div className={cx('lg:sticky lg:top-4 lg:self-start', view === 'list' && 'hidden lg:block')}>
            <MapView listings={results} activeId={activeId} onSelect={selectPin} className="aspect-[4/5] w-full sm:aspect-[4/3] lg:aspect-auto lg:h-[calc(100svh-2rem)] lg:max-h-[52rem]" />
            {view === 'map' && (
              <p className="mt-3 flex items-center gap-2 text-sm text-muted lg:hidden">
                <MapIcon className="size-4" aria-hidden /> {t('Tap a price to preview a home.')}
                <button type="button" onClick={() => setView('list')} className="link-line ms-auto inline-flex min-h-10 items-center gap-1 text-ink">
                  <List className="size-4" aria-hidden /> {t('Show list')}
                </button>
              </p>
            )}
          </div>
        </div>
      </Container>

      <SaveSearchDialog open={saveOpen} onClose={() => setSaveOpen(false)} search={applied} />
    </>
  )
}

export function SaveSearchDialog({ open, onClose, search }: { open: boolean; onClose: () => void; search: SearchState }) {
  const { addSearch } = useStore()
  const { t, lang } = useLang()
  const toast = useToast()
  const [name, setName] = useState('')
  const [alert, setAlert] = useState(true)
  const [errors, setErrors] = useState<FieldErrors>({})

  useEffect(() => {
    if (open) {
      setName(describeSearch(search, lang).slice(0, 60))
      setErrors({})
    }
  }, [open, search, lang])

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const errs: FieldErrors = {}
    if (name.trim().length < 2) errs.name = 'Give the search a name.'
    setErrors(errs)
    if (Object.keys(errs).length) return
    addSearch({ name: name.trim(), search, alert })
    if (alert) {
      openWhatsApp(
        (lang === 'ar'
          ? [`مرحبًا ${SITE.name}،`, 'من فضلك أخبرني على واتساب عند توفر عقار يطابق هذا البحث:', `البحث: ${name.trim()}`, describeSearch(search, lang)]
          : [`Hello ${SITE.name},`, 'Please tell me on WhatsApp when a home matches this search:', `Search: ${name.trim()}`, describeSearch(search, lang)]
        ).join('\n'),
      )
    }
    toast(alert ? t('Search saved. We will message you on WhatsApp when a match is listed.') : t('Search saved'))
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title={t('Save this search')} description={describeSearch(search, lang)}>
      <form noValidate onSubmit={submit} className="space-y-5">
        <Field label="Name" error={errors.name}>
          {(p) => <Input value={name} maxLength={60} onChange={(e) => setName(e.target.value)} data-autofocus {...p} />}
        </Field>
        <Checkbox label="Message me on WhatsApp when new homes match" checked={alert} onChange={(e) => setAlert(e.target.checked)} />
        <div className="flex justify-end gap-3 pt-2">
          <Button variant="ghost" onClick={onClose}>
            {t('Cancel')}
          </Button>
          <Button type="submit">{t('Save search')}</Button>
        </div>
      </form>
    </Modal>
  )
}
