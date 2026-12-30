import { Heart, Languages, Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink, useLocation } from 'react-router'

import { NAV, SITE } from '../content'
import { useLang } from '../i18n'
import { cx } from '../lib/cx'
import { useStore } from '../lib/store'
import { waLink } from '../lib/whatsapp'
import { IconButton } from './Button'
import { useFocusTrap } from './Modal'

export function Logo({ tone = 'ink', className }: { tone?: 'ink' | 'light'; className?: string }) {
  const { lang } = useLang()
  return (
    <Link
      to="/"
      aria-label={lang === 'ar' ? `${SITE.nameAr}، الصفحة الرئيسية` : `${SITE.name}, home`}
      className={cx('inline-flex min-h-10 items-center gap-2.5 whitespace-nowrap', tone === 'light' ? 'text-white' : 'text-ink', className)}
    >
      <LogoMark className="h-10 w-11 shrink-0" tone={tone} />
      <span className="flex flex-col leading-none">
        <span className="text-[1.0625rem] font-semibold tracking-[0.01em]">
          <span className={tone === 'light' ? 'text-signal' : 'text-signal-deep'}>SKY</span> BLUE
        </span>
        <span className={cx('mt-1 text-[0.5rem] font-medium tracking-[0.22em] uppercase', tone === 'light' ? 'text-white/75' : 'text-ink/65')}>
          Real Estate Company
        </span>
      </span>
    </Link>
  )
}

/** The wall mark: an outlined cloud above an outlined house with a four-pane window. */
export function LogoMark({ className, tone = 'ink' }: { className?: string; tone?: 'ink' | 'light' }) {
  const cloud = tone === 'light' ? '#ffffff' : '#10202f'
  const house = tone === 'light' ? '#7fbbdf' : '#1f5f8b'
  return (
    <svg viewBox="0 0 64 56" className={className} aria-hidden fill="none" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 24h32a6 6 0 0 0 1.5-11.8 7.5 7.5 0 0 0-13.7-2.6A6.5 6.5 0 0 0 14 24z" stroke={cloud} />
      <path d="M32 26 6 44M32 26l26 18M13 39v13h38V39" stroke={house} />
      <rect x="25" y="39" width="14" height="13" rx="1" stroke={house} />
      <path d="M32 39v13M25 45.5h14" stroke={house} strokeWidth={2.4} />
    </svg>
  )
}

/** Switch between English and Arabic (the choice is kept on this device). */
export function LangToggle({ className }: { className?: string }) {
  const { lang, toggle } = useLang()
  return (
    <button
      type="button"
      onClick={toggle}
      lang={lang === 'en' ? 'ar' : 'en'}
      aria-label={lang === 'en' ? 'التبديل إلى العربية' : 'Switch to English'}
      className={cx('inline-flex h-11 shrink-0 items-center gap-1.5 px-2 text-sm font-medium transition-colors hover:bg-ink/10', className)}
    >
      <Languages className="size-4" aria-hidden />
      {lang === 'en' ? 'العربية' : 'English'}
    </button>
  )
}

function SavedLink({ className }: { className?: string }) {
  const { homes, searches } = useStore()
  const { t } = useLang()
  const n = homes.length + searches.length
  return (
    <NavLink
      to="/saved"
      aria-label={n ? `${t('Saved')}, ${n}` : t('Saved')}
      className={({ isActive }) =>
        cx('relative inline-flex size-11 items-center justify-center transition-colors hover:bg-ink/10', isActive && 'bg-ink/10', className)
      }
    >
      <Heart className="size-5" aria-hidden />
      {n > 0 && (
        <span className="absolute top-1 right-0.5 inline-flex h-4.5 min-w-4.5 items-center justify-center bg-ink px-1 text-[0.6875rem] leading-none font-semibold text-white tabular">
          {n}
        </span>
      )}
    </NavLink>
  )
}

/**
 * The nav row that sits on the sky-blue field. On the home page it starts at
 * the hero's blue column (the photograph takes the left third), elsewhere it
 * spans the page.
 */
