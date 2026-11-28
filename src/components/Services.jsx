import { Code2, Palette, Clapperboard, ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import { useLang } from '../i18n'

const areaIcons = [Code2, Palette, Clapperboard]

// Vitrine dos serviços em linhas editorais — número gigante + conteúdo + atalho
export default function Services({ onNavigate }) {
  const { t } = useLang()

  return (
    <section id="servicos" className="scroll-mt-20 px-5 py-24 sm:px-10 lg:px-16">
      {/* cabeçalho da seção */}
      <Reveal className="mb-4 flex flex-wrap items-end justify-between gap-6">
        <div>
          <div className="mb-3 flex items-center gap-3">
            <span className="font-sans text-sm font-bold tabular-nums text-primary">01</span>
            <span className="h-px w-8 bg-primary/60" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-400">
              {t.about.eyebrow}
            </span>
          </div>
          <h2 className="font-sans text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            {t.about.title}
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-slate-400">{t.about.desc}</p>
      </Reveal>

      {/* linhas */}
      <div>
        {t.about.areas.map((a, i) => {
          const Icon = areaIcons[i]
          return (
            <Reveal key={a.title} delay={i * 0.08}>
              <button
                onClick={() => onNavigate?.('projetos')}
                className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-5 border-t border-white/10 px-2 py-9 text-left transition-colors hover:bg-white/[0.02] sm:gap-8 sm:px-4"
              >
                {/* número gigante */}
                <span className="font-sans text-4xl font-extrabold tabular-nums leading-none text-white/10 transition-colors group-hover:text-primary/40 sm:text-7xl">
                  {String(i + 1).padStart(2, '0')}
                </span>

                {/* conteúdo */}
                <span className="min-w-0">
                  <span className="mb-2 flex items-center gap-2.5">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/20">
                      <Icon size={16} />
                    </span>
                    <span className="font-sans text-xl font-bold text-white sm:text-2xl">{a.title}</span>
                  </span>
                  <span className="hidden text-sm leading-relaxed text-slate-400 sm:block">{a.desc}</span>
                  <span className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1">
                    {a.items.map((item) => (
                      <span key={item} className="text-xs text-slate-500">
                        <span className="mr-1.5 text-primary">+</span>
                        {item}
                      </span>
                    ))}
                  </span>
                </span>

                {/* seta */}
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/10 text-slate-400 transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white sm:h-14 sm:w-14">
                  <ArrowUpRight size={20} className="transition-transform duration-300 group-hover:rotate-45" />
                </span>
              </button>
            </Reveal>
          )
        })}
        <div className="border-t border-white/10" />
      </div>
    </section>
  )
}
