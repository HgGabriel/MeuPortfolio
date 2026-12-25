import { useTranslation } from 'react-i18next'
import { content } from '../../data'
import { useLang } from '../../i18n'
import { BriefcaseBusiness } from 'lucide-react'
import StackTag from '../StackTag'
import Watermark from '../Watermark'

export default function Experience() {
  const { t } = useTranslation()
  const { experience } = content[useLang()]
  return (
    <section
      data-sec="1"
      className="relative flex min-h-dvh items-center overflow-hidden px-6 pt-28 pb-16 sm:px-10 lg:pt-[100px] lg:pr-[90px] lg:pb-20 lg:pl-[120px]"
    >
      <div className="relative z-2 mx-auto w-full max-w-[1240px]">
        <div className="relative mb-9 lg:mb-12">
          <Watermark className="pointer-events-none absolute top-1/2 right-0 z-0 -translate-y-1/2 font-poppins text-[46px] font-extrabold tracking-[-4px] text-wm select-none sm:text-[84px] lg:text-[118px]">
            {t('experience.watermark')}
          </Watermark>
          <Watermark direction="up" duration={600} distance={20} className="relative z-2 flex items-baseline gap-4">
            <span className="font-poppins text-4xl leading-none font-extrabold tracking-[-2px] text-soft sm:text-5xl lg:text-6xl">
              01
            </span>
            <h2 className="m-0 font-oswald text-[30px] font-bold text-accent sm:text-[36px] lg:text-[42px]">
              {t('experience.title')}
            </h2>
          </Watermark>
        </div>

        <div>
          {/* Timeline */}
          <div className="flex flex-col gap-[42px] border-l-2 border-line pl-[34px]">
            {experience.map((e, i) => (
              <Watermark
                key={`${e.org}-${i}`}
                direction="left"
                duration={650}
                delay={i * 90}
                distance={24}
                className="relative"
              >
                <div className="absolute top-[6px] -left-[42px] size-3 rounded-full bg-accent shadow-[0_0_0_4px_var(--bg)]" />

                <div className="flex flex-col gap-6">
                  <div>
                    <div className="flex items-start gap-4">
                      {/* Logo da empresa (ou monograma como fallback) */}
                      <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-[10px] border border-line bg-card">
                        {e.logo ? (
                          <img src={e.logo} alt={`Logo ${e.org}`} className="size-full object-cover" />
                        ) : (
                          <BriefcaseBusiness aria-hidden="true" size={22} strokeWidth={1.6} className="text-accent" />
                        )}
                      </div>

                      <div className="min-w-0">
                        <div className="mb-[5px] font-oswald text-[13px] font-medium tracking-[1px] text-accent">
                          {e.period}
                        </div>
                        <div className="font-poppins text-xl font-semibold text-fg">{e.role}</div>
                        <div className="mt-[2px] text-[14.5px] font-medium text-muted">{e.org}</div>
                      </div>
                    </div>

                  </div>

                  {/* Atividades principais: abaixo do cargo, em duas colunas a partir do tablet */}
                  <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2">
                    {e.activities.map((a) => (
                      <li
                        key={a.title}
                        className="flex flex-col gap-2 rounded-xl border border-line bg-card/60 px-5 py-[18px]"
                      >
                        <h3 className="m-0 flex items-center gap-[10px] font-poppins text-[16px] font-semibold text-fg">
                          <span className="size-1.5 shrink-0 rounded-full bg-accent" />
                          {a.title}
                        </h3>
                        <p className="m-0 text-[14.5px] leading-[1.65] text-muted">{a.body}</p>
                        <div className="mt-auto flex flex-wrap gap-[6px] pt-2">
                          {a.tags.map((tg) => (
                            <StackTag
                              key={tg}
                              label={tg}
                              className="rounded-[20px] border border-line px-[10px] py-[3px] font-oswald text-[11.5px] tracking-[0.3px] text-muted"
                            />
                          ))}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </Watermark>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
