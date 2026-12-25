import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { projectImage } from '../data'

interface TiltPreviewProps {
  /** Slug do projeto — usado como seed estável da imagem de placeholder. */
  slug: string
  /** Texto alternativo (acessibilidade) para a imagem. */
  shot: string
  /** Cor de destaque do projeto — usada no brilho que aparece atrás da moldura no hover. */
  accent: string
  /** Rota da página do projeto: a imagem inteira vira link para ela. */
  to?: string
  /** Nome acessível do link (ex.: "Abrir o projeto X"). */
  linkLabel?: string
  className?: string
}

/** Inclinação máxima da moldura, em graus (intensidade contida). */
const MAX_TILT = 10
/** Deslocamento da camada de parallax, em px. */
const PARALLAX = 12
/** Easing de retorno ao soltar o mouse (hoverEasing do CodePen original). */
const RETURN_EASING = 'cubic-bezier(0.23, 1, 0.32, 1)'

const cardBaseClass = 'relative aspect-[16/10] overflow-hidden rounded-[0.875rem] border border-line bg-card'
const imageClass = 'pointer-events-none absolute -inset-[6%] size-[112%] object-cover'

/**
 * Moldura do preview de projeto com efeito 3D + parallax seguindo o mouse.
 *
 * Fica aninhada dentro do `Watermark` (que é dono do transform de reveal), então
 * o tilt vive num nó próprio e não briga por `transform`. Em touch/mobile ou com
 * `prefers-reduced-motion`, cai numa moldura estática sem listeners.
 */
export default function TiltPreview({ slug, shot, accent, to, linkLabel, className = '' }: TiltPreviewProps) {
  const [enabled, setEnabled] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const layerRef = useRef<HTMLImageElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    setEnabled(
      window.matchMedia('(pointer: fine)').matches &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    )
  }, [])

  useEffect(() => () => cancelAnimationFrame(rafRef.current), [])

  const imageUrl = projectImage(slug)

  // Com rota, a moldura inteira abre o projeto (não só o botão Explorar).
  const wrapLink = (node: React.ReactNode) =>
    to ? (
      <Link to={to} aria-label={linkLabel} className="block rounded-[0.875rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
        {node}
      </Link>
    ) : (
      node
    )

  if (!enabled) {
    // Fallback estático: mesma imagem, sem tilt/parallax (touch, reduced-motion).
    return wrapLink(
      <div className={`${cardBaseClass} ${className}`}>
        <img src={imageUrl} alt={shot} className="absolute inset-0 size-full object-cover" />
      </div>,
    )
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const wrap = wrapRef.current
    if (!wrap) return
    const rect = wrap.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5

    cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => {
      if (cardRef.current) {
        cardRef.current.style.transform = `rotateY(${px * MAX_TILT}deg) rotateX(${-py * MAX_TILT}deg)`
      }
      if (layerRef.current) {
        layerRef.current.style.transform = `translate(${-px * PARALLAX}px, ${-py * PARALLAX}px)`
      }
      if (glowRef.current) {
        // O brilho fica atrás da moldura e anda um pouco com o cursor.
        glowRef.current.style.transform = `translate(${px * PARALLAX * 1.5}px, ${py * PARALLAX * 1.5}px)`
      }
    })
  }

  const handleMouseEnter = () => {
    // Segue o cursor instantaneamente durante o hover.
    for (const el of [cardRef.current, layerRef.current]) {
      if (el) el.style.transition = 'none'
    }
    if (glowRef.current) {
      glowRef.current.style.transition = 'opacity 0.5s ease'
      glowRef.current.style.opacity = '0.55'
    }
  }

  const handleMouseLeave = () => {
    cancelAnimationFrame(rafRef.current)
    const returnTransition = `transform 0.45s ${RETURN_EASING}`
    if (cardRef.current) {
      cardRef.current.style.transition = returnTransition
      cardRef.current.style.transform = 'rotateY(0deg) rotateX(0deg)'
    }
    if (layerRef.current) {
      layerRef.current.style.transition = returnTransition
      layerRef.current.style.transform = 'translate(0px, 0px)'
    }
    if (glowRef.current) {
      glowRef.current.style.transition = `opacity 0.45s ease, ${returnTransition}`
      glowRef.current.style.opacity = '0'
      glowRef.current.style.transform = 'translate(0px, 0px)'
    }
  }

  return wrapLink(
    <div
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative isolate ${className}`}
    >
      {/* Brilho na cor do projeto, atrás da moldura: fica fora do contexto 3D
          para a moldura inclinada nunca passar por trás dele. */}
      <div
        ref={glowRef}
        aria-hidden
        className="pointer-events-none absolute inset-[4%] -z-1 rounded-[1.5rem]"
        style={{ background: accent, filter: 'blur(36px)', opacity: 0, willChange: 'transform, opacity' }}
      />
      <div style={{ perspective: '800px', transformStyle: 'preserve-3d' }}>
        <div ref={cardRef} className={cardBaseClass} style={{ willChange: 'transform' }}>
          {/* Camada de parallax: imagem maior que a moldura para não revelar
              bordas ao transladar. */}
          <img ref={layerRef} src={imageUrl} alt={shot} className={imageClass} style={{ willChange: 'transform' }} />
        </div>
      </div>
    </div>,
  )
}
