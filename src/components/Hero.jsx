import { motion } from 'framer-motion'
import { ArrowRight, MessageCircle, ArrowDown } from 'lucide-react'
import { profile } from '../config'
import { stats } from '../data/projects'
import { useLang } from '../i18n'

export default function Hero({ onNavigate }) {
  const { t } = useLang()
  const waLink = `https://wa.me/${profile.whatsapp}`
  const orcamentoLink = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(
    'Olá Double\'D Creator! Gostaria de solicitar um orçamento.'
  )}`

  return (
    <section id="top" className="relative flex min-h-[calc(100svh-0px)] flex-col justify-center overflow-hidden px-5 pb-16 pt-24 sm:px-10 md:pt-10 lg:px-16">
      {/* decor: halo único no canto */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-primary/10 blur-[140px]" />
      {/* decor: marca d'água gigante */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -right-6 select-none font-sans text-[16rem] font-extrabold leading-none tracking-tighter text-white/[0.025] sm:text-[22rem]"
      >
        DD
      </span>

      <div className="relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex flex-col items-start"
        >
          <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-slate-300">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {t.hero.role}
          </span>

          {/* eyebrow + título gigante */}
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
            {t.hero.greetingBefore}
          </p>
          <h1 className="font-sans text-[clamp(3.4rem,10vw,8rem)] font-extrabold uppercase leading-[0.92] tracking-tighter text-white">
            Double&rsquo;D{' '}
            <span className="gradient-text">Creator</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-400">{t.hero.tagline}</p>

          {/* ações */}
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-primary group px-7 py-3.5">
              <MessageCircle size={17} />
              {t.hero.contact}
            </a>
            <a
              href={orcamentoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost group px-7 py-3.5"
            >
              {t.hero.quote}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <button onClick={() => onNavigate('projetos')} className="btn-ghost group px-7 py-3.5">
              {t.hero.seeProjects}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </motion.div>

        {/* faixa de números */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-16 grid grid-cols-3 divide-x divide-white/10 border-y border-white/10"
        >
          {stats.map((s, i) => (
            <div key={s.value} className="px-4 py-6 sm:px-8">
              <div className="font-sans text-3xl font-extrabold tabular-nums text-white sm:text-5xl">{s.value}</div>
              <div className="mt-2 text-[10px] uppercase tracking-[0.2em] text-slate-500 sm:text-xs">
                {t.hero.statLabels[i]}
              </div>
            </div>
          ))}
        </motion.div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          onClick={() => document.getElementById('servicos')?.scrollIntoView({ behavior: 'smooth' })}
          className="group mt-10 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-slate-500 transition-colors hover:text-slate-300"
        >
          {t.hero.scroll}
          <ArrowDown size={14} className="animate-bob transition-colors group-hover:text-primary" />
        </motion.button>
      </div>
    </section>
  )
}
