import { useEffect, useMemo, useState, type FormEvent } from 'react'

import { Button } from '../components/Button'
import { AgentMini } from '../components/Cards'
import { Checkbox, Field, FormMessage, Input, Select } from '../components/Field'
import { Container, Section } from '../components/Layout'
import { PageHero } from '../components/PageHero'
import { Segmented } from '../components/Segmented'
import { AGENTS, SITE, VALUATION } from '../content'
import { L, useLang } from '../i18n'
import { money, shortMoney } from '../lib/format'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { openWhatsApp } from '../lib/whatsapp'
import { estimate, validateValuation, VALUATION_AREAS, VALUATION_TYPES, type Estimate } from '../shared/valuation'
import { makeReference, type FieldErrors } from '../shared/validation'

const KEY = 'skyblue:valuation:v1'
type Draft = { area: string; type: string; sqft: string; beds: string; baths: string; condition: string; extras: string[]; name: string; email: string; address: string }
const START: Draft = { area: 'smouha', type: 'apartment', sqft: '180', beds: '3', baths: '2', condition: 'good', extras: [], name: '', email: '', address: '' }

function loadDraft(): Draft {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...START, ...(JSON.parse(raw) as Partial<Draft>) } : START
  } catch {
    return START
  }
}

/** Which agent values homes in each area. */
const AREA_AGENT: Record<string, string> = {
  'sidi-gaber': 'mohamed-adel',
  smouha: 'mariam-fahmy',
  gleem: 'gamila-hassan',
  roushdy: 'dina-rafik',
  'san-stefano': 'mohamed-adel',
  'sidi-bishr': 'salma-ragab',
  montaza: 'omar-sherif',
}

