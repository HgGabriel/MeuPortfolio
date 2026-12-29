import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { aboutPhoto, content } from '../data'
import { useLang } from '../i18n'
import Watermark from '../components/Watermark'

/** Seção "O que me guia": ligar quando os três princípios estiverem escritos. */
const SHOW_VALUES = false

export default function AboutMePage() {
  const { t } = useTranslation()
  const { education } = content[useLang()]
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
            className="mb-10 inline-flex items-center gap-[0.5625rem] font-oswald text-label tracking-label text-muted transition-colors hover:text-accent-ink"
          >
            {t('common.backHome')}
          </Link>
          {/* Foto grande à esquerda (ele olha para a direita, para o texto); no celular a foto vem depois da manchete */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-16">
            <div className="min-w-0">
              <h1 className="m-0 max-w-[40rem] text-balance font-oswald text-display-page font-bold tracking-display text-accent">
                {t('aboutPage.headline')}
              </h1>

              <Watermark
                direction="up"
                duration={700}
                distance={24}
                className="mt-10 lg:hidden"
               still>
                <Photo t={t} />
              </Watermark>

              <div className="mt-10 flex flex-col gap-10 lg:mt-12">
                <div>
                  <div className="mb-3 font-oswald text-label tracking-label text-muted">
                    {t('aboutPage.workLabel')}
                  </div>
                  <p className="m-0 max-w-[40rem] text-lead leading-[1.8] text-fg/85">{t('aboutPage.workBody')}</p>
                </div>
                <div>
                  <div className="mb-3 font-oswald text-label tracking-label text-muted">
                    {t('aboutPage.lifeLabel')}
                  </div>
                  <p className="m-0 max-w-[40rem] text-lead leading-[1.8] text-fg/85">{t('aboutPage.lifeBody')}</p>
                </div>
              </div>
            </div>

            <Watermark direction="left" duration={800} delay={150} distance={32} className="hidden lg:order-first lg:block" still>
              <div className="sticky top-24">
                <Photo t={t} />
              </div>
            </Watermark>
          </div>
        </div>
      </section>

      {/* FORMAÇÃO ACADÊMICA */}
      <section
        id="formacao"
        className="relative overflow-hidden px-6 pt-12 pb-14 sm:px-10 lg:pt-[3.75rem] lg:pr-[5.625rem] lg:pb-[4.375rem] lg:pl-[7.5rem]"
      >
        <div className="mx-auto w-full max-w-[73.75rem]">
          <h2 className="mb-8 font-oswald text-display-section font-bold tracking-display text-accent lg:mb-11">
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
               still>
                <div className="absolute top-[0.375rem] -left-[2.625rem] size-3 rounded-full bg-accent shadow-[0_0_0_4px_var(--bg)]" />
                <div className="mb-[0.3125rem] font-oswald text-label font-medium tracking-label text-muted">
                  {e.period}
                </div>
                <div className="font-sans text-title font-semibold text-fg">{e.degree}</div>
                <div className="mt-[0.125rem] mb-2 text-body font-medium text-muted">
                  {e.institution}
                </div>
                <p className="m-0 text-body leading-[1.7] text-muted">{e.desc}</p>
                {e.highlights && (
                  <ul className="mt-3 flex list-none flex-col gap-2 p-0">
                    {e.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-[0.625rem] text-body leading-[1.6] text-muted">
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
          <h2 className="mb-8 font-oswald text-display-section font-bold tracking-display text-accent lg:mb-11">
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
                className="rounded-lg border border-line bg-card px-7 py-[2.125rem] transition-all duration-200 hover:-translate-y-1 hover:border-accent"
              >
                <div className="mb-2 font-oswald text-label tracking-label text-muted">{v.tag}</div>
                <h3 className="mb-3 font-sans text-title font-semibold text-fg">{v.title}</h3>
                <p className="m-0 text-body leading-[1.75] text-muted">{v.body}</p>
              </div>
            ))}
          </div>
          <Link
            to="/"
            className="mt-11 inline-flex items-center gap-[0.5625rem] font-oswald text-label tracking-label text-accent-ink"
          >
            {t('common.backHome')}
          </Link>
        </div>
      </section>
      )}
    </main>
  )
}

/** Foto da página Sobre (ou o quadro com as iniciais, se ainda não houver foto). */
function Photo({ t }: { t: (k: string) => string }) {
  return aboutPhoto ? (
    <img
      src={`${import.meta.env.BASE_URL}${aboutPhoto}`}
      alt={t('aboutPage.photoAlt')}
      className="block aspect-[4/5] w-full rounded-lg object-cover"
    />
  ) : (
    <div
      aria-hidden="true"
      className="flex aspect-[4/5] w-full items-center justify-center rounded-lg border border-line bg-card"
    >
      <span className="font-oswald text-display-page font-bold tracking-label text-soft">HG</span>
    </div>
  )
}
