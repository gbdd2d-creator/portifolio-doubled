import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { designProjects } from '../data/projects'
import { useLang, localizeCat, localizeDesignTitle } from '../i18n'

const cats = ['Todos', ...Array.from(new Set(designProjects.map((d) => d.cat)))]

export default function DesignGallery() {
  const [active, setActive] = useState('Todos')
  const [index, setIndex] = useState(null)
  const { t, lang } = useLang()

  const list = useMemo(
    () => (active === 'Todos' ? designProjects : designProjects.filter((d) => d.cat === active)),
    [active]
  )

  const open = index !== null ? list[index] : null
  const prev = () => setIndex((i) => (i - 1 + list.length) % list.length)
  const next = () => setIndex((i) => (i + 1) % list.length)

  return (
    <section id="design" className="container-x scroll-mt-20 py-20 sm:py-28">
      <SectionHeading eyebrow={t.design.eyebrow} title={t.design.title} description={t.design.desc} />

      <div className="mb-9 flex flex-wrap gap-2">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
              active === c
                ? 'bg-gradient-to-r from-accent to-neon text-white shadow-glow-cyan'
                : 'border border-white/10 bg-white/[0.02] text-slate-300 hover:-translate-y-0.5 hover:border-accent/40 hover:text-white'
            }`}
          >
            {c === 'Todos' ? t.design.all : localizeCat(c, lang)}
          </button>
        ))}
      </div>

      <div className="columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-4">
        {list.map((d, i) => (
          <motion.button
            key={d.title}
            layout
            onClick={() => setIndex(i)}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="ring-gradient group relative block w-full overflow-hidden rounded-xl border border-white/[0.06] bg-ink-800 text-left"
          >
            <img
              src={d.image}
              alt={d.title}
              loading="lazy"
              decoding="async"
              className="w-full transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink-950/90 via-ink-950/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <div className="p-4">
                <p className="text-sm font-semibold text-white">{localizeDesignTitle(d.title, lang)}</p>
                <p className="text-xs text-accent">{localizeCat(d.cat, lang)}</p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-950/90 p-4 backdrop-blur-md"
            onClick={() => setIndex(null)}
          >
            <button
              className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-white hover:bg-white/10"
              onClick={() => setIndex(null)}
              aria-label="Fechar"
            >
              <X size={20} />
            </button>
            <button
              className="absolute left-3 grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-white hover:bg-white/10 sm:left-6"
              onClick={(e) => { e.stopPropagation(); prev() }}
              aria-label="Anterior"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              className="absolute right-3 grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-white hover:bg-white/10 sm:right-6"
              onClick={(e) => { e.stopPropagation(); next() }}
              aria-label="Próxima"
            >
              <ChevronRight size={22} />
            </button>

            <motion.figure
              key={open.image}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="max-h-[88vh] max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={open.image} alt={open.title} className="max-h-[80vh] w-auto rounded-xl object-contain" />
              <figcaption className="mt-3 text-center text-sm text-slate-300">
                <span className="font-semibold text-white">{localizeDesignTitle(open.title, lang)}</span>
                <span className="mx-2 text-slate-600">·</span>
                <span className="text-accent">{localizeCat(open.cat, lang)}</span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
