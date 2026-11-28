import { useEffect, useState } from 'react'
import { Menu, X, MessageCircle, Instagram, Mail, Home, FolderKanban, Download, Mail as MailIcon } from 'lucide-react'
import { profile } from '../config'
import { TABS } from '../tabs'
import { useLang } from '../i18n'
import LangSwitch from './LangSwitch'

const tabIcons = { Home, FolderKanban, Download, Mail: MailIcon }

// Navegação lateral fixa (desktop) + barra topo com menu em tela cheia (mobile)
export default function Sidebar({ active, onNavigate }) {
  const [open, setOpen] = useState(false)
  const { t } = useLang()

  // trava o scroll quando o menu mobile está aberto
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const go = (key) => {
    onNavigate(key)
    setOpen(false)
  }

  const socials = [
    profile.whatsapp && { href: `https://wa.me/${profile.whatsapp}`, label: 'WhatsApp', Icon: MessageCircle },
    profile.instagram && { href: `https://instagram.com/${profile.instagram}`, label: 'Instagram', Icon: Instagram },
    profile.email && { href: `mailto:${profile.email}`, label: 'E-mail', Icon: Mail },
  ].filter(Boolean)

  return (
    <>
      {/* ===== barra topo (apenas mobile) ===== */}
      <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-white/[0.07] bg-ink-950/90 px-5 backdrop-blur-md md:hidden">
        <button onClick={() => go('inicio')} className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-sm font-extrabold text-primary ring-1 ring-primary/25">
            DD
          </span>
          <span className="font-sans text-sm font-bold text-white">{profile.brand}</span>
        </button>
        <div className="flex items-center gap-2">
          <LangSwitch />
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 text-slate-200"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* ===== menu em tela cheia (mobile) ===== */}
      {open && (
        <div className="fixed inset-0 z-30 flex flex-col bg-ink-950 pt-16 md:hidden">
          <nav className="flex flex-1 flex-col justify-center px-6">
            {TABS.map((tab, i) => {
              const Icon = tabIcons[tab.icon]
              const isActive = active === tab.key
              return (
                <button
                  key={tab.key}
                  onClick={() => go(tab.key)}
                  className={`group flex items-baseline gap-4 border-b border-white/[0.07] py-5 text-left ${
                    isActive ? 'text-white' : 'text-slate-400'
                  }`}
                >
                  <span className="font-sans text-sm font-bold tabular-nums text-primary">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-sans text-3xl font-extrabold tracking-tight">{t.tabs[tab.key]}</span>
                  {Icon && (
                    <Icon
                      size={22}
                      className={`ml-auto ${isActive ? 'text-primary' : 'text-slate-600 group-hover:text-slate-400'}`}
                    />
                  )}
                </button>
              )
            })}
          </nav>
          <div className="px-6 pb-10">
            <a
              href={`https://wa.me/${profile.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full"
            >
              <MessageCircle size={16} />
              {t.nav.cta}
            </a>
          </div>
        </div>
      )}

      {/* ===== sidebar fixa (desktop) ===== */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[260px] flex-col border-r border-white/[0.07] bg-[#0a0a0e] md:flex">
        {/* marca */}
        <button onClick={() => go('inicio')} className="group flex items-center gap-3 px-7 pt-8 text-left">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-base font-extrabold text-primary ring-1 ring-primary/25 transition-transform duration-300 group-hover:scale-105">
            DD
          </span>
          <span className="font-sans text-base font-bold leading-tight text-white">
            Double'D
            <span className="block text-xs font-medium text-slate-500">Creator</span>
          </span>
        </button>

        {/* navegação vertical */}
        <nav className="mt-12 flex flex-col gap-1 px-4">
          {TABS.map((tab, i) => {
            const Icon = tabIcons[tab.icon]
            const isActive = active === tab.key
            return (
              <button
                key={tab.key}
                onClick={() => go(tab.key)}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                  isActive ? 'bg-white/[0.05] text-white' : 'text-slate-400 hover:bg-white/[0.03] hover:text-white'
                }`}
              >
                {/* indicador */}
                <span
                  className={`absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-primary transition-opacity ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                {Icon && (
                  <Icon size={17} className={isActive ? 'text-primary' : 'text-slate-500 group-hover:text-slate-300'} />
                )}
                {t.tabs[tab.key]}
                <span className="ml-auto text-[10px] font-bold tabular-nums text-slate-600">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </button>
            )
          })}
        </nav>

        {/* rodapé da sidebar */}
        <div className="mt-auto px-7 pb-8">
          <a
            href={`https://wa.me/${profile.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mb-5 w-full text-sm"
          >
            <MessageCircle size={15} />
            {t.nav.cta}
          </a>
          <div className="flex items-center justify-between">
            <LangSwitch />
            <div className="flex gap-1">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-slate-400 transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
