'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'

export type Language = 'en' | 'id'

interface LanguageContextType {
  lang: Language
  setLang: (lang: Language) => void
  toggleLang: () => void
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>('en')

  useEffect(() => {
    const saved = window.localStorage.getItem('portfolio-lang')
    if (saved === 'en' || saved === 'id') {
      setLangState(saved)
      document.documentElement.lang = saved
    }
  }, [])

  const setLang = (newLang: Language) => {
    setLangState(newLang)
    window.localStorage.setItem('portfolio-lang', newLang)
    document.documentElement.lang = newLang
  }

  const toggleLang = () => {
    setLang(lang === 'en' ? 'id' : 'en')
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
