import { featuredProjects, projectImage } from '../../../data'
import { useLang } from '../../../i18n'
import ProjectPageShell from '../ProjectPageShell'
import Watermark from '../../../components/Watermark'
import VideoPlayer from '../../../components/VideoPlayer'
import StockoutSimulator, { type SimulatorLabels } from '../../../components/StockoutSimulator'

const meta = featuredProjects.find((p) => p.slug === 'xgboost')!
/** Início de cada trecho do vídeo, em segundos (mesmo roteiro do script que monta o vídeo). */
const CHAPTER_TIMES = [0, 3.2, 6.6, 12.6]

/**
 * Números do retreino com o dataset do Kaggle, no mesmo recorte do notebook
 * (amostra de 10%, 33.758 itens de teste, 226 rupturas). O limiar de cada modelo
 * foi escolhido numa validação separada do treino, nunca no teste.
 */
const COMPARISON = [
  { key: 'notebook', auc: '0,890', f1: '0,01', caught: '1' },
  { key: 'fixed', auc: '0,926', f1: '0,26', caught: '90', highlight: true },
  { key: 'xgboost', auc: '0,941', f1: '0,27', caught: '83' },
  { key: 'lightgbm', auc: '0,931', f1: '0,24', caught: '74' },
  { key: 'rf', auc: '0,929', f1: '0,20', caught: '61' },
] as const

const FEATURES_PT: Record<string, string> = {
  national_inv: 'Estoque atual',
  in_transit_qty: 'A caminho',
  forecast_3_month: 'Previsão de vendas (3 meses)',
  sales_1_month: 'Vendas no último mês',
  lead_time: 'Prazo de entrega (semanas)',
  perf_6_month_avg: 'Pontualidade do fornecedor',
  min_bank: 'Estoque mínimo',
  pieces_past_due: 'Peças atrasadas',
  local_bo_qty: 'Pedidos já em espera',
  potential_issue: 'Problema no fornecedor',
  deck_risk: 'Risco de deck',
  oe_constraint: 'Restrição de OE',
  ppap_risk: 'Risco de PPAP',
  stop_auto_buy: 'Compra automática parada',
  rev_stop: 'Revisão parada',
}
const FEATURES_EN: Record<string, string> = {
  national_inv: 'Current stock',
  in_transit_qty: 'In transit',
  forecast_3_month: 'Sales forecast (3 months)',
  sales_1_month: 'Sales last month',
  lead_time: 'Lead time (weeks)',
  perf_6_month_avg: 'Supplier on-time rate',
  min_bank: 'Minimum stock',
  pieces_past_due: 'Pieces past due',
  local_bo_qty: 'Orders already on hold',
  potential_issue: 'Supplier issue',
  deck_risk: 'Deck risk',
  oe_constraint: 'OE constraint',
  ppap_risk: 'PPAP risk',
  stop_auto_buy: 'Auto-buy stopped',
  rev_stop: 'Revision stopped',
}

type RowKey = (typeof COMPARISON)[number]['key']

interface Copy {
  eyebrow: string
  tagline: string
  stats: { value: string; label: string }[]
  origin: { label: string; title: string; body: string }
  why: { label: string; title: string; body: string }
  sim: { label: string; title: string; intro: string; labels: SimulatorLabels }
  fix: { label: string; title: string; intro: string; steps: { title: string; code: string; body: string }[] }
  results: {
    label: string
    title: string
    intro: string
    head: { model: string; auc: string; f1: string; caught: string }
    names: Record<RowKey, string>
    foot: string
  }
  inUse: string
  video: { label: string; caption: string }
  chapters: string[]
  coverNote: string
}

