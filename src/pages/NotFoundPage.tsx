import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  const { t } = useTranslation()
  return (
    <main className="flex min-h-dvh items-center justify-center overflow-hidden px-6 pt-16">
      <div className="relative text-center">
        <div
          aria-hidden
          className="pointer-events-none select-none font-poppins text-[8.75rem] leading-none font-extrabold tracking-[-0.5rem] text-wm sm:text-[13.75rem] lg:text-[17.5rem]"
        >
          404
        </div>
        <div className="relative -mt-8 sm:-mt-12">
          <h1 className="mb-3 font-poppins text-[1.625rem] font-bold text-fg sm:text-[2rem]">
            {t('notFound.title')}
          </h1>
          <p className="mx-auto mb-8 max-w-[23.75rem] text-[0.9688rem] leading-[1.7] text-muted">
            {t('notFound.text')}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 font-oswald text-sm tracking-[0.0625rem]">
            <Link to="/" className="inline-flex items-center gap-[0.5625rem] text-accent">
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
