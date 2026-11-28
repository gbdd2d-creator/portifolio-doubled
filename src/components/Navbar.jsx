import { useEffect, useRef, useState } from 'react'
import { Menu, X, Globe, Check, ChevronDown, Home, FolderKanban, Download, Mail } from 'lucide-react'
import { profile } from '../config'
import { TABS } from '../tabs'
import { useLang } from '../i18n'

const tabIcons = { Home, FolderKanban, Download, Mail }

const LANGS = [
  { key: 'pt', code: 'PT', name: 'Português' },
  { key: 'en', code: 'EN', name: 'English' },
  { key: 'es', code: 'ES', name: 'Español' },
]

function LangSwitch({ className = '' }) {
  const { lang, setLang } = useLang()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const current = LANGS.find((l) => l.key === lang)

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Idioma / Language"
        aria-expanded={open}
        className="flex h-9 items-center gap-1.5 rounded-lg border border-white/10 px-2.5 text-xs font-semibold text-slate-300 transition-colors hover:border-white/25 hover:text-white"
      >
        <Globe size={14} className="text-slate-400" />
        {current.code}
        <ChevronDown size={12} className={`text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-40 overflow-hidden rounded-xl border border-white/10 bg-[#101014] py-1 shadow-elevated backdrop-blur-md">
          {LANGS.map((l) => (
            <button
              key={l.key}
              onClick={() => {
                setLang(l.key)
                setOpen(false)
              }}
              className={`flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm transition-colors ${
                lang === l.key ? 'text-primary' : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span>
                {l.name}
                <span className="ml-1.5 text-[10px] font-bold uppercase text-slate-600">{l.code}</span>
              </span>
              {lang === l.key && <Check size={14} className="text-primary" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Navbar({ active, onNavigate }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { t } = useLang()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (key) => {
    onNavigate(key)
    setOpen(false)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'border-b border-white/[0.07] bg-ink-950/85 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between">
        {/* marca */}
        <button onClick={() => go('inicio')} className="group flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-sm font-extrabold text-primary ring-1 ring-primary/25 transition-transform duration-300 group-hover:scale-105">
            DD
          </span>
          <span className="hidden font-sans text-base font-bold tracking-tight text-white sm:block">
            {profile.brand}
          </span>
        </button>

        {/* links desktop */}
        <div className="hidden items-center gap-1 md:flex">
          {TABS.map((tab) => {
            const Icon = tabIcons[tab.icon]
            const isActive = active === tab.key
            return (
              <button
                key={tab.key}
                onClick={() => go(tab.key)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Icon size={15} className={isActive ? 'text-primary' : 'text-slate-500'} />
                {t.tabs[tab.key]}
                {isActive && (
                  <span className="absolute inset-x-3.5 -bottom-[3px] h-0.5 rounded-full bg-primary" />
                )}
              </button>
            )
          })}
        </div>

        {/* ações desktop */}
        <div className="hidden items-center gap-2 md:flex">
          <LangSwitch />
          <button onClick={() => go('contato')} className="btn-primary px-4 py-2 text-sm">
            {t.nav.cta}
          </button>
        </div>

        {/* ações mobile */}
        <div className="flex items-center gap-2 md:hidden">
          <LangSwitch />
          <button
            className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 text-slate-200"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* menu mobile */}
      {open && (
        <div className="border-t border-white/[0.07] bg-ink-950/95 backdrop-blur-xl md:hidden">
          <div className="container-x flex flex-col py-3">
            {TABS.map((tab) => {
              const Icon = tabIcons[tab.icon]
              const isActive = active === tab.key
              return (
                <button
                  key={tab.key}
                  onClick={() => go(tab.key)}
                  className={`flex items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium transition-colors ${
                    isActive ? 'bg-primary/10 text-primary' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon size={17} className={isActive ? 'text-primary' : 'text-slate-500'} />
                  {t.tabs[tab.key]}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </header>
  )
}
