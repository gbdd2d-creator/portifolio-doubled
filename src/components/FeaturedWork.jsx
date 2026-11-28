import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import { codeProjects } from '../data/projects'
import { useLang, localizeProject } from '../i18n'

// Os 6 primeiros projetos marcados como destaque (demos ao vivo primeiro, pela ordem do arquivo)
const featuredBase = codeProjects.filter((p) => p.featured).slice(0, 6)

/* Miniatura funcional (iframe escalado) — mesma técnica da página de projetos */
function LiveThumb({ src, title }) {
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

export default function FeaturedWork({ onNavigate }) {
  const { t, lang } = useLang()
  const featured = featuredBase.map((p) => localizeProject(p, lang))
  return (
    <section id="destaques" className="scroll-mt-20 px-5 py-24 sm:px-10 lg:px-16">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <Reveal>
          <div className="mb-3 flex items-center gap-3">
            <span className="font-sans text-sm font-bold tabular-nums text-primary">02</span>
            <span className="h-px w-8 bg-primary/60" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-400">
              {t.featured.eyebrow}
            </span>
          </div>
          <h2 className="font-sans text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            {t.featured.title}
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400">{t.featured.desc}</p>
        </Reveal>
        <Reveal className="hidden sm:block">
          <button onClick={() => onNavigate('projetos')} className="btn-ghost group whitespace-nowrap">
            {t.featured.seeAll}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </button>
        </Reveal>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {featured.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 0.08} className="h-full">
            <button
              onClick={() => onNavigate('projetos')}
              className="card-surface ring-gradient group h-full w-full overflow-hidden text-left transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative">
                {p.demo ? (
                  <LiveThumb src={p.demo} title={p.title} />
                ) : (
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
                )}

                {p.live && (
                  <span className="pointer-events-none absolute left-3 top-3 flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/15 px-2.5 py-1 text-[11px] font-semibold text-primary backdrop-blur">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                    </span>
                    {t.featured.live}
                  </span>
                )}

                <span className="pointer-events-none absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-ink-950/70 px-2.5 py-1 text-[11px] font-medium text-slate-200 opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                  <ArrowUpRight size={13} /> {t.featured.openCard}
                </span>
              </div>

              <div className="p-6">
                <h3 className="font-sans text-xl font-semibold text-white">
                  {p.title}
                </h3>
                <p className="text-xs font-medium uppercase tracking-wide text-primary">{p.subtitle}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.tags.slice(0, 3).map((t) => (
                    <span key={t} className="chip text-[11px]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-8 sm:hidden">
        <button onClick={() => onNavigate('projetos')} className="btn-primary group w-full">
          {t.featured.seeAll}
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </button>
      </Reveal>
    </section>
  )
}
