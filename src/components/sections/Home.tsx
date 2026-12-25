import { useTranslation } from 'react-i18next'
import { MapPin } from "lucide-react";
import Watermark from "../Watermark";
import CodeTerminal from "../CodeTerminal";
import { cvUrl } from "../../data";

interface HomeProps {
  onGoConnect: () => void;
}

export default function Home({ onGoConnect }: HomeProps) {
  const { t } = useTranslation()
  return (
    <section
      data-sec="0"
      className="relative flex min-h-dvh items-center overflow-hidden px-6 pt-28 pb-16 sm:px-10 lg:pt-24 lg:pr-[5.625rem] lg:pb-[3.75rem] lg:pl-[7.5rem]"
    >
      <div className="mx-auto grid w-full max-w-[77.5rem] grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-10">
        <Watermark
          direction="left"
          duration={800}
          distance={32}
          className="relative z-2"
        >
          <div className="mb-4 flex items-center gap-2 font-oswald text-[0.9375rem] tracking-[0.0312rem] text-muted">
            <MapPin size={16} strokeWidth={1.7} />
            {t('home.location')}
          </div>
          <h1 className="m-0 font-poppins text-[2.75rem] leading-none font-extrabold tracking-[-0.0938rem] text-accent sm:text-[3.5rem] lg:text-[4.125rem]">
            Hiago
            <br />
            Gabriel
          </h1>
          <h2 className="mt-[0.875rem] mb-0 font-oswald text-[1.375rem] font-semibold tracking-[0.0312rem] text-fg sm:text-[1.5rem] lg:text-[1.6875rem]">
            {t('home.role')}
          </h2>
          <div className="mt-[1.125rem] mb-[1.625rem] h-1 w-14 rounded-[0.125rem] bg-accent" />
          <p className="mb-[1.875rem] max-w-[28.75rem] text-[0.9688rem] leading-[1.75] text-muted">
            {t('home.intro')}
          </p>
          <div className="flex flex-wrap gap-[0.875rem]">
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
          </div>
        </Watermark>

        <Watermark
          direction="right"
          duration={800}
          delay={150}
          distance={32}
          className="relative z-2 w-full"
        >
          <CodeTerminal />
        </Watermark>
      </div>
    </section>
  );
}
