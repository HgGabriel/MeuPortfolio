import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  const { t } = useTranslation()
  return (
    <main className="flex min-h-dvh items-center justify-center overflow-hidden px-6 pt-16">
      <div className="relative text-center">
        <div
          aria-hidden
          className="pointer-events-none select-none font-sans text-[8.75rem] leading-none font-extrabold tracking-display text-wm sm:text-[13.75rem] lg:text-[17.5rem]"
        >
          404
        </div>
        <div className="relative -mt-8 sm:-mt-12">
          <h1 className="mb-3 font-oswald text-display-page text-title font-bold text-accent">
            {t('notFound.title')}
          </h1>
          <p className="mx-auto mb-8 max-w-[23.75rem] text-body leading-[1.7] text-muted">
            {t('notFound.text')}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 font-oswald text-label tracking-label">
            <Link to="/" className="inline-flex items-center gap-[0.5625rem] text-accent-ink">
              {t('common.backHome')}
            </Link>
            <Link
              to="/projetos"
              className="inline-flex items-center gap-[0.5625rem] text-muted transition-colors hover:text-accent"
            >
              {t('notFound.seeProjects')}
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
