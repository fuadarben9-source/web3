import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  content,
  defaultLanguage,
  languages,
  pick,
} from '../data/portfolio.js'

const LanguageContext = createContext(null)
const STORAGE_KEY = 'portfolio-language'

function getInitialLanguage() {
  if (typeof window === 'undefined') return defaultLanguage
  const saved = window.localStorage.getItem(STORAGE_KEY)
  return languages.some((item) => item.code === saved) ? saved : defaultLanguage
}

export function LanguageProvider({ children }) {
  const [locale, setLocale] = useState(getInitialLanguage)

  useEffect(() => {
    document.documentElement.lang = locale
    window.localStorage.setItem(STORAGE_KEY, locale)

    // Meta description ikut berganti bahasa. Judul tab diatur di App.jsx
    // karena halaman materi punya judul sendiri.
    const description = document.querySelector('meta[name="description"]')
    if (description) {
      description.setAttribute('content', content[locale].meta.description)
    }
  }, [locale])

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      t: (path) =>
        path
          .split('.')
          .reduce((current, key) => current?.[key], content[locale]) ?? path,
      pick: (text) => pick(text, locale),
    }),
    [locale],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage harus dipakai di dalam LanguageProvider')
  }
  return context
}
