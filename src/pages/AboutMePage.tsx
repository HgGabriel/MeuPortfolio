import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { content } from '../data'
import { useLang } from '../i18n'
import Watermark from '../components/Watermark'

/** Seção "O que me guia": ligar quando os três princípios estiverem escritos. */
const SHOW_VALUES = false

export default function AboutMePage() {
  const { t } = useTranslation()
  const { education, hobbies } = content[useLang()]
  return (
    <main className="pt-16">
      {/* FORA DA TELA */}
      <section
        id="personal"
        className="relative overflow-hidden px-6 pt-[3.375rem] pb-14 sm:px-10 lg:pt-[4.375rem] lg:pr-[5.625rem] lg:pb-[3.75rem] lg:pl-[7.5rem]"
      >
        <div className="mx-auto w-full max-w-[73.75rem]">
          <Link
            to="/"
            className="mb-10 inline-flex items-center gap-[0.5625rem] font-oswald text-sm tracking-[0.0625rem] text-muted transition-colors hover:text-accent"
          >
            {t('common.backHome')}
          </Link>
          <div className="mb-3 font-oswald text-[0.9375rem] tracking-[0.125rem] text-accent">
            {t('aboutPage.kicker')}
          </div>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:items-center mb-14">
            <div>
              <h1 className="mb-[1.125rem] font-poppins text-[2.125rem] leading-[1.05] font-extrabold tracking-[-0.0938rem] text-fg sm:text-[2.875rem] lg:text-[3.625rem]">
                {t('aboutPage.title1')}
                <br />
                {t('aboutPage.title2')}
              </h1>
              <p className="max-w-[35rem] text-[1.0625rem] leading-[1.8] text-muted">
                {t('aboutPage.intro')}
              </p>
            </div>
            <div className="relative flex items-center justify-center">
              <Watermark
                direction="right"
                duration={800}
                delay={150}
                distance={32}
                className="relative z-2 overflow-hidden rounded-4xl sm:h-[0.625rem] lg:w-[25.625rem] lg:h-[21.875rem]"
              >
                <img
                  src="https://professorlotus.com/Sprites/Gliscor.gif"
                  alt="hero"
                  className="block size-full object-cover"
                />
              </Watermark>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {hobbies.map((h) => (
              <div
                key={h.title}
                className="rounded-[1.25rem] border border-line bg-card px-7 py-[2.125rem] transition-all duration-200 hover:-translate-y-1 hover:border-accent"
              >
                <div className="mb-[1.375rem] flex size-[3.25rem] items-center justify-center rounded-[0.875rem] bg-[rgba(229,50,42,0.12)] text-accent">
                  {h.icon}
                </div>
                <div className="mb-2 font-oswald text-xs tracking-[0.125rem] text-accent">
                  {h.tag}
                </div>
                <h3 className="mb-3 font-poppins text-[1.375rem] font-semibold text-fg">
                  {h.title}
                </h3>
                <p className="m-0 text-[0.9375rem] leading-[1.75] text-muted">
                  {h.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start gap-5 rounded-[1.25rem] border border-line bg-linear-[120deg,rgba(229,50,42,0.14),rgba(229,50,42,0.03)] px-6 py-8 sm:flex-row sm:items-center sm:gap-7 sm:px-10 sm:py-[2.125rem]">
            <div className="font-poppins text-[2.625rem] leading-none font-extrabold text-accent sm:text-[3.25rem]">
              15K
            </div>
            <div>
              <div className="font-poppins text-[1.1875rem] font-semibold text-fg">
                {t('aboutPage.silvestreTitle')}
              </div>
              <div className="mt-1 text-[0.9375rem] text-muted">
                {t('aboutPage.silvestreBody')}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FORMAÇÃO ACADÊMICA */}
      <section
        id="formacao"
        className="relative overflow-hidden px-6 pt-12 pb-14 sm:px-10 lg:pt-[3.75rem] lg:pr-[5.625rem] lg:pb-[4.375rem] lg:pl-[7.5rem]"
      >
        <div className="mx-auto w-full max-w-[73.75rem]">
          <div className="mb-3 font-oswald text-[0.9375rem] tracking-[0.125rem] text-accent">
            {t('aboutPage.educationKicker')}
          </div>
          <h2 className="mb-8 font-poppins text-[2.125rem] font-extrabold tracking-[-0.0625rem] text-fg sm:text-[2.75rem] lg:mb-11 lg:text-5xl">
            {t('aboutPage.educationTitle')}
          </h2>
          <div className="flex max-w-[47.5rem] flex-col gap-[2.125rem] border-l-2 border-line pl-[2.125rem]">
            {education.map((e, i) => (
              <Watermark
                key={`${e.period}-${e.degree}`}
                direction="left"
                duration={650}
                delay={i * 90}
                distance={24}
                className="relative"
              >
                <div className="absolute top-[0.375rem] -left-[2.625rem] size-3 rounded-full bg-accent shadow-[0_0_0_4px_var(--bg)]" />
                <div className="mb-[0.3125rem] font-oswald text-[0.8125rem] font-medium tracking-[0.0625rem] text-accent">
                  {e.period}
                </div>
                <div className="font-poppins text-xl font-semibold text-fg">{e.degree}</div>
                <div className="mt-[0.125rem] mb-2 text-[0.9062rem] font-medium text-muted">
                  {e.institution}
                </div>
                <p className="m-0 text-[0.9375rem] leading-[1.7] text-muted">{e.desc}</p>
                {e.highlights && (
                  <ul className="mt-3 flex list-none flex-col gap-2 p-0">
                    {e.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-[0.625rem] text-[0.9062rem] leading-[1.6] text-muted">
                        <span className="mt-[0.5625rem] h-[0.125rem] w-[0.875rem] shrink-0 bg-accent" />
                        {h}
                      </li>
                    ))}
                  </ul>
                )}
              </Watermark>
            ))}
          </div>
        </div>
      </section>

      {/* COMO EU TRABALHO — escondida até os princípios estarem escritos */}
      {SHOW_VALUES && (
      <section
        id="valores"
        className="relative overflow-hidden px-6 pt-8 pb-16 sm:px-10 lg:pt-6 lg:pr-[5.625rem] lg:pb-[5.625rem] lg:pl-[7.5rem]"
      >
        <div className="mx-auto w-full max-w-[73.75rem]">
          <div className="mb-3 font-oswald text-[0.9375rem] tracking-[0.125rem] text-accent">
            {t('aboutPage.valuesKicker')}
          </div>
          <h2 className="mb-8 font-poppins text-[2.125rem] font-extrabold tracking-[-0.0625rem] text-fg sm:text-[2.75rem] lg:mb-11 lg:text-5xl">
            {t('aboutPage.valuesTitle')}
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {[
              {
                tag: 'PRINCÍPIO 01',
                title: 'Placeholder de valor',
                body: 'Descreva aqui um princípio seu: como você encara código, aprendizado ou trabalho em equipe.',
              },
              {
                tag: 'PRINCÍPIO 02',
                title: 'Placeholder de valor',
                body: 'Descreva aqui um segundo princípio: consistência, curiosidade, atenção ao detalhe — o que fizer sentido.',
              },
              {
                tag: 'PRINCÍPIO 03',
                title: 'Placeholder de valor',
                body: 'Descreva aqui um terceiro princípio, fechando o retrato de como é trabalhar com você.',
              },
            ].map((v) => (
              <div
                key={v.tag}
                className="rounded-[1.25rem] border border-line bg-card px-7 py-[2.125rem] transition-all duration-200 hover:-translate-y-1 hover:border-accent"
              >
                <div className="mb-2 font-oswald text-xs tracking-[0.125rem] text-accent">{v.tag}</div>
                <h3 className="mb-3 font-poppins text-[1.375rem] font-semibold text-fg">{v.title}</h3>
                <p className="m-0 text-[0.9375rem] leading-[1.75] text-muted">{v.body}</p>
              </div>
            ))}
          </div>
          <Link
            to="/"
            className="mt-11 inline-flex items-center gap-[0.5625rem] font-oswald text-sm tracking-[0.0625rem] text-accent"
          >
            {t('common.backHome')}
          </Link>
        </div>
      </section>
      )}
    </main>
  )
}
