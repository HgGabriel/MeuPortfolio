import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, X } from 'lucide-react'
import { allProjects, content, localizeProject, projectThumb, skills } from '../../data'
import { useLang } from '../../i18n'
import { STACK_ICON_NAMES } from '../../lib/stackIcons'
import { useIsLightTheme } from '../../lib/useIsLightTheme'
import { useHomeNav } from '../../contexts/HomeNavContext'
import StackIcon from '../StackIcon'
import StackTag from '../StackTag'
import Watermark from '../Watermark'

/**
 * Faixa compacta de tecnologias: uma linha de ícones com nome (quebra em mais
 * linhas no celular). Tocar numa tecnologia abre uma janela com as experiências
 * e projetos que a usam. Só entram as tecnologias com pelo menos um item
 * relacionado, para a janela nunca ficar vazia.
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
    // A prévia abre numa janela, em qualquer tamanho de tela.
    dialogRef.current?.showModal()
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

  const accentOf = (p: object) =>
    'accent' in p && typeof p.accent === 'string' ? p.accent : '#e5322a'

  const preview = () => (
    <>
      <div className="mb-6 flex items-center gap-4">
        {iconFor(current.name) && (
          <span className="flex size-14 shrink-0 items-center justify-center rounded-lg border border-line bg-soft">
            <StackIcon name={iconFor(current.name)!} variant={variant} className="size-8 text-fg" />
          </span>
        )}
        <div className="min-w-0">
          <h3 className="m-0 font-sans text-title font-semibold text-fg">{current.name}</h3>
          <div className="text-small text-muted">
            {t('stack.usedIn', { count: current.jobs.length + current.projects.length })}
          </div>
        </div>
      </div>

      {current.jobs.length > 0 && (
        <div className="mb-6">
          <div className="mb-3 font-oswald text-label font-medium tracking-label text-muted">
            {t('stack.experience')}
          </div>
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {current.jobs.map((e) => {
              // As atividades em que essa tecnologia entrou; se nenhuma citar, a primeira.
              const acts = e.activities.filter((a) => a.tags.includes(current.name))
              const shown = acts.length ? acts : e.activities.slice(0, 1)
              return (
                <li key={`${e.org}-${e.period}`} className="rounded-md border border-line bg-soft p-4">
                  <div className="mb-3 flex items-start gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[rgba(229,50,42,0.12)]">
                      <BriefcaseBusiness size={18} strokeWidth={1.6} className="text-accent-ink" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="font-sans text-body font-semibold text-fg">{e.role}</div>
                      <div className="text-small text-muted">
                        {e.org} · {e.period}
                      </div>
                    </div>
                  </div>
                  <ul className="m-0 mb-3 flex list-none flex-col gap-3 p-0">
                    {shown.map((a) => (
                      <li key={a.title} className="border-l-2 border-accent/60 pl-3">
                        <div className="font-sans text-small font-medium text-fg">{a.title}</div>
                        <p className="mt-1 mb-2 text-small leading-[1.6] text-muted">{a.body}</p>
                        <span className="flex flex-wrap gap-[0.375rem]">
                          {a.tags.map((tg) => (
                            <StackTag
                              key={tg}
                              label={tg}
                              className={tg === current.name ? 'border-accent! text-fg!' : ''}
                            />
                          ))}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => {
                      close()
                      scrollTo.current?.(2)
                    }}
                    className="inline-flex cursor-pointer items-center gap-2 border-none bg-transparent p-0 font-oswald text-label font-semibold tracking-label text-accent-ink"
                  >
                    {t('stack.goToExperience')} <ArrowRight size={14} strokeWidth={2} />
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      )}

      {current.projects.length > 0 && (
        <div>
          <div className="mb-3 font-oswald text-label font-medium tracking-label text-muted">
            {t('stack.projects')}
          </div>
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {current.projects
              .map((raw) => localizeProject(raw, lang))
              .map((p) => (
                <li
                  key={p.slug}
                  style={{ '--card-accent': accentOf(p) } as React.CSSProperties}
                  className="group overflow-hidden rounded-md border border-line bg-soft transition-colors hover:border-(--card-accent) sm:grid sm:grid-cols-[11rem_minmax(0,1fr)]"
                >
                  <Link
                    to={`/projetos/${p.slug}`}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="relative block aspect-video overflow-hidden bg-[color-mix(in_srgb,var(--card-accent)_14%,transparent)] sm:aspect-auto sm:h-full"
                  >
                    <img
                      src={projectThumb(p.slug)}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  </Link>
                  <div className="min-w-0 p-4">
                    <div className="font-sans text-body font-semibold text-fg">{p.name}</div>
                    <div className="text-small text-muted">
                      <span className="text-(--card-accent)">{p.year}</span> · {p.role}
                    </div>
                    <p className="mt-2 mb-3 line-clamp-3 text-small leading-[1.6] text-muted">{p.desc}</p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                      <Link
                        to={`/projetos/${p.slug}`}
                        className="inline-flex items-center gap-2 font-oswald text-label font-semibold tracking-label text-(--card-accent)"
                      >
                        {t('stack.openProject')} <ArrowRight size={14} strokeWidth={2} />
                      </Link>
                      {p.links.demo && (
                        <a
                          href={p.links.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-oswald text-label tracking-label text-muted transition-colors hover:text-fg"
                        >
                          {t('stack.liveDemo')} <ArrowUpRight size={14} strokeWidth={2} />
                        </a>
                      )}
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
      className="relative overflow-hidden px-6 py-24 sm:px-10 lg:py-36 lg:pr-[5.625rem] lg:pl-[7.5rem]"
    >
      <div className="relative z-2 mx-auto w-full max-w-[77.5rem]">
        <div className="relative mb-8 flex flex-col gap-3 lg:mb-12">
          <Watermark className="pointer-events-none absolute top-1/2 right-0 z-0 -translate-y-1/2 hidden font-oswald text-[5.5rem] leading-none font-bold tracking-display text-wm uppercase select-none sm:block lg:text-[7.5rem]">
            {t('stack.watermark')}
          </Watermark>
          <Watermark direction="up" duration={600} distance={20} className="relative z-2 flex items-baseline gap-4">
            <h2 className="m-0 font-oswald text-display-section font-bold text-accent">
              {t('stack.title')}
            </h2>
          </Watermark>
          <Watermark direction="up" duration={600} delay={60} distance={20} className="relative z-2" still>
            <p className="m-0 text-body leading-relaxed text-muted">{t('stack.hint')}</p>
          </Watermark>
        </div>

        {/* Uma faixa de tecnologias; cada uma abre a janela com onde foi usada */}
        <ul className="relative z-2 m-0 flex list-none flex-wrap gap-2 p-0 sm:gap-2.5">
          {items.map((s, i) => {
            const icon = iconFor(s.name)
            const count = s.jobs.length + s.projects.length
            return (
              <li key={s.name}>
                <Watermark direction="up" duration={450} delay={80 + i * 35} distance={12} still>
                  <button
                    type="button"
                    onClick={() => select(s.name)}
                    aria-haspopup="dialog"
                    aria-label={t('stack.itemLabel', { name: s.name, count })}
                    className="group flex cursor-pointer items-center gap-2 rounded-full border border-line bg-card/80 py-[0.4375rem] pr-3.5 pl-2.5 backdrop-blur-sm transition-colors duration-200 hover:border-accent focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {icon && <StackIcon name={icon} variant={variant} className="size-[1.125rem] shrink-0 text-fg" />}
                    <span className="font-oswald text-label tracking-label text-fg">{s.name}</span>
                    <span
                      aria-hidden="true"
                      className="font-oswald text-label text-muted transition-colors group-hover:text-accent-ink"
                    >
                      {count}
                    </span>
                  </button>
                </Watermark>
              </li>
            )
          })}
        </ul>
      </div>
      {/* Janela com a prévia da tecnologia escolhida */}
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
        className="stack-dialog m-auto max-h-[85dvh] w-[min(92vw,560px)] overflow-y-auto rounded-lg border border-line bg-card p-0 text-fg backdrop:bg-black/60 backdrop:backdrop-blur-[2px]"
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
