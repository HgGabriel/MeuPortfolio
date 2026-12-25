import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Maximize, Minimize, Pause, Play } from 'lucide-react'

export interface VideoChapter {
  /** Segundo em que o capítulo começa. */
  at: number
  label: string
}

interface VideoPlayerProps {
  src: string
  poster?: string
  /** Descrição do vídeo para leitores de tela. */
  label: string
  /** Proporção do vídeo, ex: '1366 / 768'. */
  ratio: string
  chapters?: VideoChapter[]
  /** Moldura de celular (cantos mais redondos, controles compactos). */
  phone?: boolean
  className?: string
}

const SPEEDS = [1, 0.5, 2]

function fmt(sec: number) {
  if (!Number.isFinite(sec)) return '0:00'
  const s = Math.max(0, Math.floor(sec))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

/**
 * Player próprio do portfólio: toca sozinho e sem som quando aparece na tela
 * (menos para quem pede menos movimento), com pausa, barra de progresso com
 * capítulos, velocidade e tela cheia para ver os detalhes.
 */
export default function VideoPlayer({ src, poster, label, ratio, chapters = [], phone, className = '' }: VideoPlayerProps) {
  const { t } = useTranslation()
  const wrapRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const userPaused = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [speed, setSpeed] = useState(1)
  const [full, setFull] = useState(false)
  const [scrubbing, setScrubbing] = useState(false)

  // toca quando metade do vídeo está visível e pausa quando sai da tela
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) userPaused.current = true
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused.current) void v.play().catch(() => {})
        else if (!entry.isIntersecting) v.pause()
      },
      { threshold: 0.5 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const onFs = () => setFull(document.fullscreenElement === wrapRef.current)
    document.addEventListener('fullscreenchange', onFs)
    return () => document.removeEventListener('fullscreenchange', onFs)
  }, [])

  const toggle = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      userPaused.current = false
      void v.play().catch(() => {})
    } else {
      userPaused.current = true
      v.pause()
    }
  }, [])

  const seekTo = useCallback((sec: number) => {
    const v = videoRef.current
    if (!v || !Number.isFinite(v.duration)) return
    v.currentTime = Math.min(Math.max(0, sec), v.duration - 0.05)
    setTime(v.currentTime)
  }, [])

  const seekFromPointer = (clientX: number) => {
    const el = trackRef.current
    if (!el || !duration) return
    const r = el.getBoundingClientRect()
    seekTo(((clientX - r.left) / r.width) * duration)
  }

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    setScrubbing(true)
    seekFromPointer(e.clientX)
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (scrubbing) seekFromPointer(e.clientX)
  }
  const onPointerUp = () => setScrubbing(false)

  const cycleSpeed = () => {
    const next = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length]
    setSpeed(next)
    if (videoRef.current) videoRef.current.playbackRate = next
  }

  const toggleFull = () => {
    const wrap = wrapRef.current
    const v = videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null
    if (!wrap || !v) return
    if (document.fullscreenElement) void document.exitFullscreen()
    else if (wrap.requestFullscreen) void wrap.requestFullscreen()
    else v.webkitEnterFullscreen?.() // iPhone: só o vídeo vai para a tela cheia
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.target instanceof HTMLButtonElement && (e.key === ' ' || e.key === 'Enter')) return
    if (e.key === ' ' || e.key === 'k') {
      e.preventDefault()
      toggle()
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      seekTo(time + 2)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      seekTo(time - 2)
    } else if (e.key === 'f') toggleFull()
  }

  const pct = duration ? (time / duration) * 100 : 0
  const activeChapter = chapters.reduce((acc, c, i) => (time >= c.at ? i : acc), 0)

  return (
    <div className={className}>
      <div
        ref={wrapRef}
        tabIndex={0}
        onKeyDown={onKeyDown}
        className={`group relative overflow-hidden border border-line bg-card outline-none focus-visible:ring-2 focus-visible:ring-(--accent-project) ${
          phone ? 'rounded-[1.625rem]' : 'rounded-[0.875rem]'
        } ${full ? 'flex items-center justify-center rounded-none border-0 bg-black' : ''}`}
      >
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          aria-label={label}
          muted
          loop
          playsInline
          preload="metadata"
          onClick={toggle}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(e) => !scrubbing && setTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          style={{ aspectRatio: ratio }}
          className={`block w-full cursor-pointer ${full ? 'max-h-full object-contain' : ''}`}
        />

        {!playing && (
          <button
            type="button"
            onClick={toggle}
            aria-label={t('player.play')}
            className="absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-(--accent-project) text-white shadow-lg transition-transform hover:scale-105"
          >
            <Play size={26} fill="currentColor" className="ml-1" />
          </button>
        )}

        {/* Controles */}
        <div
          className={`absolute inset-x-0 bottom-0 flex flex-col gap-2 bg-gradient-to-t from-black/75 to-transparent px-3 pt-8 pb-2 text-white transition-opacity duration-200 ${
            playing && !scrubbing ? 'opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100' : 'opacity-100'
          }`}
        >
          <div
            ref={trackRef}
            role="slider"
            tabIndex={0}
            aria-label={t('player.seek')}
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(time)}
            aria-valuetext={`${fmt(time)} / ${fmt(duration)}`}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            className="relative h-4 cursor-pointer touch-none"
          >
            <div className="absolute inset-x-0 top-1/2 h-[0.25rem] -translate-y-1/2 rounded-full bg-white/30" />
            <div
              className="absolute top-1/2 left-0 h-[0.25rem] -translate-y-1/2 rounded-full bg-(--accent-project)"
              style={{ width: `${pct}%` }}
            />
            {duration > 0 &&
              chapters.slice(1).map((c) => (
                <div
                  key={c.at}
                  className="absolute top-1/2 h-[0.5rem] w-[0.125rem] -translate-y-1/2 bg-white/80"
                  style={{ left: `${(c.at / duration) * 100}%` }}
                />
              ))}
            <div
              className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow"
              style={{ left: `${pct}%` }}
            />
          </div>

          <div className="flex items-center gap-3 font-oswald text-[0.7812rem] tracking-[0.0312rem]">
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? t('player.pause') : t('player.play')}
              className="flex cursor-pointer items-center border-0 bg-transparent p-0 text-white"
            >
              {playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
            </button>
            <span className="tabular-nums">
              {fmt(time)} / {fmt(duration)}
            </span>
            {!phone && chapters.length > 0 && (
              <span className="hidden truncate text-white/80 sm:inline">{chapters[activeChapter]?.label}</span>
            )}
            <span className="flex-1" />
            <button
              type="button"
              onClick={cycleSpeed}
              aria-label={`${t('player.speed')}: ${speed}x`}
              className="cursor-pointer rounded-[0.375rem] border border-white/40 bg-transparent px-[0.375rem] py-[0.0625rem] text-[0.75rem] text-white tabular-nums"
            >
              {speed}x
            </button>
            <button
              type="button"
              onClick={toggleFull}
              aria-label={full ? t('player.exitFullscreen') : t('player.fullscreen')}
              className="flex cursor-pointer items-center border-0 bg-transparent p-0 text-white"
            >
              {full ? <Minimize size={17} /> : <Maximize size={17} />}
            </button>
          </div>
        </div>
      </div>

    </div>
  )
}
