import { createContext, useContext, useEffect, useState } from 'react'
import { STRINGS } from './strings'
import { projectTranslations, designCats, designTitles } from './projects-i18n'

const LanguageContext = createContext(null)

const SUPPORTED = ['pt', 'en', 'es']

function initialLang() {
  try {
    const saved = localStorage.getItem('lang')
    if (SUPPORTED.includes(saved)) return saved
  } catch {
    /* ignora */
  }
  const nav = (navigator.language || 'pt').slice(0, 2).toLowerCase()
  return SUPPORTED.includes(nav) ? nav : 'pt'
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLang)

  useEffect(() => {
    try {
      localStorage.setItem('lang', lang)
    } catch {
      /* ignora */
    }
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: STRINGS[lang] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  return useContext(LanguageContext)
}

/* Mescla um projeto (código/vídeo) com a tradução do idioma atual, se existir */
export function localizeProject(p, lang) {
  if (lang === 'pt') return p
  const tr = projectTranslations[lang]?.[p.title]
  return tr ? { ...p, ...tr } : p
}

/* Traduz categoria da galeria de design */
export function localizeCat(cat, lang) {
  if (lang === 'pt') return cat
  return designCats[lang]?.[cat] || cat
}

/* Traduz título de peça de design */
export function localizeDesignTitle(title, lang) {
  if (lang === 'pt') return title
  return designTitles[lang]?.[title] || title
}
