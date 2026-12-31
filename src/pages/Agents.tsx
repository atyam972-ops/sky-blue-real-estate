import { ArrowLeft, MessageCircle, Phone, SearchX } from 'lucide-react'
import { useMemo } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { AgentCard, ListingCard } from '../components/Cards'
import { EnquiryForm } from '../components/EnquiryForm'
import { Input, Select } from '../components/Field'
import { Header } from '../components/Header'
import { Container, EmptyState, Section, Stat } from '../components/Layout'
import { Avatar } from '../components/Avatar'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { Chip } from '../components/Segmented'
import { AGENTS, LISTINGS, OFFICES, SITE } from '../content'
import { L, useLang } from '../i18n'
import { plural } from '../lib/format'
import { waLink } from '../lib/whatsapp'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { NotFound } from './NotFound'

const SPECIALTIES = Array.from(new Set(AGENTS.flatMap((a) => a.specialties))).sort()
const LANGUAGES = Array.from(new Set(AGENTS.flatMap((a) => a.languages))).sort()

export function Agents() {
  const { t, lang } = useLang()
  useDocumentTitle('Agents')
  const [params, setParams] = useSearchParams()
  const office = params.get('office') ?? 'all'
  const specialty = params.get('specialty') ?? ''
  const language = params.get('language') ?? 'any'
  const q = params.get('q') ?? ''
  const update = (patch: Record<string, string>) => {
    const next = new URLSearchParams(params)
    for (const [k, v] of Object.entries(patch)) {
      if (!v || v === 'all' || v === 'any') next.delete(k)
      else next.set(k, v)
    }
    setParams(next, { replace: true, preventScrollReset: true })
  }
  const list = useMemo(
    () =>
      AGENTS.filter(
        (a) =>
          (office === 'all' || a.office === office) &&
          (!specialty || a.specialties.includes(specialty)) &&
          (language === 'any' || a.languages.includes(language)) &&
          (!q || a.name.toLowerCase().includes(q.toLowerCase())),
      ),
    [office, specialty, language, q],
  )
  return (
    <>
      <PageHero
        title={t('Agents')}
        lead={t('Our team works from our office in Vancouver, with agents covering the Alexandria neighbourhoods they know best. Find the right one by specialty or language.')}
      />
      <Section className="pt-10 sm:pt-14">
        <Container>
          <div className="grid gap-4 border-b border-line-strong pb-6 sm:grid-cols-3">
            <div>
              <label htmlFor="agent-q" className="label mb-1.5 block text-ink-2">
                {t('Name')}
              </label>
              <Input id="agent-q" type="search" placeholder={t('Search by name')} value={q} onChange={(e) => update({ q: e.target.value })} />
            </div>
            <div>
              <label htmlFor="agent-office" className="label mb-1.5 block text-ink-2">
                {t('Office')}
              </label>
              <Select id="agent-office" value={office} onChange={(e) => update({ office: e.target.value })}>
                <option value="all">{t('All offices')}</option>
                {OFFICES.map((o) => (
                  <option key={o.id} value={o.id}>
                    {t(o.name)}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <label htmlFor="agent-lang" className="label mb-1.5 block text-ink-2">
                {t('Language')}
              </label>
              <Select id="agent-lang" value={language} onChange={(e) => update({ language: e.target.value })}>
                <option value="any">{t('Any language')}</option>
                {LANGUAGES.map((l) => (
                  <option key={l} value={l}>
                    {t(l)}
                  </option>
                ))}
              </Select>
            </div>
          </div>
          <div role="group" aria-label={t('Specialty')} className="flex flex-wrap gap-2 py-5">
            <Chip active={!specialty} onClick={() => update({ specialty: '' })}>
              {t('All specialties')}
            </Chip>
            {SPECIALTIES.map((s) => (
              <Chip key={s} active={specialty === s} onClick={() => update({ specialty: specialty === s ? '' : s })}>
                {t(s)}
              </Chip>
            ))}
          </div>
          <p className="mb-8 text-sm text-muted" aria-live="polite">
            {plural(list.length, 'agent', 'agents', lang)}
          </p>
          {list.length ? (
            <ul className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
              {list.map((a, i) => (
                <li key={a.id}>
                  <Reveal delay={(i % 4) * 0.05}>
                    <AgentCard a={a} />
                    <p className="mt-2 text-sm text-muted">{a.specialties.map((s) => t(s)).join('، ')}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              icon={<SearchX className="size-8" aria-hidden />}
              title={t('No agents match')}
              body={t('Clear a filter or call the office and we will introduce you.')}
              action={<Button onClick={() => setParams({})}>{t('Clear filters')}</Button>}
            />
          )}
        </Container>
      </Section>
      <section aria-label={t('Offices')} className="on-dark bg-night py-16 text-white sm:py-20">
        <Container>
          <h2 className="font-display text-title mb-10 tracking-[-0.05em]">{t('Offices')}</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {OFFICES.map((o) => (
              <div key={o.id} className="border-t border-night-line pt-4">
                <p className="text-xl font-medium tracking-[-0.02em]">{t(o.name)}</p>
                <p className="mt-2 text-[0.9375rem] text-night-muted">{t(o.address)}</p>
                <p className="mt-2 text-[0.9375rem] text-night-muted">{t(o.hours)}</p>
                <a href={`tel:${o.phone.replace(/\s/g, '')}`} className="mt-1 inline-flex min-h-10 items-center text-[0.9375rem] tabular hover:underline">
                  {o.phone}
                </a>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}

export function AgentProfile() {
  const { id } = useParams()
  const { t, lang } = useLang()
  const a = AGENTS.find((x) => x.id === id)
  useDocumentTitle(a?.name ?? 'Not found')
  if (!a) return <NotFound />
  const office = OFFICES.find((o) => o.id === a.office)!
  const listings = LISTINGS.filter((l) => l.agent === a.id)
  const first = t(a.name).split(' ')[0]
  const ar = lang === 'ar'
  return (
    <>
      <div className="bg-signal">
        <Header />
        <Container className="pt-8 pb-10 sm:pt-12">
          <Link to="/agents" className="link-line inline-flex min-h-10 items-center gap-1.5 text-[0.9375rem]">
            <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden /> {t('All agents')}
          </Link>
          <div className="mt-6 grid gap-8 md:grid-cols-[minmax(0,20rem)_1fr] md:items-end lg:gap-12">
            <div className="flex aspect-[4/5] w-full max-w-[20rem] items-center justify-center border border-ink bg-surface">
              <Avatar name={a.name} index={AGENTS.indexOf(a)} className="size-[52%] text-5xl" />
            </div>
            <div>
              <p className="text-lead">
                {t(a.role)}, {t(office.name)}
              </p>
              <h1 className="font-display mt-2 animate-rise text-[clamp(3rem,1rem+7vw,8.5rem)] leading-[0.88] tracking-[-0.055em]">{t(a.name)}</h1>
              <p className="mt-6 max-w-xl text-[clamp(1.25rem,1.05rem+0.6vw,1.625rem)] leading-tight tracking-[-0.02em]">“{t(a.quote)}”</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={`tel:${a.phone.replace(/\s/g, '')}`} className="btn btn-solid btn-md">
                  <Phone className="size-4" aria-hidden /> {a.phone}
                </a>
                <a
                  href={waLink(
                    ar
                      ? `مرحبًا ${a.name}، شاهدت ملفك على ${SITE.name} وأود التحدث عن عقار.`
                      : `Hello ${a.name}, I saw your profile on ${SITE.name} and would like to talk about a property.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-md"
                >
                  <MessageCircle className="size-4" aria-hidden /> {t('WhatsApp')}
                </a>
              </div>
            </div>
          </div>
        </Container>
      </div>
      <Section className="pt-12 sm:pt-16">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_25rem] lg:gap-16">
          <div className="min-w-0 space-y-12">
            <div className="grid grid-cols-3 gap-6">
              <Stat value={String(a.years)} label={t('Years with us')} />
              <Stat value={String(a.sold)} label={t('Homes sold')} />
              <Stat value={ar ? `${a.volume.replace('EGP ', '').replace('B', ' مليار').replace('M', ' مليون')} ج.م` : a.volume} label={t('Sales volume')} />
            </div>
            <div className="max-w-[62ch] space-y-4">
              <p className="text-lg text-ink-2">{t(a.bio)}</p>
              <dl className="grid gap-4 pt-4 sm:grid-cols-2">
                <div>
                  <dt className="text-sm text-muted">{t('Specialties')}</dt>
                  <dd className="mt-1">{a.specialties.map((s) => t(s)).join('، ')}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted">{t('Languages')}</dt>
                  <dd className="mt-1">{a.languages.map((l) => t(l)).join('، ')}</dd>
                </div>
              </dl>
            </div>
            <div>
              <h2 className="mb-6 text-2xl font-medium tracking-[-0.03em]">{t('Current listings')}</h2>
              {listings.length ? (
                <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
                  {listings.map((l) => (
                    <ListingCard key={l.id} l={l} />
                  ))}
                </div>
              ) : (
                <EmptyState
                  title={L(lang, `${a.name.split(' ')[0]} has no public listings this week`, `${first} ليس لديه عقارات معروضة هذا الأسبوع`)}
                  body={t('Many sales happen off-market. Ask about homes not yet listed.')}
                />
              )}
            </div>
          </div>
          <aside aria-label={L(lang, `Message ${a.name}`, `راسل ${t(a.name)}`)} className="lg:sticky lg:top-6 lg:self-start">
            <div className="border border-ink bg-surface p-5 sm:p-6">
              <h2 className="mb-5 text-2xl font-medium tracking-[-0.03em]">{L(lang, `Message ${a.name.split(' ')[0]}`, `راسل ${first}`)}</h2>
              <EnquiryForm kind="agent" subject={L(lang, `Message to ${a.name}`, `رسالة إلى ${t(a.name)}`)} to={a.name} agentId={a.id} submitLabel="Send message" />
            </div>
          </aside>
        </Container>
      </Section>
    </>
  )
}
