import { useState } from 'react'
import { Mail, MessageCircle, Instagram, Github, Youtube, ArrowUpRight, Copy, Check } from 'lucide-react'
import Reveal from './Reveal'
import { profile } from '../config'
import { useLang } from '../i18n'

// Ícone do Discord (lucide não inclui ícones de marca)
function DiscordIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.317 4.369A19.79 19.79 0 0 0 16.558 3.2a.074.074 0 0 0-.079.037c-.34.607-.719 1.4-.984 2.022a18.27 18.27 0 0 0-5.487 0 12.6 12.6 0 0 0-.997-2.022.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C1.533 7.55.952 10.65 1.237 13.71a.082.082 0 0 0 .031.056 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.873-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.009c.12.099.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-3.487-.838-6.562-3.549-9.314a.061.061 0 0 0-.031-.028ZM8.02 11.85c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.418 2.157-2.418 1.21 0 2.176 1.094 2.157 2.418 0 1.334-.956 2.419-2.157 2.419Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.418 2.157-2.418 1.21 0 2.176 1.094 2.157 2.418 0 1.334-.946 2.419-2.157 2.419Z" />
    </svg>
  )
}

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const { t } = useLang()

  const copyDiscord = async () => {
    try {
      await navigator.clipboard.writeText(profile.discord)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* ignora */
    }
  }

  const channels = [
    profile.whatsapp && {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: t.contact.whatsapp,
      href: `https://wa.me/${profile.whatsapp}`,
    },
    profile.discordInvite
      ? {
          icon: DiscordIcon,
          label: 'Discord',
          value: t.contact.discord,
          href: profile.discordInvite,
        }
      : profile.discord && {
          icon: DiscordIcon,
          label: 'Discord',
          value: profile.discord,
          action: copyDiscord,
          hint: copied ? t.contact.copied : t.contact.copy,
        },
    profile.email && {
      icon: Mail,
      label: 'E-mail',
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    profile.instagram && {
      icon: Instagram,
      label: 'Instagram',
      value: `@${profile.instagram}`,
      href: `https://instagram.com/${profile.instagram}`,
    },
    profile.github && {
      icon: Github,
      label: 'GitHub',
      value: profile.github,
      href: `https://github.com/${profile.github}`,
    },
    profile.youtube && {
      icon: Youtube,
      label: 'YouTube',
      value: profile.youtube,
      href: `https://youtube.com/${profile.youtube}`,
    },
  ].filter(Boolean)

  const cardClass =
    'group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 text-left transition-all hover:-translate-y-0.5 hover:border-neon/40 hover:bg-white/[0.06] hover:shadow-glow-sm'

  return (
    <section id="contato" className="container-x scroll-mt-20 py-16 sm:py-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-ink-850 to-ink-900 px-6 py-14 sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-neon/20 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 -right-10 h-64 w-64 rounded-full bg-accent/15 blur-[100px]" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_minmax(0,26rem)]">
            <div>
              <span className="chip mb-5 gap-2 py-1.5 pl-2.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                {t.contact.available}
              </span>
              <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
                {t.contact.titleBefore} <span className="gradient-text">{t.contact.titleAccent}</span>
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-400">{t.contact.desc}</p>
              <ul className="mt-6 space-y-2.5 text-sm text-slate-400">
                {t.contact.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2.5">
                    <span className="h-1 w-1 rounded-full bg-neon-soft" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col items-stretch gap-3">
              {channels.map((c) => {
                const Icon = c.icon
                const inner = (
                  <>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-neon/20 to-accent/10 text-neon-soft ring-1 ring-white/10 transition-all duration-300 group-hover:from-neon group-hover:to-accent group-hover:text-white">
                      <Icon size={18} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs uppercase tracking-wide text-slate-500">{c.label}</span>
                      <span className="block truncate text-sm font-medium text-white">{c.value}</span>
                    </span>
                    {c.action ? (
                      <span className="flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors group-hover:text-neon-soft">
                        {copied ? <Check size={16} /> : <Copy size={16} />}
                        {c.hint}
                      </span>
                    ) : (
                      <ArrowUpRight size={18} className="text-slate-500 transition-colors group-hover:text-neon-soft" />
                    )}
                  </>
                )

                return c.action ? (
                  <button key={c.label} onClick={c.action} className={cardClass}>
                    {inner}
                  </button>
                ) : (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noreferrer"
                    className={cardClass}
                  >
                    {inner}
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
