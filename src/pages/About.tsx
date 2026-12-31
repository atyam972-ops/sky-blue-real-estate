import { useEffect } from 'react'
import { useLocation } from 'react-router'

import { AgentCard } from '../components/Cards'
import { EnquiryForm } from '../components/EnquiryForm'
import { Container, Section, Stat } from '../components/Layout'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { ABOUT, AGENTS, HOME, OFFICES, SITE } from '../content'
import { L, useLang } from '../i18n'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { waLink } from '../lib/whatsapp'

export function About() {
  const { t, lang } = useLang()
  useDocumentTitle('About')
  const { hash } = useLocation()
  useEffect(() => {
    if (hash === '#contact') document.getElementById('contact')?.scrollIntoView()
  }, [hash])
  return (
    <>
      <PageHero title={t(ABOUT.title)} lead={t(ABOUT.lead)} />
      <Section className="pt-12 sm:pt-16">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_39.6%] lg:gap-[4%]">
          <div className="space-y-10">
            {ABOUT.sections.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05} className="grid gap-3 border-t border-ink pt-5 sm:grid-cols-[12rem_1fr]">
                <h2 className="text-xl font-medium tracking-[-0.02em]">{t(s.title)}</h2>
                <p className="text-lg text-ink-2">{t(s.body)}</p>
              </Reveal>
            ))}
            <div className="grid grid-cols-2 gap-6 pt-4 lg:grid-cols-4">
              {HOME.stats.map((s) => (
                <Stat key={s.label} value={t(s.value)} label={t(s.label)} />
              ))}
            </div>
          </div>
          <Photo image="aboutFacade" className="aspect-[1/1.1]" />
        </Container>
      </Section>
      <section aria-label={t('Values')} className="on-dark bg-night py-16 text-white sm:py-20">
        <Container className="grid gap-8 md:grid-cols-3">
          {ABOUT.values.map((v, i) => (
            <div key={v.title} className="border-t border-night-line pt-5">
              <p className="text-sm text-night-muted tabular">0{i + 1}</p>
              <h2 className="mt-4 text-[2rem] leading-none tracking-[-0.04em]">{t(v.title)}</h2>
              <p className="mt-3 text-night-muted">{t(v.body)}</p>
            </div>
          ))}
        </Container>
      </section>
      <Section>
        <Container>
          <h2 className="font-display text-title mb-10 tracking-[-0.05em]">{t('Partners')}</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {AGENTS.filter((a) => /broker|Partner|director|lead/i.test(a.role)).map((a) => (
              <AgentCard key={a.id} a={a} />
            ))}
          </div>
        </Container>
      </Section>
      <Section id="contact" className="scroll-mt-4 border-t border-line">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,32rem)] lg:gap-16">
          <div>
            <h2 className="font-display text-title tracking-[-0.05em]">{t(ABOUT.contactTitle)}</h2>
            <p className="mt-4 max-w-md text-lead">{t(ABOUT.contactLead)}</p>
            <div className="mt-8 space-y-1 text-lg">
              <a href={SITE.phoneHref} className="link-line inline-flex min-h-10 items-center tabular">
                {SITE.phone}
              </a>
              <br />
              <a
                href={waLink(
                  lang === 'ar' ? `مرحبًا ${SITE.name}، أود الاستفسار عن عقار.` : `Hello ${SITE.name}, I would like to ask about a property.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="link-line inline-flex min-h-10 items-center"
              >
                WhatsApp {SITE.phone}
              </a>
              <p className="pt-2 text-base text-muted">{t(SITE.hours)}</p>
              <a href={SITE.mapUrl} target="_blank" rel="noopener noreferrer" className="link-line inline-flex min-h-10 items-center">
                {t('View on Google Maps')} · {L(lang, `${SITE.rating} ★ (${SITE.reviews} client reviews)`, `${SITE.rating} ★ (${SITE.reviews} مراجعة من العملاء)`)}
              </a>
            </div>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2">
              {OFFICES.map((o) => (
                <li key={o.id} className="border-t border-ink pt-3">
                  <p className="font-medium">{t(o.name)}</p>
                  <p className="mt-1 text-sm text-muted">{t(o.address)}</p>
                  <p className="mt-1 text-sm text-muted">{t(o.hours)}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="border border-ink bg-surface p-5 sm:p-8">
            <EnquiryForm kind="contact" subject={t('General enquiry')} to="The Crestmoor team" submitLabel="Send on WhatsApp" messageLabel="How can we help?" />
          </div>
        </Container>
      </Section>
    </>
  )
}
