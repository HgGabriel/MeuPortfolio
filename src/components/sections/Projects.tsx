import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { featuredProjects, projectThumb } from '../../data'
import { useLocalizedProject } from '../../hooks/useLocalizedProject'
import StackTag from '../StackTag'
import Watermark from '../Watermark'
import TiltPreview from '../TiltPreview'
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react'
import { useState } from 'react'

/** Os três que ficam grandes; o resto vira lista. */
const FLAGSHIPS = ['orcamentos', 'appfatec', 'credit-api']

export default function Projects() {
  const { t } = useTranslation()
  const loc = useLocalizedProject()
  const [open, setOpen] = useState<string | null>(null)
  // Depois que o painel termina de abrir, ele deixa de cortar o brilho da moldura.
  const [settled, setSettled] = useState<string | null>(null)
  const flagships = FLAGSHIPS.map((slug) => featuredProjects.find((p) => p.slug === slug)!).map(loc)
  const others = featuredProjects.filter((p) => !FLAGSHIPS.includes(p.slug)).map(loc)
  return (
    <section
      data-sec="1"
      className="relative overflow-hidden px-6 pt-24 pb-36 sm:px-10 lg:pt-36 lg:pb-56 lg:pr-[5.625rem] lg:pl-[7.5rem]"
    >
      <div className="relative z-2 mx-auto w-full max-w-[77.5rem]">
        <div className="relative mb-8 lg:mb-12">
          <Watermark className="pointer-events-none absolute top-1/2 right-0 z-0 -translate-y-1/2 hidden font-oswald text-[5.5rem] leading-none font-bold tracking-display text-wm uppercase select-none sm:block lg:text-[7.5rem]">
            {t('projects.watermark')}
          </Watermark>
          <Watermark direction="up" duration={600} distance={20} className="relative z-2 flex items-baseline gap-4">
            <h2 className="m-0 font-oswald text-display-section font-bold text-accent">{t('projects.title')}</h2>
          </Watermark>
          <Watermark direction="up" duration={600} delay={60} distance={20} className="relative z-2 mt-6 max-w-2xl" still>
            <p className="text-body text-fg leading-relaxed font-medium">
              {t('projects.introBefore')}{' '}
              <Link to="/projetos" className="font-bold text-accent-ink underline decoration-2 underline-offset-[3px] transition-colors hover:text-fg">
                {t('projects.introLink')}
              </Link>
              .
            </p>
          </Watermark>
        </div>
        {/* Três projetos em destaque */}
        <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:gap-y-10 lg:grid-cols-3">
          {flagships.map((p, i) => (
            <Watermark
              key={p.slug}
              direction="up"
              duration={650}
              delay={i * 90}
              distance={28}
              className="flex flex-col sm:flex-row sm:items-center sm:gap-7 lg:flex-col lg:items-stretch lg:gap-0"
             still>
              <div className="w-full shrink-0 sm:w-[46%] lg:w-full">
                <TiltPreview
                  slug={p.slug}
                  shot={p.shot}
                  accent={p.accent}
                  to={`/projetos/${p.slug}`}
                  linkLabel={`${t('projects.explore')}: ${p.name}`}
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
              <div className="mt-5 mb-2 sm:mt-0 lg:mt-5 font-oswald text-label tracking-label text-muted">
                {p.year} · {p.role}
              </div>
              <h3 className="m-0 mb-2 font-sans text-title leading-snug font-semibold text-fg">{p.name}</h3>
              <p className="mb-4 line-clamp-2 text-body leading-[1.65] text-muted">{p.desc}</p>
              <div className="mb-5 flex flex-wrap gap-[0.375rem]">
                {p.tags.slice(0, 4).map((tg) => (
                  <StackTag
                    key={tg}
                    label={tg}
                  />
                ))}
                {p.tags.length > 4 && (
                  <span className="rounded-lg border border-line px-[0.625rem] py-[0.1875rem] font-oswald text-label tracking-label text-muted">
                    +{p.tags.length - 4}
                  </span>
                )}
              </div>
              <Link
                to={`/projetos/${p.slug}`}
                className="btn-text mt-auto"
              >
                {t('projects.explore')} <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
              </Link>
              </div>
            </Watermark>
          ))}
        </div>

        {/* Os outros projetos: uma linha cada */}
        <Watermark direction="up" duration={600} delay={60} distance={20} className="mt-16" still>
          <h3 className="m-0 mb-4 font-oswald text-label font-medium tracking-label text-muted">
            {t('projects.moreTitle')}
          </h3>
          <ul className="m-0 list-none border-b border-line p-0">
            {others.map((p) => {
              const isOpen = open === p.slug
              const panelId = `proj-panel-${p.slug}`
              return (
                <li key={p.slug} className="border-t border-line">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => {
                      setSettled(null)
                      setOpen(isOpen ? null : p.slug)
                    }}
                    className="group grid w-full cursor-pointer rounded-md outline-offset-[-2px] focus-visible:outline-2 focus-visible:outline-accent grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-3 py-4 text-left transition-colors sm:gap-x-5 sm:px-3 lg:grid-cols-[auto_minmax(0,1.1fr)_minmax(0,1fr)_auto_auto] hover:bg-card/50"
                  >
                    <span className="relative block aspect-[16/10] w-[4.5rem] shrink-0 overflow-hidden rounded-md border border-line bg-card sm:w-24">
                      <img
                        src={projectThumb(p.slug)}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="size-full object-cover"
                      />
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`block font-sans text-lead font-semibold transition-colors group-hover:text-accent-ink ${isOpen ? 'text-accent-ink' : 'text-fg'}`}
                      >
                        {p.name}
                      </span>
                      <span className="mt-1 line-clamp-2 text-small text-muted lg:line-clamp-1">{p.tagline}</span>
                    </span>
                    <span className="col-span-3 row-start-2 flex flex-wrap gap-[0.375rem] lg:col-span-1 lg:row-start-auto">
                      {p.tags.slice(0, 4).map((tg) => (
                        <StackTag
                          key={tg}
                          label={tg}
                        />
                      ))}
                    </span>
                    <span className="hidden font-oswald text-label tracking-label text-muted lg:block">{p.year}</span>
                    <ChevronDown
                      aria-hidden="true"
                      size={20}
                      strokeWidth={1.6}
                      className={`col-start-3 row-start-1 text-muted transition-transform duration-200 group-hover:text-accent-ink motion-reduce:transition-none lg:col-start-auto lg:row-start-auto ${isOpen ? 'rotate-180 text-accent' : ''}`}
                    />
                  </button>

                  {/* Painel que abre no lugar */}
                  <div
                    id={panelId}
                    role="region"
                    aria-label={p.name}
                    onTransitionEnd={(e) => {
                      if (e.target === e.currentTarget && isOpen) setSettled(p.slug)
                    }}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                  >
                    <div className={settled === p.slug && isOpen ? 'overflow-visible' : 'overflow-hidden'} inert={!isOpen}>
                      <div className="flex flex-col gap-5 pt-2 pb-6 sm:flex-row sm:items-start sm:gap-7 sm:px-3">
                        {/* Mesma moldura dos destaques: inclinação e vídeo no hover */}
                        <div className="w-full shrink-0 sm:w-[22rem]">
                          <TiltPreview
                            slug={p.slug}
                            shot={p.shot}
                            accent={p.accent}
                            to={`/projetos/${p.slug}`}
                            linkLabel={`${t('projects.explore')}: ${p.name}`}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="mb-2 font-oswald text-label tracking-label text-muted">
                            {p.year} · {p.role}
                          </div>
                          <p className="m-0 mb-5 text-body leading-[1.7] text-muted">{p.desc}</p>
                          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                            <Link
                              to={`/projetos/${p.slug}`}
                              className="btn-text"
                            >
                              {t('projects.explore')} <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                            </Link>
                            {p.links.demo && (
                              <a
                                href={p.links.demo}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 font-oswald text-label tracking-label text-muted transition-colors hover:text-accent-ink"
                              >
                                {t('stack.liveDemo')}
                                <ArrowUpRight aria-hidden="true" size={15} strokeWidth={1.8} />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </Watermark>

        <Watermark direction="up" duration={600} delay={120} distance={20} className="mt-12 flex justify-center" still>
          <Link
            to="/projetos"
            className="btn btn-secondary"
          >
            {t('projects.seeAll')} <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
          </Link>
        </Watermark>
      </div>
    </section>
  )
}
