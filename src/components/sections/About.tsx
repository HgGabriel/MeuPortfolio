import { Link } from 'react-router-dom'
import Watermark from '../Watermark'

export default function About() {
  return (
    <section
      data-sec="4"
      className="relative flex min-h-dvh items-center overflow-hidden px-6 pt-28 pb-16 sm:px-10 lg:pt-[100px] lg:pr-[90px] lg:pb-20 lg:pl-[120px]"
    >
      <div className="relative z-2 mx-auto w-full max-w-[1240px]">
        <div className="relative mb-9 lg:mb-[46px]">
          <Watermark className="pointer-events-none absolute top-1/2 right-0 z-0 -translate-y-1/2 font-poppins text-[64px] font-extrabold tracking-[-4px] text-wm select-none sm:text-[110px] lg:text-[150px]">
            ABOUT
          </Watermark>
          <Watermark direction="up" duration={600} distance={20} className="relative z-2 flex items-baseline gap-4">
            <span className="font-poppins text-4xl leading-none font-extrabold tracking-[-2px] text-soft sm:text-5xl lg:text-6xl">
              04
            </span>
            <h2 className="m-0 font-oswald text-[30px] font-bold text-accent sm:text-[36px] lg:text-[42px]">Sobre</h2>
          </Watermark>
        </div>
        <div className="max-w-[760px]">
          <Watermark direction="left" duration={700} delay={100} distance={28}>
            <p className="mb-5 text-[17px] leading-[1.8] text-fg">
              Cresci mexendo em computador, e foi isso que me puxou pra tecnologia. Fora do código, curto cinema e tô sempre com música tocando.
            </p>
            <p className="m-0 text-base leading-[1.8] text-muted">
              Hoje trabalho como desenvolvedor numa empresa de dados, com front, back e deploy, e sigo aprendendo todo dia.
            </p>
            <Link
              to="/sobre"
              className="mt-7 inline-flex items-center gap-[10px] font-oswald text-sm font-semibold tracking-[1px] text-accent"
            >
              <span className="h-[2px] w-[26px] bg-accent" />
              MAIS SOBRE MIM →
            </Link>
          </Watermark>
        </div>
      </div>
    </section>
  )
}
