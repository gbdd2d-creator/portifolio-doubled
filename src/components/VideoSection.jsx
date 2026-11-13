import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { videoProjects } from '../data/projects'
import { useLang, localizeProject } from '../i18n'

export default function VideoSection() {
  const { t, lang } = useLang()
  const videos = videoProjects.map((v) => localizeProject(v, lang))
  return (
    <section id="video" className="container-x scroll-mt-20 py-20 sm:py-28">
      <SectionHeading eyebrow={t.video.eyebrow} title={t.video.title} description={t.video.desc} />

      <div className="grid gap-6 sm:grid-cols-2">
        {videos.map((v, i) => (
          <Reveal key={v.title} delay={i * 0.1}>
            <article className="card-surface ring-gradient group h-full overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow">
              <div className="relative aspect-video w-full overflow-hidden bg-ink-950">
                <video
                  src={v.src}
                  poster={v.poster}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  preload="auto"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="font-sans text-lg font-semibold text-white transition-colors group-hover:text-neon-soft">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{v.desc}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {v.tags.map((t) => (
                    <span key={t} className="chip text-[11px]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
