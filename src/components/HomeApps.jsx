import { Download, ArrowRight, Monitor, Smartphone } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { downloadApps } from '../data/downloads'
import { useLang } from '../i18n'

const platformIcons = { Windows: Monitor, Android: Smartphone }

export default function HomeApps({ onNavigate }) {
  const { t } = useLang()

  return (
    <section id="apps" className="container-x scroll-mt-20 py-20 sm:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow={t.homeApps.eyebrow} title={t.homeApps.title} description={t.homeApps.desc} />
        <Reveal className="mb-12 hidden sm:block">
          <button onClick={() => onNavigate('downloads')} className="btn-ghost group whitespace-nowrap">
            {t.homeApps.seeAll}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </button>
        </Reveal>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {downloadApps.map((app, i) => {
          const Icon = platformIcons[app.platform] || Monitor
          return (
            <Reveal key={app.title} delay={(i % 4) * 0.06}>
              <button
                onClick={() => onNavigate('downloads')}
                className="card-surface ring-gradient group flex h-full w-full flex-col p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-neon/20 to-accent/10 text-neon-soft ring-1 ring-white/10 transition-all duration-300 group-hover:from-neon group-hover:to-accent group-hover:text-white">
                    <Icon size={20} />
                  </span>
                  <span className="chip text-[11px]">v{app.version}</span>
                </div>
                <h3 className="mt-4 font-sans text-base font-semibold text-white transition-colors group-hover:text-neon-soft">
                  {app.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{app.subtitle}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-slate-500 transition-colors group-hover:text-neon-soft">
                  {t.homeApps.download}
                  <Download size={14} className="transition-transform group-hover:-translate-y-0.5" />
                </span>
              </button>
            </Reveal>
          )
        })}
      </div>

      <Reveal className="mt-8 sm:hidden">
        <button onClick={() => onNavigate('downloads')} className="btn-primary group w-full">
          {t.homeApps.seeAll}
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </button>
      </Reveal>
    </section>
  )
}