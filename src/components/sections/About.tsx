import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import Watermark from '../Watermark'

export default function About() {
  const { t } = useTranslation()
  return (
    <section
      data-sec="4"
      className="relative flex min-h-dvh items-center overflow-hidden px-6 pt-28 pb-16 sm:px-10 lg:pt-[6.25rem] lg:pr-[5.625rem] lg:pb-20 lg:pl-[7.5rem]"
    >
      <div className="relative z-2 mx-auto w-full max-w-[77.5rem]">
        <div className="relative mb-9 lg:mb-[2.875rem]">
          <Watermark className="pointer-events-none absolute top-1/2 right-0 z-0 -translate-y-1/2 font-poppins text-[4rem] font-extrabold tracking-[-0.25rem] text-wm select-none sm:text-[6.875rem] lg:text-[9.375rem]">
            {t('about.watermark')}
          </Watermark>
          <Watermark direction="up" duration={600} distance={20} className="relative z-2 flex items-baseline gap-4">
            <span className="font-poppins text-4xl leading-none font-extrabold tracking-[-0.125rem] text-soft sm:text-5xl lg:text-6xl">
              04
            </span>
            <h2 className="m-0 font-oswald text-[1.875rem] font-bold text-accent sm:text-[2.25rem] lg:text-[2.625rem]">{t('about.title')}</h2>
          </Watermark>
        </div>
        <div className="max-w-[47.5rem]">
          <Watermark direction="left" duration={700} delay={100} distance={28}>
            <p className="mb-5 text-[1.0625rem] leading-[1.8] text-fg">
              {t('about.p1')}
            </p>
            <p className="m-0 text-base leading-[1.8] text-muted">
              {t('about.p2')}
            </p>
            <Link
              to="/sobre"
              className="mt-7 inline-flex items-center gap-[0.625rem] font-oswald text-sm font-semibold tracking-[0.0625rem] text-accent"
            >
              <span className="h-[0.125rem] w-[1.625rem] bg-accent" />
              {t('about.more')}
            </Link>
          </Watermark>
        </div>
      </div>
    </section>
  )
}
