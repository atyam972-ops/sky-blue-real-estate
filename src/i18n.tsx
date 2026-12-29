import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

import { AR } from './i18n-ar'

export type Lang = 'en' | 'ar'
export type T = (s: string) => string

const KEY = 'skyblue:lang:v1'

/** Translate one string outside React (for plain helpers). */
export const tr = (lang: Lang, s: string) => (lang === 'ar' ? (AR[s] ?? s) : s)
/** Pick a phrase by language. */
export const L = (lang: Lang, en: string, ar: string) => (lang === 'ar' ? ar : en)

type Ctx = { lang: Lang; dir: 'ltr' | 'rtl'; setLang: (l: Lang) => void; toggle: () => void; t: T }

const LangContext = createContext<Ctx>({ lang: 'en', dir: 'ltr', setLang: () => {}, toggle: () => {}, t: (s) => s })

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      return localStorage.getItem(KEY) === 'ar' ? 'ar' : 'en'
    } catch {
      return 'en'
    }
  })

  const save = (l: Lang) => {
    try {
      localStorage.setItem(KEY, l)
    } catch {
      // Private mode: keep working in memory.
    }
  }

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    save(l)
  }, [])

  const toggle = useCallback(() => {
    setLangState((cur) => {
      const next: Lang = cur === 'ar' ? 'en' : 'ar'
      save(next)
      return next
    })
  }, [])

  const value = useMemo<Ctx>(
    () => ({ lang, dir: lang === 'ar' ? 'rtl' : 'ltr', setLang, toggle, t: (s: string) => tr(lang, s) }),
    [lang, setLang, toggle],
  )
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  return useContext(LangContext)
}
