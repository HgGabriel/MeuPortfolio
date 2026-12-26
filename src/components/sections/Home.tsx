import { useTranslation } from 'react-i18next'
import { ArrowRight } from "lucide-react";
import Watermark from "../Watermark";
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
        <div>
        <Watermark direction="up" duration={800} distance={24}>
          <p className="m-0 font-oswald text-[0.9375rem] tracking-[0.0312rem] text-muted sm:text-base">
            {t('home.location')} · {t('home.role')}
          </p>
          <h1 className="mt-3 mb-0 font-poppins text-[2.625rem] leading-[0.95] min-[400px]:text-[3.25rem] font-extrabold tracking-[-0.125rem] text-accent sm:text-[5rem] lg:text-[5rem] xl:text-[6rem] 2xl:text-[7.25rem] lg:tracking-[-0.25rem]">
            Hiago Gabriel
          </h1>
          <p className="mt-6 mb-0 max-w-[40rem] text-[1.25rem] leading-[1.45] font-medium text-fg sm:text-[1.5rem] lg:text-[1.625rem]">
            {t('home.pitch')}
          </p>
          <div className="mt-6 h-1 w-14 rounded-[0.125rem] bg-accent" />
        </Watermark>


        <Watermark direction="up" duration={800} delay={150} distance={24}>
          <div className="mt-9 flex flex-wrap items-center gap-[0.875rem]">
            <button
              onClick={onGoConnect}
              className="cursor-pointer rounded-[2.5rem] border-none bg-accent px-[2.125rem] py-[0.9375rem] font-oswald text-sm font-semibold tracking-[0.0625rem] text-white transition-all duration-[180ms] hover:-translate-y-[0.125rem] hover:shadow-[0_12px_26px_rgba(229,50,42,0.35)]"
            >
              {t('home.contact')}
            </button>
            {cvUrl ? (
              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[2.5rem] border-[1.5px] border-accent bg-transparent px-[2.125rem] py-[0.9375rem] font-oswald text-sm font-semibold tracking-[0.0625rem] text-accent transition-colors duration-[180ms] hover:bg-accent hover:text-white"
              >
                {t('home.resume')}
              </a>
            ) : (
              <span
                aria-disabled="true"
                title={t('common.comingSoon')}
                className="cursor-default rounded-[2.5rem] border-[1.5px] border-accent/40 px-[2.125rem] py-[0.9375rem] font-oswald text-sm font-semibold tracking-[0.0625rem] text-accent/50"
              >
                {t('home.resume')} · {t('common.comingSoon')}
              </span>
            )}
            <button
              onClick={onGoProjects}
              className="group flex cursor-pointer items-center gap-1.5 border-none bg-transparent px-2 py-2 text-sm text-muted transition-colors duration-[180ms] hover:text-fg"
            >
              {t('home.seeProjects')}
              <ArrowRight size={15} strokeWidth={1.8} className="transition-transform duration-[180ms] group-hover:translate-x-0.5" />
            </button>
          </div>
        </Watermark>
        </div>

        <Watermark direction="fade" duration={1000} delay={300} className="justify-self-center lg:justify-self-end">
          <div className="relative w-52 overflow-hidden rounded-[1.25rem] border border-line bg-card shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:w-60 lg:w-[14rem] xl:w-[22rem]">
            {/* a bola de discoteca sai do topo da moldura, como se viesse do teto */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-[radial-gradient(60%_70%_at_50%_100%,rgba(229,50,42,0.30),transparent)]"
            />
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
