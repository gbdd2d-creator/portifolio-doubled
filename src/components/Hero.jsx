import { motion } from 'framer-motion'
import { ArrowDown, Sparkles, ArrowRight, Download } from 'lucide-react'
import { profile } from '../config'
import { stats } from '../data/projects'
import { useLang } from '../i18n'

const logo = import.meta.env.BASE_URL + 'assets/brand/logo.webp'

export default function Hero({ onNavigate }) {
  const { t } = useLang()
  return (
    <section id="top" className="relative overflow-hidden pt-16 pb-16 sm:pt-24 sm:pb-24">
      {/* fundo: brilhos com vida sutil + grid (mask para não pesar no scroll) */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10%] -translate-x-1/2 rounded-full bg-neon/20 blur-[120px] animate-aurora" />
        <div className="absolute right-[-5%] top-[20%] h-64 w-64 rounded-full bg-accent/15 blur-[110px] animate-aurora [animation-delay:-6s]" />
        <div className="absolute left-[-6%] bottom-[8%] h-56 w-56 rounded-full bg-neon-soft/10 blur-[120px] animate-aurora [animation-delay:-11s]" />
        <div className="absolute inset-0 opacity-[0.16] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:54px_54px] [mask-image:radial-gradient(60%_55%_at_50%_30%,#000,transparent)]" />
      </div>

      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        {/* coluna texto */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-start"
        >
          <span className="chip mb-6 gap-2 py-1.5 pl-2.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            <Sparkles size={13} className="text-accent" />
            {t.hero.role}
          </span>

          <h1 className="text-balance text-[2.6rem] font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.4rem]">
            {t.hero.greetingBefore}{' '}
            <span className="gradient-text text-glow">{profile.brand}</span>.
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-slate-400">{t.hero.tagline}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button onClick={() => onNavigate('projetos')} className="btn-primary group">
              {t.hero.seeProjects}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
            <button onClick={() => onNavigate('downloads')} className="btn-ghost group">
              <Download size={16} className="text-neon-soft" />
              {t.hero.downloads}
            </button>
            <button onClick={() => onNavigate('contato')} className="btn-ghost">
              {t.hero.contact}
            </button>
          </div>

          {/* stats — faixa inline (não os 3 cards "template") */}
          <div className="mt-14 flex flex-wrap items-center gap-x-7 gap-y-4">
            {stats.map((s, i) => (
              <div key={s.value} className="flex items-center gap-7">
                {i > 0 && <span className="h-9 w-px bg-white/10" />}
                <div>
                  <div className="font-sans text-3xl font-extrabold leading-none gradient-text sm:text-4xl">{s.value}</div>
                  <div className="mt-1.5 text-xs uppercase tracking-wide text-slate-400">{t.hero.statLabels[i]}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* coluna logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative mx-auto hidden aspect-square w-full max-w-sm place-items-center lg:grid"
        >
          {/* halo */}
          <div className="absolute inset-6 rounded-full bg-gradient-to-br from-neon/30 to-accent/20 blur-3xl animate-pulse-glow" />
          {/* anéis orbitando */}
          <div className="absolute inset-0 rounded-full border border-white/10 animate-spin-slow" />
          <div className="absolute inset-8 rounded-full border border-dashed border-neon/20 animate-spin-slow" style={{ animationDirection: 'reverse' }} />
          {/* ponto orbitando no anel externo */}
          <div className="absolute inset-0 animate-spin-slow">
            <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-accent shadow-glow-cyan" />
          </div>
          {/* logo */}
          <div className="relative animate-float">
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-neon/40 to-accent/30 opacity-60 blur-xl" />
            <img
              src={logo}
              alt={profile.brand}
              className="relative w-56 rounded-3xl shadow-glow ring-1 ring-white/15"
            />
          </div>
        </motion.div>
      </div>

      <button
        onClick={() => document.getElementById('destaques')?.scrollIntoView({ behavior: 'smooth' })}
        className="container-x group mt-14 flex items-center gap-2.5 text-sm text-slate-500 transition-colors hover:text-slate-300"
      >
        <span className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.02] transition-colors group-hover:border-neon/40">
          <ArrowDown size={15} className="animate-bob" />
        </span>
        {t.hero.scroll}
      </button>
    </section>
  )
}