import { MessageSquareText, FileCheck2, Hammer, Rocket, ArrowRight } from 'lucide-react'
import Reveal from './Reveal'
import { useLang } from '../i18n'

const stepIcons = [MessageSquareText, FileCheck2, Hammer, Rocket]

export default function Process({ onNavigate }) {
  const { t } = useLang()
  return (
    <section id="processo" className="scroll-mt-20 px-5 py-24 sm:px-10 lg:px-16">
      <Reveal className="mb-12">
        <div className="mb-3 flex items-center gap-3">
          <span className="font-sans text-sm font-bold tabular-nums text-primary">03</span>
          <span className="h-px w-8 bg-primary/60" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-400">
            {t.process.eyebrow}
          </span>
        </div>
        <h2 className="max-w-2xl font-sans text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          {t.process.title}
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400">{t.process.desc}</p>
      </Reveal>

      {/* etapas em linhas */}
      <div>
        {t.process.steps.map((s, i) => {
          const Icon = stepIcons[i]
          return (
            <Reveal key={s.title} delay={i * 0.06}>
              <div className="group grid grid-cols-[auto_1fr] items-start gap-5 border-t border-white/10 px-2 py-8 sm:grid-cols-[auto_1fr_1.2fr] sm:items-center sm:gap-8 sm:px-4">
                <span className="font-sans text-4xl font-extrabold tabular-nums leading-none text-white/10 transition-colors group-hover:text-primary/40 sm:text-6xl">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex items-center gap-3">
                  <Icon size={22} className="shrink-0 text-primary" />
                  <span className="font-sans text-xl font-bold text-white sm:text-2xl">{s.title}</span>
                </span>
                <span className="col-span-2 text-sm leading-relaxed text-slate-400 sm:col-span-1">
                  {s.desc}
                </span>
              </div>
            </Reveal>
          )
        })}
        <div className="border-t border-white/10" />
      </div>

      {/* CTA final */}
      <Reveal className="mt-12">
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] px-6 py-8 text-center sm:flex-row sm:justify-between sm:px-10 sm:text-left">
          <div>
            <p className="font-sans text-xl font-bold text-white">{t.process.ctaTitle}</p>
            <p className="mt-1 text-sm text-slate-400">{t.process.ctaDesc}</p>
          </div>
          <button onClick={() => onNavigate('contato')} className="btn-primary group shrink-0 px-7 py-3.5">
            {t.process.ctaButton}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </Reveal>
    </section>
  )
}
