import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next, useTranslation } from 'react-i18next'
import { en } from './en'
import { pt } from './pt'

/**
 * Idiomas do site. Para adicionar um novo: crie src/i18n/<código>.ts com o
 * mesmo formato de pt.ts, registre em `resources`, LANGS, LANG_OPTIONS e HTML_LANG,
 * adicione a bandeira em components/LangFlag.tsx e o conteúdo em `content` (src/data.tsx).
 *
 * Como o idioma é escolhido (tudo no navegador, sem servidor, então funciona
 * no GitHub Pages):
 *   1. ?lang=en na URL (bom para mandar um link já em inglês)
 *   2. a escolha manual salva no botão PT/EN (localStorage "lang")
 *   3. o idioma do navegador (navigator.languages): pt-BR, pt-PT → pt; en-US → en
 *   4. se nada bater, português
 */
export const LANGS = ['pt', 'en'] as const
export type Lang = (typeof LANGS)[number]

/** Como cada idioma aparece no seletor (o nome fica sempre no próprio idioma). */
export const LANG_OPTIONS: Record<Lang, { short: string; name: string }> = {
  pt: { short: 'PT-BR', name: 'Português' },
  en: { short: 'EN', name: 'English' },
}

const HTML_LANG: Record<Lang, string> = { pt: 'pt-BR', en: 'en' }
const STORAGE_KEY = 'lang'

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: { pt: { translation: pt }, en: { translation: en } },
    supportedLngs: [...LANGS],
    nonExplicitSupportedLngs: true,
    load: 'languageOnly',
    fallbackLng: 'pt',
    interpolation: { escapeValue: false },
    detection: {
      order: ['querystring', 'localStorage', 'navigator'],
      lookupQuerystring: 'lang',
      lookupLocalStorage: STORAGE_KEY,
      // Só a escolha manual fica salva (ver setLang), não o idioma detectado.
      caches: [],
    },
  })

export function toLang(code: string | undefined): Lang {
  const base = (code ?? '').toLowerCase().split('-')[0]
  return (LANGS as readonly string[]).includes(base) ? (base as Lang) : 'pt'
}

function syncDocument() {
  const lang = toLang(i18n.resolvedLanguage)
  document.documentElement.lang = HTML_LANG[lang]
  document.title = i18n.t('meta.title')
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', i18n.t('meta.description'))
}
i18n.on('languageChanged', syncDocument)
syncDocument()

/** Troca o idioma e guarda a escolha para as próximas visitas. */
export function setLang(lang: Lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    // Sem localStorage (modo privado etc.): a troca vale só nesta visita.
  }
  if (toLang(i18n.resolvedLanguage) === lang) return

  // Troca com um fade curto: o conteúdo some em ~120 ms, o idioma troca e ele
  // volta em ~120 ms. Só opacidade, então nada no layout se mexe. Com
  // "reduzir movimento" a troca é direta.
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const root = document.getElementById('root')
  if (reduce || !root) {
    void i18n.changeLanguage(lang)
    return
  }
  root.classList.add('lang-fading')
  window.setTimeout(() => {
    void i18n.changeLanguage(lang).finally(() => {
      requestAnimationFrame(() => root.classList.remove('lang-fading'))
    })
  }, 120)
}

/** Idioma atual, já normalizado para um dos LANGS. */
export function useLang(): Lang {
  const { i18n: inst } = useTranslation()
  return toLang(inst.resolvedLanguage)
}

export default i18n
