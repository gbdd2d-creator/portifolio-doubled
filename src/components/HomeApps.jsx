import { Download, ArrowRight, Monitor, Smartphone } from 'lucide-react'
import Reveal from './Reveal'
import { downloadApps } from '../data/downloads'
import { useLang } from '../i18n'

const platformIcons = { Windows: Monitor, Android: Smartphone }

export default function HomeApps({ onNavigate }) {
  const { t } = useLang()

  return (
    <section id="apps" className="scroll-mt-20 px-5 py-24 sm:px-10 lg:px-16">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <Reveal>
          <div className="mb-3 flex items-center gap-3">
            <span className="font-sans text-sm font-bold tabular-nums text-primary">04</span>
            <span className="h-px w-8 bg-primary/60" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-400">
              {t.homeApps.eyebrow}
            </span>
          </div>
          <h2 className="font-sans text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            {t.homeApps.title}
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400">{t.homeApps.desc}</p>
        </Reveal>
        <Reveal className="hidden sm:block">
          <button onClick={() => onNavigate('downloads')} className="btn-ghost group whitespace-nowrap">
            {t.homeApps.seeAll}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </button>
        </Reveal>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {downloadApps.map((app, i) => {
          const Icon = platformIcons[app.platform] || Monitor
          return (
            <Reveal key={app.title} delay={(i % 2) * 0.06} className="h-full">
              <button
                onClick={() => onNavigate('downloads')}
                className="card-surface ring-gradient group flex h-full w-full flex-col p-6 text-left transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
                    <Icon size={21} />
                  </span>
                  <span className="chip text-[11px]">v{app.version}</span>
                </div>
                <h3 className="mt-5 font-sans text-lg font-semibold text-white">
                  {app.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{app.subtitle}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary">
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