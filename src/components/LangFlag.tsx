import BR from 'country-flag-icons/react/3x2/BR'
import US from 'country-flag-icons/react/3x2/US'
import type { Lang } from '../i18n'

/** Bandeira de cada idioma (pacote country-flag-icons; só as usadas entram no build). */
const FLAGS: Record<Lang, typeof BR> = { pt: BR, en: US }

export default function LangFlag({ lang, className = '' }: { lang: Lang; className?: string }) {
  const Flag = FLAGS[lang]
  return <Flag aria-hidden="true" className={className} />
}
