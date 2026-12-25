import { featuredProjects, projectImage } from '../../../data'
import { useLang } from '../../../i18n'
import ProjectPageShell from '../ProjectPageShell'
import Watermark from '../../../components/Watermark'
import VideoPlayer from '../../../components/VideoPlayer'

const meta = featuredProjects.find((p) => p.slug === 'appfatec')!
/** Início de cada trecho do vídeo, em segundos (mesmo roteiro do script que monta o vídeo). */
const CHAPTER_TIMES = [0, 3.6, 7.2, 11.0]

const copy = {
  pt: {
    tagline: meta.tagline,
    mockNote: 'Capturas do app com dados de teste.',
    inUse: 'Em uso',
    video: {
      label: 'Navegação pelo app: Início, Notas, Presença e uma pergunta para a IA Fatec',
      caption: 'Simulação de uso montada com as telas reais do app, com dados de teste.',
    },
    chapters: ['Início', 'Notas', 'Presença', 'IA Fatec'],
    phone: {
      label: 'Desbloqueio com biometria no celular, abrindo a tela de Notas',
      caption: 'Desbloqueio com biometria no celular.',
      title: 'Feito para o celular',
      body: 'O mesmo app roda no navegador e no celular, mas foi no celular que ele ganhou recursos próprios.',
      points: [
        { label: 'Biometria', text: 'o app abre com a biometria do aparelho.' },
        { label: 'Sem internet', text: 'o cache do TanStack Query deixa os dados disponíveis mesmo offline.' },
        { label: 'Notificações push', text: 'os avisos chegam direto no aparelho.' },
      ],
    },
    sections: [
      {
        title: 'Contexto',
        body: 'O SIGA, sistema acadêmico usado pelos alunos da Fatec, não foi pensado para o celular. Consultas simples, como ver uma nota ou contar as faltas de uma matéria, levam vários cliques numa interface lenta.',
      },
      {
        title: 'Solução',
        body: 'Um app em React Native com Expo, que também roda no navegador. A tela Início junta os destaques da faculdade, a situação acadêmica e os próximos eventos. Depois vêm Notas, Presença com gestão de faltas, Disciplinas, Mensagens e a IA Fatec, um assistente com Gemini que responde usando os dados do aluno.',
      },
      {
        title: 'Decisões técnicas',
        body: 'API REST em Node.js e Express com MongoDB, login por CPF e senha com JWT e bcrypt, e fotos de perfil no Cloudflare R2. No app, o cache do TanStack Query deixa os dados disponíveis sem internet, e dá pra desbloquear com biometria.',
      },
      {
        title: 'O que mais entrou',
        body: 'Notificações push, mensagens, plano de estudo, modo escuro e recursos de acessibilidade: alto contraste, ajuste do tamanho do texto e VLibras. A API tem testes de integração para os principais fluxos.',
      },
    ],
  },
  en: {
    tagline: meta.en?.tagline ?? meta.tagline,
    mockNote: 'App screenshots with test data.',
    inUse: 'In use',
    video: {
      label: 'Walkthrough of the app: Home, Grades, Attendance and a question for IA Fatec',
      caption: "A simulated walkthrough built from the app's real screens, with test data.",
    },
    chapters: ['Home', 'Grades', 'Attendance', 'IA Fatec'],
    phone: {
      label: 'Unlocking with biometrics on a phone, opening the Grades screen',
      caption: 'Unlocking with biometrics on a phone.',
      title: 'Built for the phone',
      body: 'The same app runs in the browser and on the phone, but the phone is where it got features of its own.',
      points: [
        { label: 'Biometrics', text: 'the app unlocks with the device biometrics.' },
        { label: 'Offline', text: 'the TanStack Query cache keeps the data available offline.' },
        { label: 'Push notifications', text: 'notices arrive straight on the device.' },
      ],
    },
    sections: [
      {
        title: 'Context',
        body: "SIGA, the academic system Fatec students use, wasn't designed for phones. Simple lookups, like checking a grade or counting absences in a subject, take several clicks in a slow interface.",
      },
      {
        title: 'Solution',
        body: "A React Native app with Expo that also runs in the browser. The Home screen brings together school highlights, the student's academic status and upcoming events. Then come Grades, Attendance with absence tracking, Subjects, Messages and IA Fatec, a Gemini assistant that answers using the student's own data.",
      },
      {
        title: 'Technical decisions',
        body: 'A REST API in Node.js and Express with MongoDB, login with CPF and password using JWT and bcrypt, and profile photos on Cloudflare R2. In the app, the TanStack Query cache keeps data available offline, and users can unlock it with biometrics.',
      },
      {
        title: 'What else went in',
        body: 'Push notifications, messages, a study plan, dark mode and accessibility features: high contrast, adjustable text size and VLibras. The API has integration tests for the main flows.',
      },
    ],
  },
}

