import { ArrowUpRight, Clock, Expand, MapPin, MessageCircle, Phone, Star } from 'lucide-react'
import { useState } from 'react'

import { Container, Section } from '../components/Layout'
import { Lightbox } from '../components/Lightbox'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { IMAGES, SITE, type ImageKey } from '../content'
import { L, useLang } from '../i18n'
import { cx } from '../lib/cx'
import { waLink } from '../lib/whatsapp'
import { useDocumentTitle } from '../lib/useDocumentTitle'

/** Illustrative photos of the head office in Vancouver, British Columbia. */
const OFFICE_PHOTOS: { image: ImageKey; caption: string }[] = [
  { image: 'officeReception', caption: 'Reception desk' },
  { image: 'officeMeeting', caption: 'Meeting room' },
  { image: 'officeDesks', caption: 'Our desks' },
  { image: 'officeLounge', caption: 'Seating by the window' },
  { image: 'officeExterior', caption: 'The building entrance' },
]

/** One photo in the gallery. It opens in the full-screen viewer on click. */
function GalleryPhoto({
  index,
  aspect,
  sizes,
  delay = 0,
  eager,
  onOpen,
}: {
  index: number
  aspect: string
  sizes: string
  delay?: number
  eager?: boolean
  onOpen: (i: number) => void
}) {
  const { t, lang } = useLang()
  const { image, caption } = OFFICE_PHOTOS[index]
  return (
    <Reveal delay={delay}>
      <button
        type="button"
        onClick={() => onOpen(index)}
        className="group block w-full cursor-pointer text-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
      >
        <span className="relative block">
          <Photo image={image} eager={eager} alt={t(IMAGES[image].alt)} className={cx('photo-zoom w-full', aspect)} sizes={sizes} />
          <span
            className="pointer-events-none absolute end-3 bottom-3 inline-flex size-9 items-center justify-center bg-paper text-ink opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
            aria-hidden
          >
            <Expand className="size-4" />
          </span>
        </span>
        <span className="mt-2.5 flex items-baseline justify-between gap-3 text-sm">
          <span className="text-ink-2">
            <span className="sr-only">{L(lang, 'Open photo:', 'افتح الصورة:')} </span>
            {t(caption)}
          </span>
          <span className="text-muted tabular" aria-hidden>
            {String(index + 1).padStart(2, '0')} / {String(OFFICE_PHOTOS.length).padStart(2, '0')}
          </span>
        </span>
      </button>
    </Reveal>
  )
}

export function Office() {
  const { t, lang } = useLang()
  useDocumentTitle('Our office')
  const [photo, setPhoto] = useState<number | null>(null)
  return (
    <>
      <PageHero
        title={t('Our office')}
        lead={t('Our office in Vancouver, British Columbia. Come in for a coffee, look at floor plans, or send us a message on WhatsApp before you visit.')}
      />
      <Section className="pt-10 sm:pt-14">
        <Container>
          {/* Every photo keeps its real shape so nothing is cut off. Row one holds three
              tall photos; row two holds a 4:3 photo and a square photo at the same height. */}
          <div className="grid gap-5 md:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <GalleryPhoto
                key={OFFICE_PHOTOS[i].image}
                index={i}
                eager={i === 0}
                aspect="aspect-[3/4]"
                sizes="(min-width: 768px) 33vw, 100vw"
                delay={i * 0.05}
                onOpen={setPhoto}
              />
            ))}
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-[4fr_3fr]">
            <GalleryPhoto index={3} aspect="aspect-[4/3]" sizes="(min-width: 768px) 57vw, 100vw" onOpen={setPhoto} />
            <GalleryPhoto index={4} aspect="aspect-square" sizes="(min-width: 768px) 43vw, 100vw" delay={0.05} onOpen={setPhoto} />
          </div>
          <Reveal delay={0.25} className="mt-10 border border-ink bg-surface p-5 sm:p-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm text-muted">{L(lang, SITE.name, SITE.nameAr)}</p>
                <p className="mt-1 text-xl font-medium tracking-[-0.02em]">{t('Vancouver office')}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href={SITE.mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-solid btn-md">
                  {t('Open in Google Maps')}
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
                <a
                  href={waLink(
                    L(
                      lang,
                      `Hello ${SITE.name}, I would like to visit your office in Vancouver.`,
                      `مرحبًا ${SITE.name}، أود زيارة مكتبكم في فانكوفر.`,
                    ),
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-md"
                >
                  <MessageCircle className="size-4" aria-hidden />
                  {t('WhatsApp us')}
                </a>
              </div>
            </div>
            <ul className="mt-5 grid gap-3 text-[0.9375rem] sm:grid-cols-2 lg:grid-cols-4">
              <li className="flex gap-3">
                <MapPin className="mt-1 size-4 shrink-0 text-signal-deep" aria-hidden />
                <span>{lang === 'ar' ? SITE.addressAr : SITE.address}</span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-1 size-4 shrink-0 text-signal-deep" aria-hidden />
                <span>{t(SITE.hours)}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-1 size-4 shrink-0 text-signal-deep" aria-hidden />
                <a href={SITE.phoneHref} className="link-line min-h-10 tabular">
                  {SITE.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Star className="mt-1 size-4 shrink-0 text-signal-deep" aria-hidden />
                <span>
                  {L(
                    lang,
                    `${SITE.rating} ★ from ${SITE.reviews} client reviews`,
                    `${SITE.rating} ★ من ${SITE.reviews} مراجعة من العملاء`,
                  )}
                </span>
              </li>
            </ul>
          </Reveal>
          <p className="mt-4 text-sm text-muted">
            {t('Photos of our office in Vancouver, British Columbia. Our team replies on WhatsApp during opening hours.')}
          </p>
        </Container>
      </Section>
      <Section className="border-t border-line pt-12 sm:pt-16">
        <Container className="grid gap-8 lg:grid-cols-[1fr_minmax(0,28rem)]">
          <div>
            <h2 className="font-display text-title tracking-[-0.05em]">{t('Find us')}</h2>
            <p className="mt-4 max-w-xl text-lead">
              {t(
                'We are at Suite 310, 1180 Cedar Crest Road in Vancouver, British Columbia. Street parking and visitor parking are available on site.',
              )}
            </p>
            <p className="mt-4 max-w-xl text-ink-2" dir="rtl" lang="ar">
              {SITE.addressAr}
            </p>
          </div>
          <div className="border border-ink bg-surface p-5 sm:p-6">
            <p className="text-sm text-muted">{t('Opening hours')}</p>
            <ul className="mt-3 divide-y divide-line text-[0.9375rem]">
              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((d) => (
                <li key={d} className="flex justify-between gap-3 py-2">
                  <span>{t(d)}</span>
                  <span className="tabular">{L(lang, '9 AM–6 PM', '9 صباحًا–6 مساءً')}</span>
                </li>
              ))}
              <li className="flex justify-between gap-3 py-2">
                <span>{t('Sunday')}</span>
                <span className="tabular">{t('Closed')}</span>
              </li>
            </ul>
          </div>
        </Container>
      </Section>
      <Lightbox images={OFFICE_PHOTOS.map((p) => p.image)} index={photo} onClose={() => setPhoto(null)} onIndex={setPhoto} />
    </>
  )
}
