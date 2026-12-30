'use client'

import React, { useEffect, useState } from 'react'
import { Languages } from 'lucide-react'
import { useLanguage } from './language-provider'

const navCopy = {
  en: {
    about: 'About',
    projects: 'Projects',
    contact: 'Contact',
  },
  id: {
    about: 'Tentang',
    projects: 'Proyek',
    contact: 'Kontak',
  },
} as const

export default function Navbar() {
  const { lang, setLang } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const t = navCopy[lang]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-background/80 backdrop-blur-xl border-b border-border shadow-[0_8px_32px_rgba(0,0,0,0.35)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Minimal Wordmark */}
        <a
          href="#"
          className="text-lg sm:text-xl font-bold tracking-tight text-foreground hover:text-primary transition-colors"
        >
          ziza<span className="text-primary">.</span>
        </a>

        {/* Navigation Links + Language Switcher */}
        <div className="flex items-center gap-4 sm:gap-8">
          <nav className="hidden sm:flex items-center gap-7 text-sm font-medium text-foreground/70">
            <a href="#about" className="hover:text-primary transition-colors">
              {t.about}
            </a>
            <a href="#projects" className="hover:text-primary transition-colors">
              {t.projects}
            </a>
            <a href="#contact" className="hover:text-primary transition-colors">
              {t.contact}
            </a>
          </nav>

          {/* Compact Bilingual Pill */}
          <div
            className="inline-flex items-center gap-0.5 p-1 rounded-full bg-card/90 backdrop-blur-md border border-border"
            role="group"
            aria-label="Language switcher"
          >
            <span className="pl-2 pr-1 text-primary/80 hidden md:inline-flex items-center">
              <Languages className="w-3.5 h-3.5" />
            </span>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold tracking-wider transition-all duration-200 cursor-pointer ${
                lang === 'en'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground/65 hover:text-primary'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('id')}
              className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold tracking-wider transition-all duration-200 cursor-pointer ${
                lang === 'id'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground/65 hover:text-primary'
              }`}
            >
              ID
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
