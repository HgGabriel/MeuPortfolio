import { featuredProjects, projectImage } from '../../../data'
import { useLang } from '../../../i18n'
import ProjectPageShell from '../ProjectPageShell'
import Watermark from '../../../components/Watermark'
import VideoPlayer from '../../../components/VideoPlayer'

const meta = featuredProjects.find((p) => p.slug === 'discord-ai-bot')!
/** Início de cada trecho do vídeo, em segundos (mesmo roteiro do script que monta o vídeo). */
const CHAPTER_TIMES = [0, 4, 7.4, 11.4, 15.4]

const copy = {
  pt: {
    titleTop: 'Bot de IA',
    titleBottom: 'para Discord',
    tagline: meta.tagline,
    problem: {
      label: 'DE ONDE VEIO',
      body: 'Começou como uma brincadeira: um bot com personalidade própria para um servidor do Discord entre amigos. Depois ganhou uma versão aberta e neutra, que qualquer servidor pode usar só trocando as variáveis de ambiente.',
    },
    coverNote: 'Chat simulado com usuários fictícios. As respostas da IA são exemplos.',
    solution: {
      label: 'O QUE ELE FAZ',
      body: 'Quando é mencionado, responde com o Google Gemini seguindo um prompt de personalidade configurável, e manda junto as imagens anexadas para o modelo comentar. Também busca GIFs no Tenor, entra e sai de canais de voz e responde a saudações conforme o horário.',
    },
    decision: {
      label: 'DECISÃO TÉCNICA',
      quote: '“Cada comando é um arquivo. O bot encontra e registra sozinho tudo o que está na pasta de comandos, sem mexer no resto do código.”',
    },
    cards: [
      { title: 'Stack', body: 'TypeScript e Node.js com discord.js, Google Gemini para a IA e a API do Tenor para os GIFs.' },
      { title: 'Desafio', body: 'Continuar respondendo quando a IA ou o Tenor falham: o bot cai para respostas prontas em vez de ficar calado.' },
      { title: 'Testes', body: '36 testes com Vitest, unitários e de integração, com o Gemini e o Tenor simulados.' },
    ],
    inUse: 'Em uso',
    video: {
      label: 'Chat simulado: saudação, pergunta para a IA, leitura de imagem, busca de GIF e entrada no canal de voz',
      caption: 'Simulação montada com os comandos e as respostas da versão aberta do bot.',
    },
    chapters: ['Saudação', 'Pergunta', 'Imagem', 'GIF', 'Voz'],
  },
  en: {
    titleTop: 'AI bot',
    titleBottom: 'for Discord',
    tagline: meta.en?.tagline ?? meta.tagline,
    problem: {
      label: 'WHERE IT CAME FROM',
      body: 'It started as a joke: a bot with its own personality for a Discord server among friends. Later it got an open, neutral version that any server can use just by changing the environment variables.',
    },
    coverNote: 'Simulated chat with made-up users. The AI replies are examples.',
    solution: {
      label: 'WHAT IT DOES',
      body: 'When mentioned, it replies with Google Gemini following a configurable personality prompt, and sends any attached images to the model so it can comment on them. It also searches GIFs on Tenor, joins and leaves voice channels and answers greetings based on the time of day.',
    },
    decision: {
      label: 'TECHNICAL DECISION',
      quote: '“Each command is a file. The bot finds and registers everything in the commands folder on its own, without touching the rest of the code.”',
    },
    cards: [
      { title: 'Stack', body: 'TypeScript and Node.js with discord.js, Google Gemini for the AI and the Tenor API for GIFs.' },
      { title: 'Challenge', body: 'Keep replying when the AI or Tenor fail: the bot falls back to ready-made replies instead of going silent.' },
      { title: 'Tests', body: '36 tests with Vitest, unit and integration, with Gemini and Tenor mocked.' },
    ],
    inUse: 'In use',
    video: {
      label: 'Simulated chat: a greeting, a question for the AI, reading an image, a GIF search and joining a voice channel',
      caption: "A simulation built from the commands and replies of the bot's open version.",
    },
    chapters: ['Greeting', 'Question', 'Image', 'GIF', 'Voice'],
  },
}

