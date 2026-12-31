import { Clock, MapPin, MessageCircle, Phone, Star } from 'lucide-react'
import { Link } from 'react-router'

import { FOOTER, OFFICES, PHOTO_CREDITS, SITE } from '../content'
import { L, useLang } from '../i18n'
import { waLink } from '../lib/whatsapp'
import { Logo } from './Header'
import { Container } from './Layout'

export function Footer() {
  const { t, lang } = useLang()
  const ask = waLink(lang === 'ar' ? `مرحبًا ${SITE.name}، أود الاستفسار عن عقار.` : `Hello ${SITE.name}, I would like to ask about a property.`)
  const chat = waLink(lang === 'ar' ? `مرحبًا ${SITE.name}، لدي سؤال.` : `Hello ${SITE.name}, I have a question.`)
  return (
    <footer className="on-dark relative bg-night text-white">
      {/* An orange edge that fades into the footer, to give it a touch of colour. */}
      <div
        aria-hidden
        className="h-1.5 w-full rtl:rotate-180"
        style={{ background: 'linear-gradient(90deg, var(--color-signal), var(--color-signal-deep) 55%, var(--color-night))' }}
      />
      <Container className="pt-14 pb-10 sm:pt-18">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1.85fr)] lg:gap-16">
          <div>
            <Logo tone="light" />
            <p className="mt-5 max-w-sm text-[0.9375rem] text-night-muted">{t(FOOTER.blurb)}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={SITE.phoneHref} className="btn btn-signal btn-md">
                <Phone className="size-4" aria-hidden /> {SITE.phone}
              </a>
              <a
                href={ask}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 border border-night-line px-5 text-[0.9375rem] font-medium whitespace-nowrap transition-colors hover:border-signal hover:text-signal"
              >
                <MessageCircle className="size-4" aria-hidden /> WhatsApp
              </a>
            </div>
            <p className="mt-6 flex max-w-sm items-start gap-2.5 text-sm text-night-muted">
              <MapPin className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden />
              {lang === 'ar' ? SITE.addressAr : SITE.address}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {FOOTER.columns.map((col) => (
              <nav key={col.title} aria-label={t(col.title)}>
                <h2 className="text-sm font-medium text-signal">{t(col.title)}</h2>
                <ul className="mt-3 space-y-0.5">
                  {col.links.map((l) => (
                    <li key={l.to}>
                      <Link
                        to={l.to}
                        className="link-line inline-flex min-h-10 min-w-10 items-center text-[0.9375rem] text-night-muted transition-colors hover:text-white"
                      >
                        {t(l.label)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* WhatsApp callout on the brand orange */}
        <div className="mt-14 flex flex-col gap-5 bg-signal p-6 text-ink sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 className="text-xl leading-tight font-medium tracking-[-0.02em]">{t(FOOTER.newsletter.title)}</h2>
            <p className="mt-2 max-w-xl text-[0.9375rem] text-ink/75">{t(FOOTER.newsletter.body)}</p>
          </div>
          <a href={chat} target="_blank" rel="noopener noreferrer" className="btn btn-solid btn-md shrink-0 self-start sm:self-auto">
            <MessageCircle className="size-4" aria-hidden /> {t(FOOTER.newsletter.button)}
          </a>
        </div>

        <div className="mt-12 grid gap-8 border-t border-night-line pt-8 text-sm text-night-muted sm:grid-cols-2">
          {OFFICES.map((o) => (
            <div key={o.id}>
              <p className="font-medium text-white">{t(o.name)}</p>
              <p className="mt-3 flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden />
                {t(o.address)}
              </p>
              <p className="mt-2 flex items-start gap-2.5">
                <Clock className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden />
                {t(o.hours)}
              </p>
            </div>
          ))}
          <div className="sm:justify-self-end">
            <p className="font-medium text-white">{t('Client rating')}</p>
            <p className="mt-2 flex items-center gap-2">
              <span className="text-2xl leading-none font-medium text-white tabular">{SITE.rating}</span>
              <Star className="size-5 fill-signal text-signal" aria-hidden />
              <span>{L(lang, `from ${SITE.reviews} client reviews`, `من ${SITE.reviews} مراجعة من العملاء`)}</span>
            </p>
            <p className="mt-3">{t(SITE.hours)}</p>
            <a
              href={SITE.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-line mt-2 inline-flex min-h-10 items-center text-signal"
            >
              {t('Open in Google Maps')}
            </a>
          </div>
        </div>

        <div className="mt-14 overflow-hidden">
          <p className="font-display text-[clamp(4rem,16vw,15.5rem)] leading-[0.8] text-signal select-none" aria-hidden>
            {SITE.short}
          </p>
        </div>

        <div className="mt-8 border-t border-night-line pt-6 text-xs text-night-muted">
          <div className="flex flex-col gap-2 sm:flex-row sm:justify-between">
            <p>{t(FOOTER.legal)}</p>
            <p>{SITE.credit}</p>
          </div>
          <p className="mt-3 text-[0.6875rem] leading-relaxed text-night-muted/80">
            {L(lang, PHOTO_CREDITS, 'صور الإسكندرية: Marsupium، Sohila Elshaaer، Ahmed Hesham Medo، Ibrahim El-Mezayen، Sowr، Abdelrhman 1990، Asiatologist، لا روسا، REDTURTLE، Daniel Mayer، Mohamed Mostafa Abdelraheem، meskeen، علاء، Jerrye & Roy Klotz، Murat Özsoy، Slyronit، Maher27777 — ويكيميديا كومنز، رخصة CC BY / CC BY-SA.')}
          </p>
        </div>
      </Container>
    </footer>
  )
}
