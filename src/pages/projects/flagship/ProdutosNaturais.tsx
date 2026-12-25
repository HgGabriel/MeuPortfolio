import { featuredProjects, projectImage } from '../../../data'
import { useLang } from '../../../i18n'
import ProjectPageShell from '../ProjectPageShell'
import Watermark from '../../../components/Watermark'

const meta = featuredProjects.find((p) => p.slug === 'produtos-naturais')!

/** Capturas reais da demo publicada na Vercel (public/projects/produtos-naturais/). */
const SCREENS: { file: string; pt: string; en: string }[] = [
  { file: 'produtos-naturais-cosmeticos.webp', pt: 'Cosméticos: a loja inteira em tons de rosa', en: 'Cosmetics: the whole store in shades of pink' },
  { file: 'produtos-naturais-suplementos.webp', pt: 'Suplementos: o mesmo layout com o tema azul', en: 'Supplements: the same layout with the blue theme' },
  { file: 'produtos-naturais-produto.webp', pt: 'Página do produto com avaliação e abas de detalhes', en: 'Product page with rating and detail tabs' },
  { file: 'produtos-naturais-confirmacao.webp', pt: 'Confirmação antes de mexer no carrinho', en: 'Confirmation before changing the cart' },
  { file: 'produtos-naturais-carrinho.webp', pt: 'Carrinho com entrega ou retirada, cupom e resumo do pedido', en: 'Cart with delivery or pickup, coupon and order summary' },
]

const copy = {
  pt: {
    tagline: meta.tagline,
    coverNote: 'Capturas reais da demo: cada categoria troca as cores da loja.',
    inUse: 'Em uso',
    highlight: { value: '3', label: 'temas', detail: 'Cosméticos, alimentos e suplementos, cada categoria com as próprias cores, trocadas na hora pelo menu.' },
    stats: [
      { value: '50', label: 'produtos' },
      { value: '5', label: 'telas' },
    ],
    sections: [
      {
        title: 'Contexto',
        body: 'Projeto da disciplina de desenvolvimento web da faculdade: uma loja virtual de produtos naturais, com cosméticos, alimentos e suplementos, construída do zero em React e TypeScript.',
      },
      {
        title: 'Solução',
        body: 'Vitrine com destaques e promoções por categoria, busca por nome, página do produto com avaliação e abas de detalhes, lista de favoritos e um carrinho com quantidade, entrega ou retirada na loja, cupom e resumo do pedido. Não há backend: os valores são calculados no navegador e a finalização da compra é simulada.',
      },
      {
        title: 'Tema por categoria',
        body: 'Trocar de categoria muda as cores da loja inteira. O estado global grava as cores da categoria escolhida em variáveis CSS na raiz da página, e os componentes só leem essas variáveis, sem saber de que categoria se trata. Uma categoria nova pede só um novo conjunto de cores.',
      },
      {
        title: 'Decisões técnicas',
        body: 'React com TypeScript e Vite, React Router para as telas e CSS Modules para os estilos. Categoria, busca, carrinho e favoritos ficam num React Context e são salvos no localStorage, então o carrinho continua lá depois de recarregar a página. SweetAlert2 confirma cada mudança no carrinho, e o deploy é na Vercel.',
      },
      {
        title: 'Acessibilidade',
        body: 'A loja tem o VLibras, o widget do governo federal que traduz o conteúdo da página para Libras com um avatar.',
      },
    ],
  },
  en: {
    tagline: meta.en?.tagline ?? meta.tagline,
    coverNote: 'Real screenshots of the demo: each category changes the store\'s colors.',
    inUse: 'In use',
    highlight: { value: '3', label: 'themes', detail: 'Cosmetics, food and supplements, each category with its own colors, switched instantly from the menu.' },
    stats: [
      { value: '50', label: 'products' },
      { value: '5', label: 'screens' },
    ],
    sections: [
      {
        title: 'Context',
        body: 'A project for the web development course at college: an online store for natural products, with cosmetics, food and supplements, built from scratch in React and TypeScript.',
      },
      {
        title: 'Solution',
        body: 'A storefront with featured items and deals per category, search by name, a product page with rating and detail tabs, a favorites list and a cart with quantities, delivery or store pickup, a coupon and an order summary. There is no backend: totals are calculated in the browser and checkout is simulated.',
      },
      {
        title: 'Theme per category',
        body: 'Switching categories changes the colors of the whole store. The global state writes the chosen category\'s colors to CSS variables at the root of the page, and components only read those variables, without knowing which category is active. A new category only needs a new set of colors.',
      },
      {
        title: 'Technical decisions',
        body: 'React with TypeScript and Vite, React Router for the screens and CSS Modules for styling. Category, search, cart and favorites live in a React Context and are saved to localStorage, so the cart is still there after a page reload. SweetAlert2 confirms every cart change, and it is deployed on Vercel.',
      },
      {
        title: 'Accessibility',
        body: 'The store includes VLibras, the Brazilian government widget that translates the page content into Brazilian Sign Language with an avatar.',
      },
    ],
  },
}

/** Assinatura: loja web — a troca de tema no topo e as telas em grade de navegador. */
export default function ProdutosNaturais() {
  const lang = useLang()
  const c = copy[lang]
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
          <div className="rounded-[0.875rem] border border-(--accent-project) bg-(--accent-project-soft) p-6">
            <div className="flex items-baseline gap-3">
              <span className="font-poppins text-[3rem] leading-none font-extrabold text-(--accent-project) sm:text-[3.75rem]">{c.highlight.value}</span>
              <span className="font-oswald text-[0.9375rem] tracking-[0.0625rem] text-fg uppercase">{c.highlight.label}</span>
            </div>
            <p className="m-0 mt-3 text-[0.9375rem] leading-[1.7] text-muted">{c.highlight.detail}</p>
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
            <img src={projectImage(meta.slug)} alt={lang === 'en' ? (meta.en?.shot ?? meta.shot) : meta.shot} className="size-full object-cover" />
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
        <div className="mb-6 font-oswald text-[0.8125rem] tracking-[0.125rem] text-(--accent-project) uppercase">{c.inUse}</div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SCREENS.map((sc, i) => (
            <Watermark key={sc.file} direction="up" duration={600} delay={(i % 2) * 60} distance={20}>
              <figure className="m-0">
                <div className="overflow-hidden rounded-[0.75rem] border border-line bg-card shadow-lg">
                  <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
                    <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                    <span className="size-2.5 rounded-full bg-[#febc2e]" />
                    <span className="size-2.5 rounded-full bg-[#28c840]" />
                  </div>
                  <img
                    src={`${base}projects/produtos-naturais/${sc.file}`}
                    alt={lang === 'en' ? sc.en : sc.pt}
                    loading="lazy"
                    className="block w-full"
                  />
                </div>
                <figcaption className="mt-3 text-[0.8125rem] text-muted">{lang === 'en' ? sc.en : sc.pt}</figcaption>
              </figure>
            </Watermark>
          ))}
        </div>
      </div>
    </ProjectPageShell>
  )
}