/** Assinatura: tipografia oversized e blocos assimétricos alternados. */
export default function DiscordBot() {
  const c = copy[useLang()]
  const base = `${import.meta.env.BASE_URL}projects/discord-bot/`

  return (
    <ProjectPageShell meta={meta}>
      {/* Hero tipográfico */}
      <Watermark direction="up" duration={700} distance={28}>
        <h1 className="mb-6 font-poppins text-[3.25rem] leading-[0.95] font-extrabold tracking-[-0.1875rem] text-fg sm:text-[5rem] lg:text-[6.5rem]">
          {c.titleTop}
          <br />
          <span className="text-(--accent-project)">{c.titleBottom}</span>
        </h1>
        <p className="mb-16 max-w-[30rem] text-[1.0625rem] leading-[1.8] text-muted">{c.tagline}</p>
      </Watermark>

      {/* Blocos assimétricos */}
      <div className="flex flex-col gap-14">
        <Watermark direction="left" duration={650} distance={28}>
          <div className="max-w-[38.75rem]">
            <div className="mb-3 font-oswald text-[0.7812rem] tracking-[0.125rem] text-(--accent-project)">{c.problem.label}</div>
            <p className="m-0 text-[1.0625rem] leading-[1.85] text-fg">{c.problem.body}</p>
          </div>
        </Watermark>

        <Watermark direction="right" duration={650} distance={28} className="lg:ml-auto lg:w-[70%]">
          <figure className="m-0">
            <div className="aspect-[16/9] overflow-hidden rounded-[0.875rem] border border-line bg-(--accent-project-soft)">
              <img src={projectImage(meta.slug)} alt={meta.shot} className="size-full object-cover" />
            </div>
            <figcaption className="mt-3 text-[0.8125rem] text-muted">{c.coverNote}</figcaption>
          </figure>
        </Watermark>

        <Watermark direction="left" duration={650} distance={28} className="lg:w-[70%]">
          <div className="rounded-[1.25rem] border border-line bg-card p-8 sm:p-10">
            <div className="mb-3 font-oswald text-[0.7812rem] tracking-[0.125rem] text-(--accent-project)">{c.solution.label}</div>
            <p className="m-0 text-[1rem] leading-[1.85] text-muted">{c.solution.body}</p>
          </div>
        </Watermark>

        <Watermark direction="right" duration={650} distance={28} className="lg:ml-auto lg:w-[62%]">
          <div className="border-l-4 border-(--accent-project) pl-6 sm:pl-8">
            <div className="mb-3 font-oswald text-[0.7812rem] tracking-[0.125rem] text-muted">{c.decision.label}</div>
            <p className="m-0 font-poppins text-[1.25rem] leading-[1.6] font-medium text-fg sm:text-[1.5rem]">
              {c.decision.quote}
            </p>
          </div>
        </Watermark>

        <Watermark direction="up" duration={650} distance={24}>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {c.cards.map((card) => (
              <div key={card.title} className="rounded-[1rem] border border-line bg-card p-6">
                <div className="mb-2 font-oswald text-[0.75rem] tracking-[0.125rem] text-(--accent-project) uppercase">
                  {card.title}
                </div>
                <p className="m-0 text-[0.9062rem] leading-[1.7] text-muted">{card.body}</p>
              </div>
            ))}
          </div>
        </Watermark>
      </div>

      {/* Em uso: chat simulado */}
      <div className="mt-16 border-t border-line pt-12">
        <div className="mb-6 font-oswald text-[0.8125rem] tracking-[0.125rem] text-(--accent-project) uppercase">{c.inUse}</div>
        <Watermark direction="up" duration={650} distance={24}>
          <figure className="m-0">
            <VideoPlayer
              src={`${base}bot-uso.mp4`}
              poster={`${base}bot-uso-poster.webp`}
              label={c.video.label}
              ratio="1366 / 768"
              chapters={CHAPTER_TIMES.map((at, i) => ({ at, label: c.chapters[i] }))}
            />
            <figcaption className="mt-3 text-[0.8125rem] text-muted">{c.video.caption}</figcaption>
          </figure>
        </Watermark>
      </div>
    </ProjectPageShell>
  )
}
