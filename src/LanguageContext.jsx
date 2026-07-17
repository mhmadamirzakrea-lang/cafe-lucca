import { createContext, useContext, useEffect, useState } from 'react'
import { businessConfig } from './businessConfig'

// EN / NL language switching — pure React state, no reload, no router.
// `content` is the active language tree from businessConfig (en | nl); every
// component reads its copy through useLang().content.

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en') // default: English
  const content = businessConfig[lang] || businessConfig.en

  // keep <html lang="…"> in sync for a11y / hyphenation
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, setLang, content }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  return useContext(LanguageContext)
}
