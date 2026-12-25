import { featuredProjects } from '../../../data'
import { useLang } from '../../../i18n'
import ProjectPageShell from '../ProjectPageShell'
import Watermark from '../../../components/Watermark'
import VideoPlayer from '../../../components/VideoPlayer'

const meta = featuredProjects.find((p) => p.slug === 'ancine')!
/** Início de cada trecho do vídeo, em segundos (mesmo roteiro do script que monta o vídeo). */
const CHAPTER_TIMES = [0, 4.2, 7.4, 10.6, 14.4]
const API_REPO = 'https://github.com/HgGabriel/python-ancine-api'
const DASH_REPO = 'https://github.com/HgGabriel/ancine-viz-brasil'

const copy = {
  pt: {
    eyebrow: 'API + PAINEL DE DADOS',
    tagline: meta.tagline,
    stats: [
      { value: '6', label: 'bases públicas da Ancine' },
      { value: '7', label: 'tabelas relacionais' },
      { value: '14', label: 'rotas na API' },
      { value: '4', label: 'telas no painel' },
    ],
    context: {
      label: 'O PROBLEMA',
      title: 'Planilhas soltas, nomes repetidos',
      body: 'A Ancine publica os dados do cinema brasileiro em arquivos separados: salas, distribuidoras, lançamentos, obras e coproduções. O mesmo exibidor aparece em centenas de linhas, e cruzar produção, distribuição e exibição exigia juntar os arquivos na mão.',
    },
    goal: {
      label: 'A IDEIA',
      title: 'Uma base só, consultável por API',
      body: 'Transformar esses arquivos num banco relacional e expor tudo por uma API documentada, com filtros e paginação. Em cima dela, um painel que qualquer pessoa entende sem abrir uma planilha.',
    },
    pipeline: {
      label: 'DO ARQUIVO AO GRÁFICO',
      title: 'Como os dados chegam até a tela',
      steps: [
        { title: 'Planilhas públicas', body: 'Seis bases do portal de dados abertos, em CSV.' },
        { title: 'Padronização', body: 'Encoding em UTF-8, nomes consistentes e tipos corretos.' },
        { title: 'Banco relacional', body: 'Sete tabelas no PostgreSQL do Supabase, ligadas por chave.' },
        { title: 'API REST', body: 'Flask com Swagger, filtros aninhados e paginação por cursor.' },
        { title: 'Painel', body: 'React com gráficos, tabelas e um mapa do Brasil.' },
      ],
    },
    api: {
      label: 'A API',
      title: 'Consultas que atravessam tabelas',
      body: 'Cada sala pertence a um complexo, que pertence a um exibidor. Por isso dá para filtrar salas pelo estado do complexo ou pelo grupo exibidor numa chamada só. As listas usam paginação por cursor, e o Swagger documenta cada rota com exemplos.',
      points: [
        { label: 'Estatísticas', text: 'market share nacional, salas por estado e ranking de distribuidoras.' },
        { label: 'Pesquisa', text: 'salas e obras com os dados relacionados já juntos na resposta.' },
        { label: 'Filmagem estrangeira', text: 'produções de outros países filmadas no Brasil, por país de origem.' },
      ],
      repo: 'Código da API',
    },
    dashboard: {
      label: 'O PAINEL',
      title: 'Quatro telas, do mercado às salas',
      body: 'Visão geral, mercado, produção nacional e exibição. O TanStack Query guarda as respostas em cache e tenta de novo quando uma chamada falha, e o mapa mostra a concentração de salas por estado.',
      repo: 'Código do painel',
    },
    inUse: 'Em uso',
    video: {
      label: 'Navegação pelo painel: visão geral, mercado, ranking de distribuidoras, produção nacional e exibição',
      caption: 'Gravado na demo pública. A API foi desligada depois da apresentação, e hoje o painel roda com dados de exemplo.',
    },
    chapters: ['Visão geral', 'Mercado', 'Ranking', 'Produção', 'Exibição'],
  },
  en: {
    eyebrow: 'API + DATA DASHBOARD',
    tagline: meta.en?.tagline ?? meta.tagline,
    stats: [
      { value: '6', label: 'public Ancine datasets' },
      { value: '7', label: 'relational tables' },
      { value: '14', label: 'API routes' },
      { value: '4', label: 'dashboard screens' },
    ],
    context: {
      label: 'THE PROBLEM',
      title: 'Loose spreadsheets, repeated names',
      body: "Ancine, Brazil's film agency, publishes its data in separate files: cinemas, distributors, releases, films and co-productions. The same exhibitor shows up in hundreds of rows, and crossing production, distribution and exhibition meant joining files by hand.",
    },
    goal: {
      label: 'THE IDEA',
      title: 'One database, queryable through an API',
      body: 'Turn those files into a relational database and expose everything through a documented API with filters and pagination. On top of it, a dashboard anyone can read without opening a spreadsheet.',
    },
    pipeline: {
      label: 'FROM FILE TO CHART',
      title: 'How the data reaches the screen',
      steps: [
        { title: 'Public spreadsheets', body: 'Six datasets from the open data portal, as CSV.' },
        { title: 'Cleanup', body: 'UTF-8 encoding, consistent names and proper types.' },
        { title: 'Relational database', body: "Seven tables in Supabase's PostgreSQL, linked by keys." },
        { title: 'REST API', body: 'Flask with Swagger, nested filters and cursor pagination.' },
        { title: 'Dashboard', body: 'React with charts, tables and a map of Brazil.' },
      ],
    },
    api: {
      label: 'THE API',
      title: 'Queries that cross tables',
      body: 'Each cinema room belongs to a complex, which belongs to an exhibitor. That makes it possible to filter rooms by the state of the complex or by exhibitor group in a single call. Lists use cursor pagination, and Swagger documents every route with examples.',
      points: [
        { label: 'Statistics', text: 'national market share, cinemas by state and the distributor ranking.' },
        { label: 'Search', text: 'cinemas and films with their related data already joined in the response.' },
        { label: 'Foreign shoots', text: 'productions from other countries filmed in Brazil, by country of origin.' },
      ],
      repo: 'API code',
    },
    dashboard: {
      label: 'THE DASHBOARD',
      title: 'Four screens, from market to cinemas',
      body: 'Overview, market, national production and exhibition. TanStack Query caches responses and retries failed calls, and the map shows how cinemas are concentrated by state.',
      repo: 'Dashboard code',
    },
    inUse: 'In use',
    video: {
      label: 'Walkthrough of the dashboard: overview, market, distributor ranking, national production and exhibition',
      caption: 'Recorded on the public demo. The API was shut down after the presentation, and the dashboard now runs on example data.',
    },
    chapters: ['Overview', 'Market', 'Ranking', 'Production', 'Exhibition'],
  },
}

