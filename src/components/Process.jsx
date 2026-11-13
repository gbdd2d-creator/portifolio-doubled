import { MessageSquareText, FileCheck2, Hammer, Rocket, ArrowRight } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { useLang } from '../i18n'

// Ícones das etapas — os textos vêm do i18n; a numeração é sequência de verdade
const stepIcons = [MessageSquareText, FileCheck2, Hammer, Rocket]

export default function Process({ onNavigate }) {
  const { t } = useLang()
  return (
    <section id="processo" className="container-x scroll-mt-20 pb-20 sm:pb-28">
      <SectionHeading eyebrow={t.process.eyebrow} title={t.process.title} description={t.process.desc} />

      <div className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {/* linha que conecta as etapas no desktop */}
        <span className="pointer-events-none absolute left-0 right-0 top-[52px] hidden h-px bg-gradient-to-r from-transparent via-neon/25 to-transparent lg:block" />

        {t.process.steps.map((s, i) => {
          const Icon = stepIcons[i]
          return (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className="card-surface ring-gradient group relative h-full p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-neon/25 to-accent/10 text-neon-soft ring-1 ring-white/10 transition-all duration-300 group-hover:from-neon group-hover:to-accent group-hover:text-white group-hover:shadow-glow-sm">
                    <Icon size={21} />
                  </span>
                  <span className="font-sans text-sm font-bold text-slate-600 transition-colors group-hover:text-neon-soft">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.desc}</p>
              </div>
            </Reveal>
          )
        })}
      </div>

      <Reveal className="mt-10">
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-white/[0.08] bg-gradient-to-r from-neon/[0.07] via-transparent to-accent/[0.06] px-6 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="font-sans text-lg font-semibold text-white">{t.process.ctaTitle}</p>
            <p className="mt-1 text-sm text-slate-400">{t.process.ctaDesc}</p>
          </div>
          <button onClick={() => onNavigate('contato')} className="btn-primary group shrink-0">
            {t.process.ctaButton}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </Reveal>
    </section>
  )
}