/** Assinatura: editorial — número gigante no hero e seções numeradas em duas colunas. */
export default function AppFatec() {
  const c = copy[useLang()]
  const base = import.meta.env.BASE_URL

  return (
    <ProjectPageShell meta={meta}>
      {/* Hero editorial */}
      <div className="relative mb-16">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-10 right-0 select-none font-poppins text-[7.5rem] leading-none font-extrabold tracking-[-0.5rem] text-(--accent-project-soft) sm:text-[11.25rem] lg:text-[15rem]"
        >
          01
        </div>
        <Watermark direction="up" duration={650} distance={24} className="relative">
          <h1 className="mb-5 max-w-[43.75rem] font-poppins text-[2.5rem] leading-[1.02] font-extrabold tracking-[-0.125rem] text-fg sm:text-[3.5rem] lg:text-[4.25rem]">
            {meta.name}
          </h1>
          <p className="max-w-[32.5rem] text-[1.125rem] leading-[1.75] text-muted">{c.tagline}</p>
        </Watermark>
      </div>

      <Watermark direction="up" duration={650} delay={120} distance={24}>
        <figure className="m-0 mb-16">
          <div className="aspect-[16/9] overflow-hidden rounded-[0.875rem] border border-line bg-(--accent-project-soft)">
            <img src={projectImage(meta.slug)} alt={meta.shot} className="size-full object-cover" />
          </div>
          <figcaption className="mt-3 text-[0.8125rem] text-muted">{c.mockNote}</figcaption>
        </figure>
      </Watermark>

      {/* Seções numeradas em duas colunas */}
      <div className="flex flex-col">
        {c.sections.map((s, i) => {
          const num = String(i + 1).padStart(2, '0')
          return (
            <Watermark key={num} direction="up" duration={600} delay={i * 60} distance={20}>
              <div className="grid grid-cols-1 gap-4 border-t border-line py-10 lg:grid-cols-[220px_1fr] lg:gap-12">
                <div className="flex items-baseline gap-4">
                  <span className="font-poppins text-[1.75rem] leading-none font-extrabold tracking-[-0.0625rem] text-(--accent-project)">
                    {num}
                  </span>
                  <h2 className="m-0 font-oswald text-[1.25rem] font-semibold tracking-[0.0312rem] text-fg">{s.title}</h2>
                </div>
                <p className="m-0 max-w-[40rem] text-[1rem] leading-[1.85] text-muted">{s.body}</p>
              </div>
            </Watermark>
          )
        })}
      </div>

      {/* Em uso: o vídeo do navegador e, separado dele, o do celular com um texto ao lado.
          Larguras escolhidas para os dois vídeos terem a mesma altura (~32rem). */}
      <div className="mt-6 border-t border-line pt-12">
        <div className="mb-6 font-oswald text-[0.8125rem] tracking-[0.125rem] text-(--accent-project) uppercase">{c.inUse}</div>
        <Watermark direction="up" duration={650} distance={24}>
          <figure className="m-0 mx-auto w-full max-w-[57rem]">
            <VideoPlayer
              src={`${base}projects/appfatec/appfatec-uso.mp4`}
              poster={`${base}projects/appfatec/appfatec-uso-poster.webp`}
              label={c.video.label}
              ratio="1366 / 768"
              chapters={CHAPTER_TIMES.map((at, i) => ({ at, label: c.chapters[i] }))}
            />
            <figcaption className="mt-3 text-[0.8125rem] text-muted">{c.video.caption}</figcaption>
          </figure>
        </Watermark>
        <div className="mx-auto mt-16 grid w-full max-w-[57rem] grid-cols-1 items-center gap-10 md:grid-cols-[16.25rem_1fr] md:gap-14">
          <Watermark direction="up" duration={650} distance={24}>
            <figure className="m-0 mx-auto w-full max-w-[16.25rem]">
              <VideoPlayer
                src={`${base}projects/appfatec/appfatec-celular.mp4`}
                poster={`${base}projects/appfatec/appfatec-celular-poster.webp`}
                label={c.phone.label}
                ratio="600 / 1178"
                phone
              />
              <figcaption className="mt-3 text-center text-[0.8125rem] text-muted">{c.phone.caption}</figcaption>
            </figure>
          </Watermark>
          <Watermark direction="up" duration={650} delay={100} distance={24}>
            <div>
              <h2 className="mb-4 font-poppins text-[1.75rem] font-semibold tracking-[-0.03125rem] text-fg">{c.phone.title}</h2>
              <p className="mb-6 text-[1rem] leading-[1.8] text-muted">{c.phone.body}</p>
              <ul className="m-0 flex list-none flex-col gap-4 p-0">
                {c.phone.points.map((pt) => (
                  <li key={pt.label} className="border-l-2 border-(--accent-project) pl-4 text-[0.9375rem] leading-[1.7] text-muted">
                    <strong className="font-semibold text-fg">{pt.label}:</strong> {pt.text}
                  </li>
                ))}
              </ul>
            </div>
          </Watermark>
        </div>
      </div>
    </ProjectPageShell>
  )
}
