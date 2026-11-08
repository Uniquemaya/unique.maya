import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { dictionaries } from './translations'

const STORAGE_KEY = 'uniquemaya-lang'
const LanguageContext = createContext(null)

function readStoredLang() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'ru' || stored === 'en') return stored
  } catch {
    // localStorage unavailable (privacy mode, disabled, etc.) — ignore.
  }
  return null
}

function readQueryLang() {
  try {
    const params = new URLSearchParams(window.location.search)
    const q = params.get('lang')
    if (q === 'ru' || q === 'en') return q
  } catch {
    // ignore
  }
  return null
}

function writeStoredLang(lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    // ignore — language still works for the current session
  }
}

function initialLang() {
  return readQueryLang() || readStoredLang() || 'ru'
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(initialLang)

  const setLang = useCallback((next) => {
    if (next !== 'ru' && next !== 'en') return
    setLangState(next)
    writeStoredLang(next)
  }, [])

  // ?lang=en gives a direct shareable link without requiring extra routing;
  // once honoured on load we don't fight further client-side navigation.
  useEffect(() => {
    const q = readQueryLang()
    if (q && q !== lang) {
      setLangState(q)
      writeStoredLang(q)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    const dict = dictionaries[lang]
    document.title = dict.meta.title
    const metaDescription = document.querySelector('meta[name="description"]')
    if (metaDescription) metaDescription.setAttribute('content', dict.meta.description)
  }, [lang])

  const value = useMemo(() => ({ lang, setLang, t: dictionaries[lang] }), [lang, setLang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider')
  return ctx
}
