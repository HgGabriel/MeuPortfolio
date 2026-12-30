import { useLang } from './i18n'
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
/** Foto da página Sobre, dentro de public/ (ex: 'about/hiago.webp'). Vazio = quadro com as iniciais. */
export const aboutPhoto = 'about/hiago.webp'

export const cvUrl = `${import.meta.env.BASE_URL}cv-hiago-gabriel.pdf`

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

/** Nome do projeto no idioma atual (para as páginas que usam o projeto cru). */
export function ProjectName({ p }: { p: ProjectBase }) {
  const lang = useLang()
  return <>{localizeProject(p, lang).name}</>
}

export interface ProjectLinks {
  demo?: string
  repo?: string
  /** Arquivo do design no Figma, quando o projeto tem um. */
  figma?: string
}

/** Textos traduzidos de um projeto. O que faltar cai no português. */
export interface ProjectTranslation {
  /** Nome em inglês, só quando o nome não é próprio. */
  name?: string
  role?: string
  desc?: string
  shot?: string
  tagline?: string
  long?: string
  highlights?: string[]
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

/** Tags que mudam de nome no inglês. As outras (nomes de tecnologia) ficam iguais. */
const TAG_EN: Record<string, string> = {
  Autenticação: 'Authentication',
  Testes: 'Tests',
  Dados: 'Data',
  IA: 'AI',
  Acessibilidade: 'Accessibility',
  Jogo: 'Game',
}

/** Nome da tag para exibir no idioma atual (o filtro continua usando o nome original). */
export function tagLabel(tag: string, lang: string): string {
  return lang === 'en' ? (TAG_EN[tag] ?? tag) : tag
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
  /** Caminho da logo da empresa (ex: 'logos/empresa.svg', dentro de public/). Vazio = usa o ícone de maleta. */
  logo?: string
  /** Versão da logo para o tema escuro, se a original some no fundo escuro. */
  logoDark?: string
  /** A logo já é um ícone quadrado: ocupa o quadro todo, sem margem. */
  logoFill?: boolean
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
      name: 'Quote System',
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
      name: 'AI Bot for Discord',
      tagline: 'A bot that chats with AI, understands images and finds GIFs, ready for any server.',
      desc: 'A Discord bot with Google Gemini, image understanding, Tenor GIFs and voice commands, with a configurable personality.',
      shot: 'Simulated chat in a Discord server talking to the bot',
    },
  },
  {
    slug: 'xgboost',
    name: 'Previsão de Ruptura de Estoque',
    tagline: 'A matemática do XGBoost escrita à mão a partir do paper, com árvores do scikit-learn, para prever quais produtos vão faltar.',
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
      name: 'Stockout Prediction',
      tagline: "XGBoost's boosting math written by hand from the paper, on scikit-learn trees, to predict which products will run out.",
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
      name: 'Ancine Open Data',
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
      name: 'Credit API',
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
      name: 'Natural Products Store',
      tagline: 'An online store for natural cosmetics, food and supplements, where each category dresses the store in its own colors.',
      desc: 'A React and TypeScript store with a color theme per category, search, favorites, a cart saved in the browser and Brazilian Sign Language translation with VLibras.',
      shot: 'Three store screens, one per category, each with its own color theme',
    },
  },
]

