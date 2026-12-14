import { createContext, useContext, useEffect, useState } from 'react'
import { languages } from '../data/translations.js'

const STORAGE_KEY = 'atlas-drive-lang'
const DEFAULT_LANG = 'en'
const codes = languages.map((l) => l.code)

function readStoredLang() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored && codes.includes(stored)) return stored
  } catch { /* storage unavailable — fall through */ }
  try {
    const browser = (navigator.languages?.[0] || navigator.language || '').slice(0, 2).toLowerCase()
    if (codes.includes(browser)) return browser
  } catch { /* navigator unavailable — fall through */ }
  return DEFAULT_LANG
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(DEFAULT_LANG)

  useEffect(() => {
    const stored = readStoredLang()
    if (stored !== DEFAULT_LANG) setLang(stored)
  }, [])

  const changeLang = (next) => {
    if (!codes.includes(next)) return
    setLang(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch { /* storage unavailable — ignore */ }
  }

  return <LanguageContext.Provider value={{ lang, setLang: changeLang }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  return useContext(LanguageContext)
}
