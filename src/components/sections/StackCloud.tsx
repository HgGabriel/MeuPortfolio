import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowRight, BriefcaseBusiness, FolderGit2, X } from 'lucide-react'
import { allProjects, content, localizeProject, skills } from '../../data'
import { useLang } from '../../i18n'
import { STACK_ICON_NAMES } from '../../lib/stackIcons'
import { useIsLightTheme } from '../../lib/useIsLightTheme'
import { useHomeNav } from '../../contexts/HomeNavContext'
import StackIcon from '../StackIcon'
import Watermark from '../Watermark'

/**
 * Nuvem de tecnologias em duas colunas: à esquerda os ícones flutuam de leve;
 * à direita, um painel mostra a prévia das experiências e projetos que usam a
 * tecnologia escolhida. Só entram na nuvem as tecnologias com pelo menos um
 * item relacionado, para o painel nunca ficar vazio.
 */
export default function StackCloud() {
  const { t } = useTranslation()
  const lang = useLang()
  const isLight = useIsLightTheme()
  const { scrollTo } = useHomeNav()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const { experience } = content[lang]

  const items = useMemo(
    () =>
      skills
        .map((name) => ({
          name,
          jobs: experience.filter((e) => e.stack.includes(name)),
          projects: allProjects.filter((p) => p.tags.includes(name)),
        }))
        .filter((s) => s.jobs.length + s.projects.length > 0),
    [experience],
  )

  const [active, setActive] = useState(() => items[0]?.name ?? '')
  const current = items.find((s) => s.name === active) ?? items[0]

  const select = (name: string) => {
    setActive(name)
    // No celular a prévia abre numa janela; no desktop ela fica na segunda coluna.
    if (window.matchMedia('(max-width: 1023px)').matches) dialogRef.current?.showModal()
  }
  const close = () => {
    const d = dialogRef.current
    if (!d?.open || d.dataset.closing) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return d.close()
    // Toca a animação de saída e só então fecha.
    d.dataset.closing = ''
    const done = () => {
      delete d.dataset.closing
      d.close()
    }
    d.addEventListener('animationend', done, { once: true })
    window.setTimeout(() => d.open && d.dataset.closing !== undefined && done(), 300)
  }

  const iconFor = (name: string) => STACK_ICON_NAMES[name]
  const variant = isLight ? 'light' : 'dark'

  const preview = () => (
    <>
    <div className="mb-5 flex items-center gap-3">
      {iconFor(current.name) && (
        <StackIcon name={iconFor(current.name)!} variant={variant} className="size-[1.875rem] shrink-0 text-fg" />
      )}
      <div className="min-w-0">
        <h3 className="m-0 font-poppins text-[1.3125rem] font-semibold text-fg">{current.name}</h3>
        <div className="text-[0.8125rem] text-muted">
          {t('stack.usedIn', { count: current.jobs.length + current.projects.length })}
        </div>
      </div>
    </div>

    {current.jobs.length > 0 && (
      <div className="mb-5">
        <div className="mb-3 font-oswald text-[0.75rem] font-medium tracking-[0.0938rem] text-muted">
          {t('stack.experience')}
        </div>
        <ul className="m-0 flex list-none flex-col gap-3 p-0">
          {current.jobs.map((e) => (
            <li key={`${e.org}-${e.period}`} className="rounded-xl border border-line bg-soft p-4">
              <div className="flex items-start gap-3">
                <BriefcaseBusiness size={18} strokeWidth={1.6} className="mt-[0.1875rem] shrink-0 text-accent" />
                <div className="min-w-0 flex-1">
                  <div className="font-poppins text-[0.9375rem] font-medium text-fg">{e.role}</div>
                  <div className="text-[0.8125rem] text-muted">
                    {e.org} · {e.period}
                  </div>
                  {e.activities[0] && (
                    <p className="mt-2 mb-3 line-clamp-2 text-[0.8438rem] leading-[1.6] text-muted">{e.activities[0].body}</p>
                  )}
                  <button
                    type="button"
                    onClick={() => {
            close()
            scrollTo.current?.(1)
          }}
                    className="inline-flex cursor-pointer items-center gap-2 border-none bg-transparent p-0 font-oswald text-[0.8125rem] font-semibold tracking-[0.05rem] text-accent"
                  >
                    {t('stack.goToExperience')} <ArrowRight size={14} strokeWidth={2} />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    )}

    {current.projects.length > 0 && (
      <div>
        <div className="mb-3 font-oswald text-[0.75rem] font-medium tracking-[0.0938rem] text-muted">
          {t('stack.projects')}
        </div>
        <ul className="m-0 flex max-h-[22.5rem] list-none flex-col gap-3 overflow-y-auto p-0 pr-1">
          {current.projects.map((raw) => localizeProject(raw, lang)).map((p) => (
            <li key={p.slug} className="rounded-xl border border-line bg-soft p-4">
              <div className="flex items-start gap-3">
                <FolderGit2 size={18} strokeWidth={1.6} className="mt-[0.1875rem] shrink-0 text-accent" />
                <div className="min-w-0 flex-1">
                  <div className="font-poppins text-[0.9375rem] font-medium text-fg">{p.name}</div>
                  <div className="text-[0.8125rem] text-muted">
                    {p.year} · {p.role}
                  </div>
                  <p className="mt-2 mb-3 line-clamp-2 text-[0.8438rem] leading-[1.6] text-muted">{p.desc}</p>
                  <Link
                    to={`/projetos/${p.slug}`}
                    className="inline-flex items-center gap-2 font-oswald text-[0.8125rem] font-semibold tracking-[0.05rem] text-accent"
                  >
                    {t('stack.openProject')} <ArrowRight size={14} strokeWidth={2} />
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    )}
    </>
  )

  return (
    <section
      data-sec="3"
      className="relative flex min-h-dvh items-center overflow-hidden px-6 pt-28 pb-16 sm:px-10 lg:pt-[6.25rem] lg:pr-[5.625rem] lg:pb-20 lg:pl-[7.5rem]"
    >
      <div className="relative z-2 mx-auto w-full max-w-[77.5rem]">
        <div className="relative mb-6 lg:mb-8">
          <Watermark className="pointer-events-none absolute top-1/2 right-0 z-0 -translate-y-1/2 font-poppins text-[4rem] font-extrabold tracking-[-0.25rem] text-wm select-none sm:text-[6.875rem] lg:text-[9.375rem]">
            {t('stack.watermark')}
          </Watermark>
          <Watermark direction="up" duration={600} distance={20} className="relative z-2 flex items-baseline gap-4">
            <span className="font-poppins text-4xl leading-none font-extrabold tracking-[-0.125rem] text-soft sm:text-5xl lg:text-6xl">
              03
            </span>
            <h2 className="m-0 font-oswald text-[1.875rem] font-bold text-accent sm:text-[2.25rem] lg:text-[2.625rem]">
              {t('stack.title')}
            </h2>
          </Watermark>
        </div>
        <Watermark direction="up" duration={600} delay={60} distance={20} className="relative z-2 mb-10 max-w-xl">
          <p className="m-0 text-[0.9375rem] leading-relaxed text-muted">{t('stack.hint')}</p>
        </Watermark>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start lg:gap-14">
          {/* Coluna 1: nuvem de ícones */}
          <ul className="m-0 flex list-none flex-wrap justify-center gap-x-5 gap-y-7 p-0 sm:gap-x-7 sm:gap-y-9">
            {items.map((s, i) => {
              const icon = iconFor(s.name)
              const count = s.jobs.length + s.projects.length
              const selected = current?.name === s.name
              return (
                <li key={s.name} className={i % 2 ? 'sm:mt-8' : ''}>
                  <Watermark direction="up" duration={500} delay={120 + i * 60} distance={18}>
                    <button
                      type="button"
                      onClick={() => select(s.name)}
                      aria-pressed={selected}
                                            aria-label={t('stack.itemLabel', { name: s.name, count })}
                      style={{ animationDelay: `${(i * 0.7) % 3}s`, animationDuration: `${5 + (i % 3)}s` }}
                      className={`relative flex size-[5.75rem] cursor-pointer flex-col items-center justify-center gap-2 rounded-[1.375rem] border bg-card/80 backdrop-blur-sm transition-colors duration-200 hover:border-accent focus-visible:border-accent motion-safe:animate-float sm:size-[6.5rem] ${
                        selected ? 'border-accent shadow-[0_0_0_3px_rgba(229,50,42,0.18)]' : 'border-line'
                      }`}
                    >
                      {icon && <StackIcon name={icon} variant={variant} className="size-[2rem] shrink-0 text-fg sm:size-[2.375rem]" />}
                      <span className="font-oswald text-[0.7812rem] tracking-[0.025rem] text-fg">{s.name}</span>
                      <span
                        aria-hidden="true"
                        className="absolute -top-2 -right-2 flex size-6 items-center justify-center rounded-full bg-accent font-oswald text-[0.6875rem] font-semibold text-white"
                      >
                        {count}
                      </span>
                    </button>
                  </Watermark>
                </li>
              )
            })}
          </ul>

          {/* Coluna 2 (desktop): prévia do que usa a tecnologia escolhida */}
          {current && (
            <div
              id="stack-panel"
              aria-live="polite"
              className="hidden rounded-2xl border border-line bg-card/70 p-6 backdrop-blur-sm lg:sticky lg:top-[7.5rem] lg:block"
            >
              {preview()}
            </div>
          )}
        </div>
      </div>
      {/* Celular: a mesma prévia numa janela */}
      <dialog
        ref={dialogRef}
        aria-label={current?.name}
        onCancel={(e) => {
          // Esc também usa a animação de saída.
          e.preventDefault()
          close()
        }}
        onClick={(e) => {
          // Toque no fundo escurecido fecha a janela.
          if (e.target === e.currentTarget) close()
        }}
        className="stack-dialog m-auto max-h-[85dvh] w-[min(92vw,520px)] overflow-y-auto rounded-2xl border border-line bg-card p-0 text-fg backdrop:bg-black/60 backdrop:backdrop-blur-[2px] lg:hidden"
      >
        {current && (
          <div className="relative p-5 pt-6">
            <button
              type="button"
              onClick={close}
              aria-label={t('stack.close')}
              className="absolute top-3 right-3 flex size-11 cursor-pointer items-center justify-center rounded-full border border-line bg-card text-muted transition-colors hover:border-accent hover:text-accent"
            >
              <X size={18} strokeWidth={1.8} />
            </button>
            {preview()}
          </div>
        )}
      </dialog>
    </section>
  )
}
