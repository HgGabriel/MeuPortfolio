import { Rocket, Workflow, type LucideIcon } from 'lucide-react'
import StackIcon from './StackIcon'
import { STACK_ICON_NAMES } from '../lib/stackIcons'
import { useIsLightTheme } from '../lib/useIsLightTheme'
import { tagLabel } from '../data'
import { useLang } from '../i18n'

interface StackTagProps {
  label: string
  /** Só para estados (por exemplo a borda vermelha da tecnologia escolhida); o visual base é sempre o mesmo. */
  className?: string
}

/** Conceitos sem logo próprio ganham um ícone genérico. */
const CONCEPT_ICONS: Partial<Record<string, LucideIcon>> = {
  'CI/CD': Workflow,
  Deploy: Rocket,
}

/** O chip de tecnologia do sistema de design, o mesmo em todo o site: ícone + nome quando a tag é uma tecnologia conhecida, só texto caso contrário. */
export default function StackTag({ label, className = '' }: StackTagProps) {
  const icon = STACK_ICON_NAMES[label]
  const Concept = CONCEPT_ICONS[label]
  const isLight = useIsLightTheme()
  const lang = useLang()

  return (
    <span
      className={`inline-flex h-7 items-center gap-1.5 rounded-full border border-line px-3 font-oswald text-label text-muted ${className}`}
    >
      {icon && <StackIcon name={icon} variant={isLight ? 'light' : 'dark'} className="size-[0.8125rem] shrink-0" />}
      {!icon && Concept && <Concept aria-hidden="true" size={13} strokeWidth={1.8} className="shrink-0" />}
      {tagLabel(label, lang)}
    </span>
  )
}
