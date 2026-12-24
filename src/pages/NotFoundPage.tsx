import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  const { t } = useTranslation()
  return (
    <main className="flex min-h-dvh items-center justify-center overflow-hidden px-6 pt-16">
      <div className="relative text-center">
        <div
          aria-hidden
          className="pointer-events-none select-none font-poppins text-[140px] leading-none font-extrabold tracking-[-8px] text-wm sm:text-[220px] lg:text-[280px]"
        >
          404
        </div>
        <div className="relative -mt-8 sm:-mt-12">
          <h1 className="mb-3 font-poppins text-[26px] font-bold text-fg sm:text-[32px]">
            {t('notFound.title')}
          </h1>
          <p className="mx-auto mb-8 max-w-[380px] text-[15.5px] leading-[1.7] text-muted">
            {t('notFound.text')}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 font-oswald text-sm tracking-[1px]">
            <Link to="/" className="inline-flex items-center gap-[9px] text-accent">
              {t('common.backHome')}
            </Link>
            <Link
              to="/projetos"
              className="inline-flex items-center gap-[9px] text-muted transition-colors hover:text-accent"
            >
              {t('notFound.seeProjects')}
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
