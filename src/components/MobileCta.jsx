import { useEffect, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { profile } from '../config'
import { useLang } from '../i18n'

/* Barra fixa de contato no celular.
   Aparece depois que o usuário rola a primeira dobra e some quando a seção
   de contato entra na tela (para não cobrir os botões dela). */
export default function MobileCta({ active }) {
  const [visible, setVisible] = useState(false)
  const { t } = useLang()

  useEffect(() => {
    if (active !== 'inicio') {
      setVisible(false)
      return
    }

    const onScroll = () => {
      const passouPrimeiraDobra = window.scrollY > 420
      const contato = document.getElementById('contato')
      const contatoVisivel = contato
        ? contato.getBoundingClientRect().top < window.innerHeight * 0.9
        : false
      setVisible(passouPrimeiraDobra && !contatoVisivel)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [active])

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-[#0a0a0e]/95 px-4 py-3 backdrop-blur-md transition-all duration-300 md:hidden ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-full opacity-0'
      }`}
    >
      <a
        href={`https://wa.me/${profile.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-primary w-full py-3"
      >
        <MessageCircle size={16} />
        {t.packages.cta}
      </a>
    </div>
  )
}