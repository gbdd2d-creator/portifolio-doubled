import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Check, Gauge, Server, Bot, Send, Code2, ExternalLink, Monitor, Smartphone, MousePointerClick } from 'lucide-react'
import { useLang } from '../i18n'

const icons = { Gauge, Server, Bot, Send, MousePointerClick }

export default function ProjectModal({ project, onClose }) {
  const [device, setDevice] = useState('desktop')
  const { t } = useLang()

  // fecha com ESC, trava o scroll do fundo e reinicia o dispositivo ao abrir
  useEffect(() => {
    if (!project) return
    setDevice('desktop')
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [project, onClose])

  const Icon = project ? icons[project.icon] || Code2 : Code2
  const isDemo = !!project?.demo

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-end justify-center bg-ink-950/85 px-0 pb-0 pt-[max(4rem,env(safe-area-inset-top))] backdrop-blur-md sm:items-center sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
            onClick={(e) => e.stopPropagation()}
            className={`relative max-h-full w-full overflow-y-auto rounded-t-3xl border border-white/10 bg-ink-850 shadow-glow sm:max-h-[92vh] sm:rounded-3xl ${
              isDemo ? 'max-w-5xl' : 'max-w-2xl'
            }`}
          >
            <button
              onClick={onClose}
              aria-label="Fechar"
              className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-ink-950/60 text-white backdrop-blur hover:bg-ink-950/90"
            >
              <X size={18} />
            </button>

            {/* ---------- mídia ---------- */}
            {isDemo ? (
              <div className="border-b border-white/[0.06] bg-ink-900">
                {/* barra estilo navegador */}
                <div className="flex items-center gap-3 py-3 pl-4 pr-16 sm:pl-5">
                  <div className="hidden items-center gap-1.5 sm:flex">
                    <span className="h-3 w-3 rounded-full bg-accent/70" />
                    <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
                    <span className="h-3 w-3 rounded-full bg-emerald-400/70" />
                  </div>
                  <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-white/10 bg-ink-950/60 px-3 py-1.5 text-xs text-slate-400">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                    <span className="truncate">{t.modal.preview} · {project.title}</span>
                  </div>

                  {/* alternância desktop / celular */}
                  <div className="hidden items-center gap-1 rounded-lg border border-white/10 bg-ink-950/60 p-1 sm:flex">
                    <button
                      onClick={() => setDevice('desktop')}
                      aria-label="Visualização desktop"
                      className={`grid h-7 w-7 place-items-center rounded-md transition-colors ${
                        device === 'desktop' ? 'bg-gradient-to-r from-neon to-accent text-white' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Monitor size={15} />
                    </button>
                    <button
                      onClick={() => setDevice('mobile')}
                      aria-label="Visualização celular"
                      className={`grid h-7 w-7 place-items-center rounded-md transition-colors ${
                        device === 'mobile' ? 'bg-gradient-to-r from-neon to-accent text-white' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Smartphone size={15} />
                    </button>
                  </div>
                </div>

                {/* área da prévia interativa */}
                <div className="grid place-items-center bg-ink-950/40 p-3 sm:p-5">
                  <div
                    className={`overflow-hidden rounded-xl border border-white/10 bg-white shadow-2xl transition-all duration-300 ${
                      device === 'mobile' ? 'w-[390px] max-w-full' : 'w-full'
                    }`}
                  >
                    <iframe
                      src={project.demo}
                      title={`Prévia funcional de ${project.title}`}
                      className="block h-[64vh] w-full border-0 bg-white"
                    />
                  </div>
                </div>

                {/* dica + abrir em nova aba */}
                <div className="flex flex-wrap items-center justify-between gap-3 px-4 pb-4 sm:px-5">
                  <p className="text-xs text-slate-500">{t.modal.hint}</p>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-neon/50 hover:text-white"
                  >
                    <ExternalLink size={14} /> {t.modal.newTab}
                  </a>
                </div>
              </div>
            ) : project.image ? (
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-ink-800">
                <img src={project.image} alt={project.title} className="h-full w-full object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-850 via-ink-850/20 to-transparent" />
              </div>
            ) : (
              <div className="relative grid aspect-[16/9] w-full place-items-center overflow-hidden bg-gradient-to-br from-ink-800 to-ink-850">
                <div className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.10)_1px,transparent_0)] [background-size:22px_22px]" />
                <div className="relative grid h-20 w-20 place-items-center rounded-2xl bg-gradient-to-br from-neon/25 to-accent/15 text-neon-soft ring-1 ring-white/10">
                  <Icon size={36} />
                </div>
              </div>
            )}

            {/* ---------- conteúdo ---------- */}
            <div className="p-6 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-wide text-neon-soft">{project.subtitle}</span>
              <h3 className="mt-1 font-sans text-2xl font-bold text-white">{project.title}</h3>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">{project.details || project.desc}</p>

              {project.highlights?.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t.modal.highlights}</h4>
                  <ul className="mt-3 space-y-2">
                    {project.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-neon/15 text-neon-soft">
                          <Check size={12} />
                        </span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {isDemo && (
                <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6 w-full sm:w-auto">
                  <ExternalLink size={16} /> {t.modal.fullDemo}
                </a>
              )}

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-5">
                {project.tags.map((t) => (
                  <span key={t} className="chip text-[11px]">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
