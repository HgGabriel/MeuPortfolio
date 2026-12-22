import { useId } from 'react'
import { STACK_ICON_SVGS, type StackIconName } from '../lib/stackIconSvgs'

interface StackIconProps {
  name: StackIconName
  variant?: 'light' | 'dark'
  className?: string
}

/** Ícone de tecnologia em SVG inline, só com os ícones que o site usa (substitui o pacote tech-stack-icons). */
export default function StackIcon({ name, variant = 'light', className }: StackIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const icon: { light: string; dark?: string } = STACK_ICON_SVGS[name]
  const svg = (variant === 'dark' ? icon.dark ?? icon.light : icon.light).replaceAll('__ID__', `si-${uid}`)

  return (
    <span
      className={className}
      style={{ display: 'inline-block', lineHeight: 0 }}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}
