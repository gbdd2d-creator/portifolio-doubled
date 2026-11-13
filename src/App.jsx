import { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TechMarquee from './components/TechMarquee'
import FeaturedWork from './components/FeaturedWork'
import About from './components/About'
import Process from './components/Process'
import Projects from './components/Projects'
import Downloads from './components/Downloads'
import HomeApps from './components/HomeApps'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { TABS } from './tabs'

// rotas: #/inicio | #/projetos | #/projetos/design | #/downloads | #/contato
const SERVICES = ['dev', 'design', 'video']
const KEYS = TABS.map((t) => t.key)

function parseHash() {
  const raw = window.location.hash.replace(/^#\/?/, '')
  const [tab, service] = raw.split('/')
  const cleanTab = KEYS.includes(tab) ? tab : 'inicio'
  return { tab: cleanTab, service: SERVICES.includes(service) ? service : null }
}

export default function App() {
  const [route, setRoute] = useState(parseHash)

  // acompanha o botão voltar/avançar e links externos (#...)
  useEffect(() => {
    const onHash = () => setRoute(parseHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // sempre que troca de aba/subserviço, volta ao topo
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [route.tab, route.service])

  // navegação programática: atualiza a URL (dispara hashchange)
  const navigate = useCallback((key, service) => {
    const target = key === 'inicio' ? '#' : service ? `#/${key}/${service}` : `#/${key}`
    if (window.location.hash !== target) window.location.hash = target
    else setRoute({ tab: key, service: service || null })
  }, [])

  const { tab, service } = route

  return (
    <>
      <Navbar active={tab} onNavigate={navigate} />
      <main className="min-h-[70vh] pt-16">
        <motion.div
          key={`${tab}/${service || ''}`}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          {tab === 'inicio' && (
            <>
              <Hero onNavigate={navigate} />
              <TechMarquee />
              <FeaturedWork onNavigate={navigate} />
              <HomeApps onNavigate={navigate} />
              <About onNavigate={navigate} />
              <Process onNavigate={navigate} />
            </>
          )}
          {tab === 'projetos' && <Projects service={service} onNavigate={navigate} />}
          {tab === 'downloads' && <Downloads />}
          {tab === 'contato' && <Contact />}
        </motion.div>
      </main>
      <Footer onNavigate={navigate} />
    </>
  )
}