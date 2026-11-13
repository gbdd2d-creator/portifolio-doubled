import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Code2, Palette, Clapperboard, ArrowRight } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import CodeProjects from './CodeProjects'
import DesignGallery from './DesignGallery'
import VideoSection from './VideoSection'
import { codeProjects, designProjects, videoProjects } from '../data/projects'
import { useLang } from '../i18n'

const serviceMeta = [
  { key: 'dev', icon: Code2, count: `${codeProjects.length}` },
  { key: 'design', icon: Palette, count: `${designProjects.length}+` },
  { key: 'video', icon: Clapperboard, count: `${videoProjects.length}` },
]

export default function Projects({ service = 'dev', onNavigate }) {
  const [current, setCurrent] = useState(service)
  const { t } = useLang()

  // sincroniza quando chega por sub-rota (#/projetos/design etc.)
  useEffect(() => {
    setCurrent(service)
  }, [service])

  const pick = (key) => {
    setCurrent(key)
    onNavigate?.('projetos', key)
  }

  const services = serviceMeta.map((s) => ({
    ...s,
    label: t.projects.services[s.key].label,
    desc: t.projects.services[s.key].desc,
    count: `${s.count} ${t.projects.services[s.key].count}`,
  }))

  return (
    <div>
      <section className="container-x pt-8 pb-2 sm:pt-12">
        <SectionHeading
          eyebrow={t.projects.eyebrow}
          title={t.projects.title}
          description={t.projects.desc}
        />

        {/* seletor de serviço */}
        <div className="grid gap-4 sm:grid-cols-3">
          {services.map((s, i) => {
            const activeCard = current === s.key
            return (
              <Reveal key={s.key} delay={i * 0.08}>
                <button
                  onClick={() => pick(s.key)}
                  className={`card-surface ring-gradient group relative h-full w-full overflow-hidden p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-glow ${
                    activeCard ? 'shadow-glow ring-1 ring-neon/40' : ''
                  }`}
                >
                  {activeCard && (
                    <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-neon/[0.08] to-accent/[0.04]" />
                  )}
                  <div className="relative flex items-center justify-between">
                    <span
                      className={`grid h-11 w-11 place-items-center rounded-xl ring-1 ring-white/10 transition-colors ${
                        activeCard
                          ? 'bg-gradient-to-br from-neon to-accent text-white'
                          : 'bg-gradient-to-br from-neon/20 to-accent/10 text-neon-soft'
                      }`}
                    >
                      <s.icon size={20} />
                    </span>
                    <span className="chip text-[11px]">{s.count}</span>
                  </div>
                  <h3 className="relative mt-4 font-sans text-lg font-semibold text-white">{s.label}</h3>
                  <p className="relative mt-1.5 text-sm leading-relaxed text-slate-400">{s.desc}</p>
                  <span
                    className={`relative mt-4 inline-flex items-center gap-1.5 text-sm font-medium transition-colors ${
                      activeCard ? 'text-neon-soft' : 'text-slate-500 group-hover:text-neon-soft'
                    }`}
                  >
                    {activeCard ? t.projects.viewing : t.projects.seeWork}
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </button>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* conteúdo do serviço escolhido — montado na hora (sem esperar saída) */}
      <motion.div
        key={current}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {current === 'dev' && <CodeProjects />}
        {current === 'design' && <DesignGallery />}
        {current === 'video' && <VideoSection />}
      </motion.div>
    </div>
  )
}
