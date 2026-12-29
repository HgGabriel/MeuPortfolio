import { useState, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Sun, Moon, Menu, X } from 'lucide-react'
import LanguageSelect from './LanguageSelect'
import { useTranslation } from 'react-i18next'
import { useHomeNav } from '../contexts/HomeNavContext'
import { featuredProjects } from '../data'

interface HeaderProps {
  theme: 'dark' | 'light'
  onToggleTheme: () => void
}

const NAV_ITEMS = [
  { id: 'home', sec: 0 },
  { id: 'projects', sec: 1 },
  { id: 'experience', sec: 2 },
  { id: 'about', sec: 3 },
  { id: 'contact', sec: 4 },
] as const

type Dropdown = 'about' | 'projects'

export default function Header({ theme, onToggleTheme }: HeaderProps) {
  const { t } = useTranslation()
  const [openDropdown, setOpenDropdown] = useState<Dropdown | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const { section, scrollTo } = useHomeNav()
  const location = useLocation()
  const navigate = useNavigate()
  const onHome = location.pathname === '/'

  // On the home route, scroll to the section; elsewhere, navigate home and
  // let HomePage pick up the target section from location.state.
  const goSection = (sec: number) => {
    if (onHome) scrollTo.current?.(sec)
    else navigate('/', { state: { sec } })
  }

  const handleDropdownLeave = () => {
    closeTimeoutRef.current = setTimeout(() => setOpenDropdown(null), 150)
  }

  const handleDropdownEnter = (menu: Dropdown) => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current)
    setOpenDropdown(menu)
  }

  const navClass = (sec: number) => {
    const active = onHome && section === sec
    return `cursor-pointer transition-colors duration-200 ${
      active ? 'font-semibold text-fg' : 'font-normal text-navc'
    }`
  }

  const dropdownItemClass =
    'flex cursor-pointer items-center justify-between rounded-md px-[0.8125rem] py-[0.6875rem] text-small font-medium text-fg transition-colors duration-150 hover:bg-soft'

  const mobileLinkClass =
    'flex cursor-pointer items-center justify-between rounded-md px-3 py-[0.8125rem] text-body tracking-label text-muted transition-colors duration-150 hover:bg-soft'

  // Mobile menu: navigate then close the panel.
  const mobileNav = (sec: number) => {
    setMenuOpen(false)
    goSection(sec)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-60 flex h-16 items-center justify-between border-b border-line bg-bg px-5 backdrop-blur-[8px] transition-colors duration-[450ms] sm:px-8 lg:px-[2.125rem]">
      {/* Logo */}
      <div
        onClick={() => {
          setMenuOpen(false)
          goSection(0)
        }}
        className="flex cursor-pointer items-center gap-[0.125rem] font-sans text-title leading-none font-extrabold"
      >
        <span className="text-accent">h</span>
        <span className="text-fg">g</span>
      </div>

      {/* Nav — desktop only */}
      <nav className="hidden items-center gap-[1.875rem] font-oswald text-body tracking-label lg:flex">
        {NAV_ITEMS.map((item) => {
          if (item.id === 'about') {
            return (
              <div
                key={item.id}
                onMouseEnter={() => handleDropdownEnter('about')}
                onMouseLeave={handleDropdownLeave}
                className="relative flex items-center gap-1"
              >
                <span
                  onClick={() => {
                    setOpenDropdown(null)
                    goSection(item.sec)
                  }}
                  className={navClass(item.sec)}
                >
                  {t('nav.about')}
                </span>
                <span className="translate-y-px text-small text-navc">▾</span>
                {openDropdown === 'about' && (
                  <div className="absolute -left-[0.875rem] top-[1.875rem] min-w-[14.75rem] animate-drop-in rounded-lg border border-line bg-card p-2 font-sans shadow-float">
                    <div
                      onClick={() => {
                        setOpenDropdown(null)
                        goSection(3)
                      }}
                      className="cursor-pointer rounded-md px-[0.8125rem] py-[0.6875rem] text-small font-medium text-fg transition-colors duration-150 hover:bg-soft"
                    >
                      {t('header.aboutSection')}
                    </div>
                    <Link to="/sobre" onClick={() => setOpenDropdown(null)} className={dropdownItemClass}>
                      <span>{t('header.moreAboutMe')}</span>
                      <span className="text-accent-ink">→</span>
                    </Link>
                    <Link to="/projetos" onClick={() => setOpenDropdown(null)} className={dropdownItemClass}>
                      <span>{t('header.allProjects')}</span>
                      <span className="text-accent-ink">→</span>
                    </Link>
                  </div>
                )}
              </div>
            )
          }

          if (item.id === 'projects') {
            return (
              <div
                key={item.id}
                onMouseEnter={() => handleDropdownEnter('projects')}
                onMouseLeave={handleDropdownLeave}
                className="relative flex items-center gap-1"
              >
                <span
                  onClick={() => {
                    setOpenDropdown(null)
                    goSection(item.sec)
                  }}
                  className={navClass(item.sec)}
                >
                  {t('nav.projects')}
                </span>
                <span className="translate-y-px text-small text-navc">▾</span>
                {openDropdown === 'projects' && (
                  <div className="absolute -left-[0.875rem] top-[1.875rem] w-[20rem] animate-drop-in rounded-lg border border-line bg-card p-2 font-sans shadow-float">
                    <div className="grid grid-cols-2 gap-1">
                      {featuredProjects.map((p) => (
                        <Link
                          key={p.slug}
                          to={`/projetos/${p.slug}`}
                          onClick={() => setOpenDropdown(null)}
                          className="flex cursor-pointer items-center gap-[0.5625rem] rounded-md px-[0.6875rem] py-[0.625rem] text-small font-medium text-fg transition-colors duration-150 hover:bg-soft"
                        >
                          <span
                            className="size-[0.5625rem] shrink-0 rounded-full"
                            style={{ backgroundColor: p.accent }}
                          />
                          <span className="truncate">{p.name}</span>
                        </Link>
                      ))}
                    </div>
                    <div className="mx-2 my-[0.375rem] h-px bg-line" />
                    <Link to="/projetos" onClick={() => setOpenDropdown(null)} className={dropdownItemClass}>
                      <span>{t('header.seeAllProjects')}</span>
                      <span className="text-accent-ink">→</span>
                    </Link>
                  </div>
                )}
              </div>
            )
          }

          return (
            <span key={item.id} onClick={() => goSection(item.sec)} className={navClass(item.sec)}>
              {t(`nav.${item.id}`)}
            </span>
          )
        })}
      </nav>

      {/* Language + theme + mobile toggle */}
      <div className="flex items-center gap-[0.875rem] sm:gap-[1.125rem]">
        <LanguageSelect />
        <div
          onClick={onToggleTheme}
          title={t('header.switchTheme')}
          className="flex size-[2.125rem] cursor-pointer items-center justify-center rounded-md text-fg transition-colors duration-150 hover:bg-soft"
        >
          {theme === 'dark' ? <Sun size={19} strokeWidth={1.7} /> : <Moon size={19} strokeWidth={1.7} />}
        </div>
        <button
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? t('header.closeMenu') : t('header.openMenu')}
          aria-expanded={menuOpen}
          className="flex size-[2.125rem] cursor-pointer items-center justify-center rounded-md text-fg transition-colors duration-150 hover:bg-soft lg:hidden"
        >
          {menuOpen ? <X size={22} strokeWidth={1.8} /> : <Menu size={22} strokeWidth={1.8} />}
        </button>
      </div>

      {/* Mobile menu panel */}
      {menuOpen && (
        <div className="absolute inset-x-0 top-16 animate-drop-in border-b border-line bg-bg px-5 pb-4 pt-2 font-oswald shadow-float sm:px-8 lg:hidden">
          {NAV_ITEMS.map((item) => {
            const active = onHome && section === item.sec
            return (
              <div
                key={item.id}
                onClick={() => mobileNav(item.sec)}
                className={`cursor-pointer rounded-md px-3 py-[0.8125rem] text-lead tracking-label transition-colors duration-150 hover:bg-soft ${
                  active ? 'font-semibold text-accent-ink' : 'font-normal text-fg'
                }`}
              >
                {t(`nav.${item.id}`)}
              </div>
            )
          })}
          <div className="my-1 h-px bg-line" />
          <div className="px-3 pt-1 pb-2 text-small tracking-label text-navc uppercase">{t('nav.projects')}</div>
          <div className="grid grid-cols-2 gap-1">
            {featuredProjects.map((p) => (
              <Link
                key={p.slug}
                to={`/projetos/${p.slug}`}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-[0.5625rem] rounded-md px-3 py-[0.6875rem] text-small text-fg transition-colors duration-150 hover:bg-soft"
              >
                <span className="size-[0.5625rem] shrink-0 rounded-full" style={{ backgroundColor: p.accent }} />
                <span className="truncate">{p.name}</span>
              </Link>
            ))}
          </div>
          <div className="my-1 h-px bg-line" />
          <Link to="/sobre" onClick={() => setMenuOpen(false)} className={mobileLinkClass}>
            <span>{t('header.moreAboutMe')}</span>
            <span className="text-accent-ink">→</span>
          </Link>
          <Link to="/projetos" onClick={() => setMenuOpen(false)} className={mobileLinkClass}>
            <span>{t('header.allProjects')}</span>
            <span className="text-accent-ink">→</span>
          </Link>
        </div>
      )}
    </header>
  )
}
