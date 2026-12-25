import { featuredProjects, projectImage } from '../../../data'
import { useLang } from '../../../i18n'
import ProjectPageShell from '../ProjectPageShell'
import Watermark from '../../../components/Watermark'
import VideoPlayer from '../../../components/VideoPlayer'

const meta = featuredProjects.find((p) => p.slug === 'orcamentos')!
/** Início de cada trecho do vídeo, em segundos (mesmo roteiro do script que monta o vídeo). */
const CHAPTER_TIMES = [0, 3.6, 6.4, 12.6, 17.6]
const SHOTS = ['orcamentos-dashboard.webp', 'orcamentos-formulario.webp', 'orcamentos-auditoria.webp']

const copy = {
  pt: {
    tagline: meta.tagline,
    coverNote: 'Capturas da demo pública, com dados fictícios.',
    shots: [
      'Dashboard com valor orçado, produtos mais orçados e orçamentos recentes',
      'Formulário de novo orçamento com o resumo e o total ao lado',
      'Painel de administração com o registro de atividades',
    ],
    inUse: 'Em uso',
    video: {
      label: 'Navegação pelo sistema: dashboard, clientes, orçamento em PDF, novo orçamento e painel de administração',
      caption: 'Gravado na demo pública, que roda sem servidor e com dados fictícios.',
    },
    chapters: ['Dashboard', 'Clientes', 'Orçamentos', 'Novo orçamento', 'Administração'],
    sections: [
      {
        label: 'CONTEXTO',
        title: 'Do cadastro ao PDF',
        body: 'Um sistema interno para uma empresa de representação comercial. A equipe cadastra clientes, representantes e produtos, monta os orçamentos e envia cada um ao cliente como um PDF já formatado, com itens, condições e validade.',
      },
      {
        label: 'A SOLUÇÃO',
        title: 'Orçamento em três passos',
        body: 'O formulário divide o orçamento em representante, produtos e condições comerciais. Ao escolher o representante, o cliente dele já aparece, e o resumo ao lado mostra o que falta e o total. O dashboard junta o valor orçado nos últimos meses, os produtos mais orçados e os orçamentos recentes.',
      },
      {
        label: 'POR DENTRO',
        title: 'Firebase com acesso controlado',
        body: 'React com TypeScript e Material UI sobre Firebase Auth e Firestore. Só entra quem está numa lista de acesso, com papel de usuário ou administrador, e as regras do Firestore têm testes rodando no emulador. O PDF é gerado no próprio navegador com react-pdf.',
      },
      {
        label: 'ADMINISTRAÇÃO',
        title: 'Auditoria e lixeira',
        body: 'Cada criação, edição e exclusão fica registrada com quem fez e quando. O que é excluído vai para uma lixeira, de onde o administrador pode restaurar.',
      },
    ],
  },
  en: {
    tagline: meta.en?.tagline ?? meta.tagline,
    coverNote: 'Screenshots from the public demo, with made-up data.',
    shots: [
      'Dashboard with quoted value, most quoted products and recent quotes',
      'New quote form with the summary and total on the side',
      'Admin panel with the activity log',
    ],
    inUse: 'In use',
    video: {
      label: 'Walkthrough of the system: dashboard, clients, a quote as PDF, a new quote and the admin panel',
      caption: 'Recorded on the public demo, which runs without a server and with made-up data.',
    },
    chapters: ['Dashboard', 'Clients', 'Quotes', 'New quote', 'Admin'],
    sections: [
      {
        label: 'CONTEXT',
        title: 'From records to PDF',
        body: 'An internal system for a sales representation company. The team keeps records of clients, sales reps and products, builds quotes and sends each one to the client as a formatted PDF with items, terms and validity.',
      },
      {
        label: 'THE SOLUTION',
        title: 'A quote in three steps',
        body: "The form splits a quote into sales rep, products and commercial terms. Picking the rep brings up their client, and the summary on the side shows what's missing and the total. The dashboard brings together the quoted value over recent months, the most quoted products and the latest quotes.",
      },
      {
        label: 'UNDER THE HOOD',
        title: 'Firebase with controlled access',
        body: 'React with TypeScript and Material UI on top of Firebase Auth and Firestore. Only people on an access list can sign in, as a user or an admin, and the Firestore rules have tests running on the emulator. The PDF is generated in the browser with react-pdf.',
      },
      {
        label: 'ADMIN',
        title: 'Audit log and recycle bin',
        body: 'Every create, edit and delete is logged with who did it and when. Deleted items go to a recycle bin, where an admin can restore them.',
      },
    ],
  },
}

/** Assinatura: split-screen — telas fixas à esquerda, narrativa rolando à direita. */
export default function Orcamentos() {
  const c = copy[useLang()]
  const base = `${import.meta.env.BASE_URL}projects/orcamentos/`

  return (
    <ProjectPageShell meta={meta}>
      <Watermark direction="up" duration={650} distance={24}>
        <h1 className="mb-4 font-poppins text-[2.375rem] leading-[1.05] font-extrabold tracking-[-0.0938rem] text-fg sm:text-[3.125rem]">
          {meta.name}
        </h1>
        <p className="mb-12 max-w-[35rem] text-[1.0625rem] leading-[1.8] text-muted">{c.tagline}</p>
      </Watermark>

      <Watermark direction="up" duration={650} delay={120} distance={24}>
        <figure className="m-0 mb-16">
          <div className="aspect-[16/9] overflow-hidden rounded-[0.875rem] border border-line bg-(--accent-project-soft)">
            <img src={projectImage(meta.slug)} alt={meta.shot} className="size-full object-cover" />
          </div>
          <figcaption className="mt-3 text-[0.8125rem] text-muted">{c.coverNote}</figcaption>
        </figure>
      </Watermark>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* Telas fixas no scroll (desktop) */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="flex flex-col gap-5">
            {SHOTS.map((file, i) => (
              <Watermark key={file} direction="left" duration={650} delay={i * 90} distance={24}>
                <div className="aspect-[1366/768] overflow-hidden rounded-[0.875rem] border border-line bg-(--accent-project-soft)">
                  <img src={`${base}${file}`} alt={c.shots[i]} loading="lazy" className="size-full object-cover" />
                </div>
              </Watermark>
            ))}
          </div>
        </div>

        {/* Narrativa */}
        <div className="flex flex-col gap-14">
          {c.sections.map((s, i) => (
            <Watermark key={s.label} direction="up" duration={600} delay={i * 60} distance={22}>
              <div className="mb-3 font-oswald text-[0.7812rem] tracking-[0.125rem] text-(--accent-project)">{s.label}</div>
              <h2 className="mb-4 font-poppins text-[1.625rem] font-semibold tracking-[-0.0312rem] text-fg">{s.title}</h2>
              <p className="m-0 text-[1rem] leading-[1.85] text-muted">{s.body}</p>
            </Watermark>
          ))}
        </div>
      </div>

      {/* Em uso: vídeo gravado na demo */}
      <div className="mt-16 border-t border-line pt-12">
        <div className="mb-6 font-oswald text-[0.8125rem] tracking-[0.125rem] text-(--accent-project) uppercase">{c.inUse}</div>
        <Watermark direction="up" duration={650} distance={24}>
          <figure className="m-0">
            <VideoPlayer
              src={`${base}orcamentos-uso.mp4`}
              poster={`${base}orcamentos-uso-poster.webp`}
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
