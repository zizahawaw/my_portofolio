'use client'

import React, { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from './language-provider'

const navCopy = {
  en: {
    projects: 'PROJECTS',
    stack: 'TECH STACK',
    about: 'ABOUT',
    contact: 'CONTACT',
    subtitle: 'PORTFOLIO SYSTEM',
  },
  id: {
    projects: 'PROYEK',
    stack: 'TECH STACK',
    about: 'PROFIL',
    contact: 'KONTAK',
    subtitle: 'SISTEM PORTOFOLIO',
  },
} as const

export default function Navbar() {
  const { lang, setLang } = useLanguage()
  const [darkZone, setDarkZone] = useState(false)
  const t = navCopy[lang]

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 56
      const projectsEl = document.getElementById('projects')
      const aboutEl = document.getElementById('about')
      const contactEl = document.getElementById('contact')

      if (!projectsEl) {
        setDarkZone(false)
        return
      }
      const inProjects =
        y >= projectsEl.offsetTop && (!aboutEl || y < aboutEl.offsetTop)
      const inContact = contactEl ? y >= contactEl.offsetTop : false
      setDarkZone(inProjects || inContact)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        darkZone
          ? 'bg-[#050709]/85 backdrop-blur-xl border-b border-white/10 text-white'
          : 'bg-[#f3f4f4]/85 backdrop-blur-xl border-b border-black/10 text-[#090d16]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-end md:justify-between gap-4">
        {/* Left spacer to keep nav centered on desktop without brand text */}
        <div className="hidden md:block w-24" aria-hidden="true" />

        {/* Center: Tracked Mono Links */}
        <nav
          className={`hidden md:flex items-center gap-7 text-[11px] font-mono font-semibold tracking-[0.2em] ${
            darkZone ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          <a
            href="#projects"
            className={
              darkZone
                ? 'hover:text-[#2ef2e0] transition-colors'
                : 'hover:text-black transition-colors'
            }
          >
            {t.projects}
          </a>
          <a
            href="#tech-stack"
            className={
              darkZone
                ? 'hover:text-[#2ef2e0] transition-colors'
                : 'hover:text-black transition-colors'
            }
          >
            {t.stack}
          </a>
          <a
            href="#about"
            className={
              darkZone
                ? 'hover:text-[#2ef2e0] transition-colors'
                : 'hover:text-black transition-colors'
            }
          >
            {t.about}
          </a>
          <a
            href="#contact"
            className={
              darkZone
                ? 'hover:text-[#2ef2e0] transition-colors'
                : 'hover:text-black transition-colors'
            }
          >
            {t.contact}
          </a>
        </nav>

        {/* Right: EN|ID Switcher + GitHub Pill */}
        <div className="flex items-center gap-2 sm:gap-3">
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
              className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider transition-all cursor-pointer ${
                lang === 'en'
                  ? darkZone
                    ? 'bg-[#2ef2e0] text-[#050709]'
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
              className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider transition-all cursor-pointer ${
                lang === 'id'
                  ? darkZone
                    ? 'bg-[#2ef2e0] text-[#050709]'
                    : 'bg-[#090d16] text-white'
                  : darkZone
                  ? 'text-slate-400 hover:text-white'
                  : 'text-slate-500 hover:text-black'
              }`}
            >
              ID
            </button>
          </div>

          <a
            href="https://github.com/zizahawaw"
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded border font-mono text-[10px] font-bold tracking-[0.16em] uppercase transition-all ${
              darkZone
                ? 'border-white/20 text-white hover:border-[#2ef2e0] hover:text-[#2ef2e0]'
                : 'border-black/20 text-[#090d16] hover:bg-[#090d16] hover:text-white'
            }`}
          >
            [ GITHUB
            <ArrowUpRight className="w-3 h-3" />]
          </a>
        </div>
      </div>
    </header>
  )
}