export function Valuation() {
  const { t, lang } = useLang()
  useDocumentTitle('Valuation')
  const { addEnquiry } = useStore()
  const [d, setD] = useState<Draft>(loadDraft)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<'idle' | 'done'>('idle')
  const [result, setResult] = useState<{ reference: string; estimate: Estimate } | null>(null)
  const ar = lang === 'ar'

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(d))
    } catch {
      // ignore
    }
  }, [d])

  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => {
    setD((x) => ({ ...x, [k]: v }))
    if (errors[k]) setErrors(({ [k]: _drop, ...rest }) => rest)
  }
  const live = useMemo(() => estimate({ ...d, sqft: Number(d.sqft), beds: Number(d.beds), baths: Number(d.baths) }), [d])
  const agent = AGENTS.find((a) => a.id === AREA_AGENT[d.area]) ?? AGENTS[0]
  const area = VALUATION_AREAS.find((a) => a.id === d.area)!
  const agentName = t(agent.name)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const payload = { ...d, sqft: Number(d.sqft), beds: Number(d.beds), baths: Number(d.baths) }
    const local = validateValuation(payload).errors
    if (Object.keys(local).length) {
      setErrors(local)
      const first = Object.keys(local)[0]
      requestAnimationFrame(() => (document.querySelector(`[data-field="${first}"] input, [data-field="${first}"] select`) as HTMLElement | null)?.focus())
      return
    }
    if (!live) return
    const extras = d.extras.map((id) => {
      const label = VALUATION.extras.find((x) => x.id === id)?.label ?? id
      return ar ? t(label) : label
    })
    const typeLabel = VALUATION_TYPES.find((x) => x.id === d.type)?.label ?? d.type
    const condLabel = VALUATION.conditions.find((c) => c.id === d.condition)?.label ?? d.condition
    const text = (
      ar
        ? [
            `مرحبًا ${SITE.name}،`,
            'طلب تقييم',
            `العنوان: ${d.address}`,
            `الحي: ${t(area.label)}`,
            `النوع: ${t(typeLabel)}`,
            `المساحة: ${d.sqft} م²، ${d.beds} غرف نوم، ${d.baths} حمامات`,
            `الحالة: ${t(condLabel)}`,
            extras.length ? `إضافات: ${extras.join('، ')}` : '',
            `التقدير الفوري: ${shortMoney(live.mid, 'ar')}`,
            `الاسم: ${d.name}`,
            `البريد الإلكتروني: ${d.email}`,
          ]
        : [
            `Hello ${SITE.name},`,
            'Valuation request',
            `Address: ${d.address}`,
            `Area: ${area.label}`,
            `Type: ${typeLabel}`,
            `Size: ${d.sqft} m², ${d.beds} bedrooms, ${d.baths} bathrooms`,
            `Condition: ${condLabel}`,
            extras.length ? `Extras: ${extras.join(', ')}` : '',
            `Instant estimate: ${shortMoney(live.mid)}`,
            `Name: ${d.name}`,
            `Email: ${d.email}`,
          ]
    )
      .filter(Boolean)
      .join('\n')
    openWhatsApp(text)
    const reference = makeReference('VAL')
    setResult({ reference, estimate: live })
    setStatus('done')
    addEnquiry({ reference, kind: 'valuation', subject: L(lang, `Valuation, ${d.address}`, `تقييم، ${d.address}`), to: agent.name, createdAt: new Date().toISOString() })
  }

  return (
    <>
      <PageHero title={t('Valuation')} lead={t(VALUATION.intro)} />
      <Section className="pt-10 sm:pt-14">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_28rem] lg:gap-16">
          <form noValidate onSubmit={submit} className="min-w-0 space-y-10" aria-describedby="valuation-note">
            <fieldset className="space-y-6">
              <legend className="mb-6 text-2xl font-medium tracking-[-0.03em]">{t('1. Your home')}</legend>
              <div className="grid gap-5 sm:grid-cols-2">
                <div data-field="area">
                  <Field label="Neighbourhood" error={errors.area}>
                    {(p) => (
                      <Select value={d.area} onChange={(e) => set('area', e.target.value)} {...p}>
                        {VALUATION_AREAS.map((a) => (
                          <option key={a.id} value={a.id}>
                            {t(a.label)}
                          </option>
                        ))}
                      </Select>
                    )}
                  </Field>
                </div>
                <div data-field="sqft">
                  <Field label="Floor area (m²)" error={errors.sqft} hint="Interior living space">
                    {(p) => <Input inputMode="numeric" value={d.sqft} onChange={(e) => set('sqft', e.target.value.replace(/[^\d]/g, ''))} {...p} />}
                  </Field>
                </div>
              </div>
              <div>
                <p className="label mb-1.5 text-ink-2">{t('Type')}</p>
                <Segmented label="Type" className="flex flex-wrap" options={VALUATION_TYPES} value={d.type as (typeof VALUATION_TYPES)[number]['id']} onChange={(v) => set('type', v)} />
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div data-field="beds">
                  <Field label="Bedrooms" error={errors.beds}>
                    {(p) => (
                      <Select value={d.beds} onChange={(e) => set('beds', e.target.value)} {...p}>
                        {Array.from({ length: 8 }, (_, i) => (
                          <option key={i} value={i}>
                            {i === 0 ? t('Studio') : i}
                          </option>
                        ))}
                      </Select>
                    )}
                  </Field>
                </div>
                <div data-field="baths">
                  <Field label="Bathrooms" error={errors.baths}>
                    {(p) => (
                      <Select value={d.baths} onChange={(e) => set('baths', e.target.value)} {...p}>
                        {Array.from({ length: 7 }, (_, i) => (
                          <option key={i + 1} value={i + 1}>
                            {i + 1}
                          </option>
                        ))}
                      </Select>
                    )}
                  </Field>
                </div>
              </div>
              <div>
                <p className="label mb-1.5 text-ink-2">{t('Condition')}</p>
                <Segmented label="Condition" className="flex flex-wrap" options={VALUATION.conditions} value={d.condition} onChange={(v) => set('condition', v)} />
              </div>
              <fieldset>
                <legend className="label mb-1.5 text-ink-2">{t('Extras')}</legend>
                <div className="grid sm:grid-cols-2">
                  {VALUATION.extras.map((x) => (
                    <Checkbox
                      key={x.id}
                      label={x.label}
                      checked={d.extras.includes(x.id)}
                      onChange={(e) => set('extras', e.target.checked ? [...d.extras, x.id] : d.extras.filter((y) => y !== x.id))}
                    />
                  ))}
                </div>
              </fieldset>
            </fieldset>

            <fieldset className="space-y-5 border-t border-ink pt-8">
              <legend className="float-left mb-5 w-full text-2xl font-medium tracking-[-0.03em]">{t('2. Book an in-person valuation')}</legend>
              <p className="text-ink-2">
                {L(
                  lang,
                  `Free and without obligation. ${agent.name} will call within one working day to arrange a visit.`,
                  `مجاني وبدون التزام. سيتصل بك ${agentName} خلال يوم عمل واحد لترتيب الزيارة.`,
                )}
              </p>
              {status === 'done' && result ? (
                <FormMessage tone="success">
                  <p className="font-medium">{t('Valuation request ready')}</p>
                  <p className="mt-1">
                    {ar
                      ? `فتحنا واتساب في تبويب جديد ببياناتك إلى ${agentName}؛ اضغط إرسال في المحادثة لإتمام الطلب. الرقم المرجعي ${result.reference}. نطاقنا الاسترشادي من ${money(result.estimate.low, 'ar')} إلى ${money(result.estimate.high, 'ar')}؛ وسيحسّنه ${agentName} بعد رؤية العقار.`
                      : `We opened WhatsApp in a new tab with your details for ${agent.name}; press send in the chat to complete it. Reference ${result.reference}. Our indicative range is ${money(result.estimate.low)} to ${money(result.estimate.high)}; ${agent.name} will refine it after seeing the home.`}
                  </p>
                </FormMessage>
              ) : (
                <>
                  <div data-field="address">
                    <Field label="Street address" error={errors.address}>
                      {(p) => <Input autoComplete="street-address" value={d.address} onChange={(e) => set('address', e.target.value)} {...p} />}
                    </Field>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div data-field="name">
                      <Field label="Name" error={errors.name}>
                        {(p) => <Input autoComplete="name" value={d.name} onChange={(e) => set('name', e.target.value)} {...p} />}
                      </Field>
                    </div>
                    <div data-field="email">
                      <Field label="Email" error={errors.email}>
                        {(p) => <Input type="email" autoComplete="email" value={d.email} onChange={(e) => set('email', e.target.value)} {...p} />}
                      </Field>
                    </div>
                  </div>
                  <Button type="submit" size="lg">
                    {t('Book my valuation')}
                  </Button>
                </>
              )}
              <p id="valuation-note" className="text-xs text-muted">
                {t(VALUATION.disclaimer)} {L(lang, 'Your details are saved on this device until you clear them.', 'تُحفظ بياناتك على هذا الجهاز حتى تمسحها.')}
              </p>
            </fieldset>
          </form>

          <aside aria-label={t('Instant estimate')} className="lg:sticky lg:top-6 lg:self-start">
            <div className="on-dark bg-night p-6 text-white sm:p-8">
              <p className="text-sm text-night-muted">
                {L(lang, `Instant estimate, ${area.label}`, `تقدير فوري، ${t(area.label)}`)}
              </p>
              <div aria-live="polite" aria-atomic="true">
                {live ? (
                  <>
                    <p className="font-display mt-3 text-[clamp(3rem,2rem+2.6vw,4.5rem)] leading-none tracking-[-0.05em] tabular">{shortMoney(live.mid, lang)}</p>
                    <p className="mt-3 text-night-muted tabular">
                      {L(lang, `Range ${money(live.low)} to ${money(live.high)}`, `النطاق من ${money(live.low, 'ar')} إلى ${money(live.high, 'ar')}`)}
                    </p>
                  </>
                ) : (
                  <p className="mt-3 text-xl">{t('Enter a floor area between 40 and 1,500 m² to see an estimate.')}</p>
                )}
              </div>
              {live && (
                <div className="mt-8" aria-hidden>
                  <div className="relative h-2 bg-night-2">
                    <div className="absolute inset-y-0 left-[15%] right-[15%] bg-signal" />
                    <div className="absolute -top-1.5 left-1/2 h-5 w-0.5 -translate-x-1/2 bg-white" />
                  </div>
                  <div className="mt-2 flex justify-between text-xs text-night-muted tabular">
                    <span>{shortMoney(live.low, lang)}</span>
                    <span>{shortMoney(live.high, lang)}</span>
                  </div>
                </div>
              )}
              <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-night-line pt-6 text-sm">
                <div>
                  <dt className="text-night-muted">{t('Your EGP/m²')}</dt>
                  <dd className="mt-1 text-lg tabular">{live ? money(live.psf, lang) : '—'}</dd>
                </div>
                <div>
                  <dt className="text-night-muted">{t('Area median')}</dt>
                  <dd className="mt-1 text-lg tabular">{money(area.psf, lang)}</dd>
                </div>
              </dl>
            </div>
            <div className="mt-4 border border-ink p-5">
              <p className="mb-4 text-sm text-muted">{t('Your local valuer')}</p>
              <AgentMini id={agent.id} />
            </div>
          </aside>
        </Container>
      </Section>
    </>
  )
}
