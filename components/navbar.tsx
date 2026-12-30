'use client'

import React, { useEffect, useState } from 'react'
import { useLanguage } from './language-provider'

const navCopy = {
  en: {
    journey: 'JOURNEY',
    works: 'WORKS',
    profile: 'PROFILE',
    contact: 'CONTACT',
  },
  id: {
    journey: 'PERJALANAN',
    works: 'KARYA',
    profile: 'PROFIL',
    contact: 'KONTAK',
  },
} as const

export default function Navbar() {
  const { lang, setLang } = useLanguage()
  const [darkZone, setDarkZone] = useState(false)
  const t = navCopy[lang]

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      const projectsEl = document.getElementById('projects')
      const contactEl = document.getElementById('contact')
      if (!projectsEl || !contactEl) {
        setDarkZone(y > 400)
        return
      }
      const darkTop = projectsEl.offsetTop - 80
      const contactTop = contactEl.offsetTop - 80
      setDarkZone(y >= darkTop && y < contactTop)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        darkZone
          ? 'bg-[#080a0f]/85 backdrop-blur-xl border-b border-white/10 text-white'
          : 'bg-[#f3f4f6]/85 backdrop-blur-xl border-b border-black/10 text-[#090d16]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
        <a href="#" className="text-xs sm:text-sm font-mono font-bold tracking-[0.22em] uppercase">
          ZIZA<span className={darkZone ? 'text-cyan-400' : 'text-cyan-600'}>//</span>26
        </a>

        <nav
          className={`hidden md:flex items-center gap-8 text-[11px] font-mono font-semibold tracking-[0.2em] ${
            darkZone ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          <a href="#projects" className={darkZone ? 'hover:text-cyan-400 transition-colors' : 'hover:text-black transition-colors'}>
            {t.works}
          </a>
          <a href="#about" className={darkZone ? 'hover:text-cyan-400 transition-colors' : 'hover:text-black transition-colors'}>
            {t.journey}
          </a>
          <a href="#credentials" className={darkZone ? 'hover:text-cyan-400 transition-colors' : 'hover:text-black transition-colors'}>
            {t.profile}
          </a>
          <a href="#contact" className={darkZone ? 'hover:text-cyan-400 transition-colors' : 'hover:text-black transition-colors'}>
            {t.contact}
          </a>
        </nav>

        <div
          className={`inline-flex items-center gap-0.5 p-0.5 rounded-full border ${
            darkZone ? 'bg-white/5 border-white/15' : 'bg-black/5 border-black/15'
          }`}
          role="group"
          aria-label="Language switcher"
        >
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider transition-all cursor-pointer ${
              lang === 'en'
                ? darkZone
                  ? 'bg-cyan-400 text-black'
                  : 'bg-[#090d16] text-white'
                : darkZone
                ? 'text-slate-400 hover:text-white'
                : 'text-slate-500 hover:text-black'
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setLang('id')}
            className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider transition-all cursor-pointer ${
              lang === 'id'
                ? darkZone
                  ? 'bg-cyan-400 text-black'
                  : 'bg-[#090d16] text-white'
                : darkZone
                ? 'text-slate-400 hover:text-white'
                : 'text-slate-500 hover:text-black'
            }`}
          >
            ID
          </button>
        </div>
      </div>
    </header>
  )
}
