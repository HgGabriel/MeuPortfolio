import { featuredProjects, projectImage } from '../../../data'
import { useLang } from '../../../i18n'
import ProjectPageShell from '../ProjectPageShell'
import Watermark from '../../../components/Watermark'

const meta = featuredProjects.find((p) => p.slug === 'credit-api')!

/** Pedidos e respostas reais da demo no ar, para a mesma cliente com renda de 5.000. */
const EXAMPLES = [
  {
    status: 'APPROVED',
    request: `POST /api/credits
{
  "creditValue": 12000,
  "numberOfInstallments": 12,
  "customerId": 1
}`,
    response: `201 Created
{
  "creditValue": 12000,
  "numberOfInstallments": 12,
  "installmentValue": 1000,
  "status": "APPROVED"
}`,
  },
  {
    status: 'REJECTED',
    request: `POST /api/credits
{
  "creditValue": 36000,
  "numberOfInstallments": 12,
  "customerId": 1
}`,
    response: `201 Created
{
  "creditValue": 36000,
  "numberOfInstallments": 12,
  "installmentValue": 3000,
  "status": "REJECTED"
}`,
  },
]

const copy = {
  pt: {
    tagline: meta.tagline,
    coverNote: 'Swagger da demo no ar, onde dá para chamar cada endpoint pelo navegador.',
    tests: { value: '40', label: 'testes automatizados', detail: 'A regra de crédito sozinha, os serviços com MockK, o repositório num banco H2 e cada endpoint com MockMvc, rodando no GitHub Actions a cada push.' },
    stats: [
      { value: '7', label: 'endpoints REST' },
      { value: '30%', label: 'da renda no máximo por parcela' },
    ],
    demo: {
      title: 'Teste ao vivo',
      body: 'A demo abre direto no Swagger: cadastre um cliente com renda, peça um crédito e veja a resposta. Os dados ficam em memória e zeram a cada reinício.',
      wake: 'Roda no plano gratuito do Render: depois de 15 minutos sem uso ela dorme, e o primeiro acesso leva cerca de um minuto para acordar.',
      button: 'Abrir o Swagger',
    },
    examplesTitle: 'A mesma cliente, dois pedidos',
    examplesNote: 'Renda mensal de 5.000, então a parcela pode ir até 1.500.',
    approved: 'Aprovado',
    rejected: 'Reprovado',
    request: 'Pedido',
    response: 'Resposta',
    sections: [
      {
        title: 'Contexto',
        body: 'O projeto começou em 2024 como estudo de Kotlin com Spring Boot e tinha só a camada de dados: entidades, repositórios e migrations. Em 2026 ganhou os endpoints, a análise de crédito, os testes e o deploy.',
      },
      {
        title: 'Solução',
        body: 'Sete endpoints REST para clientes e créditos. Cada pedido é analisado na hora: aprovado quando a parcela cabe em 30% da renda mensal do cliente, reprovado quando passa. O código de um crédito só é mostrado ao cliente dono; qualquer outro recebe 404.',
      },
      {
        title: 'Regras e validação',
        body: 'CPF e email válidos e únicos (409 se já existirem), senha com pelo menos 8 caracteres guardada com BCrypt e nunca devolvida. O crédito precisa de valor acima de zero, de 1 a 48 parcelas e primeira parcela no futuro, em até 3 meses. Todo erro volta no mesmo formato, com título, status e o motivo de cada campo.',
      },
      {
        title: 'Decisões técnicas',
        body: 'A regra de crédito fica num objeto separado do Spring e é testada sozinha. As entidades comparam pelo id, para cliente e crédito não entrarem em laço. O banco evolui com migrations do Flyway, uma delas corrigindo uma coluna de valor que arredondava os centavos. A imagem Docker roda como usuário sem privilégios e sobe no Render a cada push na main.',
      },
    ],
  },
  en: {
    tagline: meta.en?.tagline ?? meta.tagline,
    coverNote: 'Swagger page of the live demo, where every endpoint can be called from the browser.',
    tests: { value: '40', label: 'automated tests', detail: 'The credit rule on its own, the services with MockK, the repository on an H2 database and every endpoint with MockMvc, running on GitHub Actions at every push.' },
    stats: [
      { value: '7', label: 'REST endpoints' },
      { value: '30%', label: 'of income per installment, at most' },
    ],
    demo: {
      title: 'Try it live',
      body: 'The demo opens straight on Swagger: register a customer with an income, request a credit and see the answer. Data lives in memory and resets on every restart.',
      wake: "It runs on Render's free plan: after 15 minutes without traffic it sleeps, and the first visit takes about a minute to wake it up.",
      button: 'Open Swagger',
    },
    examplesTitle: 'Same customer, two requests',
    examplesNote: 'A monthly income of 5,000, so an installment can be up to 1,500.',
    approved: 'Approved',
    rejected: 'Rejected',
    request: 'Request',
    response: 'Response',
    sections: [
      {
        title: 'Context',
        body: 'The project started in 2024 as a Kotlin and Spring Boot study and had only the data layer: entities, repositories and migrations. In 2026 it got its endpoints, the credit analysis, the tests and the deploy.',
      },
      {
        title: 'Solution',
        body: 'Seven REST endpoints for customers and credits. Each request is analysed on the spot: approved when the installment fits in 30% of the customer\'s monthly income, rejected when it doesn\'t. A credit code is only shown to the customer who owns it; anyone else gets 404.',
      },
      {
        title: 'Rules and validation',
        body: 'Valid and unique CPF and email (409 if already registered), and a password of at least 8 characters stored with BCrypt and never returned. A credit needs a value above zero, 1 to 48 installments and a first installment in the future, at most 3 months away. Every error comes back in the same format, with a title, the status and the reason for each field.',
      },
      {
        title: 'Technical decisions',
        body: 'The credit rule lives in an object apart from Spring and is tested on its own. Entities compare by id, so customer and credit can\'t loop into each other. The database evolves with Flyway migrations, one of them fixing a value column that rounded away the cents. The Docker image runs as an unprivileged user and deploys to Render on every push to main.',
      },
    ],
  },
}

