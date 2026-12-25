import { Rocket, Workflow, type LucideIcon } from 'lucide-react'
import StackIcon from './StackIcon'
import { STACK_ICON_NAMES } from '../lib/stackIcons'
import { useIsLightTheme } from '../lib/useIsLightTheme'

interface StackTagProps {
  label: string
  className: string
}

/** Conceitos sem logo próprio ganham um ícone genérico. */
const CONCEPT_ICONS: Partial<Record<string, LucideIcon>> = {
  'CI/CD': Workflow,
  Deploy: Rocket,
}

/** Pill de tag: ícone + nome quando a tag é uma tecnologia conhecida, só texto caso contrário. */
export default function StackTag({ label, className }: StackTagProps) {
  const icon = STACK_ICON_NAMES[label]
  const Concept = CONCEPT_ICONS[label]
  const isLight = useIsLightTheme()

  return (
    <span className={`inline-flex items-center gap-[0.375rem] ${className}`}>
      {icon && <StackIcon name={icon} variant={isLight ? 'light' : 'dark'} className="size-[0.8125rem] shrink-0" />}
      {!icon && Concept && <Concept aria-hidden="true" size={13} strokeWidth={1.8} className="shrink-0" />}
      {label}
    </span>
  )
}
