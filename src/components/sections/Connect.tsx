import { useTranslation } from 'react-i18next'
import { Linkedin, Mail } from 'lucide-react'
import { contactEmail, socialLinks } from '../../data'
import Watermark from '../Watermark'

export default function Connect() {
  const { t } = useTranslation()
  const linkedin = socialLinks.find((l) => l.label === 'LinkedIn')?.href

  // Sem servidor no GitHub Pages: o formulário abre o app de e-mail já preenchido.
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const from = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    const subject = t('contact.mailSubject', { name: name || t('contact.someone') })
    const body = from ? `${message}\n\n${name} <${from}>` : message
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }
  return (
    <section
      data-sec="5"
      className="relative flex min-h-dvh items-center overflow-hidden px-6 pt-28 pb-16 sm:px-10 lg:pt-[6.25rem] lg:pr-[5.625rem] lg:pb-[5.625rem] lg:pl-[7.5rem]"
    >
      <div className="relative z-2 mx-auto grid w-full max-w-[77.5rem] grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center lg:gap-[4.375rem]">
        <Watermark direction="left" duration={700} distance={28}>
          <div className="relative mb-6 lg:mb-9">
            <Watermark className="pointer-events-none absolute top-1/2 right-0 z-0 -translate-y-1/2 font-poppins text-[4rem] font-extrabold tracking-[-0.25rem] text-wm select-none sm:text-[6.25rem] lg:text-[5rem]">
              {t('contact.watermark')}
            </Watermark>
            <div className="relative z-2 flex items-baseline gap-4">
              <span className="font-poppins text-4xl leading-none font-extrabold tracking-[-0.125rem] text-soft sm:text-5xl lg:text-6xl">
                05
              </span>
              <h2 className="m-0 font-oswald text-[1.875rem] font-bold text-accent sm:text-[2.25rem] lg:text-[2.625rem]">{t('contact.title')}</h2>
            </div>
          </div>
          <h3 className="mb-4 font-poppins text-2xl font-semibold text-fg sm:text-3xl">{t('contact.heading')}</h3>
          <p className="m-0 max-w-[25rem] text-base leading-[1.8] text-muted">
            {t('contact.text')}
          </p>
          <ul className="mt-6 flex list-none flex-col gap-3 p-0">
            <li>
              <a href={`mailto:${contactEmail}`} className="inline-flex items-center gap-3 text-[0.9375rem] text-fg transition-colors hover:text-accent">
                <Mail size={18} strokeWidth={1.6} className="shrink-0 text-accent" />
                <span className="break-all">{contactEmail}</span>
              </a>
            </li>
            {linkedin && (
              <li>
                <a href={linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-[0.9375rem] text-fg transition-colors hover:text-accent">
                  <Linkedin size={18} strokeWidth={1.6} className="shrink-0 text-accent" />
                  <span>linkedin.com/in/hiago-gabriel-oliveira</span>
                </a>
              </li>
            )}
          </ul>
        </Watermark>
        <Watermark direction="right" duration={700} delay={100} distance={28}>
          <form onSubmit={onSubmit} className="flex flex-col gap-5">
            <Watermark direction="up" duration={500} delay={220} distance={16}>
              <label htmlFor="contact-name" className="mb-[0.5625rem] block font-oswald text-sm tracking-[0.0312rem] text-fg">
                {t('contact.name')}
              </label>
              <input
                id="contact-name"
                name="name"
                autoComplete="name"
                placeholder={t('contact.namePlaceholder')}
                className="w-full rounded-[2.5rem] border border-line bg-card px-[1.375rem] py-[0.9375rem] font-poppins text-base text-fg"
              />
            </Watermark>
            <Watermark direction="up" duration={500} delay={280} distance={16}>
              <label htmlFor="contact-email" className="mb-[0.5625rem] block font-oswald text-sm tracking-[0.0312rem] text-fg">
                {t('contact.email')}
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder={t('contact.emailPlaceholder')}
                className="w-full rounded-[2.5rem] border border-line bg-card px-[1.375rem] py-[0.9375rem] font-poppins text-base text-fg"
              />
            </Watermark>
            <Watermark direction="up" duration={500} delay={340} distance={16}>
              <label htmlFor="contact-message" className="mb-[0.5625rem] block font-oswald text-sm tracking-[0.0312rem] text-fg">
                {t('contact.message')}
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                placeholder={t('contact.messagePlaceholder')}
                rows={4}
                className="w-full resize-y rounded-[1.375rem] border border-line bg-card px-[1.375rem] py-[0.9375rem] font-poppins text-base text-fg"
              />
            </Watermark>
            <Watermark direction="up" duration={500} delay={400} distance={16}>
              <button type="submit" className="w-full cursor-pointer rounded-[2.5rem] border-none bg-accent p-4 font-oswald text-sm font-semibold tracking-[0.0625rem] text-white transition-all duration-[180ms] hover:-translate-y-[0.125rem] hover:shadow-[0_12px_26px_rgba(229,50,42,0.35)]">
                {t('contact.send')}
              </button>
            </Watermark>
          </form>
        </Watermark>
      </div>
    </section>
  )
}
