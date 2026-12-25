import { socialLinks } from '../data'

export default function SocialRail() {
  if (socialLinks.length === 0) return null
  return (
    <div className="fixed inset-y-0 right-7 z-40 hidden flex-col items-center justify-center gap-5 lg:flex">
      <div className="h-14 w-px bg-line" />
      {socialLinks.map(({ label, href, icon: Icon }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith('mailto:') ? undefined : '_blank'}
          rel="noopener noreferrer"
          aria-label={label}
          className="text-muted transition-all duration-200 hover:-translate-x-[0.125rem] hover:text-accent"
        >
          <Icon size={18} strokeWidth={1.6} />
        </a>
      ))}
      <div className="h-14 w-px bg-line" />
    </div>
  )
}
