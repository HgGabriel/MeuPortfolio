import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { projectHoverVideo, projectThumb } from '../data'

interface TiltPreviewProps {
  /** Slug do projeto: escolhe a thumbnail, o vídeo do hover e o placeholder. */
  slug: string
  /** Texto alternativo (acessibilidade) para a imagem. */
  shot: string
  /** Cor de destaque do projeto: brilho atrás da moldura e barra de carregamento. */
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
/** Tempo com o mouse em cima até o vídeo começar, em ms. */
const HOLD_MS = 1400

const cardBaseClass = 'relative aspect-[16/10] overflow-hidden rounded-lg border border-line bg-card'
/** A mídia é maior que a moldura (centralizada) para o parallax não revelar as bordas.
    O max-w-none tira o limite de 100% que o reset do Tailwind põe em img e video:
    sem ele a imagem ficava com 100% de largura, puxada 6% para a esquerda. */
const mediaClass = 'pointer-events-none absolute -inset-[6%] size-[112%] max-w-none object-cover'

/**
 * Moldura do card de projeto: inclinação 3D e parallax seguindo o mouse,
 * brilho na cor do projeto atrás dela e, depois de alguns segundos com o mouse
 * em cima, uma barrinha carrega no pé da moldura e o vídeo do projeto começa a
 * tocar sem som e sem controles, em loop, como um GIF.
 *
 * Fica aninhada dentro do `Watermark` (que é dono do transform de reveal), então
 * o tilt vive num nó próprio. Em touch/mobile ou com `prefers-reduced-motion`,
 * cai numa moldura estática sem listeners e sem vídeo.
 */
export default function TiltPreview({ slug, shot, accent, to, linkLabel, className = '' }: TiltPreviewProps) {
  const [enabled, setEnabled] = useState(false)
  const [loading, setLoading] = useState(false)
  const [playing, setPlaying] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const layerRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const rafRef = useRef<number>(0)
  const holdRef = useRef<number>(0)

  useEffect(() => {
    setEnabled(
      window.matchMedia('(pointer: fine)').matches &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    )
  }, [])

  useEffect(
    () => () => {
      cancelAnimationFrame(rafRef.current)
      window.clearTimeout(holdRef.current)
    },
    [],
  )

  const thumbUrl = projectThumb(slug)
  const videoUrl = projectHoverVideo(slug)

  // Com rota, a moldura inteira abre o projeto (não só o botão Explorar).
  const wrapLink = (node: React.ReactNode) =>
    to ? (
      <Link
        to={to}
        aria-label={linkLabel}
        className="block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        {node}
      </Link>
    ) : (
      node
    )

  if (!enabled) {
    // Fallback estático: mesma imagem, sem tilt/parallax/vídeo (touch, reduced-motion).
    return wrapLink(
      <div className={`${cardBaseClass} ${className}`}>
        <img src={thumbUrl} alt={shot} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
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
    if (!videoUrl) return
    setLoading(true)
    window.clearTimeout(holdRef.current)
    holdRef.current = window.setTimeout(() => {
      const v = videoRef.current
      if (!v) return
      v.currentTime = 0
      v.play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false))
        .finally(() => setLoading(false))
    }, HOLD_MS)
  }

  const handleMouseLeave = () => {
    cancelAnimationFrame(rafRef.current)
    window.clearTimeout(holdRef.current)
    setLoading(false)
    setPlaying(false)
    videoRef.current?.pause()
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
        className="pointer-events-none absolute inset-[4%] -z-1 rounded-lg"
        style={{ background: accent, filter: 'blur(36px)', opacity: 0, willChange: 'transform, opacity' }}
      />
      <div style={{ perspective: '800px', transformStyle: 'preserve-3d' }}>
        <div ref={cardRef} className={cardBaseClass} style={{ willChange: 'transform' }}>
          {/* Camada de parallax: thumbnail e vídeo se movem juntos. */}
          <div ref={layerRef} className="absolute inset-0" style={{ willChange: 'transform' }}>
            <img src={thumbUrl} alt={shot} loading="lazy" decoding="async" className={mediaClass} />
            {videoUrl && (
              <video
                ref={videoRef}
                src={videoUrl}
                muted
                loop
                playsInline
                preload="none"
                aria-hidden
                tabIndex={-1}
                className={`${mediaClass} transition-opacity duration-500 ${playing ? 'opacity-100' : 'opacity-0'}`}
              />
            )}
          </div>
          {/* Barrinha de carregamento no pé da moldura, como no YouTube. */}
          {videoUrl && (
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[0.1875rem]">
              <div
                className="h-full"
                style={{
                  background: accent,
                  width: loading || playing ? '100%' : '0%',
                  opacity: playing ? 0 : 1,
                  transition: loading ? `width ${HOLD_MS}ms linear` : 'width 0.2s ease, opacity 0.4s ease',
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>,
  )
}
