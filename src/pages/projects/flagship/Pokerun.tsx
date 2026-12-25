import { featuredProjects, projectImage } from '../../../data'
import { useLang } from '../../../i18n'
import ProjectPageShell from '../ProjectPageShell'
import Watermark from '../../../components/Watermark'

const meta = featuredProjects.find((p) => p.slug === 'pokerun')!

/**
 * Capturas reais do app no celular (public/projects/pokerun/), sem a barra de status e com
 * nomes genéricos no lugar dos nomes reais do grupo.
 */
const SCREENS: { file: string; pt: string; en: string }[] = [
  { file: 'pokerun-hoje.webp', pt: 'Hoje: dias para a prova e as sessões da semana', en: 'Today: days to the race and this week\'s sessions' },
  { file: 'pokerun-grupo.webp', pt: 'Grupo: ranking de XP e desafio coletivo', en: 'Group: XP ranking and team challenge' },
  { file: 'pokerun-progresso.webp', pt: 'Progresso: quilômetros da temporada e recordes', en: 'Progress: season kilometers and records' },
  { file: 'pokerun-pokedex.webp', pt: 'Pokédex: espécies liberadas por tier', en: 'Pokédex: species unlocked by tier' },
  { file: 'pokerun-especie.webp', pt: 'Ficha da espécie, com a corrida em que foi colada', en: 'Species card, with the run that unlocked it' },
]

const copy = {
  pt: {
    tagline: meta.tagline,
    coverNote: 'Capturas reais do app, com nomes trocados por nomes genéricos.',
    inUse: 'Em uso',
    tests: { value: '92', label: 'arquivos de teste', detail: '865 testes automatizados cobrindo as regras do jogo: XP, plano de treino, ranking e regressão.' },
    stats: [
      { value: '47 mil', label: 'linhas de Kotlin' },
      { value: '25', label: 'módulos de regras' },
    ],
    sections: [
      {
        title: 'Contexto',
        body: 'Um grupo de amigos ia correr a São Silvestre e precisava de um plano de treino que todo mundo seguisse até o dia da prova, com um motivo para não largar no meio.',
      },
      {
        title: 'Solução',
        body: 'Um app Android em que cada pessoa segue um plano gerado até a data da prova. Cada corrida registrada vale XP, e o XP faz o parceiro avançar numa escada de espécies da temporada. O grupo tem ranking semanal e um desafio coletivo que libera insígnias de ginásio.',
      },
      {
        title: 'Regras do jogo',
        body: 'A aderência conta sessões, não quilômetros: metade do grupo corre com relógio sem GPS, e medir distância puniria o aparelho em vez da disciplina. Quem passa 14 dias sem correr vê o parceiro virar silhueta, e o XP da temporada cai com a inatividade.',
      },
      {
        title: 'Decisões técnicas',
        body: 'Kotlin e Jetpack Compose, com as regras numa camada de domínio em Kotlin puro e testadas à parte. Firebase Auth com login do Google e Firestore no plano gratuito, sem Cloud Functions: as regras de segurança do Firestore fazem o papel do servidor. As corridas só recebem acréscimos, corrigir uma grava um registro novo, e o progresso é recalculado a partir delas.',
      },
    ],
  },
  en: {
    tagline: meta.en?.tagline ?? meta.tagline,
    coverNote: 'Real screenshots of the app, with names swapped for generic ones.',
    inUse: 'In use',
    tests: { value: '92', label: 'test files', detail: '865 automated tests covering the game rules: XP, the training plan, ranking and regression.' },
    stats: [
      { value: '47k', label: 'lines of Kotlin' },
      { value: '25', label: 'rule modules' },
    ],
    sections: [
      {
        title: 'Context',
        body: 'A group of friends was going to run the São Silvestre race and needed a training plan everyone would follow until race day, with a reason not to quit halfway.',
      },
      {
        title: 'Solution',
        body: 'An Android app where each person follows a plan generated up to race day. Every run logged earns XP, and XP moves your partner up a ladder of species for the season. The group gets a weekly ranking and a team challenge that unlocks gym badges.',
      },
      {
        title: 'Game rules',
        body: 'Adherence counts sessions, not kilometers: half the group runs with watches without GPS, and measuring distance would punish the device instead of the discipline. After 14 days without a run, your partner fades to a silhouette, and season XP drops with inactivity.',
      },
      {
        title: 'Technical decisions',
        body: 'Kotlin and Jetpack Compose, with the rules in a pure Kotlin domain layer that is tested on its own. Firebase Auth with Google sign-in and Firestore on the free plan, with no Cloud Functions: Firestore security rules do the server\'s job. Runs are append-only, so fixing one writes a new record, and progress is recalculated from them.',
      },
    ],
  },
}

