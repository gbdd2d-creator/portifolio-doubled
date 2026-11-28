import { Instagram, Github, Youtube, Mail, Phone, MapPin, MessageCircle } from 'lucide-react'
import { profile } from '../config'
import { TABS } from '../tabs'
import { useLang } from '../i18n'

export default function Footer({ onNavigate }) {
  const { t } = useLang()

  const go = (key) => onNavigate(key)

  const socials = [
    profile.instagram && {
      href: `https://instagram.com/${profile.instagram}`,
      label: profile.instagram,
      Icon: Instagram,
    },
    profile.github && {
      href: `https://github.com/${profile.github}`,
      label: profile.github,
      Icon: Github,
    },
    profile.youtube && {
      href: `https://youtube.com/${profile.youtube.replace('@', '')}`,
      label: profile.youtube,
      Icon: Youtube,
    },
    profile.discordInvite && {
      href: profile.discordInvite,
      label: 'Discord',
      Icon: MessageCircle,
    },
  ].filter(Boolean)

  return (
    <footer className="border-t border-white/10 bg-ink-950/80 py-12">
      <div className="container-x grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <button
            onClick={() => go('inicio')}
            className="group flex items-center gap-2.5 font-sans text-lg font-bold tracking-tight"
          >
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15 transition-transform duration-300 group-hover:scale-105">
              DD
            </span>
            {profile.brand}
          </button>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">{t.footer.tagline}</p>
        </div>

        {/* Navegação */}
        <div>
          <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
            {t.footer.nav}
          </span>
          <nav className="flex flex-col items-start gap-2">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => go(tab.key)}
                className="text-sm text-slate-400 transition-colors hover:text-primary"
              >
                {t.tabs[tab.key]}
              </button>
            ))}
          </nav>
        </div>

        {/* Contato */}
        <div>
          <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
            {t.footer.channels}
          </span>
          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex items-center gap-2">
              <Phone size={14} className="shrink-0 text-primary" />
              <a
                href={`https://wa.me/${profile.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-primary"
              >
                WhatsApp
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={14} className="shrink-0 text-primary" />
              <a href={`mailto:${profile.email}`} className="break-all transition-colors hover:text-primary">
                {profile.email}
              </a>
            </li>
            {profile.location && (
              <li className="flex items-center gap-2">
                <MapPin size={14} className="shrink-0 text-primary" />
                {profile.location}
              </li>
            )}
          </ul>
        </div>

        {/* Redes sociais */}
        <div>
          <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
            {t.footer.channels}
          </span>
          <div className="flex flex-wrap gap-2">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.02] px-3 py-1.5 text-xs text-slate-400 transition-colors hover:border-primary/30 hover:text-primary"
              >
                <Icon size={14} />
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Linha final */}
      <div className="container-x mt-10 border-t border-white/10 pt-6">
        <p className="text-center text-xs text-slate-500">
          © 2026 {profile.brand} — {t.footer.rights}
        </p>
      </div>
    </footer>
  )
}
