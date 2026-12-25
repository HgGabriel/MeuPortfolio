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
            className="mb-10 inline-flex cursor-pointer items-center gap-[0.5625rem] font-oswald text-sm tracking-[0.0625rem] text-muted transition-colors hover:text-accent"
          >
            ← VOLTAR AO INÍCIO
          </div>
          <div className="mb-3 font-oswald text-[0.9375rem] tracking-[0.125rem] text-accent">
            FORA DA TELA
          </div>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:items-center mb-14">
            <div>
              <h1 className="mb-[1.125rem] font-poppins text-[2.125rem] leading-[1.05] font-extrabold tracking-[-0.0938rem] text-fg sm:text-[2.875rem] lg:text-[3.625rem]">
                Um pouco
                <br />
                mais sobre mim
              </h1>
              <p className="max-w-[35rem] text-[1.0625rem] leading-[1.8] text-muted">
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
                Rumo à minha primeira São Silvestre
              </div>
              <div className="mt-1 text-[0.9375rem] text-muted">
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
          <div className="mb-3 font-oswald text-[0.9375rem] tracking-[0.125rem] text-accent">
            PORTFÓLIO
          </div>
          <h2 className="mb-8 font-poppins text-[2.125rem] font-extrabold tracking-[-0.0625rem] text-fg sm:text-[2.75rem] lg:mb-11 lg:text-5xl">
            Detalhes dos projetos
          </h2>
          <div className="flex flex-col gap-[1.875rem]">
            {minorProjects.map((p) => (
              <div
                key={p.name}
                className="grid grid-cols-1 gap-6 rounded-[1.25rem] border border-line bg-card p-5 transition-colors duration-200 hover:border-accent sm:p-7 lg:grid-cols-[.85fr_1.15fr] lg:items-center lg:gap-10"
              >
                <div className="aspect-[16/10] overflow-hidden rounded-xl border border-line">
                  <img src={placeholderImage(p.name)} alt={p.shot} className="size-full object-cover" />
                </div>
                <div>
                  <h3 className="mb-3 font-poppins text-[1.625rem] font-semibold text-fg">
                    {p.name}
                  </h3>
                  <p className="mb-4 text-[0.9688rem] leading-[1.75] text-muted">
                    {p.long}
                  </p>
                  <div className="mb-[1.125rem] flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-[1.25rem] border border-line px-3 py-[0.3125rem] font-oswald text-[0.7812rem] text-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-[1.375rem] font-oswald text-[0.8438rem] tracking-[0.05rem]">
                    <a
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      className="inline-flex items-center gap-[0.4375rem] text-accent"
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
            className="mt-11 inline-flex cursor-pointer items-center gap-[0.5625rem] font-oswald text-sm tracking-[0.0625rem] text-accent"
          >
            ← VOLTAR AO INÍCIO
          </div>
        </div>
      </section>
    </main>
  );
}
