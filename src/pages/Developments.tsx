import { ArrowLeft } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { AgentMini, DevelopmentCard } from '../components/Cards'
import { EnquiryForm } from '../components/EnquiryForm'
import { Checkbox } from '../components/Field'
import { Header } from '../components/Header'
import { Badge, Container, EmptyState, Section, Stat } from '../components/Layout'
import { Modal } from '../components/Modal'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { Chip, Segmented } from '../components/Segmented'
import { DEVELOPMENTS, type Development } from '../content'
import { L, useLang } from '../i18n'
import { cx } from '../lib/cx'
import { count, money, shortMoney } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { NotFound } from './NotFound'

const STAGES = ['All', 'Pre-sale', 'Under construction', 'Move-in ready'] as const

export function Developments() {
  const { t, lang } = useLang()
  useDocumentTitle('New homes')
  const [params, setParams] = useSearchParams()
  const stage = (STAGES as readonly string[]).includes(params.get('stage') ?? '') ? (params.get('stage') as (typeof STAGES)[number]) : 'All'
  const list = DEVELOPMENTS.filter((d) => stage === 'All' || d.stage === stage)
  const totals = {
    homes: DEVELOPMENTS.reduce((n, d) => n + d.homes, 0),
    available: DEVELOPMENTS.reduce((n, d) => n + d.units.filter((u) => u.status === 'available').length, 0),
  }
  return (
    <>
      <PageHero
        title={t('New homes')}
        lead={t('Pre-sales and move-in-ready homes in buildings we represent. Register once and you hear about price lists and releases before they are public.')}
      />
      <Section className="pt-10 sm:pt-14">
        <Container>
          <div className="mb-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            <Stat value={String(DEVELOPMENTS.length)} label={t('Developments on sale')} />
            <Stat value={count(totals.homes)} label={t('Homes across them')} />
            <Stat value={String(totals.available)} label={t('Released and available')} />
            <Stat value={shortMoney(Math.min(...DEVELOPMENTS.map((d) => d.from)), lang)} label={t('Prices from')} />
          </div>
          <div role="group" aria-label={t('Filter by stage')} className="mb-10 flex flex-wrap gap-2">
            {STAGES.map((s) => (
              <Chip key={s} active={stage === s} onClick={() => setParams(s === 'All' ? {} : { stage: s }, { preventScrollReset: true })}>
                {t(s)}
              </Chip>
            ))}
          </div>
          {list.length ? (
            <div className="grid gap-x-6 gap-y-12 md:grid-cols-3">
              {list.map((d, i) => (
                <Reveal key={d.id} delay={i * 0.06}>
                  <DevelopmentCard d={d} />
                </Reveal>
              ))}
            </div>
          ) : (
            <EmptyState
              title={t('Nothing at this stage right now')}
              body={t('Register with our new homes team to hear about the next launch.')}
              action={<Button onClick={() => setParams({})}>{t('Show all')}</Button>}
            />
          )}
        </Container>
      </Section>
    </>
  )
}

export function DevelopmentDetail() {
  const { id } = useParams()
  const d = DEVELOPMENTS.find((x) => x.id === id)
  useDocumentTitle(d?.name ?? 'Not found')
  if (!d) return <NotFound />
  return <DevelopmentBody d={d} />
}

