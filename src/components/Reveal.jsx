import { motion } from 'framer-motion'

// Animação de entrada na montagem do elemento.
// (Antes usava whileInView, mas isso falhava ao trocar conteúdo dentro das abas/serviços —
//  o IntersectionObserver nem sempre disparava e o conteúdo ficava invisível.)
export default function Reveal({ children, delay = 0, y = 24, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  )
}
