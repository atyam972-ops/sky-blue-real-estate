import { useSearchParams } from 'react-router'

import { Accordion } from '../components/Accordion'
import { ArrowLink } from '../components/Button'
import { BarList, LineChart, Sparkline } from '../components/Charts'
import { Container, Section, Stat } from '../components/Layout'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { Chip } from '../components/Segmented'
import { AREA_INSIGHTS, MONTHS, REPORTS } from '../content'
import { L, useLang } from '../i18n'
import { cx } from '../lib/cx'
import { money, shortMoney } from '../lib/format'
import { searchHref } from '../lib/search'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Insights() {
  const { t, lang } = useLang()
  useDocumentTitle('Market insights')
  const [params, setParams] = useSearchParams()
  const area = AREA_INSIGHTS.find((a) => a.id === params.get('area')) ?? AREA_INSIGHTS[0]
  const pick = (id: string) => setParams({ area: id }, { replace: true, preventScrollReset: true })
  return (
    <>
      <PageHero
        title={t('Market')}
        lead={t('Prices, days on market and stock for the Alexandria neighbourhoods we sell in. Sample figures for illustration.')}
      />
      <Section className="pt-10 sm:pt-14">
        <Container>
          <div role="group" aria-label={t('Neighbourhood')} className="mb-10 flex flex-wrap gap-2">
            {AREA_INSIGHTS.map((a) => (
              <Chip key={a.id} active={a.id === area.id} onClick={() => pick(a.id)}>
                {t(a.name)}
              </Chip>
            ))}
          </div>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
            <div className="min-w-0">
              <h2 className="font-display text-title tracking-[-0.05em]">{t(area.name)}</h2>
              <p className="mt-3 text-ink-2">
                {t('Price index over twelve months, where 100 is last December. Other neighbourhoods are drawn in grey.')}
              </p>
              <LineChart
                className="mt-8"
                title={t('Price index, 12 months')}
                labels={MONTHS.map((m) => t(m))}
                highlight={area.id}
                series={AREA_INSIGHTS.map((a) => ({ id: a.id, name: t(a.name), values: a.index }))}
              />
            </div>
            <div className="grid grid-cols-2 content-start gap-x-6 gap-y-8">
              <Stat value={shortMoney(area.median, lang)} label={t('Median sale price')} />
              <Stat value={`${area.change > 0 ? '+' : ''}${area.change.toFixed(1)}%`} label={t('Change on a year ago')} />
              <Stat value={String(area.days)} label={t('Median days on market')} />
              <Stat value={String(area.listings)} label={t('Homes for sale')} />
              <Stat value={money(area.psf, lang)} label={t('Per square metre')} />
              <div className="flex flex-col justify-end gap-1 border-t border-ink pt-4">
                <ArrowLink to={searchHref({ location: area.location })}>{t('Homes in this area')}</ArrowLink>
                <ArrowLink to="/valuation">{t('Value your home')}</ArrowLink>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="border-t border-line">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="mb-6 text-2xl font-medium tracking-[-0.03em]">{t('Twelve-month change')}</h2>
            <BarList
              rows={[...AREA_INSIGHTS].sort((a, b) => b.change - a.change).map((a) => ({ id: a.id, label: t(a.name), value: a.change, active: a.id === area.id }))}
              format={(n) => `${n > 0 ? '+' : ''}${n.toFixed(1)}%`}
            />
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mb-6 text-2xl font-medium tracking-[-0.03em]">{t('Days on market')}</h2>
            <BarList
              rows={[...AREA_INSIGHTS].sort((a, b) => a.days - b.days).map((a) => ({ id: a.id, label: t(a.name), value: a.days, active: a.id === area.id }))}
              format={(n) => L(lang, `${n} days`, `${n} يومًا`)}
            />
          </Reveal>
        </Container>
      </Section>

      <Section className="border-t border-line">
        <Container>
          <h2 className="font-display text-title mb-8 tracking-[-0.05em]">{t('All neighbourhoods')}</h2>
          <div className="relative overflow-x-auto">
            <table className="w-full min-w-[40rem] text-start">
              <caption className="sr-only">{t('Market figures by neighbourhood')}</caption>
              <thead>
                <tr className="border-b border-ink text-sm text-muted">
                  <th scope="col" className="py-3 font-normal">{t('Neighbourhood')}</th>
                  <th scope="col" className="py-3 text-end font-normal">{t('Median')}</th>
                  <th scope="col" className="py-3 text-end font-normal">{t('Per m²')}</th>
                  <th scope="col" className="py-3 text-end font-normal">{t('12 months')}</th>
                  <th scope="col" className="py-3 text-end font-normal">{t('Days')}</th>
                  <th scope="col" className="py-3 text-end font-normal">{t('For sale')}</th>
                  <th scope="col" className="py-3 ps-6 font-normal">
                    <span className="sr-only">{t('Trend')}</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {AREA_INSIGHTS.map((r) => (
                  <tr key={r.id} className={cx('border-b border-line-strong', r.id === area.id && 'bg-signal-soft')}>
                    <th scope="row" className="py-3.5 font-medium">
                      <button type="button" onClick={() => pick(r.id)} className="link-line min-h-10 text-start text-[1.0625rem]">
                        {t(r.name)}
                      </button>
                    </th>
                    <td className="py-3.5 text-end tabular">{shortMoney(r.median, lang)}</td>
                    <td className="py-3.5 text-end tabular">{money(r.psf, lang)}</td>
                    <td className={cx('py-3.5 text-end tabular', r.change < 0 && 'text-danger')}>
                      {r.change > 0 ? '+' : ''}
                      {r.change.toFixed(1)}%
                    </td>
                    <td className="py-3.5 text-end tabular">{r.days}</td>
                    <td className="py-3.5 text-end tabular">{r.listings}</td>
                    <td className="py-3.5 ps-6">
                      <Sparkline values={r.index} className="ms-auto" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      <Section className="border-t border-line">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-16">
          <div>
            <h2 className="font-display text-title tracking-[-0.05em]">{t('Reports')}</h2>
            <p className="mt-4 text-ink-2">{t('Our quarterly reading of the market, written by the partners.')}</p>
          </div>
          <Accordion
            defaultOpen={REPORTS[0].id}
            items={REPORTS.map((r) => ({
              id: r.id,
              title: t(r.title),
              meta: t(r.date),
              body: (
                <div className="max-w-[62ch] space-y-4">
                  <p className="text-ink-2">{t(r.summary)}</p>
                  <ul className="space-y-1.5">
                    {r.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span className="mt-2.5 h-px w-4 shrink-0 bg-ink" aria-hidden />
                        {t(p)}
                      </li>
                    ))}
                  </ul>
                </div>
              ),
            }))}
          />
        </Container>
      </Section>
    </>
  )
}