const copy: Record<'pt' | 'en', Copy> = {
  pt: {
    eyebrow: 'MACHINE LEARNING · DO ZERO',
    tagline: meta.tagline,
    stats: [
      { value: '1,6 mi', label: 'registros de estoque' },
      { value: '1 → 90', label: 'rupturas pegas no teste' },
      { value: '0,89 → 0,93', label: 'AUC-ROC antes e depois' },
      { value: '300', label: 'árvores escritas à mão' },
    ],
    origin: {
      label: 'ORIGEM',
      title: 'Por que prever ruptura',
      body: 'Quando um produto acaba e o cliente pede mesmo assim, o pedido fica em espera. Vêm atrasos, cancelamentos e frete de urgência. O estudo usa um dataset público do Kaggle com o histórico de estoque de uma indústria para apontar, antes da hora, quais itens correm esse risco. Menos de 1% deles chega a faltar, o que torna o problema difícil.',
    },
    why: {
      label: 'O DESAFIO',
      title: 'Sem a biblioteca pronta',
      body: 'Em vez de chamar o XGBoost pronto, escrevi a matemática do paper original em Python: a cada rodada o modelo mede o erro de cada item e treina uma árvore pequena só para corrigir esse erro. Depois comparei com XGBoost, LightGBM e Random Forest de biblioteca e montei um dashboard que explica o modelo.',
    },
    sim: {
      label: 'TESTE VOCÊ',
      title: 'Esse produto vai faltar?',
      intro: 'O modelo treinado roda aqui no navegador. Escolha um produto real do conjunto de teste e mexa nos números para ver o risco mudar.',
      labels: {
        loading: 'Carregando o modelo…',
        failed: 'Não foi possível carregar o modelo agora.',
        examples: { risk: 'Faltou de verdade', edge: 'No limite', safe: 'Tranquilo' },
        pickExample: 'Produto de partida',
        features: FEATURES_PT,
        risk: 'Risco de faltar',
        high: 'Alerta de ruptura',
        low: 'Sem alerta',
        thresholdNote: 'O traço no meio é o limiar de {t}, escolhido numa validação separada.',
        weights: 'O que mais pesou nesta previsão',
        raises: 'aumenta o risco',
        lowers: 'diminui o risco',
        note: 'Previsões e vendas de 6 e 9 meses acompanham os controles no mesmo ritmo mensal. Os produtos são linhas reais do teste, sem identificação.',
      },
    },
    fix: {
      label: 'A CORREÇÃO',
      title: 'De 1 para 90 rupturas encontradas',
      intro: 'A primeira versão tinha AUC de 0,89, mas no limiar de 50% só apontava 1 das 226 rupturas do teste. A conta explica: começando em 50% e com λ = 1, 20 árvores só baixam a probabilidade até uns 34%, longe da taxa real de 0,7%. Mantive as fórmulas e mudei três coisas:',
      steps: [
        { title: 'Partir da taxa real', code: 'base = log(p / (1 − p))', body: 'O modelo começa em 0,7%, não em 50%, e as árvores gastam o esforço no que importa.' },
        { title: 'Dar peso à ruptura', code: 'g = w · (p − y)', body: 'Cada ruptura conta 50 vezes no gradiente e na hessiana, para não sumir no meio dos 99%.' },
        { title: 'Escolher o limiar', code: 'limiar = máx F1 na validação', body: 'Com 300 árvores, o limiar de alerta sai de uma validação separada, não do teste.' },
      ],
    },
    results: {
      label: 'COMPARAÇÃO',
      title: 'Lado a lado com as bibliotecas',
      intro: 'Mesmo recorte do notebook, mesmo teste. A acurácia ficou de fora porque engana: dizer que nada vai faltar já acerta 99%.',
      head: { model: 'Modelo', auc: 'AUC-ROC', f1: 'F1 da ruptura', caught: 'Pegas (de 226)' },
      names: {
        notebook: 'Do zero, primeira versão',
        fixed: 'Do zero, corrigido',
        xgboost: 'XGBoost (biblioteca)',
        lightgbm: 'LightGBM',
        rf: 'Random Forest',
      },
      foot: 'Amostra de 10% do dataset: 135 mil itens de treino e 33,7 mil de teste. O F1 baixo de todos mostra como o problema é difícil: a cada alerta certo vêm alguns falsos.',
    },
    inUse: 'O dashboard',
    video: {
      label: 'Navegação pelo dashboard: visão geral, a lógica do algoritmo, o treino rodando e os resultados',
      caption: 'Dashboard publicado, com os números da primeira versão.',
    },
    chapters: ['Visão geral', 'A lógica', 'Treinamento', 'Resultados'],
    coverNote: 'Aba de resultados do dashboard e a curva de erro do treino.',
  },
  en: {
    eyebrow: 'MACHINE LEARNING · FROM SCRATCH',
    tagline: meta.en?.tagline ?? meta.tagline,
    stats: [
      { value: '1.6M', label: 'inventory records' },
      { value: '1 → 90', label: 'stockouts caught in the test set' },
      { value: '0.89 → 0.93', label: 'AUC-ROC before and after' },
      { value: '300', label: 'trees written by hand' },
    ],
    origin: {
      label: 'ORIGIN',
      title: 'Why predict stockouts',
      body: "When a product runs out and the customer orders it anyway, the order goes on hold. Delays, cancellations and rush shipping follow. The study uses a public Kaggle dataset with a manufacturer's inventory history to flag, ahead of time, which items are at risk. Fewer than 1% of them actually run out, which makes the problem hard.",
    },
    why: {
      label: 'THE CHALLENGE',
      title: 'No ready-made library',
      body: 'Instead of calling the ready-made XGBoost, I wrote the math from the original paper in Python: each round, the model measures the error on every item and trains a small tree just to correct it. Then I compared it with library XGBoost, LightGBM and Random Forest and built a dashboard that explains the model.',
    },
    sim: {
      label: 'TRY IT',
      title: 'Will this product run out?',
      intro: 'The trained model runs right here in the browser. Pick a real product from the test set and move the numbers to see the risk change.',
      labels: {
        loading: 'Loading the model…',
        failed: "Couldn't load the model right now.",
        examples: { risk: 'Actually ran out', edge: 'Borderline', safe: 'Safe' },
        pickExample: 'Starting product',
        features: FEATURES_EN,
        risk: 'Stockout risk',
        high: 'Stockout alert',
        low: 'No alert',
        thresholdNote: 'The mark in the middle is the {t} threshold, picked on a separate validation set.',
        weights: 'What weighed most in this prediction',
        raises: 'raises the risk',
        lowers: 'lowers the risk',
        note: 'The 6 and 9-month forecasts and sales follow the controls at the same monthly pace. Products are real, anonymous rows from the test set.',
      },
    },
    fix: {
      label: 'THE FIX',
      title: 'From 1 to 90 stockouts found',
      intro: 'The first version had a 0.89 AUC, but at the 50% threshold it flagged only 1 of the 226 stockouts in the test set. The math explains it: starting at 50% with λ = 1, 20 trees only bring the probability down to about 34%, far from the real 0.7% rate. I kept the formulas and changed three things:',
      steps: [
        { title: 'Start from the real rate', code: 'base = log(p / (1 − p))', body: 'The model starts at 0.7%, not 50%, so the trees spend their effort where it matters.' },
        { title: 'Weight the stockouts', code: 'g = w · (p − y)', body: 'Each stockout counts 50 times in the gradient and hessian, so it does not vanish among the 99%.' },
        { title: 'Pick the threshold', code: 'threshold = max F1 on validation', body: 'With 300 trees, the alert threshold comes from a separate validation set, not the test set.' },
      ],
    },
    results: {
      label: 'COMPARISON',
      title: 'Side by side with the libraries',
      intro: 'Same sample as the notebook, same test set. Accuracy is left out because it misleads: saying nothing will run out already scores 99%.',
      head: { model: 'Model', auc: 'AUC-ROC', f1: 'Stockout F1', caught: 'Caught (of 226)' },
      names: {
        notebook: 'From scratch, first version',
        fixed: 'From scratch, fixed',
        xgboost: 'XGBoost (library)',
        lightgbm: 'LightGBM',
        rf: 'Random Forest',
      },
      foot: 'A 10% sample of the dataset: 135k training items and 33.7k test items. The low F1 across the board shows how hard the problem is: every correct alert comes with a few false ones.',
    },
    inUse: 'The dashboard',
    video: {
      label: 'Walkthrough of the dashboard: overview, the algorithm logic, training running and the results',
      caption: 'Published dashboard, showing the first version numbers.',
    },
    chapters: ['Overview', 'The logic', 'Training', 'Results'],
    coverNote: 'The dashboard results tab and the training loss curve.',
  },
}

