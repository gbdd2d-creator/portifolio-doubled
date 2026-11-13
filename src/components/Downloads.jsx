import { Gauge, MousePointerClick, Wallet, Download, MessageCircle, Package, Monitor, Smartphone, ExternalLink } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { downloadApps } from '../data/downloads'
import { profile } from '../config'
import { useLang } from '../i18n'

const icons = { Gauge, MousePointerClick, Wallet }

const platformIcons = { Windows: Monitor, Android: Smartphone }

function waLink(message) {
  return `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(message)}`
}

function CardArt({ app }) {
  if (app.image) {
    return (
      <div className="relative aspect-[16/9] overflow-hidden bg-ink-800">
        <img
          src={app.image}
          alt={app.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/10 to-transparent" />
      </div>
    )
  }
  const Icon = icons[app.icon] || Package
  return (
    <div className="relative grid aspect-[16/9] place-items-center overflow-hidden bg-gradient-to-br from-ink-800 to-ink-850">
      <div className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.10)_1px,transparent_0)] [background-size:22px_22px]" />
      <div className="relative grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-neon/25 to-accent/15 text-neon-soft ring-1 ring-white/10 transition-transform duration-500 group-hover:scale-110">
        <Icon size={28} />
      </div>
    </div>
  )
}

function PlatformBadge({ app }) {
  const Icon = platformIcons[app.platform] || Monitor
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-slate-300">
      <Icon size={12} className="text-neon-soft" />
      {app.platform}
      <span className="text-slate-500">·</span>
      v{app.version}
    </span>
  )
}

export default function Downloads() {
  const { t } = useLang()

  return (
    <section id="downloads" className="container-x scroll-mt-20 py-20 sm:py-28">
      <SectionHeading eyebrow={t.downloads.eyebrow} title={t.downloads.title} description={t.downloads.desc} />

      <div className="grid gap-6 sm:grid-cols-2">
        {downloadApps.map((app, i) => (
          <Reveal key={app.title} delay={(i % 2) * 0.08}>
            <div className="card-surface ring-gradient group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow">
              <CardArt app={app} />

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-sans text-lg font-semibold text-white transition-colors group-hover:text-neon-soft">
                      {app.title}
                    </h3>
                    <p className="text-xs font-medium uppercase tracking-wide text-neon-soft">{app.subtitle}</p>
                  </div>
                  <PlatformBadge app={app} />
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-400">{app.desc}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {app.tags.map((tag) => (
                    <span key={tag} className="chip text-[11px]">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-6">
                  {app.files ? (
                    <div className="flex flex-col gap-2">
                      {app.files.map((f) =>
                        f.external ? (
                          <a
                            key={f.label}
                            href={f.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary w-full"
                          >
                            <ExternalLink size={16} />
                            {t.downloads.download} · {f.label}
                            <span className="text-xs font-normal opacity-75">({f.size})</span>
                          </a>
                        ) : (
                          <a key={f.label} href={f.url} download className="btn-primary w-full">
                            <Download size={16} />
                            {t.downloads.download} · {f.label}
                            <span className="text-xs font-normal opacity-75">({f.size})</span>
                          </a>
                        )
                      )}
                    </div>
                  ) : (
                    <a
                      href={waLink(t.downloads.requestMsg.replace('{app}', app.title))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost w-full"
                    >
                      <MessageCircle size={16} className="text-neon-soft" />
                      {t.downloads.requestBtn}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}