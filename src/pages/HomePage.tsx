import { useTranslation } from 'react-i18next'
import { useCallback, useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { socialLinks } from '../data'
import NumberRail from '../components/NumberRail'
import Home from '../components/sections/Home'
import About from '../components/sections/About'
import Experience from '../components/sections/Experience'
import Projects from '../components/sections/Projects'
import Connect from '../components/sections/Connect'
import { useHomeNav } from '../contexts/HomeNavContext'
import { useSectionSettle } from '../hooks/useSectionSettle'

/** Scroll position that shows a section right below the fixed header. */
const getSectionTop = (el: HTMLElement) => {
  // Desconta o cabeçalho fixo, para o título da seção não ficar escondido atrás dele.
  const headerH =
    el.dataset.sec === '0' ? 0 : (document.querySelector('header')?.getBoundingClientRect().height ?? 0)
  return el.getBoundingClientRect().top + window.scrollY - headerH
}

export default function HomePage() {
  const { t } = useTranslation()
  const { section, setSection, scrollTo } = useHomeNav()
  const location = useLocation()
  const navigate = useNavigate()
  const rootRef = useRef<HTMLDivElement>(null)
  // Pauses the scroll-spy while a nav-triggered smooth scroll is running.
  const animatingRef = useRef(false)
  // Mirrors `section` so event handlers read the current value without stale closures.
  const sectionRef = useRef(0)
  const lockTimerRef = useRef(0)
  // Guards the location.state?.sec handling against StrictMode double-invoke.
  const handledStateRef = useRef(false)
  const cancelSettle = useSectionSettle(rootRef, getSectionTop)

  useEffect(() => {
    sectionRef.current = section
  }, [section])

  // Scroll-spy: highlight the section closest to the viewport
  useEffect(() => {
    const onScroll = () => {
      // Don't fight the snap animation — it sets the active section explicitly.
      if (animatingRef.current || !rootRef.current) return
      const secs = rootRef.current.querySelectorAll<HTMLElement>('[data-sec]')
      const y = window.scrollY + window.innerHeight * 0.35
      let cur = 0
      secs.forEach((s) => {
        const top = s.getBoundingClientRect().top + window.scrollY
        if (top <= y) cur = Number(s.dataset.sec)
      })
      setSection(cur)
    }
    // At most one check per frame: reading section positions on every scroll
    // event forces extra layout work while the page is moving.
    let queued = 0
    const onScrollThrottled = () => {
      if (queued) return
      queued = requestAnimationFrame(() => {
        queued = 0
        onScroll()
      })
    }
    // Sync once after mount, when ScrollRestoration already placed the viewport.
    const raf = requestAnimationFrame(onScroll)
    window.addEventListener('scroll', onScrollThrottled, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      cancelAnimationFrame(queued)
      window.removeEventListener('scroll', onScrollThrottled)
    }
  }, [setSection])

  const scrollToSection = useCallback(
    (i: number) => {
      const el = rootRef.current?.querySelector<HTMLElement>(`[data-sec="${i}"]`)
      if (el) {
        cancelSettle()
        const top = getSectionTop(el)
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
        sectionRef.current = i
        setSection(i)
        // Hold the lock for the duration of the smooth scroll.
        animatingRef.current = true
        clearTimeout(lockTimerRef.current)
        lockTimerRef.current = window.setTimeout(() => {
          animatingRef.current = false
        }, 800)
      }
    },
    [setSection, cancelSettle],
  )

  // Expose scrollToSection to the Header (via context) while the home is mounted.
  useEffect(() => {
    scrollTo.current = scrollToSection
    return () => {
      scrollTo.current = null
    }
  }, [scrollTo, scrollToSection])

  // Arriving from another route with a target section (Header nav off-home).
  useEffect(() => {
    if (handledStateRef.current) return
    handledStateRef.current = true
    const sec = (location.state as { sec?: number } | null)?.sec
    if (typeof sec === 'number' && sec > 0) {
      requestAnimationFrame(() => scrollToSection(sec))
      // preventScrollReset: otherwise ScrollRestoration treats this as a new page
      // and jumps back to the top, cancelling the scroll above.
      navigate('.', { replace: true, state: null, preventScrollReset: true })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div ref={rootRef}>
      <NumberRail section={section} onNav={scrollToSection} />
      <main>
        <Home onGoConnect={() => scrollToSection(4)} onGoProjects={() => scrollToSection(1)} />
        <Projects />
        <Experience />
        <About />
        {/* The last section shares its screen with the footer. */}
        <div className="last-screen">
          <Connect />
          <footer className="border-t border-line px-6 py-8 text-center font-oswald text-label tracking-label text-muted sm:p-10">
            <div className="mb-5 flex justify-center gap-7 lg:hidden">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-muted transition-colors duration-200 hover:text-accent"
                >
                  <Icon size={20} strokeWidth={1.6} />
                </a>
              ))}
            </div>
            {t('footer')}
          </footer>
        </div>
      </main>
    </div>
  )
}