function Code({ children }: { children: string }) {
  return (
    <pre className="m-0 overflow-x-auto rounded-[0.625rem] bg-[#141418] p-4 font-mono text-[0.8125rem] leading-[1.7] text-[#e7e7ea]">
      <code>{children}</code>
    </pre>
  )
}

/** Assinatura: API sem tela própria — a demo ao vivo em destaque e pedidos e respostas lado a lado. */
export default function CreditApi() {
  const c = copy[useLang()]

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
        <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-[1.6fr_1fr_1fr]">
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

      <Watermark direction="up" duration={650} delay={100} distance={24}>
        <div className="mb-14 flex flex-col gap-5 rounded-[0.875rem] border border-line p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="max-w-[40rem]">
            <div className="mb-2 font-oswald text-[0.8125rem] tracking-[0.125rem] text-(--accent-project) uppercase">{c.demo.title}</div>
            <p className="m-0 text-[1rem] leading-[1.75] text-fg">{c.demo.body}</p>
            <p className="m-0 mt-2 text-[0.875rem] leading-[1.7] text-muted">{c.demo.wake}</p>
          </div>
          <a
            href={meta.links.demo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-(--accent-project) px-6 py-3 font-oswald text-[0.875rem] tracking-[0.0625rem] text-white uppercase transition-opacity hover:opacity-90"
          >
            {c.demo.button} ↗
          </a>
        </div>
      </Watermark>

      <Watermark direction="up" duration={650} delay={120} distance={24}>
        <figure className="m-0 mb-16">
          <div className="aspect-[16/9] overflow-hidden rounded-[0.875rem] border border-line bg-white">
            <img src={projectImage(meta.slug)} alt={meta.shot} className="size-full object-cover object-top" />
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

      <div className="mt-6 border-t border-line pt-12">
        <div className="mb-2 font-oswald text-[0.8125rem] tracking-[0.125rem] text-(--accent-project) uppercase">{c.examplesTitle}</div>
        <p className="m-0 mb-6 text-[0.9375rem] text-muted">{c.examplesNote}</p>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {EXAMPLES.map((ex, i) => {
            const ok = ex.status === 'APPROVED'
            return (
              <Watermark key={ex.status} direction="up" duration={600} delay={i * 80} distance={20}>
                <div className="flex h-full flex-col gap-3 rounded-[0.875rem] border border-line p-5">
                  <span
                    className={`self-start rounded-full px-3 py-1 font-oswald text-[0.75rem] tracking-[0.0625rem] uppercase ${
                      ok ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' : 'bg-red-500/15 text-red-600 dark:text-red-400'
                    }`}
                  >
                    {ok ? c.approved : c.rejected}
                  </span>
                  <div className="font-oswald text-[0.75rem] tracking-[0.0625rem] text-muted uppercase">{c.request}</div>
                  <Code>{ex.request}</Code>
                  <div className="font-oswald text-[0.75rem] tracking-[0.0625rem] text-muted uppercase">{c.response}</div>
                  <Code>{ex.response}</Code>
                </div>
              </Watermark>
            )
          })}
        </div>
      </div>
    </ProjectPageShell>
  )
}
