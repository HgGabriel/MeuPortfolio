import { useTranslation } from 'react-i18next'
import { localizeProject, projectImage } from '../../data'
import type { MinorProject } from '../../data'
import ProjectPageShell from './ProjectPageShell'
import Watermark from '../../components/Watermark'
import { useLang } from '../../i18n'

interface GenericProjectPageProps {
  project: MinorProject
}

/** Template data-driven usado pelos projetos menores (sem página exclusiva). */
export default function GenericProjectPage({ project: base }: GenericProjectPageProps) {
  const { t } = useTranslation()
  const project = localizeProject(base, useLang())
  return (
    <ProjectPageShell meta={project}>
      <Watermark direction="up" duration={650} distance={24}>
        <h1 className="mb-5 font-oswald text-display-page font-bold tracking-display text-fg">
          {project.name}
        </h1>
        <p className="mb-10 max-w-[40rem] text-lead leading-[1.8] text-muted">{project.long}</p>
      </Watermark>

      <Watermark direction="up" duration={650} delay={120} distance={24} still>
        <div className="mb-10 aspect-[16/9] overflow-hidden rounded-lg border border-line bg-card">
          <img src={projectImage(project.slug)} alt={project.shot} className="size-full object-cover" />
        </div>
      </Watermark>

      <Watermark direction="up" duration={650} delay={200} distance={24} still>
        <div className="mb-4 font-oswald text-label tracking-label text-accent-ink">{t('projectPage.highlights')}</div>
        <ul className="m-0 flex list-none flex-col gap-4 p-0">
          {project.highlights.map((h) => (
            <li key={h} className="flex items-start gap-[0.875rem] text-body leading-[1.7] text-muted">
              <span className="mt-[0.6875rem] h-[0.125rem] w-[1.375rem] shrink-0 bg-accent" />
              {h}
            </li>
          ))}
        </ul>
      </Watermark>
    </ProjectPageShell>
  )
}
