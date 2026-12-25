import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Check, ChevronDown } from 'lucide-react'
import { LANGS, LANG_OPTIONS, setLang, useLang, type Lang } from '../i18n'
import LangFlag from './LangFlag'

/** Seletor de idioma em lista suspensa: novos idiomas entram sozinhos a partir de LANGS. */
export default function LanguageSelect() {
  const { t } = useTranslation()
  const lang = useLang()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    if (!open) return
    // Foco vai para o idioma atual ao abrir.
    optionRefs.current[LANGS.indexOf(lang)]?.focus()
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open, lang])

  const choose = (code: Lang) => {
    setLang(code)
    setOpen(false)
    buttonRef.current?.focus()
  }

  const onMenuKey = (e: React.KeyboardEvent) => {
    const i = optionRefs.current.findIndex((el) => el === document.activeElement)
    if (e.key === 'Escape') {
      e.preventDefault()
      e.stopPropagation()
      setOpen(false)
      buttonRef.current?.focus()
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      e.stopPropagation()
      const n = LANGS.length
      const next = e.key === 'ArrowDown' ? (i + 1) % n : (i - 1 + n) % n
      optionRefs.current[next]?.focus()
    } else if (e.key === 'Tab') {
      setOpen(false)
    }
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault()
            e.stopPropagation()
            setOpen(true)
          }
        }}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t('header.switchLang')}: ${LANG_OPTIONS[lang].name}`}
        className="flex cursor-pointer items-center gap-[0.375rem] rounded-[0.5625rem] border-none bg-transparent px-1 py-1 font-oswald text-[0.8125rem] font-medium tracking-[0.0312rem] text-navc transition-colors hover:text-fg"
      >
        <LangFlag lang={lang} className="h-[0.875rem] w-[1.3125rem] shrink-0 rounded-[0.125rem]" />
        <span>{LANG_OPTIONS[lang].short}</span>
        <ChevronDown size={14} strokeWidth={2} className={`transition-transform duration-150 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label={t('header.switchLang')}
          onKeyDown={onMenuKey}
          className="absolute top-[calc(100%+8px)] right-0 z-50 m-0 min-w-[11.25rem] list-none rounded-[0.875rem] border border-line bg-card p-[0.375rem] font-poppins shadow-[0_18px_50px_rgba(0,0,0,0.28)] motion-safe:animate-drop-in"
        >
          {LANGS.map((code, i) => {
            const selected = code === lang
            return (
              <li key={code} role="option" aria-selected={selected}>
                <button
                  ref={(el) => {
                    optionRefs.current[i] = el
                  }}
                  type="button"
                  lang={code === 'pt' ? 'pt-BR' : code}
                  onClick={() => choose(code)}
                  className={`flex w-full cursor-pointer items-center gap-[0.625rem] rounded-[0.5625rem] border-none bg-transparent px-3 py-[0.625rem] text-left text-[0.875rem] transition-colors hover:bg-soft focus-visible:bg-soft ${
                    selected ? 'font-semibold text-fg' : 'text-fg/80'
                  }`}
                >
                  <LangFlag lang={code} className="h-[0.875rem] w-[1.3125rem] shrink-0 rounded-[0.125rem]" />
                  <span className="flex-1">{LANG_OPTIONS[code].name}</span>
                  <span className="font-oswald text-[0.6875rem] tracking-[0.0312rem] text-muted">{LANG_OPTIONS[code].short}</span>
                  {selected && <Check size={14} strokeWidth={2.2} className="text-accent" />}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
