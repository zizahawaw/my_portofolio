'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useLanguage } from './language-provider'

const copy = {
  en: {
    label: 'INFORMATICS STUDENT · YOGYAKARTA, INDONESIA',
    greeting: "Hello, I'm",
    title: 'Frontend Developer & UI/UX Designer',
    description:
      'I turn ideas into intuitive interfaces and meaningful digital experiences through code and design.',
    explore: 'EXPLORE',
    aboutMe: 'ABOUT ME',
  },
  id: {
    label: 'MAHASISWA INFORMATIKA · YOGYAKARTA, INDONESIA',
    greeting: 'Halo, Saya',
    title: 'Frontend Developer & UI/UX Designer',
    description:
      'Saya mengubah ide menjadi antarmuka yang intuitif dan pengalaman digital yang bermakna melalui kode dan desain.',
    explore: 'JELAJAHI',
    aboutMe: 'TENTANG SAYA',
  },
} as const

export default function HeroSection() {
  const [scrolled, setScrolled] = useState(false)
  const { lang } = useLanguage()
  const t = copy[lang]

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleExplore = (e: React.MouseEvent<HTMLButtonElement>) => {
    const currentSection = e.currentTarget.closest('section')
    const nextSection = currentSection?.nextElementSibling as HTMLElement | null
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' })
    } else {
      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleAboutMe = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative w-full min-h-[100svh] bg-background overflow-hidden flex items-center justify-center pt-24 pb-16 lg:py-0">
      {/* Architectural Grid + Radial Ambient Glow */}
      <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)] pointer-events-none" />
      <div className="absolute -top-32 left-1/4 w-[28rem] h-[28rem] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-32 right-1/4 w-[26rem] h-[26rem] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Modern Editorial Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start animate-fade-in-up">
            <div className="relative w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-[22rem] lg:h-[22rem]">
              {/* Orbital hairline rings */}
              <div className="absolute -inset-3 rounded-full border border-primary/20 pointer-events-none" />
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/20 via-transparent to-accent/20 pointer-events-none" />

              {/* Portrait */}
              <div className="relative w-full h-full rounded-full p-2 bg-gradient-to-b from-primary/30 via-border to-transparent">
                <div className="relative w-full h-full rounded-full overflow-hidden bg-card border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
                  <Image
                    src="/ziza jas hitam.jpg"
                    alt="Nur Ngazizah Al Ma'muri"
                    fill
                    priority
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>

              {/* Minimal Geometric Accents */}
              <div className="animate-float-slow absolute -top-2 -right-2 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-card/80 backdrop-blur-md border border-primary/30 shadow-lg pointer-events-none flex items-center justify-center">
                <span className="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_12px_rgba(34,211,238,0.8)]" />
              </div>
              <div className="animate-float-reverse absolute -bottom-2 -left-2 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-primary/10 backdrop-blur-sm border border-primary/20 pointer-events-none" />
            </div>
          </div>

          {/* Right: Editorial Content */}
          <div
            className="lg:col-span-7 space-y-6 text-center lg:text-left animate-fade-in-up"
            style={{ animationDelay: '100ms' }}
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-card/80 backdrop-blur-md border border-border">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-primary text-[11px] sm:text-xs font-mono font-medium tracking-wider uppercase">
                {t.label}
              </span>
            </div>

            {/* Headings */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground tracking-tight leading-[1.1]">
                {t.greeting}{' '}
                <span className="bg-gradient-to-r from-primary to-cyan-200 bg-clip-text text-transparent">
                  Ziza.
                </span>
              </h1>
              <h2 className="text-lg sm:text-2xl md:text-[1.65rem] font-medium text-foreground/85 tracking-tight">
                {t.title}
              </h2>
            </div>

            {/* Description */}
            <p className="text-muted-foreground text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {t.description}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3.5 justify-center lg:justify-start pt-2">
              <button
                type="button"
                onClick={handleExplore}
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-primary text-primary-foreground font-semibold text-sm tracking-wide rounded-xl hover:bg-primary/90 transition-all duration-300 hover:-translate-y-0.5 shadow-[0_8px_28px_rgba(34,211,238,0.22)] cursor-pointer"
              >
                {t.explore}
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <button
                type="button"
                onClick={handleAboutMe}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-card/60 backdrop-blur-md border border-border text-foreground font-semibold text-sm tracking-wide rounded-xl hover:border-primary/60 hover:text-primary transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
              >
                {t.aboutMe}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Scroll Indicator */}
      <div
        className={`hidden sm:flex flex-col items-center gap-2 absolute bottom-7 left-1/2 -translate-x-1/2 transition-opacity duration-300 ${
          scrolled ? 'opacity-0 pointer-events-none' : 'opacity-70'
        }`}
      >
        <div className="w-5 h-8 rounded-full border border-primary/40 flex items-start justify-center p-1">
          <ArrowDown className="w-3 h-3 text-primary animate-bounce" />
        </div>
      </div>
    </section>
  )
}
