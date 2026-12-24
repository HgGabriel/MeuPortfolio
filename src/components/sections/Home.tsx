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
      className="relative flex min-h-dvh items-center overflow-hidden px-6 pt-28 pb-16 sm:px-10 lg:pt-24 lg:pr-[90px] lg:pb-[60px] lg:pl-[120px]"
    >
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-10">
        <Watermark
          direction="left"
          duration={800}
          distance={32}
          className="relative z-2"
        >
          <div className="mb-4 flex items-center gap-2 font-oswald text-[15px] tracking-[0.5px] text-muted">
            <MapPin size={16} strokeWidth={1.7} />
            {t('home.location')}
          </div>
          <h1 className="m-0 font-poppins text-[44px] leading-none font-extrabold tracking-[-1.5px] text-accent sm:text-[56px] lg:text-[66px]">
            Hiago
            <br />
            Gabriel
          </h1>
          <h2 className="mt-[14px] mb-0 font-oswald text-[22px] font-semibold tracking-[0.5px] text-fg sm:text-[24px] lg:text-[27px]">
            {t('home.role')}
          </h2>
          <div className="mt-[18px] mb-[26px] h-1 w-14 rounded-[2px] bg-accent" />
          <p className="mb-[30px] max-w-[460px] text-[15.5px] leading-[1.75] text-muted">
            {t('home.intro')}
          </p>
          <div className="flex flex-wrap gap-[14px]">
            <button
              onClick={onGoConnect}
              className="cursor-pointer rounded-[40px] border-none bg-accent px-[34px] py-[15px] font-oswald text-sm font-semibold tracking-[1px] text-white transition-all duration-[180ms] hover:-translate-y-[2px] hover:shadow-[0_12px_26px_rgba(229,50,42,0.35)]"
            >
              {t('home.contact')}
            </button>
            {cvUrl ? (
              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[40px] border-[1.5px] border-accent bg-transparent px-[34px] py-[15px] font-oswald text-sm font-semibold tracking-[1px] text-accent transition-colors duration-[180ms] hover:bg-accent hover:text-white"
              >
                {t('home.resume')}
              </a>
            ) : (
              <span
                aria-disabled="true"
                title={t('common.comingSoon')}
                className="cursor-default rounded-[40px] border-[1.5px] border-accent/40 px-[34px] py-[15px] font-oswald text-sm font-semibold tracking-[1px] text-accent/50"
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
