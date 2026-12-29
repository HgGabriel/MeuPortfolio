import { useTranslation } from 'react-i18next'
import { content } from '../../data'
import { useLang } from '../../i18n'
import { BriefcaseBusiness, GraduationCap } from 'lucide-react'
import StackTag from '../StackTag'
import Watermark from '../Watermark'

export default function Experience() {
  const { t } = useTranslation()
  const { experience } = content[useLang()]
  return (
    <section
      data-sec="2"
      className="screen-section relative overflow-hidden px-6 sm:px-10 lg:pr-[5.625rem] lg:pl-[7.5rem]"
    >
      <div className="relative z-2 mx-auto w-full max-w-[77.5rem]">
        <div className="relative mb-8 lg:mb-12">
          <Watermark className="pointer-events-none absolute top-1/2 right-0 z-0 -translate-y-1/2 hidden font-oswald text-[5.5rem] leading-none font-bold tracking-display text-wm uppercase select-none sm:block lg:text-[7.5rem]">
            {t('experience.watermark')}
          </Watermark>
          <Watermark direction="up" duration={600} distance={20} className="relative z-2 flex items-baseline gap-4">
            <h2 className="m-0 font-oswald text-display-section font-bold text-accent">
              {t('experience.title')}
            </h2>
          </Watermark>
        </div>

        <div>
          {/* Timeline */}
          <div className="flex flex-col gap-[2.625rem] border-l-2 border-line pl-[2.125rem]">
            {experience.map((e, i) => (
              <Watermark
                key={`${e.org}-${i}`}
                direction="left"
                duration={650}
                delay={i * 90}
                distance={24}
                className="relative"
               still>
                <div className="absolute top-[0.375rem] -left-[2.625rem] size-3 rounded-full bg-accent shadow-[0_0_0_4px_var(--bg)]" />

                <div className="flex flex-col gap-6">
                  <div>
                    <div className="flex items-start gap-4">
                      {/* Logo da empresa (ou monograma como fallback) */}
                      <div
                        className={`flex size-12 shrink-0 items-center justify-center overflow-hidden ${
                          e.logo && e.logoFill
                            ? 'rounded-md ring-1 ring-line'
                            : 'rounded-md border border-line bg-card'
                        }`}
                      >
                        {e.logo ? (
                          <>
                            <img
                              src={`${import.meta.env.BASE_URL}${e.logo}`}
                              alt={`Logo ${e.org}`}
                              className={`size-full ${e.logoFill ? 'object-cover' : 'object-contain p-2'} ${e.logoDark ? 'dark-hidden' : ''}`}
                            />
                            {e.logoDark && (
                              <img
                                src={`${import.meta.env.BASE_URL}${e.logoDark}`}
                                alt=""
                                aria-hidden="true"
                                className={`light-hidden size-full ${e.logoFill ? 'object-cover' : 'object-contain p-2'}`}
                              />
                            )}
                          </>
                        ) : (
                          <BriefcaseBusiness aria-hidden="true" size={22} strokeWidth={1.6} className="text-accent" />
                        )}
                      </div>

                      <div className="min-w-0">
                        <div className="mb-[0.3125rem] font-oswald text-label font-medium tracking-label text-muted">
                          {e.period}
                        </div>
                        <div className="font-sans text-title font-semibold text-fg">{e.role}</div>
                        <div className="mt-[0.125rem] text-body font-medium text-muted">{e.org}</div>
                      </div>
                    </div>

                  </div>

                  {/* Atividades: uma linha do tempo contínua. Vertical no celular e tablet, horizontal no desktop. */}
                  <ol className="m-0 grid list-none grid-cols-1 gap-y-8 p-0 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-0">
                    {e.activities.map((a, ai) => {
                      const last = ai === e.activities.length - 1
                      return (
                        <li key={a.title} className="group relative pl-7 lg:pl-0">
                          {/* Trilho vertical (celular) */}
                          <span
                            aria-hidden="true"
                            className={`absolute top-2 left-[0.3125rem] w-px bg-muted/30 lg:hidden ${last ? 'h-0' : '-bottom-8'}`}
                          />
                          <span
                            aria-hidden="true"
                            className="absolute top-[0.3125rem] left-0 size-[0.6875rem] rounded-full border-2 border-muted bg-bg lg:hidden"
                          />

                          <div className="flex flex-col">
                            {/* Trilho horizontal (desktop) */}
                            <div aria-hidden="true" className="relative mt-[0.3125rem] mb-7 hidden h-px lg:block">
                              <span
                                className={`absolute inset-y-0 left-0 ${last ? 'right-0 bg-gradient-to-r from-muted/30 to-transparent' : '-right-7 bg-muted/30'}`}
                              />
                              <span className="absolute top-1/2 left-0 size-[0.6875rem] -translate-y-1/2 rounded-full border-2 border-muted bg-bg" />
                            </div>

                            <div className="min-w-0">
                              <h3 className="m-0 font-sans text-title leading-snug font-bold text-fg">
                                {a.title}
                              </h3>
                              <p className="mt-2 mb-0 text-small leading-[1.6] text-muted">{a.body}</p>
                              <div className="mt-4 flex flex-wrap gap-[0.375rem]">
                                {a.tags.map((tg) => (
                                  <StackTag
                                    key={tg}
                                    label={tg}
                                  />
                                ))}
                              </div>
                            </div>
                          </div>
                        </li>
                      )
                    })}
                  </ol>
                </div>
              </Watermark>
            ))}

            {/* Formação: uma linha só, no mesmo trilho */}
            <Watermark direction="left" duration={650} delay={180} distance={24} className="relative" still>
              <div className="absolute top-[0.375rem] -left-[2.625rem] size-3 rounded-full border-2 border-muted bg-bg shadow-[0_0_0_4px_var(--bg)]" />
              <div className="flex items-start gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-md border border-line bg-card">
                  <GraduationCap aria-hidden="true" size={22} strokeWidth={1.6} className="text-accent" />
                </div>
                <div className="min-w-0">
                  <div className="mb-[0.3125rem] font-oswald text-label font-medium tracking-label text-muted">
                    {t('experience.educationLabel')} · {t('experience.educationYear')}
                  </div>
                  <div className="font-sans text-lead leading-snug font-semibold text-fg">
                    {t('experience.educationDegree')}
                  </div>
                  <div className="mt-[0.125rem] text-body font-medium text-muted">Fatec</div>
                </div>
              </div>
            </Watermark>
          </div>
        </div>
      </div>
    </section>
  )
}