const REQUEST = `GET /api/v1/pesquisa-salas
    ?complexos.uf_complexo=SP
    &tipo_tela=3D
    &limit=20
    &last_id=…`

function RepoLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="mt-5 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-(--accent-project) hover:underline"
    >
      {label} <span aria-hidden="true">↗</span>
    </a>
  )
}

/** Assinatura: o caminho dos dados, da planilha pública ao gráfico na tela. */
export default function Ancine() {
  const c = copy[useLang()]
  const base = `${import.meta.env.BASE_URL}projects/ancine/`

  return (
    <ProjectPageShell meta={meta}>
      {/* Hero */}
      <Watermark direction="up" duration={650} distance={24}>
        <div className="mb-4 font-oswald text-[0.7812rem] tracking-[0.1562rem] text-(--accent-project)">{c.eyebrow}</div>
        <h1 className="mb-5 max-w-[51.25rem] font-poppins text-[2.5rem] leading-[1.02] font-extrabold tracking-[-0.125rem] text-fg sm:text-[3.5rem] lg:text-[4rem]">
          {meta.name}
        </h1>
        <p className="mb-10 max-w-[35rem] text-[1.0625rem] leading-[1.8] text-muted">{c.tagline}</p>
      </Watermark>

      {/* Faixa de números */}
      <Watermark direction="up" duration={650} delay={80} distance={20}>
        <dl className="m-0 mb-14 grid grid-cols-2 gap-px overflow-hidden rounded-[1rem] border border-line bg-line sm:grid-cols-4">
          {c.stats.map((s) => (
            <div key={s.label} className="flex flex-col gap-1.5 bg-bg p-5">
              <dd className="m-0 font-poppins text-[1.5rem] leading-none font-extrabold tracking-[-0.0625rem] text-(--accent-project) sm:text-[1.75rem]">
                {s.value}
              </dd>
              <dt className="text-[0.8125rem] text-muted">{s.label}</dt>
            </div>
          ))}
        </dl>
      </Watermark>

      {/* Problema e ideia */}
      <div className="mb-16 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
        {[c.context, c.goal].map((b, i) => (
          <Watermark key={b.label} direction="up" duration={600} delay={i * 80} distance={20}>
            <div className="mb-3 font-oswald text-[0.7812rem] tracking-[0.125rem] text-(--accent-project)">{b.label}</div>
            <h2 className="mb-4 font-poppins text-[1.5rem] font-semibold tracking-[-0.0312rem] text-fg">{b.title}</h2>
            <p className="m-0 text-[1rem] leading-[1.85] text-muted">{b.body}</p>
          </Watermark>
        ))}
      </div>

      {/* Caminho dos dados */}
      <section className="mb-16">
        <Watermark direction="up" duration={600} distance={20}>
          <div className="mb-3 font-oswald text-[0.7812rem] tracking-[0.125rem] text-(--accent-project)">{c.pipeline.label}</div>
          <h2 className="mb-6 font-poppins text-[1.75rem] font-semibold tracking-[-0.0312rem] text-fg sm:text-[2rem]">{c.pipeline.title}</h2>
        </Watermark>
        <ol className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-5">
          {c.pipeline.steps.map((s, i) => (
            <Watermark key={s.title} direction="up" duration={600} delay={i * 80} distance={20} className="relative">
              <li className="h-full rounded-[1rem] border border-line bg-card p-5">
                <div className="mb-3 flex size-8 items-center justify-center rounded-full bg-(--accent-project-soft) font-poppins text-[0.875rem] font-bold text-(--accent-project)">
                  {i + 1}
                </div>
                <div className="mb-2 font-poppins text-[1rem] font-semibold text-fg">{s.title}</div>
                <p className="m-0 text-[0.875rem] leading-[1.7] text-muted">{s.body}</p>
              </li>
              {i < c.pipeline.steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 -right-3 z-1 hidden -translate-y-1/2 text-[1.125rem] text-(--accent-project) lg:block"
                >
                  →
                </span>
              )}
            </Watermark>
          ))}
        </ol>
      </section>

      {/* API e painel */}
      <div className="mb-16 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
        <Watermark direction="up" duration={600} distance={20}>
          <div className="mb-3 font-oswald text-[0.7812rem] tracking-[0.125rem] text-(--accent-project)">{c.api.label}</div>
          <h2 className="mb-4 font-poppins text-[1.5rem] font-semibold tracking-[-0.0312rem] text-fg">{c.api.title}</h2>
          <p className="mb-5 text-[1rem] leading-[1.85] text-muted">{c.api.body}</p>
          <pre className="m-0 mb-5 overflow-x-auto rounded-[0.75rem] border border-line bg-soft p-4 font-mono text-[0.8125rem] leading-[1.7] text-fg">
            {REQUEST}
          </pre>
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {c.api.points.map((pt) => (
              <li key={pt.label} className="border-l-2 border-(--accent-project) pl-4 text-[0.9375rem] leading-[1.7] text-muted">
                <strong className="font-semibold text-fg">{pt.label}:</strong> {pt.text}
              </li>
            ))}
          </ul>
          <RepoLink href={API_REPO} label={c.api.repo} />
        </Watermark>
        <Watermark direction="up" duration={600} delay={80} distance={20}>
          <div className="mb-3 font-oswald text-[0.7812rem] tracking-[0.125rem] text-(--accent-project)">{c.dashboard.label}</div>
          <h2 className="mb-4 font-poppins text-[1.5rem] font-semibold tracking-[-0.0312rem] text-fg">{c.dashboard.title}</h2>
          <p className="mb-5 text-[1rem] leading-[1.85] text-muted">{c.dashboard.body}</p>
          <div className="aspect-[1366/768] overflow-hidden rounded-[0.875rem] border border-line bg-(--accent-project-soft)">
            <img src={`${base}ancine-uso-poster.webp`} alt={meta.shot} loading="lazy" className="size-full object-cover" />
          </div>
          <RepoLink href={DASH_REPO} label={c.dashboard.repo} />
        </Watermark>
      </div>

      {/* Em uso: vídeo gravado na demo */}
      <div className="border-t border-line pt-12">
        <div className="mb-6 font-oswald text-[0.8125rem] tracking-[0.125rem] text-(--accent-project) uppercase">{c.inUse}</div>
        <Watermark direction="up" duration={650} distance={24}>
          <figure className="m-0">
            <VideoPlayer
              src={`${base}ancine-uso.mp4`}
              poster={`${base}ancine-uso-poster.webp`}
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