export function Header({ inset = false }: { inset?: boolean }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { t } = useLang()
  useEffect(() => setOpen(false), [pathname])
  return (
    <header className="relative z-30">
      <div className={cx('mx-auto flex max-w-[1440px] items-center gap-3 px-4 pt-4 sm:gap-6 sm:px-8 lg:pt-5', inset ? 'lg:pr-[7.5%] lg:pl-[29.5%]' : 'lg:px-[4.2%]')}>
        <Logo className={cx(inset && 'lg:hidden')} />
        <nav aria-label={t('Main')} className={cx('ml-auto hidden items-center lg:flex', inset ? 'flex-1 justify-between gap-4' : 'gap-x-[clamp(1.5rem,3.4vw,3.5rem)]')}>
          {inset && <Logo />}
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => cx('link-line text-[1.0625rem] leading-[2.5rem] text-ink', isActive && 'font-medium')}
            >
              {t(item.label)}
            </NavLink>
          ))}
          <span className="inline-flex items-center">
            <LangToggle className="-mx-1" />
            <SavedLink className="-mr-2.5" />
          </span>
        </nav>
        <div className="ml-auto flex items-center gap-1 lg:hidden">
          <LangToggle />
          <SavedLink />
          <IconButton aria-label={t('Open menu')} aria-expanded={open} onClick={() => setOpen(true)} className="hover:bg-ink/10">
            <Menu className="size-6" />
          </IconButton>
        </div>
      </div>
      <MenuDrawer open={open} onClose={() => setOpen(false)} />
    </header>
  )
}

export function MenuDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  return createPortal(<AnimatePresence>{open && <DrawerPanel onClose={onClose} />}</AnimatePresence>, document.body)
}

function DrawerPanel({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const { t, lang } = useLang()
  useFocusTrap(true, ref, onClose)
  return (
    <div className="fixed inset-0 z-[80] lg:hidden">
      <motion.div className="absolute inset-0 bg-scrim/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={t('Menu')}
        initial={{ x: lang === 'ar' ? '-100%' : '100%' }}
        animate={{ x: 0 }}
        exit={{ x: lang === 'ar' ? '-100%' : '100%' }}
        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
        className={cx(
          'absolute inset-y-0 flex w-[min(24rem,100%)] flex-col overflow-y-auto overscroll-contain bg-signal px-4 pt-4 pb-8 shadow-float sm:px-8',
          lang === 'ar' ? 'left-0' : 'right-0',
        )}
      >
        <div className="flex shrink-0 items-center justify-between gap-2">
          <Logo />
          <div className="flex items-center gap-1">
            <LangToggle />
            <IconButton aria-label={t('Close menu')} onClick={onClose} className="hover:bg-ink/10">
              <X className="size-6" />
            </IconButton>
          </div>
        </div>
        <nav aria-label={t('Menu')} className="mt-6 flex shrink-0 flex-col sm:mt-10">
          {[...NAV, { to: '/valuation', label: 'Valuation' }, { to: '/saved', label: 'Saved' }].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cx('border-b border-ink/25 py-2.5 font-display text-[2.125rem] leading-none tracking-[-0.05em] sm:py-3 sm:text-[2.5rem]', isActive && 'font-medium')
              }
            >
              {t(item.label)}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto shrink-0 space-y-1 pt-8 text-[0.9375rem]">
          <a href={SITE.phoneHref} className="block py-2 font-medium tabular">
            {SITE.phone}
          </a>
          <a
            href={waLink(
              lang === 'ar' ? `مرحبًا ${SITE.name}، أود الاستفسار عن عقار.` : `Hello ${SITE.name}, I would like to ask about a property.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="block py-2"
          >
            {t('WhatsApp us')}
          </a>
          <p className="pt-1 text-sm">{lang === 'ar' ? SITE.addressAr : t(SITE.hours)}</p>
        </div>
      </motion.div>
    </div>
  )
}
