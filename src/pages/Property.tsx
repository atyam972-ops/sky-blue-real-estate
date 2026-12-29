import { ArrowLeft, Check, Expand, Link2 } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router'

import { Button } from '../components/Button'
import { AgentMini, Facts, ListingCard, SaveButton } from '../components/Cards'
import { EnquiryForm } from '../components/EnquiryForm'
import { Header } from '../components/Header'
import { Badge, Container, Section } from '../components/Layout'
import { Lightbox } from '../components/Lightbox'
import { MapView } from '../components/MapView'
import { Photo } from '../components/Photo'
import { Segmented } from '../components/Segmented'
import { useToast } from '../components/Toast'
import { AGENTS, LISTING_STATUS_LABEL, LISTINGS, PROPERTY_TYPES } from '../content'
import { L, useLang } from '../i18n'
import { count, formatDate, listingPrice } from '../lib/format'
import { searchHref } from '../lib/search'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { NotFound } from './NotFound'

export function Property() {
  const { id } = useParams()
  const { t, lang } = useLang()
  const l = LISTINGS.find((x) => x.id === id)
  const [photo, setPhoto] = useState<number | null>(null)
  const [tab, setTab] = useState<'viewing' | 'question'>('viewing')
  const [mapPin, setMapPin] = useState<string | null>(null)
  const toast = useToast()
  useDocumentTitle(l?.title ?? 'Not found')
  if (!l) return <NotFound />
  const agent = AGENTS.find((a) => a.id === l.agent)!
  const similar = LISTINGS.filter((x) => x.id !== l.id && x.mode === l.mode).sort((a, b) => Math.abs(a.price - l.price) - Math.abs(b.price - l.price)).slice(0, 3)
  const typeKey = l.type === 'duplex' ? 'Duplex' : PROPERTY_TYPES.find((x) => x.id === l.type)!.label.replace(/s$/, '')
  const type = t(typeKey)
  const rooms = l.mode !== 'commercial' && l.type !== 'parking'
  const facts = [
    { label: 'Type', value: type },
    ...(rooms ? [{ label: 'Bedrooms', value: String(l.beds) }] : []),
    ...(rooms ? [{ label: 'Bathrooms', value: String(l.baths) }] : []),
    { label: 'Interior', value: `${count(l.sqft)} m²` },
    ...(l.lot ? [{ label: 'Plot', value: `${count(l.lot)} m²` }] : []),
    { label: 'Built', value: String(l.year) },
    { label: 'Listed', value: formatDate(l.listed, lang) },
  ]
  const backMode = l.mode === 'rent' ? 'rentals' : l.mode === 'commercial' ? 'commercial' : 'listings'

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      toast(t('Link copied'))
    } catch {
      toast(t('Copy the address from your browser bar to share'))
    }
  }

  return (
    <>
      <div className="bg-signal">
        <Header />
        <Container className="pt-8 pb-8 sm:pt-12">
          <Link to={searchHref({ mode: l.mode })} className="link-line inline-flex min-h-10 items-center gap-1.5 text-[0.9375rem]">
            <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden /> {L(lang, 'Back to', 'العودة إلى')} {t(backMode)}
          </Link>
          <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-lead">
                {t(l.address)}, {t(l.area)}
              </p>
              <h1 className="font-display text-title mt-2 animate-rise text-[clamp(2.75rem,1.2rem+5vw,6.5rem)] leading-[0.92] tracking-[-0.055em]">{t(l.title)}</h1>
            </div>
            <div className="flex items-center gap-3 lg:pb-2">
              <p className="text-[clamp(1.75rem,1.3rem+1.2vw,2.5rem)] font-medium tracking-[-0.035em] tabular">{listingPrice(l, lang)}</p>
              <SaveButton id={l.id} title={l.title} tone="plain" className="border-ink" />
              <button type="button" onClick={share} aria-label={t('Copy link to this property')} className="inline-flex size-11 items-center justify-center border border-ink transition-colors hover:bg-ink hover:text-white">
                <Link2 className="size-5" aria-hidden />
              </button>
            </div>
          </div>
        </Container>
      </div>

      <Container className="pt-6">
        <div className="grid gap-2 sm:grid-cols-[3fr_1fr] sm:gap-3">
          <button type="button" onClick={() => setPhoto(0)} className="group relative">
            <span className="sr-only">{t('Open gallery, ')}</span>
            <Photo image={l.gallery[0]} eager className="photo-zoom aspect-[16/10] sm:h-full" />
            <span className="absolute right-3 bottom-3 inline-flex h-10 items-center gap-2 bg-paper px-3 text-sm font-medium">
              <Expand className="size-4" aria-hidden /> {L(lang, `${l.gallery.length} photos`, `${l.gallery.length} صور`)}
            </span>
          </button>
          {l.gallery.length > 1 && (
            <div className="hidden flex-col gap-3 sm:flex">
              {l.gallery.slice(1, 3).map((img, j) => (
                <button key={img} type="button" onClick={() => setPhoto(j + 1)} className="group relative min-h-0 flex-1">
                  <span className="sr-only">{L(lang, `Open photo ${j + 2}`, `افتح الصورة ${j + 2}`)}</span>
                  <Photo image={img} className="photo-zoom size-full" />
                  {j === 1 && l.gallery.length > 3 && (
                    <span className="absolute inset-0 flex items-center justify-center bg-scrim/55 text-lg font-medium text-white">
                      +{l.gallery.length - 3} {t('more')}
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </Container>

      <Section className="pt-10 sm:pt-14">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_25rem] lg:gap-16">
          <div className="min-w-0 space-y-12">
            <div className="flex flex-wrap items-center gap-3">
              {l.status && <Badge tone="signal">{t(LISTING_STATUS_LABEL[l.status])}</Badge>}
              {l.openHouse && (
                <Badge tone="line">
                  {L(lang, `Open house ${l.openHouse}`, `معاينة مفتوحة ${t(l.openHouse)}`)}
                </Badge>
              )}
              <Facts l={l} />
            </div>
            <div>
              <p className="text-[clamp(1.5rem,1.2rem+0.9vw,2.125rem)] leading-[1.15] tracking-[-0.03em]">{t(l.summary)}</p>
              <div className="mt-6 max-w-[62ch] space-y-4 text-ink-2">
                {l.description.map((p, i) => (
                  <p key={i}>{t(p)}</p>
                ))}
              </div>
            </div>
            <div>
              <h2 className="mb-4 text-2xl font-medium tracking-[-0.03em]">{t('Key facts')}</h2>
              <dl className="grid grid-cols-2 border-t border-ink sm:grid-cols-3">
                {facts.map((f) => (
                  <div key={f.label} className="border-b border-line-strong py-4 pe-4">
                    <dt className="text-sm text-muted">{t(f.label)}</dt>
                    <dd className="mt-1 text-lg font-medium tabular">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h2 className="mb-4 text-2xl font-medium tracking-[-0.03em]">{t('Features')}</h2>
              <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {l.features.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <Check className="size-4 shrink-0 text-signal-deep" aria-hidden /> {t(f)}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mb-4 text-2xl font-medium tracking-[-0.03em]">{t('Location')}</h2>
              <MapView listings={[l]} activeId={mapPin} onSelect={setMapPin} className="aspect-[16/10]" label={L(lang, `Map showing ${l.title}`, `خريطة توضح ${t(l.title)}`)} />
            </div>
          </div>

          <aside className="lg:sticky lg:top-6 lg:self-start" aria-label={t('Contact the agent')}>
            <div className="border border-ink bg-surface p-5 sm:p-6">
              <AgentMini id={agent.id} />
              <Segmented
                label="Enquiry type"
                className="mt-6 flex w-full [&>button]:flex-1"
                options={[
                  { id: 'viewing', label: 'Book a viewing' },
                  { id: 'question', label: 'Ask a question' },
                ]}
                value={tab}
                onChange={setTab}
              />
              <EnquiryForm
                key={tab}
                className="mt-6"
                kind={tab}
                subject={t(l.title)}
                to={agent.name}
                listingId={l.id}
                agentId={agent.id}
                submitLabel={tab === 'viewing' ? 'Request viewing' : 'Send question'}
                messageLabel={tab === 'viewing' ? 'Anything we should know' : 'Your question'}
              />
            </div>
          </aside>
        </Container>
      </Section>

      {similar.length > 0 && (
        <Section className="border-t border-line pt-14">
          <Container>
            <div className="mb-8 flex items-end justify-between gap-4">
              <h2 className="font-display text-title tracking-[-0.05em]">{t('Similar homes')}</h2>
              <Button variant="ghost" size="sm" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                {t('Back to top')}
              </Button>
            </div>
            <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((s) => (
                <ListingCard key={s.id} l={s} />
              ))}
            </div>
          </Container>
        </Section>
      )}

      <Lightbox images={l.gallery} index={photo} onClose={() => setPhoto(null)} onIndex={setPhoto} />
    </>
  )
}