const decimal = (s: string, lang: 'pt' | 'en') => (lang === 'en' ? s.replace(',', '.') : s)

/** Assinatura: laboratório — faixa de números, simulador no centro, a correção em blocos de código e a tabela comparativa. */
export default function XGBoost() {
  const lang = useLang()
  const c = copy[lang]
  const base = `${import.meta.env.BASE_URL}projects/xgboost/`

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

      {/* Origem e desafio */}
      <div className="mb-16 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
        {[c.origin, c.why].map((b, i) => (
          <Watermark key={b.label} direction="up" duration={600} delay={i * 80} distance={20}>
            <div className="mb-3 font-oswald text-[0.7812rem] tracking-[0.125rem] text-(--accent-project)">{b.label}</div>
            <h2 className="mb-4 font-poppins text-[1.5rem] font-semibold tracking-[-0.0312rem] text-fg">{b.title}</h2>
            <p className="m-0 text-[1rem] leading-[1.85] text-muted">{b.body}</p>
          </Watermark>
        ))}
      </div>

      {/* Simulador */}
      <section className="mb-16">
        <Watermark direction="up" duration={600} distance={20}>
          <div className="mb-3 font-oswald text-[0.7812rem] tracking-[0.125rem] text-(--accent-project)">{c.sim.label}</div>
          <h2 className="mb-3 font-poppins text-[1.75rem] font-semibold tracking-[-0.0312rem] text-fg sm:text-[2rem]">{c.sim.title}</h2>
          <p className="mb-6 max-w-[40rem] text-[0.9688rem] leading-[1.8] text-muted">{c.sim.intro}</p>
        </Watermark>
        <Watermark direction="up" duration={650} delay={80} distance={24}>
          <StockoutSimulator src={`${base}model.json`} labels={c.sim.labels} />
        </Watermark>
      </section>

      {/* A correção */}
      <section className="mb-16">
        <Watermark direction="up" duration={600} distance={20}>
          <div className="mb-3 font-oswald text-[0.7812rem] tracking-[0.125rem] text-(--accent-project)">{c.fix.label}</div>
          <h2 className="mb-4 font-poppins text-[1.5rem] font-semibold tracking-[-0.0312rem] text-fg">{c.fix.title}</h2>
          <p className="mb-6 max-w-[45rem] text-[0.9688rem] leading-[1.8] text-muted">{c.fix.intro}</p>
        </Watermark>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {c.fix.steps.map((s, i) => (
            <Watermark key={s.title} direction="up" duration={600} delay={i * 70} distance={20}>
              <div className="h-full rounded-[1rem] border border-line bg-card p-5">
                <div className="mb-3 font-poppins text-[0.9375rem] font-semibold text-fg">
                  <span className="mr-2 text-(--accent-project)">{i + 1}.</span>
                  {s.title}
                </div>
                <code className="mb-3 block rounded-[0.625rem] bg-soft px-3 py-2 font-mono text-[0.8125rem] text-fg">{s.code}</code>
                <p className="m-0 text-[0.875rem] leading-[1.7] text-muted">{s.body}</p>
              </div>
            </Watermark>
          ))}
        </div>
      </section>

      {/* Comparação */}
      <section className="mb-16">
        <Watermark direction="up" duration={600} distance={20}>
          <div className="mb-3 font-oswald text-[0.7812rem] tracking-[0.125rem] text-(--accent-project)">{c.results.label}</div>
          <h2 className="mb-3 font-poppins text-[1.5rem] font-semibold tracking-[-0.0312rem] text-fg">{c.results.title}</h2>
          <p className="mb-6 max-w-[40rem] text-[0.9375rem] leading-[1.75] text-muted">{c.results.intro}</p>
        </Watermark>
        <Watermark direction="up" duration={600} delay={60} distance={18}>
          <div className="overflow-x-auto rounded-[1rem] border border-line">
            <table className="w-full min-w-[32.5rem] border-collapse text-left text-[0.875rem]">
              <thead>
                <tr className="border-b border-line text-[0.7812rem] text-muted">
                  <th className="px-4 py-3 font-normal">{c.results.head.model}</th>
                  <th className="px-4 py-3 text-right font-normal">{c.results.head.auc}</th>
                  <th className="px-4 py-3 text-right font-normal">{c.results.head.f1}</th>
                  <th className="px-4 py-3 text-right font-normal">{c.results.head.caught}</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((r) => {
                  const hl = 'highlight' in r
                  return (
                    <tr key={r.key} className={`border-b border-line last:border-b-0 ${hl ? 'bg-(--accent-project-soft)' : ''}`}>
                      <td className={`px-4 py-3 text-fg ${hl ? 'font-semibold' : ''}`}>{c.results.names[r.key]}</td>
                      <td className="px-4 py-3 text-right text-fg tabular-nums">{decimal(r.auc, lang)}</td>
                      <td className="px-4 py-3 text-right text-fg tabular-nums">{decimal(r.f1, lang)}</td>
                      <td className="px-4 py-3 text-right text-fg tabular-nums">{r.caught}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </Watermark>
        <p className="mt-4 max-w-[45rem] text-[0.8125rem] leading-[1.7] text-muted">{c.results.foot}</p>
      </section>

      {/* Dashboard */}
      <section className="border-t border-line pt-12">
        <div className="mb-6 font-oswald text-[0.8125rem] tracking-[0.125rem] text-(--accent-project) uppercase">{c.inUse}</div>
        <Watermark direction="up" duration={650} distance={24}>
          <figure className="m-0 mb-10">
            <VideoPlayer
              src={`${base}xgboost-uso.mp4`}
              poster={`${base}xgboost-uso-poster.webp`}
              label={c.video.label}
              ratio="1366 / 768"
              chapters={CHAPTER_TIMES.map((at, i) => ({ at, label: c.chapters[i] }))}
            />
            <figcaption className="mt-3 text-[0.8125rem] text-muted">{c.video.caption}</figcaption>
          </figure>
        </Watermark>
        <Watermark direction="up" duration={650} distance={24}>
          <figure className="m-0">
            <div className="aspect-[16/9] overflow-hidden rounded-[0.875rem] border border-line bg-(--accent-project-soft)">
              <img src={projectImage(meta.slug)} alt={meta.shot} loading="lazy" className="size-full object-cover" />
            </div>
            <figcaption className="mt-3 text-[0.8125rem] text-muted">{c.coverNote}</figcaption>
          </figure>
        </Watermark>
      </section>
    </ProjectPageShell>
  )
}
