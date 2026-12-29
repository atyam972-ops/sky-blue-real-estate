import { Send, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'

import { SITE } from '../content'
import { L, type Lang, useLang } from '../i18n'
import { waLink } from '../lib/whatsapp'

/** Quick topics. Tapping one sends it as the visitor's message. */
const QUICK = ['Apartments for sale', 'Apartments for rent', 'Parking spaces', 'Sell or rent my home', 'New homes', 'Office location']

type BotReply = { text: string; to?: string; toLabel?: string }

const RE = {
  human: /(human|real person|call me|phone call|whatsapp|واتس|اتصال|اتصال|مكالمة|اتصل|كلمني|أكلم|اكلم|موظف|حد يرد)/,
  sell: /(أبيع|ابيع|sell|selling|valuation|appraise|worth|تقييم|قيم عقار|قيمة عقاري|كم تجيب|تجيب كام)/,
  rent: /(rent|rental|إيجار|ايجار|للإيجار|للإيجار|مفروش|furnished|lease|tenant|مستأجر)/,
  parking: /(parking|garage|car park|موقف|مواقف|جراج|باركينج|ركنة|ركنه)/,
  commercial: /(commercial|shop|retail|clinic|محل|محلات|معرض|تجاري|عيادة|عيادات|مكتب إداري|مكتب اداري|admin office|office (for|space|rent|sale|to let))/,
  newHomes: /(new homes?|new build|development|project|off.plan|installment|instalment|compound|مشروع|مشاريع|جديد|جديدة|تقسيط|أقساط|اقساط|قسط|كمبوند|سكني جديد)/,
  agents: /(agent|broker|team|staff|وسيط|وسطاء|مندوب|مندوبين|فريق|مين معاك)/,
  insights: /(insight|market|trend|statistic|report|index|سوق|مؤشر|تقارير|إحصائ|احصائ|أسعار المنطقة)/,
  fees: /(commission|fee|fees|charge|عمولة|رسوم|مصاريف|عمولتكم)/,
  payment: /(cash|payment|pay|deposit|mortgage|كاش|دفع|دفعة|مقدم|تمويل|بنك)/,
  docs: /(contract|paper|papers|legal|registry|document|عقد|عقود|ورق|أوراق|اوراق|شهر عقاري|تسجيل|مستندات|قانوني)/,
  viewing: /(viewing|view the|view a|visit|appointment|tour|معاينة|معاينه|أشوف|اشوف|أزور|ازور|زيارة|موعد|أجي|اجي)/,
  office: /(office|location|address|where|hours|opening|مفتوح|بتفتح|بتقفل|عنوان|فين|مكان|مكانكم|موقع|ساعات|مواعيد)/,
  buy: /(buy|buying|purchase|for sale|للبيع|أشتري|اشتري|شقة|شقق|apartment|flat|penthouse|duplex|villa|فيلا|دوبلكس|بنتهاوس|شاليه|chalet|sea view|إطلالة|عقار|وحدة|وحدات|homes?|house|بيت)/,
  thanks: /^(thanks|thank you|thx|شكرا|شكراً|تسلم|متشكر|جزاك الله)/,
  greeting: /^(hi|hello|hey|hiya|good (morning|evening|afternoon)|سلام|سلام عليكم|السلام عليكم|اهلا|أهلاً|مرحبا|مرحباً|هلا|ازيك|إزيك|صباح الخير|مساء الخير)[\s!.,،]*$/i,
}

/** Pick the best prepared answer for what the visitor wrote. */
export function botReply(raw: string, lang: Lang): BotReply {
  const s = raw.toLowerCase()
  const has = (re: RegExp) => re.test(s)
  const r = (en: string, ar: string) => L(lang, en, ar)
  const link = (to: string, en: string, ar: string) => ({ to, toLabel: L(lang, en, ar) })

  if (has(RE.human))
    return {
      text: r(
        'Sure. I will pass you to the team on WhatsApp right now. Press the button below and send the message.',
        'تمام، هحوّلك للفريق على واتساب حالًا. اضغط الزر اللي تحت وابعت الرسالة.',
      ),
    }

  if (has(RE.sell))
    return {
      text: r(
        'We can value your home: get an instant online estimate, then a free in-person valuation from the agent who knows your street.',
        'نقيّم عقارك فورًا أونلاين، وبعدها بنكلمك بمعاينة مجانية في منطقتك مع الوسيط اللي عارف شارعك.',
      ),
      ...link('/valuation', 'Estimate my home', 'احسب تقييم عقارك'),
    }

  if (has(RE.rent))
    return {
      text: r(
        'We have furnished and unfurnished rentals, from EGP 3,500 a month for parking to EGP 25,000 a month for a furnished three-bedroom flat near the Corniche.',
        'عندنا إيجار مفروش وغير مفروش، من 3,500 جنيه شهريًا للموقف لحد 25,000 جنيه للشقة المفروشة 3 غرف قرب الكورنيش.',
      ),
      ...link('/search?mode=rent', 'See rentals', 'شوف العقارات للإيجار'),
    }

  if (has(RE.parking))
    return {
      text: r(
        'We have covered parking spaces near Sidi Gaber station and in Smouha. Monthly leases start at EGP 3,500, with a remote for the gate.',
        'عندنا مواقف مغطاة قرب محطة سيدي جابر وفي سموحة. الإيجار الشهري بيبدأ من 3,500 جنيه، ومعاه ريموت للبوابة.',
      ),
      ...link('/search?type=parking', 'See parking spaces', 'شوف المواقف'),
    }

  if (has(RE.commercial))
    return {
      text: r(
        'We have shops, admin offices and clinic-ready units in Smouha and Sidi Gaber, for sale and for rent.',
        'عندنا محلات ومكاتب إدارية ووحدات جاهزة لعيادات في سموحة وسيدي جابر، للبيع وللإيجار.',
      ),
      ...link('/search?mode=commercial', 'See commercial property', 'شوف العقارات التجارية'),
    }

  if (has(RE.newHomes))
    return {
      text: r(
        'We represent three new developments in Alexandria: Sky Tower Smouha, Gleem Bay Residences and Montaza Gardens. Prices start at EGP 3.5M, with instalment plans up to handover.',
        'عندنا 3 مشاريع جديدة في الإسكندرية: سكاي تاور سموحة، جليم باي ريزيدنسز، والمنتزه جاردنز. الأسعار بتبدأ من 3.5 مليون جنيه، وفيه أنظمة تقسيط لحد التسليم.',
      ),
      ...link('/developments', 'See new homes', 'شوف المشاريع الجديدة'),
    }

  if (has(RE.agents))
    return {
      text: r(
        'Our team has 8 agents for sales, rentals, new homes and commercial property. See each profile and contact the one you like.',
        'فريقنا فيه 8 وسطاء للبيع والإيجار والمشاريع الجديدة والعقارات التجارية. شوف كل وسيط واختر اللي يناسبك.',
      ),
      ...link('/agents', 'Meet the team', 'تعرّف على الفريق'),
    }

  if (has(RE.insights))
    return {
      text: r(
        'Our market insights page shows median prices, days on market and the twelve-month price index for each Alexandria neighbourhood.',
        'صفحة أرقام السوق عندنا بتوضح متوسط الأسعار ومدة العرض في السوق ومؤشر الأسعار لآخر 12 شهر لكل حي في الإسكندرية.',
      ),
      ...link('/insights', 'See market insights', 'شوف أرقام السوق'),
    }

  if (has(RE.fees))
    return {
      text: r(
        'Our commission depends on the type of deal and is always agreed in clear numbers before you commit to anything. Send us the property details and we will tell you the exact figure.',
        'العمولة بتتحدد حسب نوع العملية وبتتفق عليها بأرقام واضحة قبل أي التزام. ابعتلنا تفاصيل العقار وهنقولك الرقم بالظبط.',
      ),
    }

  if (has(RE.payment))
    return {
      text: r(
        'Resale homes are paid in cash. For our new developments there are instalment plans: 10–15% down and the rest in instalments up to handover.',
        'الوحدات المعروضة للبيع بالكاش. وللمشاريع الجديدة فيه أنظمة تقسيط: من 10% لـ15% مقدم والباقي أقساط لحد التسليم.',
      ),
    }

  if (has(RE.docs))
    return {
      text: r(
        'Our office handles all the paperwork with you step by step: the contract, the registry and the handover. You will always know what you are signing before you sign it.',
        'المكتب بيتولى معاك كل الأوراق خطوة بخطوة: العقد والشهر العقاري والتسليم. وهتعرف كل حاجة بتوقّع عليها قبل ما توقّع.',
      ),
    }

  if (has(RE.viewing))
    return {
      text: r(
        'Happy to arrange a viewing. Send us the property or area and the day that suits you, and the agent will confirm the time. Office hours: Sat–Thu 10 AM–9 PM, Fri 10 AM–6 PM.',
        'بكل سرور نرتبلك معاينة. ابعتلنا العقار أو المنطقة واليوم اللي يناسبك، والوسيط هيأكدلك الميعاد. مواعيد المكتب: السبت–الخميس 10 ص–9 م، والجمعة 10 ص–6 م.',
      ),
    }

  if (has(RE.office))
    return {
      text: r(
        'Our office: Building 120, behind the Security Directorate, Ezbet Saad, Sidi Gaber, Alexandria. Open Sat–Thu 10 AM–9 PM and Fri 10 AM–6 PM. Phone and WhatsApp: 010 1689 2598.',
        'مكتبنا: عمارة 120، بعد مديرية الأمن، عزبة سعد، سيدي جابر، الإسكندرية. مواعيد العمل: السبت–الخميس 10 ص–9 م، والجمعة 10 ص–6 م. التليفون وواتساب: 010 1689 2598.',
      ),
      ...link('/office', 'Office photos and map', 'صور المكتب والموقع'),
    }

  if (has(RE.buy))
    return {
      text: r(
        'We have apartments, penthouses, duplexes and villas for sale in Smouha, Sidi Gaber, Gleem, Roushdy, San Stefano, Sidi Bishr and Montaza. Prices start at about EGP 3.1M. Browse the listings, or send us the area and budget on WhatsApp.',
        'عندنا شقق وبنتهاوس ودوبلكس وفيلات للبيع في سموحة وسيدي جابر وجليم ورشدي وسان ستيفانو وسيدي بشر والمنتزه. الأسعار بتبدأ من حوالي 3.1 مليون جنيه. تصفح العقارات، أو ابعتلنا المنطقة والميزانية على واتساب.',
      ),
      ...link('/search', 'See homes for sale', 'شوف العقارات للبيع'),
    }

  if (has(RE.thanks))
    return { text: r('You are welcome! We are here any time.', 'العفو! تحت أمرنا في أي وقت.') }

  if (has(RE.greeting))
    return {
      text: r(
        'Welcome to Sky Blue Real Estate. Are you looking for a home for sale, a rental, parking, or a valuation for your own home?',
        'أهلاً بك في سكاي بلو للعقارات. بتدور على شقة للبيع، إيجار، موقف سيارات، ولا عايز تقيّم عقارك؟',
      ),
    }

  return {
    text: r(
      'I did not catch that exactly. Try: a flat for sale in Smouha, a rental, parking spaces, selling my home, or new homes. You can also continue on WhatsApp and the team will answer you.',
      'مش فهمت قصدك بالظبط. جرّب تكتب: عايز شقة للبيع في سموحة، أو عايز أأجّر، أو موقف سيارات، أو عايز أبيع وحدتي، أو مشاريع جديدة. وتقدر كمان تكمل على واتساب والفريق يرد عليك.',
    ),
  }
}

type Msg = { id: number; from: 'user' | 'bot'; text: string; to?: string; toLabel?: string }

/** Floating "Live chat" button: logo on the button, a small chat panel with
 *  instant answers for the usual questions, and the chat continues on the
 *  company WhatsApp with the visitor's messages. */
export function LiveChat() {
  const { lang, t } = useLang()
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const [messages, setMessages] = useState<Msg[]>([])
  const [typing, setTyping] = useState(false)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<number | undefined>(undefined)
  const idRef = useRef(0)
  const nextId = () => ++idRef.current

  const close = () => {
    setOpen(false)
    buttonRef.current?.focus()
  }

  useEffect(() => {
    if (!open) return
    inputRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight })
  }, [messages, typing, open])

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const send = (raw: string) => {
    const value = raw.trim()
    if (!value) return
    setText('')
    setMessages((m) => [...m, { id: nextId(), from: 'user', text: value }])
    setTyping(true)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => {
      const reply = botReply(value, lang)
      setMessages((m) => [...m, { id: nextId(), from: 'bot', text: reply.text, to: reply.to, toLabel: reply.toLabel }])
      setTyping(false)
    }, 450)
  }

  const greeting = L(lang, `Hello ${SITE.name},`, `مرحباً ${SITE.nameAr}،`)
  const asked = messages
    .filter((m) => m.from === 'user')
    .map((m) => m.text)
    .join('\n')
  const waText = `${greeting}\n${asked || L(lang, 'I would like to ask about your services.', 'عايز أستفسر عن خدماتكم.')}`

  return (
    <div className="pointer-events-none fixed bottom-4 end-4 z-[75] flex flex-col items-end gap-3 sm:bottom-6 sm:end-6">
      {open && (
        <div
          id="live-chat-panel"
          role="dialog"
          aria-label={t('Live chat')}
          className="pointer-events-auto flex max-h-[calc(100svh-7.5rem)] w-[min(22rem,calc(100vw-2rem))] animate-fade-up flex-col overflow-hidden border border-line-strong bg-surface shadow-float"
        >
          <div className="flex flex-none items-center gap-3 bg-night px-4 py-3.5 text-white">
            <span className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-sm)]">
              <img src="/favicon.svg" alt="" width={40} height={35} className="h-full w-full object-contain" />
              <span className="absolute end-0 top-0 size-2.5 rounded-full bg-[#34d399] ring-2 ring-night" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{lang === 'ar' ? SITE.nameAr : SITE.name}</p>
              <p className="mt-0.5 text-xs text-night-muted">{t('Instant replies · then WhatsApp')}</p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label={t('Close chat')}
              className="-me-1 inline-flex size-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)] text-night-muted transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>

          <div ref={listRef} className="min-h-44 flex-1 space-y-2.5 overflow-y-auto px-4 py-3.5">
            <p className="max-w-[90%] rounded-[var(--radius-md)] bg-stone px-3 py-2 text-sm text-ink-2">
              {t('Hi! Tell us what you are looking for and we continue on WhatsApp.')}
            </p>
            {messages.map((m) =>
              m.from === 'user' ? (
                <p key={m.id} className="ms-auto max-w-[85%] rounded-[var(--radius-md)] bg-signal px-3 py-2 text-sm text-ink">
                  {m.text}
                </p>
              ) : (
                <div key={m.id} className="max-w-[90%] rounded-[var(--radius-md)] bg-stone px-3 py-2 text-sm text-ink-2">
                  <p>{m.text}</p>
                  {m.to && (
                    <Link
                      to={m.to}
                      onClick={close}
                      className="mt-1.5 inline-flex items-center gap-1 font-medium text-signal-deep underline decoration-signal-deep/40 underline-offset-2 hover:decoration-signal-deep"
                    >
                      {m.toLabel}
                    </Link>
                  )}
                </div>
              ),
            )}
            {typing && (
              <p className="inline-flex items-center gap-1 rounded-[var(--radius-md)] bg-stone px-3 py-2.5" aria-label={t('Typing…')}>
                <span className="size-1.5 animate-pulse rounded-full bg-faint" aria-hidden />
                <span className="size-1.5 animate-pulse rounded-full bg-faint [animation-delay:120ms]" aria-hidden />
                <span className="size-1.5 animate-pulse rounded-full bg-faint [animation-delay:240ms]" aria-hidden />
              </p>
            )}
          </div>

          <div className="flex-none space-y-2.5 border-t border-line px-4 py-3.5">
            <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-0.5">
              {QUICK.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => send(t(q))}
                  className="shrink-0 rounded-[var(--radius-sm)] border border-line-strong px-2.5 py-1.5 text-xs text-ink-2 transition-colors hover:border-ink hover:bg-ink hover:text-white"
                >
                  {t(q)}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                send(text)
              }}
              className="flex items-end gap-2"
            >
              <label htmlFor="live-chat-message" className="sr-only">
                {t('Write your message')}
              </label>
              <textarea
                id="live-chat-message"
                ref={inputRef}
                rows={2}
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    send(text)
                  }
                }}
                placeholder={t('Write your message')}
                className="input min-h-[3.25rem] resize-none py-2 text-sm"
              />
              <button
                type="submit"
                disabled={!text.trim()}
                aria-label={t('Send message')}
                className="inline-flex size-12 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-ink text-white transition-colors hover:bg-signal-deep disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send className="size-5 rtl:-scale-x-100" aria-hidden />
              </button>
            </form>

            <a
              href={waLink(waText)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="btn btn-signal btn-md w-full"
            >
              {t('Continue on WhatsApp')}
            </a>
          </div>
        </div>
      )}

      <button
        ref={buttonRef}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-expanded={open}
        aria-controls="live-chat-panel"
        className="group pointer-events-auto inline-flex h-12 items-center gap-2.5 rounded-[var(--radius-md)] bg-signal ps-2 pe-4 text-sm font-medium text-ink shadow-float transition-colors duration-150 hover:bg-ink hover:text-white sm:h-14 sm:ps-2.5 sm:pe-5 sm:text-[0.9375rem]"
      >
        <span className="relative flex size-8 shrink-0 items-center justify-center sm:size-9">
          {open ? (
            <X className="size-5" aria-hidden />
          ) : (
            <>
              <img src="/favicon.svg" alt="" width={36} height={32} className="h-full w-full object-contain" />
              <span
                className="absolute -end-0.5 -top-0.5 size-2.5 rounded-full bg-[#34d399] ring-2 ring-signal transition-colors group-hover:ring-ink"
                aria-hidden
              />
            </>
          )}
        </span>
        <span>{open ? t('Close chat') : t('Live chat')}</span>
      </button>
    </div>
  )
}
