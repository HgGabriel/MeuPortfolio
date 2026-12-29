import { hobbies, placeholderImage, minorProjects } from "../data";
import Watermark from "./Watermark";

interface DetailsPageProps {
  onGoHome: () => void;
}

export default function DetailsPage({ onGoHome }: DetailsPageProps) {
  return (
    <main className="pt-16">
      {/* PERSONAL */}
      <section
        id="personal"
        className="relative overflow-hidden px-6 pt-[3.375rem] pb-14 sm:px-10 lg:pt-[4.375rem] lg:pr-[5.625rem] lg:pb-[3.75rem] lg:pl-[7.5rem]"
      >
        <div className="mx-auto w-full max-w-[73.75rem]">
          <div
            onClick={onGoHome}
            className="mb-10 inline-flex cursor-pointer items-center gap-[0.5625rem] font-oswald text-label tracking-label text-muted transition-colors hover:text-accent-ink"
          >
            ← VOLTAR AO INÍCIO
          </div>
          <div className="mb-3 font-oswald text-body tracking-label text-muted">
            FORA DA TELA
          </div>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:items-center mb-14">
            <div>
              <h1 className="mb-[1.125rem] font-oswald text-display-page font-bold tracking-display text-accent">
                Um pouco
                <br />
                mais sobre mim
              </h1>
              <p className="max-w-[35rem] text-lead leading-[1.8] text-muted">
                Fora do expediente, são essas três coisas
                que ocupam meu tempo:
              </p>
            </div>
            <div className="relative flex items-center justify-center">
              <Watermark
                direction="right"
                duration={800}
                delay={150}
                distance={32}
                className="relative z-2 overflow-hidden rounded-4xl sm:h-[0.625rem] lg:w-[25.625rem] lg:h-[21.875rem]"
               still>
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
                className="rounded-lg border border-line bg-card px-7 py-[2.125rem] transition-all duration-200 hover:-translate-y-1 hover:border-accent"
              >
                <div className="mb-[1.375rem] flex size-[3.25rem] items-center justify-center rounded-lg bg-[rgba(229,50,42,0.12)] text-accent">
                  {h.icon}
                </div>
                <div className="mb-2 font-oswald text-label tracking-label text-muted">
                  {h.tag}
                </div>
                <h3 className="mb-3 font-sans text-title font-semibold text-fg">
                  {h.title}
                </h3>
                <p className="m-0 text-body leading-[1.75] text-muted">
                  {h.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start gap-5 rounded-lg border border-line bg-linear-[120deg,rgba(229,50,42,0.14),rgba(229,50,42,0.03)] px-6 py-8 sm:flex-row sm:items-center sm:gap-7 sm:px-10 sm:py-[2.125rem]">
            <div className="font-sans text-display-section leading-none font-extrabold text-accent sm:text-display-page">
              15K
            </div>
            <div>
              <div className="font-sans text-title font-semibold text-fg">
                Rumo à minha primeira São Silvestre
              </div>
              <div className="mt-1 text-body text-muted">
                Treinando um quilômetro de cada vez para os 15 km mais famosos
                do Brasil, em 31 de dezembro.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT DETAILS */}
      <section
        id="proj"
        className="relative overflow-hidden px-6 pt-12 pb-16 sm:px-10 lg:pt-[3.75rem] lg:pr-[5.625rem] lg:pb-[5.625rem] lg:pl-[7.5rem]"
      >
        <div className="mx-auto w-full max-w-[73.75rem]">
          <div className="mb-3 font-oswald text-body tracking-label text-muted">
            PORTFÓLIO
          </div>
          <h2 className="mb-8 font-oswald text-display-section font-bold tracking-display text-accent lg:mb-11">
            Detalhes dos projetos
          </h2>
          <div className="flex flex-col gap-[1.875rem]">
            {minorProjects.map((p) => (
              <div
                key={p.name}
                className="grid grid-cols-1 gap-6 rounded-lg border border-line bg-card p-5 transition-colors duration-200 hover:border-accent sm:p-7 lg:grid-cols-[.85fr_1.15fr] lg:items-center lg:gap-10"
              >
                <div className="aspect-[16/10] overflow-hidden rounded-md border border-line">
                  <img src={placeholderImage(p.name)} alt={p.shot} className="size-full object-cover" />
                </div>
                <div>
                  <h3 className="mb-3 font-sans text-title font-semibold text-fg">
                    {p.name}
                  </h3>
                  <p className="mb-4 text-body leading-[1.75] text-muted">
                    {p.long}
                  </p>
                  <div className="mb-[1.125rem] flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-lg border border-line px-3 py-[0.3125rem] font-oswald text-label text-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-[1.375rem] font-oswald text-label tracking-label">
                    <a
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      className="inline-flex items-center gap-[0.4375rem] text-accent-ink"
                    >
                      VER DEMO →
                    </a>
                    <a
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      className="inline-flex items-center gap-[0.4375rem] text-muted transition-colors hover:text-fg"
                    >
                      CÓDIGO
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div
            onClick={onGoHome}
            className="mt-11 inline-flex cursor-pointer items-center gap-[0.5625rem] font-oswald text-label tracking-label text-accent-ink"
          >
            ← VOLTAR AO INÍCIO
          </div>
        </div>
      </section>
    </main>
  );
}
