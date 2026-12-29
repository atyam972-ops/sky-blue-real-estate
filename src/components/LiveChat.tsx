import { MessageCircle, Send, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { SITE } from '../content'
import { L, useLang } from '../i18n'
import { waLink } from '../lib/whatsapp'

const QUICK = ['Apartments for sale', 'Apartments for rent', 'Parking spaces', 'Sell or rent my home']

/** Floating "Live chat" button. It opens a small chat panel, and the
 *  conversation continues on the company WhatsApp with the typed message. */
export function LiveChat() {
  const { lang, t } = useLang()
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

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

  const message = text.trim()
  const greeting = L(lang, `Hello ${SITE.name},`, `مرحباً ${SITE.nameAr}،`)
  const body = message || L(lang, 'I would like to ask about your services.', 'عايز أستفسر عن خدماتكم.')
  const waText = `${greeting}\n${body}`

  return (
    <div className="pointer-events-none fixed bottom-4 end-4 z-[75] flex flex-col items-end gap-3 sm:bottom-6 sm:end-6">
      {open && (
        <div
          id="live-chat-panel"
          role="dialog"
          aria-label={t('Live chat')}
          className="pointer-events-auto max-h-[calc(100svh-8rem)] w-[min(21.5rem,calc(100vw-2rem))] animate-fade-up overflow-y-auto border border-line-strong bg-surface shadow-float"
        >
          <div className="flex items-center gap-3 bg-night px-4 py-3.5 text-white">
            <span className="relative flex size-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-signal font-display text-sm leading-none text-ink">
              SB
              <span className="absolute -end-0.5 -top-0.5 size-2.5 rounded-full bg-[#34d399] ring-2 ring-night" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{lang === 'ar' ? SITE.nameAr : SITE.name}</p>
              <p className="mt-0.5 text-xs text-night-muted">{t('Replies on WhatsApp')}</p>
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

          <div className="space-y-3 px-4 py-4">
            <p className="max-w-[17rem] rounded-[var(--radius-md)] bg-stone px-3.5 py-2.5 text-sm text-ink-2">
              {t('Hi! Tell us what you are looking for and we continue on WhatsApp.')}
            </p>

            <div className="flex flex-wrap gap-2">
              {QUICK.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => {
                    setText(t(q))
                    inputRef.current?.focus()
                  }}
                  className="rounded-[var(--radius-sm)] border border-line-strong px-2.5 py-1.5 text-xs text-ink-2 transition-colors hover:border-ink hover:bg-ink hover:text-white"
                >
                  {t(q)}
                </button>
              ))}
            </div>

            <label htmlFor="live-chat-message" className="sr-only">
              {t('Write your message')}
            </label>
            <textarea
              id="live-chat-message"
              ref={inputRef}
              rows={3}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  window.open(waLink(waText), '_blank', 'noopener,noreferrer')
                  close()
                }
              }}
              placeholder={t('Write your message')}
              className="input min-h-[5rem] resize-none py-2.5 text-sm"
            />

            <a
              href={waLink(waText)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="btn btn-signal btn-md w-full"
            >
              <Send className="size-4 rtl:-scale-x-100" aria-hidden />
              {t('Continue on WhatsApp')}
            </a>
            <p className="text-center text-xs text-muted">{t('Opens WhatsApp with your message for a direct reply.')}</p>
          </div>
        </div>
      )}

      <button
        ref={buttonRef}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-expanded={open}
        aria-controls="live-chat-panel"
        className="pointer-events-auto group inline-flex h-12 items-center gap-2.5 rounded-[var(--radius-md)] bg-signal px-4 text-sm font-medium text-ink shadow-float transition-colors duration-150 hover:bg-ink hover:text-white sm:h-14 sm:px-5 sm:text-[0.9375rem]"
      >
        <span className="relative flex items-center justify-center">
          {open ? <X className="size-5" aria-hidden /> : <MessageCircle className="size-5" aria-hidden />}
          {!open && (
            <span className="absolute -end-1 -top-1 size-2.5 rounded-full bg-[#34d399] ring-2 ring-signal transition-colors group-hover:ring-ink" aria-hidden />
          )}
        </span>
        <span>{open ? t('Close chat') : t('Live chat')}</span>
      </button>
    </div>
  )
}