/** Assinatura: app de celular — números do projeto no topo e as telas lado a lado. */
export default function Pokerun() {
  const c = copy[useLang()]
  const lang = useLang()
  const base = import.meta.env.BASE_URL

  return (
    <ProjectPageShell meta={meta}>
      <div className="relative mb-12">
        <Watermark direction="up" duration={650} distance={24} className="relative">
          <h1 className="mb-5 max-w-[43.75rem] font-poppins text-[2.5rem] leading-[1.02] font-extrabold tracking-[-0.125rem] text-fg sm:text-[3.5rem] lg:text-[4.25rem]">
            {meta.name}
          </h1>
          <p className="max-w-[36rem] text-[1.125rem] leading-[1.75] text-muted">{c.tagline}</p>
        </Watermark>
      </div>

      <Watermark direction="up" duration={650} delay={80} distance={24}>
        <div className="mb-14 grid grid-cols-1 gap-4 sm:grid-cols-[1.6fr_1fr_1fr]">
          {/* Destaque: os testes das regras do jogo */}
          <div className="rounded-[0.875rem] border border-(--accent-project) bg-(--accent-project-soft) p-6">
            <div className="flex items-baseline gap-3">
              <span className="font-poppins text-[3rem] leading-none font-extrabold text-(--accent-project) sm:text-[3.75rem]">{c.tests.value}</span>
              <span className="font-oswald text-[0.9375rem] tracking-[0.0625rem] text-fg uppercase">{c.tests.label}</span>
            </div>
            <p className="m-0 mt-3 text-[0.9375rem] leading-[1.7] text-muted">{c.tests.detail}</p>
          </div>
          {c.stats.map((st) => (
            <div key={st.label} className="flex flex-col justify-center rounded-[0.875rem] border border-line p-6">
              <div className="font-poppins text-[1.75rem] leading-none font-extrabold text-fg sm:text-[2.25rem]">{st.value}</div>
              <div className="mt-2 font-oswald text-[0.8125rem] tracking-[0.0625rem] text-muted uppercase">{st.label}</div>
            </div>
          ))}
        </div>
      </Watermark>

      <Watermark direction="up" duration={650} delay={120} distance={24}>
        <figure className="m-0 mb-16">
          <div className="aspect-[16/9] overflow-hidden rounded-[0.875rem] border border-line bg-(--accent-project-soft)">
            <img src={projectImage(meta.slug)} alt={meta.shot} className="size-full object-cover" />
          </div>
          <figcaption className="mt-3 text-[0.8125rem] text-muted">{c.coverNote}</figcaption>
        </figure>
      </Watermark>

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

      {SCREENS.length > 0 && (
        <div className="mt-6 border-t border-line pt-12">
          <div className="mb-6 font-oswald text-[0.8125rem] tracking-[0.125rem] text-(--accent-project) uppercase">{c.inUse}</div>
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
            {SCREENS.map((sc, i) => (
              <Watermark key={sc.file} direction="up" duration={600} delay={i * 60} distance={20}>
                <figure className="m-0">
                  <div className="overflow-hidden rounded-[1.75rem] border-4 border-[#1b1b20] bg-black shadow-lg">
                    <img
                      src={`${base}projects/pokerun/${sc.file}`}
                      alt={lang === 'en' ? sc.en : sc.pt}
                      loading="lazy"
                      className="block w-full"
                    />
                  </div>
                  <figcaption className="mt-3 text-center text-[0.8125rem] text-muted">{lang === 'en' ? sc.en : sc.pt}</figcaption>
                </figure>
              </Watermark>
            ))}
          </div>
        </div>
      )}
    </ProjectPageShell>
  )
}
