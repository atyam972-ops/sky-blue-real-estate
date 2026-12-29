import type { Listing } from '../content'
import { tr, type Lang } from '../i18n'

const num = new Intl.NumberFormat('en-EG', { maximumFractionDigits: 0 })

/** Egyptian pounds: "EGP 4,500,000" in English, "4,500,000 ج.م" in Arabic. */
export const money = (n: number, lang: Lang = 'en') => (lang === 'ar' ? `${num.format(n)} ج.م` : `EGP ${num.format(n)}`)
export const count = (n: number) => num.format(n)

/** EGP 1.29M, EGP 895K / 1.29 مليون ج.م */
export function shortMoney(n: number, lang: Lang = 'en') {
  if (n >= 1_000_000) return lang === 'ar' ? `${(n / 1_000_000).toFixed(2).replace(/\.?0+$/, '')} مليون ج.م` : `EGP ${(n / 1_000_000).toFixed(2).replace(/\.?0+$/, '')}M`
  if (n >= 1000) {
    const k = (n / 1000).toFixed(n < 10_000 ? 1 : 0).replace(/\.0$/, '')
    return lang === 'ar' ? `${k} ألف ج.م` : `EGP ${k}K`
  }
  return lang === 'ar' ? `${n} ج.م` : `EGP ${n}`
}

export function listingPrice(l: Pick<Listing, 'price' | 'mode'>, lang: Lang = 'en') {
  return l.mode === 'rent' ? `${money(l.price, lang)}${lang === 'ar' ? '/شهر' : '/mo'}` : money(l.price, lang)
}

export function pinPrice(l: Pick<Listing, 'price' | 'mode'>, lang: Lang = 'en') {
  return l.mode === 'rent' ? `${shortMoney(l.price, lang)}${lang === 'ar' ? '/شهر' : '/mo'}` : shortMoney(l.price, lang)
}

export function formatDate(iso: string, lang: Lang = 'en') {
  return new Date(`${iso.slice(0, 10)}T12:00:00`).toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function plural(n: number, one: string, many = `${one}s`, lang: Lang = 'en') {
  return `${count(n)} ${tr(lang, n === 1 ? one : many)}`
}

export function todayIso(offsetDays = 0) {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
