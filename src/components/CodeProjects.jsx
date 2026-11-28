import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Gauge, Server, Bot, Send, Code2, Eye, MonitorPlay, MousePointerClick, Search } from 'lucide-react'
import SectionHeading from './SectionHeading'
import ProjectModal from './ProjectModal'
import { codeProjects } from '../data/projects'
import { useLang, localizeProject } from '../i18n'

const icons = { Gauge, Server, Bot, Send, MousePointerClick }

const filterKeys = ['todos', 'live', 'site', 'sistema']

/* Miniatura funcional: renderiza o site-demo num iframe escalado (16:10) e responsivo.
   O iframe fica sem interação (pointer-events-none) para que o clique abra o modal. */
function LivePreview({ src, title }) {
  const ref = useRef(null)
  const [scale, setScale] = useState(0.3)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => setScale(el.clientWidth / 1280)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    // só monta o iframe quando o card se aproxima da tela (economiza rede e CPU)
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { rootMargin: '400px' }
    )
    io.observe(el)
    return () => {
      ro.disconnect()
      io.disconnect()
    }
  }, [])

  return (
    <div ref={ref} className="relative aspect-[16/10] w-full overflow-hidden bg-ink-800">
      {visible && (
      <iframe
        src={src}
        title={`Prévia de ${title}`}
        loading="lazy"
        tabIndex={-1}
        aria-hidden="true"
        style={{ width: 1280, height: 800, transform: `scale(${scale})`, transformOrigin: 'top left' }}
        className="pointer-events-none absolute left-0 top-0 border-0"
      />
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/5 to-transparent" />
    </div>
  )
}

function CardImage({ p }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-ink-800">
      <img
        src={p.image}
        alt={p.title}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/10 to-transparent" />
    </div>
  )
}

function CardIcon({ p }) {
  const Icon = icons[p.icon] || Code2
  return (
    <div className="relative grid aspect-[16/10] place-items-center overflow-hidden bg-gradient-to-br from-ink-800 to-ink-850">
      <div className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.10)_1px,transparent_0)] [background-size:22px_22px]" />
      <div className="relative grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-neon/25 to-accent/15 text-neon-soft ring-1 ring-white/10 transition-transform duration-500 group-hover:scale-110">
        <Icon size={28} />
      </div>
    </div>
  )
}

export default function CodeProjects() {
  const [active, setActive] = useState('todos')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)
  const { t, lang } = useLang()

  const list = useMemo(() => {
    const localized = codeProjects.map((p) => localizeProject(p, lang))
    let filtered = localized
    if (active === 'live') filtered = filtered.filter((p) => p.live)
    else if (active !== 'todos') filtered = filtered.filter((p) => p.type === active)
    if (search.trim()) {
      const q = search.toLowerCase()
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.desc.toLowerCase().includes(q) ||
          p.tags.some((tag) => tag.toLowerCase().includes(q))
      )
    }
    return filtered
  }, [active, lang, search])

  return (
    <section id="codigo" className="container-x scroll-mt-20 py-20 sm:py-28">
      <SectionHeading eyebrow={t.code.eyebrow} title={t.code.title} description={t.code.desc} />

      <div className="mb-6 flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder={t.code.searchPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 pl-10 text-sm text-white focus:border-primary/50 focus:outline-none transition-colors"
          />
        </div>
        {filterKeys.map((key) => (
          <button
            key={key}
            onClick={() => setActive(key)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
              active === key
                ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-glow'
                : 'border border-white/10 bg-white/[0.02] text-slate-300 hover:-translate-y-0.5 hover:border-primary/30 hover:text-white'
            }`}
          >
            {t.code.filters[key]}
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.button
              key={p.title}
              layout
              onClick={() => setSelected(p)}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              className="card-surface ring-gradient group overflow-hidden text-left transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow"
            >
              <div className="relative">
                {p.demo ? <LivePreview src={p.demo} title={p.title} /> : p.image ? <CardImage p={p} /> : <CardIcon p={p} />}

                {/* selo "Ao vivo" para demos navegáveis */}
                {p.live && (
                  <span className="pointer-events-none absolute left-3 top-3 flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/15 px-2.5 py-1 text-[11px] font-semibold text-primary backdrop-blur">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                    </span>
                    {t.code.live}
                  </span>
                )}

                {/* pílula de ação no hover */}
                <span className="pointer-events-none absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-ink-950/70 px-2.5 py-1 text-[11px] font-medium text-slate-200 opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                  {p.demo ? <MonitorPlay size={13} /> : <Eye size={13} />} {p.demo ? t.code.openPreview : t.code.seeDetails}
                </span>
              </div>

              <div className="p-5">
                <h3 className="font-sans text-lg font-semibold text-white transition-colors group-hover:text-neon-soft">{p.title}</h3>
                <p className="text-xs font-medium uppercase tracking-wide text-neon-soft">{p.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="chip text-[11px]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
