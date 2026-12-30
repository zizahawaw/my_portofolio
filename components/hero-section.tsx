'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useLanguage } from './language-provider'

const copy = {
  en: {
    badge: 'OPEN FOR INTERNSHIP · FRONTEND & UI/UX',
    firstName: 'NUR',
    lastName: 'NGAZIZAH',
    pitch:
      'Informatics student building responsive web applications and user-centered mobile interfaces — from expert systems to community platforms.',
    meta: [
      'FRONTEND DEV (REACT · NEXT.JS · TAILWIND)',
      'UI/UX DESIGN (FIGMA · PROTOTYPING)',
      'YOGYAKARTA · UNU JOGJA (GPA 3.92)',
    ],
    ctaProjects: 'VIEW PROJECTS',
    ctaProfile: 'PROFILE & CV',
    stats: [
      { value: '09+', label: 'PROJECTS' },
      { value: '03', label: 'AWARDS' },
      { value: '3.92', label: 'GPA / 4.00' },
    ],
    scroll: 'SCROLL TO PROJECTS',
  },
  id: {
    badge: 'TERBUKA UNTUK MAGANG · FRONTEND & UI/UX',
    firstName: 'NUR',
    lastName: 'NGAZIZAH',
    pitch:
      'Mahasiswa Informatika yang membangun aplikasi web responsif dan desain antarmuka mobile — mulai dari sistem pakar hingga platform komunitas.',
    meta: [
      'FRONTEND DEV (REACT · NEXT.JS · TAILWIND)',
      'DESAIN UI/UX (FIGMA · PROTOTYPING)',
      'YOGYAKARTA · UNU JOGJA (IPK 3.92)',
    ],
    ctaProjects: 'LIHAT PROYEK',
    ctaProfile: 'PROFIL & CV',
    stats: [
      { value: '09+', label: 'PROYEK' },
      { value: '03', label: 'PRESTASI' },
      { value: '3.92', label: 'IPK / 4.00' },
    ],
    scroll: 'GULIR KE PROYEK',
  },
} as const

export default function HeroSection() {
  const [scrolled, setScrolled] = useState(false)
  const [mouse, setMouse] = useState({ x: 0, y: 0 })
  const { lang } = useLanguage()
  const t = copy[lang]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMouse({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 18,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 18,
    })
  }

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-[100svh] bg-[#f3f4f6] text-[#090d16] overflow-hidden flex flex-col justify-between pt-20 pb-8"
    >
      {/* Subtle Architectural Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-55"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(9,13,22,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(9,13,22,0.045) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Internship Focus + Giant Typography + Project CTA */}
          <div className="lg:col-span-5 space-y-5 text-center lg:text-left animate-fade-in-up order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/5 border border-black/10">
              <span className="w-2 h-2 rounded-full bg-cyan-600 animate-pulse" />
              <span className="text-[10px] font-mono font-bold tracking-[0.18em] text-cyan-800 uppercase">
                {t.badge}
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl xl:text-7xl font-black tracking-tighter leading-[0.88] uppercase text-[#090d16]">
              <span className="block">{t.firstName}</span>
              <span className="block">{t.lastName}</span>
            </h1>

            <p className="text-slate-700 text-sm sm:text-base leading-relaxed max-w-md mx-auto lg:mx-0 font-medium">
              {t.pitch}
            </p>

            <ul className="space-y-1.5 text-[11px] font-mono font-medium tracking-[0.14em] text-slate-600 uppercase">
              {t.meta.map((item) => (
                <li key={item} className="flex items-center justify-center lg:justify-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-600" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start pt-2">
              <button
                type="button"
                onClick={scrollToProjects}
                className="group inline-flex items-center justify-center gap-2 px-7 py-3 bg-[#090d16] text-white font-mono text-xs font-bold tracking-widest uppercase rounded-lg hover:bg-cyan-600 transition-all duration-300 cursor-pointer"
              >
                {t.ctaProjects}
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <button
                type="button"
                onClick={scrollToAbout}
                className="inline-flex items-center justify-center gap-2 px-7 py-3 border border-black/20 text-[#090d16] font-mono text-xs font-bold tracking-widest uppercase rounded-lg hover:border-black hover:bg-black/5 transition-all duration-300 cursor-pointer"
              >
                {t.ctaProfile}
              </button>
            </div>
          </div>

          {/* Center: Prominent Editorial Portrait */}
          <div
            className="lg:col-span-5 flex justify-center animate-fade-in-up order-1 lg:order-2"
            style={{
              animationDelay: '100ms',
              transform: `translate3d(${mouse.x * 0.4}px, ${mouse.y * 0.4}px, 0)`,
              transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <div className="relative w-64 h-80 sm:w-80 sm:h-[25rem] lg:w-[23rem] lg:h-[29rem] rounded-2xl overflow-hidden shadow-[0_30px_70px_rgba(9,13,22,0.18)] border border-black/10 bg-slate-200">
              <Image
                src="/ziza jas hitam.jpg"
                alt="Nur Ngazizah Al Ma'muri"
                fill
                priority
                className="object-cover object-top transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>

          {/* Right: Stacked Minimalist Numbers */}
          <div
            className="lg:col-span-2 flex lg:flex-col justify-center lg:items-end gap-8 lg:gap-7 border-t lg:border-t-0 lg:border-l border-black/10 pt-6 lg:pt-0 lg:pl-6 animate-fade-in-up order-3"
            style={{ animationDelay: '180ms' }}
          >
            {t.stats.map((stat) => (
              <div key={stat.label} className="text-center lg:text-right">
                <p className="text-2xl sm:text-3xl font-black tracking-tight text-[#090d16]">
                  {stat.value}
                </p>
                <p className="text-[10px] font-mono tracking-[0.18em] text-slate-500 uppercase">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Left Scroll Trigger -> Directly to Projects */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <button
          type="button"
          onClick={scrollToProjects}
          className={`inline-flex items-center gap-2 text-[10px] font-mono font-semibold tracking-[0.22em] text-slate-600 hover:text-cyan-700 uppercase transition-opacity duration-300 cursor-pointer ${
            scrolled ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <ArrowDown className="w-3.5 h-3.5 text-cyan-600 animate-bounce" />
          {t.scroll}
        </button>
      </div>
    </section>
  )
}
