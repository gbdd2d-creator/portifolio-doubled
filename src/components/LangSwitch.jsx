import { useEffect, useRef, useState } from 'react'
import { Globe, Check, ChevronDown } from 'lucide-react'
import { useLang } from '../i18n'

const LANGS = [
  { key: 'pt', code: 'PT', name: 'Português' },
  { key: 'en', code: 'EN', name: 'English' },
  { key: 'es', code: 'ES', name: 'Español' },
]

export default function LangSwitch({ className = '' }) {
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
        <div className="absolute bottom-full mb-2 left-0 w-40 overflow-hidden rounded-xl border border-white/10 bg-[#101014] py-1 shadow-elevated md:bottom-auto md:mb-0 md:left-auto md:right-0 md:top-full md:mt-2">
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
