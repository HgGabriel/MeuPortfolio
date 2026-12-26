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
        <h1 className="mb-5 font-poppins text-[2.25rem] leading-[1.05] font-extrabold tracking-[-0.0938rem] text-fg sm:text-[3rem] lg:text-[3.5rem]">
          {project.name}
        </h1>
        <p className="mb-10 max-w-[40rem] text-[1.0625rem] leading-[1.8] text-muted">{project.long}</p>
      </Watermark>

      <Watermark direction="up" duration={650} delay={120} distance={24}>
        <div className="mb-10 aspect-[16/9] overflow-hidden rounded-[0.875rem] border border-line bg-card">
          <img src={projectImage(project.slug)} alt={project.shot} className="size-full object-cover" />
        </div>
      </Watermark>

      <Watermark direction="up" duration={650} delay={200} distance={24}>
        <div className="mb-4 font-oswald text-[0.8125rem] tracking-[0.125rem] text-accent">{t('projectPage.highlights')}</div>
        <ul className="m-0 flex list-none flex-col gap-4 p-0">
          {project.highlights.map((h) => (
            <li key={h} className="flex items-start gap-[0.875rem] text-[0.9688rem] leading-[1.7] text-muted">
              <span className="mt-[0.6875rem] h-[0.125rem] w-[1.375rem] shrink-0 bg-accent" />
              {h}
            </li>
          ))}
        </ul>
      </Watermark>
    </ProjectPageShell>
  )
}
