import { Mail, MessageCircle, Instagram } from 'lucide-react'
import { profile } from '../config'
import { TABS } from '../tabs'
import { useLang } from '../i18n'

function DiscordIcon({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.317 4.369A19.79 19.79 0 0 0 16.558 3.2a.074.074 0 0 0-.079.037c-.34.607-.719 1.4-.984 2.022a18.27 18.27 0 0 0-5.487 0 12.6 12.6 0 0 0-.997-2.022.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C1.533 7.55.952 10.65 1.237 13.71a.082.082 0 0 0 .031.056 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.873-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.009c.12.099.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-3.487-.838-6.562-3.549-9.314a.061.061 0 0 0-.031-.028ZM8.02 11.85c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.418 2.157-2.418 1.21 0 2.176 1.094 2.157 2.418 0 1.334-.956 2.419-2.157 2.419Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.418 2.157-2.418 1.21 0 2.176 1.094 2.157 2.418 0 1.334-.946 2.419-2.157 2.419Z" />
    </svg>
  )
}

export default function Footer({ onNavigate }) {
  const { t } = useLang()
  const socials = [
    profile.whatsapp && {
      label: 'WhatsApp',
      icon: MessageCircle,
      href: `https://wa.me/${profile.whatsapp}`,
    },
    profile.discordInvite && {
      label: 'Discord',
      icon: DiscordIcon,
      href: profile.discordInvite,
    },
    profile.instagram && {
      label: 'Instagram',
      icon: Instagram,
      href: `https://instagram.com/${profile.instagram}`,
    },
    profile.email && {
      label: 'E-mail',
      icon: Mail,
      href: `mailto:${profile.email}`,
    },
  ].filter(Boolean)

  return (
    <footer className="relative border-t border-white/[0.06] pt-12 pb-8">
      <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon/40 to-transparent" />

      <div className="container-x">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          {/* marca + tagline */}
          <div className="max-w-xs">
            <button
              onClick={() => onNavigate('inicio')}
              className="group flex items-center gap-2.5 font-sans font-bold"
            >
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-neon to-accent text-xs font-extrabold text-ink-950 ring-1 ring-white/20 transition-transform duration-300 group-hover:scale-105">
                DD
              </span>
              {profile.brand}
            </button>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">{t.footer.tagline}</p>
          </div>

          {/* navegação */}
          <nav className="flex flex-col items-start gap-1 sm:items-end">
            <span className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">{t.footer.nav}</span>
            {TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => onNavigate(tab.key)}
                className="rounded-lg py-1 text-sm text-slate-400 transition-colors hover:text-white"
              >
                {t.tabs[tab.key]}
              </button>
            ))}
          </nav>

          {/* canais */}
          <div className="flex flex-col items-start gap-3 sm:items-end">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">{t.footer.channels}</span>
            <div className="flex gap-2.5">
              {socials.map((s) => {
                const Icon = s.icon
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-all hover:-translate-y-0.5 hover:border-neon/40 hover:text-neon-soft hover:shadow-glow-sm"
                  >
                    <Icon size={17} />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-6 sm:flex-row">
          <p className="text-sm text-slate-500">© 2026 {profile.brand} — {t.footer.rights}</p>
          <p className="text-xs text-slate-600">{t.footer.madeWith}</p>
        </div>
      </div>
    </footer>
  )
}
