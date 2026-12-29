import { useTranslation } from 'react-i18next'
import { ArrowRight } from "lucide-react";
import Watermark from "../Watermark";
import RetypeText from "../RetypeText";
import { cvUrl } from "../../data";

interface HomeProps {
  onGoConnect: () => void;
  onGoProjects: () => void;
}

export default function Home({ onGoConnect, onGoProjects }: HomeProps) {
  const { t } = useTranslation()
  return (
    <section
      data-sec="0"
      className="relative flex min-h-dvh items-center overflow-hidden px-6 pt-28 pb-16 sm:px-10 lg:pt-24 lg:pr-[5.625rem] lg:pb-[3.75rem] lg:pl-[7.5rem]"
    >
      <div className="relative z-2 mx-auto grid w-full max-w-[77.5rem] grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-8">
        <div className="hero-words">
        <Watermark direction="up" duration={800} distance={24}>
          <p className="m-0 font-oswald text-body tracking-label text-muted sm:text-lead">
            {t('home.location')} · {t('home.role')}
          </p>
          <h1 className="mt-3 mb-0 font-oswald text-display-hero font-bold tracking-display text-accent">
            Hiago Gabriel
          </h1>
          <p className="mt-6 mb-0 max-w-[40rem] text-title leading-[1.45] font-medium text-fg">
            <RetypeText text={t('home.pitch')} />
          </p>
          
        </Watermark>


        <Watermark direction="up" duration={800} delay={150} distance={24}>
          <div className="mt-9 flex flex-wrap items-center gap-[0.875rem]">
            <button
              onClick={onGoConnect}
              className="btn btn-primary"
            >
              {t('home.contact')}
            </button>
            {cvUrl ? (
              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                {t('home.resume')}
              </a>
            ) : (
              <span
                aria-disabled="true"
                title={t('common.comingSoon')}
                className="btn btn-secondary"
              >
                {t('home.resume')} · {t('common.comingSoon')}
              </span>
            )}
            <button
              onClick={onGoProjects}
              className="btn-text"
            >
              {t('home.seeProjects')}
              <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </Watermark>
        </div>

        <Watermark direction="fade" duration={1000} delay={300} className="justify-self-center lg:justify-self-end">
          <div className="relative w-52 overflow-hidden rounded-lg border border-line bg-card shadow-float sm:w-60 lg:w-[14rem] xl:w-[22rem]">
            {/* a bola de discoteca sai do topo da moldura, como se viesse do teto */}
            <picture className="relative block w-full">
              <source srcSet={`${import.meta.env.BASE_URL}mascot/cat-still.webp`} media="(prefers-reduced-motion: reduce)" />
              <img
                src={`${import.meta.env.BASE_URL}mascot/cat-dance.webp`}
                alt={t('home.mascotAlt')}
                width={400}
                height={400}
                className="block h-auto w-full select-none"
                draggable={false}
              />
            </picture>
          </div>
        </Watermark>
      </div>
    </section>
  );
}
