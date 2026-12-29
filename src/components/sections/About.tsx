import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Watermark from '../Watermark'

export default function About() {
  const { t } = useTranslation()
  return (
    <section
      data-sec="3"
      className="screen-section relative overflow-hidden px-6 sm:px-10 lg:pr-[5.625rem] lg:pl-[7.5rem]"
    >
      <div className="relative z-2 mx-auto w-full max-w-[77.5rem]">
        <div className="relative mb-8 lg:mb-12">
          <Watermark className="pointer-events-none absolute top-1/2 right-0 z-0 -translate-y-1/2 hidden font-oswald text-[5.5rem] leading-none font-bold tracking-display text-wm uppercase select-none sm:block lg:text-[7.5rem]">
            {t('about.watermark')}
          </Watermark>
          <Watermark direction="up" duration={600} distance={20} className="relative z-2 flex items-baseline gap-4">
            <h2 className="m-0 font-oswald text-display-section font-bold text-accent">{t('about.title')}</h2>
          </Watermark>
        </div>
        <div className="max-w-[47.5rem]">
          <Watermark direction="left" duration={700} delay={100} distance={28} still>
            <p className="mb-5 text-lead leading-[1.8] text-fg">
              {t('about.p1')}
            </p>
            <p className="m-0 text-lead leading-[1.8] text-muted">
              {t('about.p2')}
            </p>
            <Link
              to="/sobre"
              className="btn-text mt-7"
            >
              {t('about.more')} <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
            </Link>
          </Watermark>
        </div>
      </div>
    </section>
  )
}
