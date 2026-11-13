import { Code2, Palette, Clapperboard, MapPin, ArrowRight } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { profile } from '../config'
import { useLang } from '../i18n'

const areaIcons = [Code2, Palette, Clapperboard]

export default function About({ onNavigate }) {
  const { t } = useLang()
  return (
    <section id="sobre" className="container-x scroll-mt-20 py-20 sm:py-28">
      <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} description={t.about.desc} />

      <div className="grid gap-5 sm:grid-cols-3">
        {t.about.areas.map((a, i) => {
          const Icon = areaIcons[i]
          return (
            <Reveal key={a.title} delay={i * 0.1}>
              <div className="card-surface ring-gradient group flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
                <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-neon/25 to-accent/10 text-neon-soft ring-1 ring-white/10 transition-all duration-300 group-hover:from-neon group-hover:to-accent group-hover:text-white group-hover:shadow-glow-sm">
                  <Icon size={21} />
                </div>
                <h3 className="text-lg font-semibold text-white">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{a.desc}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {a.items.map((item) => (
                    <span key={item} className="chip text-[11px]">
                      {item}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => onNavigate?.('projetos')}
                  className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-slate-500 transition-colors hover:text-neon-soft"
                >
                  {t.about.seeWork}
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </Reveal>
          )
        })}
      </div>

      {profile.location && (
        <Reveal delay={0.15} className="mt-6">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <MapPin size={15} className="text-neon-soft" />
            {profile.location}
          </div>
        </Reveal>
      )}
    </section>
  )
}
