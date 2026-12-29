import { useEffect } from 'react'

import { SITE } from '../content'
import { useLang } from '../i18n'

export function useDocumentTitle(title?: string) {
  const { t, lang } = useLang()
  useEffect(() => {
    document.title = title
      ? `${t(title)} | ${SITE.name}`
      : lang === 'ar'
        ? `${SITE.nameAr} | ${t(SITE.tagline)}`
        : `${SITE.name} | ${SITE.tagline}`
  }, [title, t, lang])
}