export const minorProjects: MinorProject[] = [
  {
    slug: 'yume-recipes',
    name: 'Yume Recipes',
    year: '2025',
    role: 'Front-End',
    tags: ['React', 'TypeScript', 'Vite', 'Web', 'UI/UX'],
    desc: 'Site de receitas japonesas com busca, filtros por ingrediente e estação e favoritos salvos no navegador.',
    shot: 'Página inicial do Yume Recipes com o carrossel de receitas em destaque',
    links: { demo: 'https://yume-recipes.vercel.app', repo: 'https://github.com/HgGabriel/yume-recipes' },
    image: 'projects/yume-recipes/yume-recipes-capa.webp',
    long: 'Um site de receitas japonesas feito em React e TypeScript. A página inicial abre com um carrossel de destaques, e dá para buscar receitas pelo nome, filtrar por ingrediente ou pela estação do ano e guardar as favoritas, que ficam salvas no navegador.',
    highlights: [
      'Carrossel de destaques com Swiper e página de detalhes com ingredientes e modo de preparo.',
      'Busca pelo nome e filtros por ingrediente e por estação: primavera, verão, outono e inverno.',
      'Favoritos salvos no localStorage, sem precisar de conta.',
      'Estilos em SCSS Modules e rotas com React Router.',
    ],
    en: {
      desc: 'A Japanese recipe site with search, filters by ingredient and season, and favorites saved in the browser.',
      shot: 'Yume Recipes home page with the featured recipe carousel',
      long: 'A Japanese recipe site built with React and TypeScript. The home page opens with a carousel of featured dishes, and you can search recipes by name, filter by ingredient or season, and keep your favorites, which are saved in the browser.',
      highlights: [
        'Featured carousel with Swiper and a details page with ingredients and steps.',
        'Search by name and filters by ingredient and by season: spring, summer, autumn and winter.',
        'Favorites saved to localStorage, with no account needed.',
        'Styles in SCSS Modules and routing with React Router.',
      ],
    },
  },
  {
    slug: 'rpg-de-domingo',
    name: 'RPG de Domingo',
    year: '2024',
    role: 'Front-End',
    tags: ['React', 'TypeScript', 'Vite', 'Docker', 'API', 'Web', 'Jogo'],
    desc: 'Site para consultar monstros e itens de RPG de mesa, com busca que filtra enquanto você digita.',
    shot: 'Busca de monstros do RPG de Domingo com a ficha de um monstro aberta',
    links: { demo: 'https://rpg-de-domingo.vercel.app', repo: 'https://github.com/HgGabriel/rpg-de-domingo' },
    image: 'projects/rpg-de-domingo/rpg-de-domingo-capa.webp',
    long: 'Um site para consultar monstros e itens de RPG de mesa durante as sessões de domingo. Ele busca as listas numa API pública de RPG, filtra enquanto você digita e mostra a ficha completa do monstro escolhido, com pontos de vida, classe de armadura, atributos e ações, ou os detalhes do item, como preço, dano e raridade.',
    highlights: [
      'Dados de uma API pública de RPG, lidos com Axios.',
      'Cada lista é buscada uma vez e filtrada no navegador, com um hook de debounce feito à mão e cache das fichas já abertas.',
      'Ambiente de desenvolvimento com Dockerfile e Dev Container.',
      'Desenvolvido em branches, com pull requests no GitHub.',
    ],
    en: {
      desc: 'A site to look up tabletop RPG monsters and items, with a search that filters as you type.',
      shot: 'RPG de Domingo monster search with a monster sheet open',
      long: 'A site to look up tabletop RPG monsters and items during our Sunday sessions. It loads the lists from a public RPG API, filters as you type and shows the chosen monster\'s full sheet, with hit points, armor class, ability scores and actions, or the item\'s details, such as price, damage and rarity.',
      highlights: [
        'Data from a public RPG API, fetched with Axios.',
        'Each list is fetched once and filtered in the browser, with a hand-written debounce hook and a cache of the sheets already opened.',
        'Development environment with a Dockerfile and a Dev Container.',
        'Built in branches, with pull requests on GitHub.',
      ],
    },
  },
  {
    slug: 'pln-estudos',
    name: 'Estudos de PLN',
    year: '2025',
    role: 'Dados',
    tags: ['Python', 'NLTK', 'scikit-learn', 'TensorFlow', 'IA'],
    desc: 'Notebooks da disciplina de Processamento de Linguagem Natural: análise de corpus, sentimentos, classificação de texto e redes neurais.',
    shot: 'Gráficos dos notebooks: advérbios nas obras de Machado de Assis, classes gramaticais e uma matriz de confusão',
    links: { repo: 'https://github.com/HgGabriel/PLN-P1.2025' },
    image: 'projects/pln-estudos/pln-estudos-capa.webp',
    long: 'Os notebooks da disciplina de Processamento de Linguagem Natural da faculdade, em Python. Começam com análise quantitativa e estatística de um corpus com obras de Machado de Assis, passam por análise de sentimentos e classificação de texto e terminam com uma rede neural para texto.',
    highlights: [
      'Análise de corpus com NLTK: frequência de palavras, estatística descritiva e relevância de termos.',
      'Análise de sentimentos com o VADER do NLTK.',
      'Classificação de texto com TF-IDF, comparando Naive Bayes, regressão logística e SVM no scikit-learn.',
      'Uma rede neural para texto com TensorFlow e Keras. Os exemplos de classificação usam bases pequenas, feitas para a aula.',
    ],
    en: {
      name: 'NLP Studies',
      role: 'Data',
      desc: 'Notebooks from a Natural Language Processing course: corpus analysis, sentiment, text classification and neural networks.',
      shot: 'Charts from the notebooks: adverbs in Machado de Assis\'s works, parts of speech and a confusion matrix',
      long: 'The notebooks from the Natural Language Processing course at college, in Python. They start with quantitative and statistical analysis of a corpus of Machado de Assis\'s works, move on to sentiment analysis and text classification, and end with a neural network for text.',
      highlights: [
        'Corpus analysis with NLTK: word frequency, descriptive statistics and term relevance.',
        'Sentiment analysis with NLTK\'s VADER.',
        'Text classification with TF-IDF, comparing Naive Bayes, logistic regression and SVM in scikit-learn.',
        'A neural network for text with TensorFlow and Keras. The classification examples use small datasets made for class.',
      ],
    },
  },
  {
    slug: 'brazookapp',
    name: 'BrazookApp',
    year: '2023',
    role: 'Mobile',
    tags: ['Kotlin', 'Jetpack Compose', 'Android', 'Material 3', 'MVVM'],
    desc: 'App Android para descobrir filmes, séries, livros e jogos brasileiros e acompanhar o próprio progresso em cada um.',
    shot: 'Três telas do BrazookApp: progresso de leitura de um livro, a página de filmes e o status de um jogo',
    links: { repo: 'https://github.com/HgGabriel/BrazookApp' },
    image: 'projects/brazookapp/brazookapp-capa.webp',
    long: 'Um app Android para quem perde tempo demais escolhendo o que ver, ler ou jogar, com um catálogo só de obras brasileiras. Começou em 2023 e foi refeito em 2026, com uma arquitetura nova e um visual próprio para cada categoria: filmes, séries, livros e jogos.',
    highlights: [
      'Interface toda em Jetpack Compose com Material 3, tema claro e escuro e uma cor de destaque por categoria.',
      'Uma Activity só, com navegação em Compose, e arquitetura MVVM com Repository e ViewModel.',
      'Progresso salvo no aparelho com DataStore: episódios vistos por série, páginas lidas por livro e status de cada jogo.',
      'Busca e filtro por gênero sobre um catálogo local, com um modelo de dados comum a todas as mídias.',
    ],
    en: {
      desc: 'An Android app to discover Brazilian movies, shows, books and games, and track your own progress in each one.',
      shot: 'Three BrazookApp screens: a book\'s reading progress, the movies page and a game\'s status',
      long: 'An Android app for people who spend too long choosing what to watch, read or play, with a catalog of Brazilian works only. It started in 2023 and was rebuilt in 2026, with a new architecture and its own look for each category: movies, shows, books and games.',
      highlights: [
        'UI built entirely with Jetpack Compose and Material 3, with light and dark themes and an accent color per category.',
        'A single Activity with Compose navigation, and an MVVM architecture with a Repository and ViewModels.',
        'Progress saved on the device with DataStore: episodes watched per show, pages read per book and each game\'s status.',
        'Search and genre filters over a local catalog, with one data model shared by every kind of media.',
      ],
    },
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
    role: 'Desenvolvedor Full-Stack',
    org: 'MATH Group',
    logo: 'logos/math-group.webp',
    logoFill: true,
    stack: ['React', 'TypeScript', 'C#', '.NET', 'SQL', 'Azure DevOps'],
    activities: [
      {
        title: 'Aplicação web do front ao back',
        body: 'Desenvolvo as telas em React e a API em .NET de uma aplicação com módulos de ferramentas e dashboard.',
        tags: ['React', 'TypeScript', '.NET', 'C#'],
      },
      {
        title: 'Pipeline de CI/CD',
        body: 'Estruturei o pipeline no Azure DevOps: deploy automático em desenvolvimento e liberação manual para produção.',
        tags: ['Azure DevOps', 'CI/CD'],
      },
      {
        title: 'Deploy e infraestrutura',
        body: 'Cuido do deploy e da infraestrutura do serviço, do desenvolvimento até produção.',
        tags: ['Azure DevOps', 'Deploy'],
      },
      {
        title: 'Tratamento de dados com SQL',
        body: 'Escrevo scripts SQL para manipular e limpar os dados da aplicação.',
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
    tag: 'CORRIDA DE RUA',
    icon: <Footprints size={24} strokeWidth={1.7} />,
    body: 'Treino para provas de rua, um passo — e um quilômetro — de cada vez.',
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
    role: 'Full-Stack Developer',
    org: 'MATH Group',
    activities: [
      {
        title: 'Web app, front to back',
        body: 'I build the React screens and the .NET API of an app with tool modules and a dashboard.',
        tags: ['React', 'TypeScript', '.NET', 'C#'],
      },
      {
        title: 'CI/CD pipeline',
        body: 'I built the Azure DevOps pipeline: automatic deploys to development, manual release to production.',
        tags: ['Azure DevOps', 'CI/CD'],
      },
      {
        title: 'Deploys and infrastructure',
        body: 'I own deploys and infrastructure for the service, from development to production.',
        tags: ['Azure DevOps', 'Deploy'],
      },
      {
        title: 'Data work with SQL',
        body: 'I write SQL scripts to shape and clean the app\'s data.',
        tags: ['SQL'],
      },
    ],
  },
]

const educationEn: Education[] = [
  {
    period: '2026',
    degree: 'Undergraduate Degree (Tecnólogo) in Multiplatform Software Development',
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
    tag: 'STREET RACES',
    body: 'I train for street races, one step, and one kilometer, at a time.',
  },
]

export const content = {
  pt: { experience, education, hobbies },
  en: { experience: experienceEn, education: educationEn, hobbies: hobbiesEn },
}
