import { Music, Dices, Footprints, Mail, Linkedin, Github, Instagram, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

/**
 * Links de contato. Os que estiverem vazios não aparecem no site.
 * Instagram ainda não foi definido.
 */
export const contactEmail = 'hiagogabrieloliveirapinto@gmail.com'

export const socialLinks: { label: string; href: string; icon: LucideIcon }[] = [
  { label: 'Email', href: `mailto:${contactEmail}`, icon: Mail },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hiago-gabriel-oliveira', icon: Linkedin },
  { label: 'GitHub', href: 'https://github.com/HgGabriel', icon: Github },
  { label: 'Instagram', href: '', icon: Instagram },
].filter((l) => l.href)

/** PDF do currículo, em public/. Vazio = botão "em breve". */
export const cvUrl = `${import.meta.env.BASE_URL}curriculo-hiago-gabriel.pdf`

/**
 * URL de imagem de placeholder (placehold.co), estável por seed. Os projetos
 * ainda não têm capturas de tela reais; quando tiverem, é só trocar a chamada
 * pelo caminho da imagem.
 */
export function placeholderImage(seed: string, width = 800, height = 600): string {
  const text = seed.replace(/[-_]+/g, ' ')
  return `https://placehold.co/${width}x${height}/161619/e5322a?text=${encodeURIComponent(text)}`
}

/** Capa do projeto: a imagem dele em public/, ou o placeholder enquanto não tiver. */
export function projectImage(slug: string): string {
  const image = allProjects.find((p) => p.slug === slug)?.image
  return image ? `${import.meta.env.BASE_URL}${image}` : placeholderImage(slug)
}

/** Thumbnail do card: a própria do projeto, ou a capa enquanto não tiver. */
export function projectThumb(slug: string): string {
  const thumb = featuredProjects.find((p) => p.slug === slug)?.thumb
  return thumb ? `${import.meta.env.BASE_URL}${thumb}` : projectImage(slug)
}

/** Vídeo do hover do card, se o projeto tiver. */
export function projectHoverVideo(slug: string): string | undefined {
  const v = featuredProjects.find((p) => p.slug === slug)?.hoverVideo
  return v ? `${import.meta.env.BASE_URL}${v}` : undefined
}

/** Aplica a tradução do projeto, se houver, mantendo o português no que faltar. */
export function localizeProject<T extends ProjectBase>(project: T, lang: string): T {
  if (lang === 'pt' || !project.en) return project
  return { ...project, ...project.en }
}

export interface ProjectLinks {
  demo?: string
  repo?: string
  /** Arquivo do design no Figma, quando o projeto tem um. */
  figma?: string
}

/** Textos traduzidos de um projeto. O que faltar cai no português. */
export interface ProjectTranslation {
  role?: string
  desc?: string
  shot?: string
  tagline?: string
}

export interface ProjectBase {
  slug: string
  name: string
  year: string
  role: string
  tags: string[]
  desc: string
  shot: string
  links: ProjectLinks
  /** Imagem de capa em public/ (ex: 'projects/app/capa.webp'). Vazio = placeholder. */
  image?: string
  en?: ProjectTranslation
}

export type TagCategory = 'stack' | 'plataforma' | 'proposito' | 'competencia'

/** Classifica cada tag conhecida; tags não listadas caem no filtro "Tag" genérico. */
export const tagCategories: Record<string, TagCategory> = {
  React: 'stack',
  'Node.js': 'stack',
  TypeScript: 'stack',
  PostgreSQL: 'stack',
  'Next.js': 'stack',
  Prisma: 'stack',
  Docker: 'stack',
  Redis: 'stack',
  'React Native': 'stack',
  Expo: 'stack',
  Firebase: 'stack',
  'Material UI': 'stack',
  Python: 'stack',
  Vite: 'stack',
  Tailwind: 'stack',
  Stripe: 'stack',
  MongoDB: 'stack',
  Express: 'stack',
  JavaScript: 'stack',
  HTML: 'stack',
  CSS: 'stack',
  SQLite: 'stack',
  'C#': 'stack',
  '.NET': 'stack',
  SQL: 'stack',
  Kotlin: 'stack',
  'Spring Boot': 'stack',
  Azure: 'stack',
  'Azure DevOps': 'stack',
  Web: 'plataforma',
  Mobile: 'plataforma',
  Desktop: 'plataforma',
  API: 'plataforma',
  'E-commerce': 'proposito',
  Dashboard: 'proposito',
  'Landing Page': 'proposito',
  SaaS: 'proposito',
  Ferramenta: 'proposito',
  Jogo: 'proposito',
  Acessibilidade: 'competencia',
  Performance: 'competencia',
  'UI/UX': 'competencia',
  Testes: 'competencia',
  'Tempo Real': 'competencia',
  Autenticação: 'competencia',
}

/**
 * Os 8 projetos de destaque. Cada um tem uma página própria, feita à mão,
 * em src/pages/projects/flagship — aqui ficam apenas os metadados usados
 * por cards, listagem e pela moldura da página (ProjectPageShell).
 */
export interface FeaturedProject extends ProjectBase {
  tagline: string
  /** Thumbnail 16:10 do card da home (tela do projeto + símbolo). Sem ela, usa a capa. */
  thumb?: string
  /** Vídeo curto e sem som que toca no card depois de alguns segundos com o mouse em cima. */
  hoverVideo?: string
  /** Cor de destaque da página do projeto (deve ler bem nos temas claro e escuro). */
  accent: string
  /** Versão translúcida do accent para chips, fundos e glows. */
  accentSoft: string
}

/** Projetos menores — renderizados pela página genérica (GenericProjectPage). */
export interface MinorProject extends ProjectBase {
  long: string
  highlights: string[]
}

export interface Activity {
  title: string
  body: string
  tags: string[]
}

export interface Experience {
  period: string
  role: string
  org: string
  /** Caminho da logo da empresa (ex: '/logos/empresa.svg'). Vazio = usa o monograma. */
  logo?: string
  /** Tecnologias usadas na experiência. */
  stack: string[]
  /** Atividades principais: um cartão para cada, com título, o que foi feito e as tecnologias. */
  activities: Activity[]
}

export interface Education {
  period: string
  degree: string
  institution: string
  desc: string
  highlights?: string[]
}

export interface Hobby {
  title: string
  tag: string
  icon: ReactNode
  body: string
}

export const featuredProjects: FeaturedProject[] = [
  {
    slug: 'appfatec',
    name: 'AppFatec',
    tagline: 'Notas, faltas e atividades da Fatec num app pensado para o celular.',
    year: '2026',
    role: 'Full-Stack',
    tags: ['React Native', 'Expo', 'TypeScript', 'Node.js', 'MongoDB', 'Mobile', 'API', 'Autenticação'],
    desc: 'App para alunos da Fatec consultarem notas, faltas e atividades, com API própria e um assistente com IA.',
    shot: 'AppFatec no navegador, na tela Início, e no celular, na tela Notas',
    links: { demo: 'https://appfatec-demo.vercel.app' },
    image: 'projects/appfatec/appfatec-capa.webp',
    thumb: 'projects/appfatec/appfatec-thumb.webp',
    hoverVideo: 'projects/appfatec/appfatec-hover.mp4',
    accent: '#dc2626',
    accentSoft: 'rgba(220, 38, 38, 0.12)',
    en: {
      tagline: 'Fatec grades, absences and assignments in an app built for the phone.',
      desc: 'An app for Fatec students to check grades, absences and assignments, with its own API and an AI assistant.',
      shot: 'AppFatec in the browser on the Home screen and on a phone on the Grades screen',
    },
  },
  {
    slug: 'orcamentos',
    name: 'Sistema de Orçamentos',
    tagline: 'Clientes, produtos e orçamentos num só lugar, com o PDF pronto para enviar.',
    year: '2026',
    role: 'Full-Stack',
    tags: ['React', 'TypeScript', 'Material UI', 'Firebase', 'Web', 'Dashboard', 'Autenticação', 'Testes'],
    desc: 'Sistema interno para montar orçamentos comerciais em PDF, com dashboard, auditoria e lixeira.',
    shot: 'Dashboard do sistema de orçamentos no navegador e a folha de um orçamento em PDF',
    links: { demo: 'https://ads-rep-newui.vercel.app' },
    image: 'projects/orcamentos/orcamentos-capa.webp',
    thumb: 'projects/orcamentos/orcamentos-thumb.webp',
    hoverVideo: 'projects/orcamentos/orcamentos-hover.mp4',
    accent: '#2563eb',
    accentSoft: 'rgba(37, 99, 235, 0.12)',
    en: {
      tagline: 'Clients, products and quotes in one place, with the PDF ready to send.',
      desc: 'An internal system for building sales quotes as PDFs, with a dashboard, an audit log and a recycle bin.',
      shot: 'The quote system dashboard in a browser next to a quote sheet in PDF',
    },
  },
  {
    slug: 'discord-ai-bot',
    name: 'Bot de IA para Discord',
    tagline: 'Um bot que conversa com IA, entende imagens e busca GIFs, pronto para qualquer servidor.',
    year: '2025',
    role: 'Back-End',
    tags: ['TypeScript', 'Node.js', 'IA', 'Bot', 'API', 'Testes'],
    desc: 'Bot de Discord com Google Gemini, leitura de imagens, GIFs do Tenor e comandos de voz, com personalidade configurável.',
    shot: 'Chat simulado de um servidor do Discord conversando com o bot',
    links: { repo: 'https://github.com/HgGabriel/discord-ai-bot' },
    image: 'projects/discord-bot/bot-capa.webp',
    thumb: 'projects/discord-bot/bot-thumb.webp',
    hoverVideo: 'projects/discord-bot/bot-hover.mp4',
    accent: '#7c6cf2',
    accentSoft: 'rgba(124, 108, 242, 0.12)',
    en: {
      tagline: 'A bot that chats with AI, understands images and finds GIFs, ready for any server.',
      desc: 'A Discord bot with Google Gemini, image understanding, Tenor GIFs and voice commands, with a configurable personality.',
      shot: 'Simulated chat in a Discord server talking to the bot',
    },
  },
  {
    slug: 'xgboost',
    name: 'Previsão de Ruptura de Estoque',
    tagline: 'XGBoost escrito do zero, a partir do paper, para prever quais produtos vão faltar.',
    year: '2025',
    role: 'Machine Learning',
    tags: ['Python', 'Machine Learning', 'React', 'Dashboard', 'Dados'],
    desc: 'Gradient boosting implementado à mão em Python para prever falta de produto, com um dashboard em React que explica o modelo.',
    shot: 'Dashboard do modelo XGBoost com curva ROC, importância das variáveis e a curva de erro do treino',
    links: { demo: 'https://xgboost-dashboard.vercel.app', repo: 'https://github.com/HgGabriel/xgboost-dashboard' },
    image: 'projects/xgboost/xgboost-capa.webp',
    thumb: 'projects/xgboost/xgboost-thumb.webp',
    hoverVideo: 'projects/xgboost/xgboost-hover.mp4',
    accent: '#10b981',
    accentSoft: 'rgba(16, 185, 129, 0.12)',
    en: {
      tagline: 'XGBoost written from scratch, from the paper, to predict which products will run out.',
      desc: 'Gradient boosting implemented by hand in Python to predict stockouts, with a React dashboard that explains the model.',
      shot: 'XGBoost model dashboard with the ROC curve, feature importance and the training loss curve',
    },
  },
  {
    slug: 'ancine',
    name: 'Dados Abertos da Ancine',
    tagline: 'Uma API que organiza os dados públicos do cinema brasileiro e um painel que transforma tudo em gráficos.',
    year: '2025',
    role: 'Full-Stack',
    tags: ['Python', 'React', 'TypeScript', 'PostgreSQL', 'API', 'Dashboard', 'Dados'],
    desc: 'API em Flask que junta as planilhas públicas da Ancine num banco relacional, e um painel em React com mercado, produção nacional e salas por estado.',
    shot: 'Painel da Ancine com indicadores de mercado, a evolução da bilheteria e o mapa de salas por estado',
    links: { demo: 'https://ancine-viz-brasil.vercel.app', repo: 'https://github.com/HgGabriel/python-ancine-api' },
    image: 'projects/ancine/ancine-capa.webp',
    thumb: 'projects/ancine/ancine-thumb.webp',
    hoverVideo: 'projects/ancine/ancine-hover.mp4',
    accent: '#f59e0b',
    accentSoft: 'rgba(245, 158, 11, 0.12)',
    en: {
      tagline: "An API that organizes Brazil's public film data and a dashboard that turns it into charts.",
      desc: "A Flask API that brings Ancine's public spreadsheets into a relational database, and a React dashboard with market share, national production and cinemas by state.",
      shot: 'Ancine dashboard with market indicators, box office over time and the map of cinemas by state',
    },
  },
  {
    slug: 'pokerun',
    name: 'PokéRun',
    tagline: 'Treino de corrida com progressão de Pokémon, feito para um grupo de amigos se preparar para a São Silvestre.',
    year: '2026',
    role: 'Mobile',
    tags: ['Kotlin', 'Jetpack Compose', 'Android', 'Firebase', 'Firestore', 'Mobile', 'Testes'],
    desc: 'App Android com plano de treino até a data da prova, XP por corrida, ranking semanal do grupo e um parceiro Pokémon que evolui com o treino.',
    shot: 'Três telas do PokéRun no celular: ranking do grupo, a contagem para a prova e o progresso da temporada',
    links: { repo: 'https://github.com/HgGabriel/pokerun-app' },
    image: 'projects/pokerun/pokerun-capa.webp',
    thumb: 'projects/pokerun/pokerun-thumb.webp',
    accent: '#0ea5e9',
    accentSoft: 'rgba(14, 165, 233, 0.12)',
    en: {
      tagline: 'Running training with Pokémon-style progress, built for a group of friends preparing for the São Silvestre race.',
      desc: 'An Android app with a training plan up to race day, XP for every run, a weekly group ranking and a Pokémon partner that grows with your training.',
      shot: 'Three PokéRun screens on a phone: the group ranking, the race countdown and season progress',
    },
  },
  {
    slug: 'credit-api',
    name: 'API de Crédito',
    tagline: 'API REST em Kotlin que cadastra clientes, recebe pedidos de crédito e aprova ou reprova cada um na hora.',
    year: '2026',
    role: 'Back-End',
    tags: ['Kotlin', 'Spring Boot', 'API', 'Docker', 'Testes', 'Autenticação'],
    desc: 'API REST com Spring Boot que analisa cada pedido de crédito pela renda do cliente, com validação, erros padronizados, 40 testes e demo ao vivo no Swagger.',
    shot: 'Swagger da API de Crédito com os endpoints de clientes e de crédito',
    links: { demo: 'https://credit-api-demo.onrender.com', repo: 'https://github.com/HgGabriel/credit-application-system' },
    image: 'projects/credit-api/credit-api-capa.webp',
    thumb: 'projects/credit-api/credit-api-thumb.webp',
    accent: '#c026d3',
    accentSoft: 'rgba(192, 38, 211, 0.12)',
    en: {
      tagline: 'A Kotlin REST API that registers customers, takes credit requests and approves or rejects each one on the spot.',
      desc: 'A Spring Boot REST API that analyses each credit request against the customer\'s income, with validation, standard errors, 40 tests and a live Swagger demo.',
      shot: 'Swagger page of the Credit API with the customer and credit endpoints',
    },
  },
  {
    slug: 'produtos-naturais',
    name: 'Loja de Produtos Naturais',
    tagline: 'Loja virtual de cosméticos, alimentos e suplementos naturais, em que cada categoria veste a loja com as próprias cores.',
    year: '2025',
    role: 'Front-End',
    tags: ['React', 'TypeScript', 'Vite', 'Web', 'E-commerce', 'Acessibilidade', 'UI/UX'],
    desc: 'Loja em React e TypeScript com tema de cores por categoria, busca, favoritos, carrinho salvo no navegador e tradução para Libras com o VLibras.',
    shot: 'Três telas da loja, uma para cada categoria, cada uma com o próprio tema de cores',
    links: {
      demo: 'https://ldw-produtos-naturais.vercel.app',
      repo: 'https://github.com/HgGabriel/LDW-ProdutosNaturais',
      figma: 'https://www.figma.com/community/file/1491615932112325991',
    },
    image: 'projects/produtos-naturais/produtos-naturais-capa.webp',
    thumb: 'projects/produtos-naturais/produtos-naturais-thumb.webp',
    accent: '#65a30d',
    accentSoft: 'rgba(101, 163, 13, 0.12)',
    en: {
      tagline: 'An online store for natural cosmetics, food and supplements, where each category dresses the store in its own colors.',
      desc: 'A React and TypeScript store with a color theme per category, search, favorites, a cart saved in the browser and Brazilian Sign Language translation with VLibras.',
      shot: 'Three store screens, one per category, each with its own color theme',
    },
  },
]

export const minorProjects: MinorProject[] = [
  {
    slug: 'projeto-menor-um',
    name: 'Projeto Menor Um',
    year: '2024',
    role: 'Front-End',
    tags: ['React', 'CSS', 'Web', 'Landing Page', 'UI/UX'],
    desc: 'Resumo curto do projeto para a listagem.',
    shot: 'screenshot',
    links: { demo: '#', repo: '#' },
    long: 'Descrição mais completa do projeto: o que ele faz, por que foi construído e o que você aprendeu no processo. Dois ou três parágrafos curtos funcionam bem aqui.',
    highlights: [
      'Primeiro destaque técnico ou funcional do projeto.',
      'Segundo destaque — uma decisão de arquitetura, uma feature interessante.',
      'Terceiro destaque — resultado, aprendizado ou métrica.',
    ],
  },
  {
    slug: 'projeto-menor-dois',
    name: 'Projeto Menor Dois',
    year: '2024',
    role: 'Full-Stack',
    tags: ['Node.js', 'Express', 'API', 'Ferramenta', 'Autenticação'],
    desc: 'Resumo curto do projeto para a listagem.',
    shot: 'screenshot',
    links: { repo: '#' },
    long: 'Descrição mais completa do projeto: o que ele faz, por que foi construído e o que você aprendeu no processo.',
    highlights: [
      'Primeiro destaque técnico ou funcional do projeto.',
      'Segundo destaque — uma decisão de arquitetura, uma feature interessante.',
    ],
  },
  {
    slug: 'projeto-menor-tres',
    name: 'Projeto Menor Três',
    year: '2023',
    role: 'Front-End',
    tags: ['JavaScript', 'HTML', 'CSS', 'Web', 'Jogo', 'Acessibilidade'],
    desc: 'Resumo curto do projeto para a listagem.',
    shot: 'screenshot',
    links: { demo: '#' },
    long: 'Descrição mais completa do projeto: o que ele faz, por que foi construído e o que você aprendeu no processo.',
    highlights: [
      'Primeiro destaque técnico ou funcional do projeto.',
      'Segundo destaque — uma decisão de arquitetura, uma feature interessante.',
    ],
  },
  {
    slug: 'projeto-menor-quatro',
    name: 'Projeto Menor Quatro',
    year: '2023',
    role: 'Back-End',
    tags: ['Node.js', 'SQLite', 'Desktop', 'Ferramenta', 'Performance'],
    desc: 'Resumo curto do projeto para a listagem.',
    shot: 'screenshot',
    links: { repo: '#' },
    long: 'Descrição mais completa do projeto: o que ele faz, por que foi construído e o que você aprendeu no processo.',
    highlights: [
      'Primeiro destaque técnico ou funcional do projeto.',
      'Segundo destaque — uma decisão de arquitetura, uma feature interessante.',
    ],
  },
]

export type Project = FeaturedProject | MinorProject
export const allProjects: Project[] = [...featuredProjects, ...minorProjects]

/** Recomendados: rankeia por nº de tags em comum; completa com os demais se faltar. */
export function getRecommendedProjects(slug: string, limit = 4): Project[] {
  const current = allProjects.find((p) => p.slug === slug)
  const others = allProjects.filter((p) => p.slug !== slug)
  if (!current) return others.slice(0, limit)

  const score = (p: Project) => p.tags.filter((t) => current.tags.includes(t)).length

  return others
    .map((p, i) => ({ p, s: score(p), i }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .slice(0, limit)
    .map((r) => r.p)
}

export const experience: Experience[] = [
  {
    period: 'Mai 2024 — Atual',
    role: 'Desenvolvedor Trainee',
    org: 'Empresa de dados e tecnologia',
    logo: '',
    stack: ['React', 'TypeScript', 'C#', '.NET', 'SQL', 'Azure DevOps'],
    activities: [
      {
        title: 'Aplicação web do front ao back',
        body: 'Desenvolvo as telas e a API de uma aplicação com módulos de ferramentas e um dashboard. No front uso React com TypeScript, e no back, .NET com C#.',
        tags: ['React', 'TypeScript', '.NET', 'C#'],
      },
      {
        title: 'Pipeline de CI/CD',
        body: 'Estruturei e implementei a lógica do pipeline no Azure DevOps. Cada mudança vai sozinha para o ambiente de desenvolvimento, e a ida para produção é liberada manualmente.',
        tags: ['Azure DevOps', 'CI/CD'],
      },
      {
        title: 'Deploy e infraestrutura',
        body: 'Sou o responsável pelo deploy e pela infraestrutura do serviço que desenvolvo, do ambiente de desenvolvimento até produção.',
        tags: ['Azure DevOps', 'Deploy'],
      },
      {
        title: 'Tratamento de dados com SQL',
        body: 'Escrevo scripts SQL para manipular e limpar os dados que a aplicação usa.',
        tags: ['SQL'],
      },
    ],
  },
]

export const education: Education[] = [
  {
    period: '2026',
    degree: 'Tecnólogo em Desenvolvimento de Software Multiplataforma',
    institution: 'Fatec',
    desc: 'Graduação tecnológica concluída em junho de 2026.',
  },
  {
    period: 'Em andamento',
    degree: 'Microsoft Certified: Azure AI Cloud Developer Associate (AI-200)',
    institution: 'Microsoft',
    desc: 'Em preparação para a prova de certificação.',
  },
]

export const skills = [
  'React',
  'TypeScript',
  'C#',
  '.NET',
  'SQL',
  'Azure DevOps',
  'Kotlin',
  'Tailwind',
  'Git',
]

export const hobbies: Hobby[] = [
  {
    title: 'Música',
    tag: 'HIP HOP',
    icon: <Music size={24} strokeWidth={1.7} />,
    body: 'Ouço de tudo, mas o hip hop domina a playlist — trilha sonora dos códigos, dos treinos e das mesas de RPG.',
  },
  {
    title: 'RPG de Mesa',
    tag: 'D&D',
    icon: <Dices size={24} strokeWidth={1.7} />,
    body: 'Jogo e mestro campanhas de Dungeons & Dragons. Adoro construir mundos, criar NPCs e conduzir histórias junto do grupo.',
  },
  {
    title: 'Corrida',
    tag: 'SÃO SILVESTRE',
    icon: <Footprints size={24} strokeWidth={1.7} />,
    body: 'Estou treinando para correr a minha primeira São Silvestre este ano. Um passo — e um quilômetro — de cada vez.',
  },
]

/**
 * Conteúdo traduzido por idioma. As listas acima (experience, education,
 * hobbies) são a versão em português; o inglês fica aqui.
 * Os projetos ainda são de exemplo e só existem em português por enquanto.
 */
const experienceEn: Experience[] = [
  {
    ...experience[0],
    period: 'May 2024 — Present',
    role: 'Trainee Developer',
    org: 'Data and technology company',
    activities: [
      {
        title: 'Web app, front to back',
        body: 'I build the screens and the API of an app with tool modules and a dashboard. The front end uses React with TypeScript, and the back end uses .NET with C#.',
        tags: ['React', 'TypeScript', '.NET', 'C#'],
      },
      {
        title: 'CI/CD pipeline',
        body: 'I designed and implemented the pipeline logic in Azure DevOps. Every change goes to the development environment automatically, and releases to production are approved manually.',
        tags: ['Azure DevOps', 'CI/CD'],
      },
      {
        title: 'Deploys and infrastructure',
        body: "I'm responsible for deploys and infrastructure for the service I build, from the development environment to production.",
        tags: ['Azure DevOps', 'Deploy'],
      },
      {
        title: 'Data work with SQL',
        body: 'I write SQL scripts to manipulate and clean the data the app uses.',
        tags: ['SQL'],
      },
    ],
  },
]

const educationEn: Education[] = [
  {
    period: '2026',
    degree: 'Technologist degree (Tecnólogo) in Multiplatform Software Development',
    institution: 'Fatec',
    desc: 'Completed in June 2026.',
  },
  {
    period: 'In progress',
    degree: 'Microsoft Certified: Azure AI Cloud Developer Associate (AI-200)',
    institution: 'Microsoft',
    desc: 'Preparing for the certification exam.',
  },
]

const hobbiesEn: Hobby[] = [
  {
    ...hobbies[0],
    title: 'Music',
    body: 'I listen to a bit of everything, but hip hop runs the playlist: the soundtrack to coding, training and RPG nights.',
  },
  {
    ...hobbies[1],
    title: 'Tabletop RPG',
    body: 'I play and run Dungeons & Dragons campaigns. I love building worlds, creating NPCs and telling stories with the group.',
  },
  {
    ...hobbies[2],
    title: 'Running',
    body: "I'm training to run my first São Silvestre this year. One step, and one kilometer, at a time.",
  },
]

export const content = {
  pt: { experience, education, hobbies },
  en: { experience: experienceEn, education: educationEn, hobbies: hobbiesEn },
}