function DevelopmentBody({ d }: { d: Development }) {
  const { t, lang } = useLang()
  const [beds, setBeds] = useState<'all' | '1' | '2' | '3'>('all')
  const [onlyAvailable, setOnlyAvailable] = useState(false)
  const [unitId, setUnitId] = useState<string | null>(null)
  const [registerOpen, setRegisterOpen] = useState(false)
  const units = useMemo(() => d.units.filter((u) => (beds === 'all' || u.beds === Number(beds)) && (!onlyAvailable || u.status === 'available')), [d.units, beds, onlyAvailable])
  const unit = d.units.find((u) => u.id === unitId)
  const ar = lang === 'ar'
  return (
    <>
      <div className="bg-signal">
        <Header />
        <Container className="pt-8 pb-10 sm:pt-12">
          <Link to="/developments" className="link-line inline-flex min-h-10 items-center gap-1.5 text-[0.9375rem]">
            <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden /> {t('All new homes')}
          </Link>
          <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_minmax(0,24rem)] lg:items-end">
            <div>
              <p className="text-lead">{ar ? `${t(d.area)}، ${t(d.stage)}` : `${d.area}, ${d.stage.toLowerCase()}`}</p>
              <h1 className="font-display text-display -ml-[0.05em] mt-2 animate-rise">{t(d.name)}</h1>
            </div>
            <div className="space-y-4 lg:pb-3">
              <p className="text-lead">{t(d.summary)}</p>
              <Button onClick={() => setRegisterOpen(true)} size="lg">
                {t('Register interest')}
              </Button>
            </div>
          </div>
        </Container>
      </div>

      <Section className="pt-10 sm:pt-14">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <Photo image={d.image} eager className="aspect-[3/4] lg:sticky lg:top-6 lg:self-start" />
          <div className="min-w-0 space-y-12">
            <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4">
              {[
                ['From', shortMoney(d.from, lang)],
                ['Total homes', String(d.homes)],
                ['Storeys', String(d.storeys)],
                ['Completion', t(d.completion)],
              ].map(([k, v]) => (
                <div key={k} className="border-t border-ink pt-3">
                  <dt className="text-sm text-muted">{t(k)}</dt>
                  <dd className="mt-1 text-xl font-medium tracking-[-0.02em]">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="max-w-[62ch] space-y-4 text-ink-2">
              {d.description.map((p, i) => (
                <p key={i}>{t(p)}</p>
              ))}
              <p className="text-sm text-muted">
                {L(lang, `Developer: ${d.developer}. Architect: ${d.architect}.`, `${t('Developer')}: ${t(d.developer)}. ${t('Architect')}: ${t(d.architect)}.`)}
              </p>
            </div>

            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-2xl font-medium tracking-[-0.03em]">{t('Released homes')}</h2>
                <div className="flex flex-wrap items-center gap-4">
                  <Segmented
                    label="Bedrooms"
                    size="sm"
                    options={[
                      { id: 'all', label: 'All' },
                      { id: '1', label: '1 bed' },
                      { id: '2', label: '2 bed' },
                      { id: '3', label: '3 bed' },
                    ]}
                    value={beds}
                    onChange={setBeds}
                  />
                  <Checkbox label="Available only" checked={onlyAvailable} onChange={(e) => setOnlyAvailable(e.target.checked)} />
                </div>
              </div>
              {units.length ? (
                <div className="relative overflow-x-auto">
                  <table className="w-full min-w-[34rem] text-start text-[0.9375rem]">
                    <thead>
                      <tr className="border-b border-ink text-sm text-muted">
                        <th scope="col" className="py-2.5 font-normal">{t('Home')}</th>
                        <th scope="col" className="py-2.5 font-normal">{t('Plan')}</th>
                        <th scope="col" className="py-2.5 font-normal">{t('Beds')}</th>
                        <th scope="col" className="py-2.5 text-end font-normal">{t('Size')}</th>
                        <th scope="col" className="py-2.5 text-end font-normal">{t('Price')}</th>
                        <th scope="col" className="py-2.5 ps-4 font-normal">
                          <span className="sr-only">{t('Status and action')}</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {units.map((u) => (
                        <tr key={u.id} className={cx('border-b border-line-strong', u.status === 'sold' && 'text-muted')}>
                          <th scope="row" className="py-3 font-medium tabular">
                            {u.id}
                            <span className="block text-xs font-normal text-muted">{L(lang, `Floor ${u.floor}`, `الدور ${u.floor}`)}</span>
                          </th>
                          <td className="py-3">{u.plan}</td>
                          <td className="py-3 tabular">
                            {L(lang, `${u.beds} bd, ${u.baths} ba`, `${u.beds} غرف، ${u.baths} حمام`)}
                          </td>
                          <td className="py-3 text-end tabular">{count(u.sqft)} m²</td>
                          <td className={cx('py-3 text-end tabular', u.status === 'sold' && 'line-through')}>{money(u.price, lang)}</td>
                          <td className="py-3 ps-4 text-end">
                            {u.status === 'available' ? (
                              <Button size="sm" variant="outline" onClick={() => setUnitId(u.id)} aria-label={L(lang, `Enquire about ${u.id}`, `استفسر عن ${u.id}`)}>
                                {t('Enquire')}
                              </Button>
                            ) : (
                              <Badge tone={u.status === 'reserved' ? 'line' : 'paper'}>{t(u.status === 'reserved' ? 'Reserved' : 'Sold')}</Badge>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <EmptyState title={t('No homes match')} body={t('Try another bedroom count, or register to hear about the next release.')} />
              )}
            </div>

            <div className="grid gap-10 sm:grid-cols-2">
              <div>
                <h2 className="mb-4 text-2xl font-medium tracking-[-0.03em]">{t('Amenities')}</h2>
                <ul className="space-y-2.5">
                  {d.amenities.map((a) => (
                    <li key={a} className="border-b border-line pb-2.5">
                      {t(a)}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="mb-4 text-2xl font-medium tracking-[-0.03em]">{t('Deposit schedule')}</h2>
                <ol className="space-y-2.5">
                  {d.deposit.map((a, i) => (
                    <li key={a} className="flex gap-3 border-b border-line pb-2.5">
                      <span className="text-muted tabular">{i + 1}</span>
                      {t(a)}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <AgentMini id="nour-haddad" className="border-t border-ink pt-6" />
          </div>
        </Container>
      </Section>

      <Modal
        open={!!unit}
        onClose={() => setUnitId(null)}
        title={unit ? L(lang, `Enquire about ${unit.id}`, `استفسر عن ${unit.id}`) : ''}
        description={unit ? L(lang, `${d.name}, ${unit.beds} bedrooms, ${count(unit.sqft)} m², ${money(unit.price)}`, `${t(d.name)}، ${unit.beds} غرف، ${count(unit.sqft)} م²، ${money(unit.price, 'ar')}`) : undefined}
      >
        {unit && (
          <EnquiryForm
            kind="interest"
            subject={L(lang, `${d.name} ${unit.id}`, `${t(d.name)} ${unit.id}`)}
            to="Nour Haddad"
            developmentId={d.id}
            unitId={unit.id}
            submitLabel="Send enquiry"
            messageLabel="Questions about this home"
          />
        )}
      </Modal>
      <Modal
        open={registerOpen}
        onClose={() => setRegisterOpen(false)}
        title={L(lang, `Register for ${d.name}`, `سجّل اهتمامك في ${t(d.name)}`)}
        description={t('Price lists, floor plans and release dates, before they are public.')}
      >
        <EnquiryForm kind="interest" subject={L(lang, d.name, t(d.name))} to="Nour Haddad" developmentId={d.id} submitLabel="Register interest" messageLabel="What are you looking for?" />
      </Modal>
    </>
  )
}
