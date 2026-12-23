'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

export default function HeroSection() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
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
    <section className="relative w-full min-h-[100svh] bg-background overflow-hidden flex items-center justify-center py-16 sm:py-20 lg:py-0">
      {/* Background gradient decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/10 pointer-events-none" />
      <div className="absolute top-1/4 -left-24 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-24 w-72 h-72 bg-secondary/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Profile Image & Accent */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start animate-fade-in-up">
            <div className="relative w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96">
              {/* Outer circular accent */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/25 via-secondary/40 to-accent/30 rounded-full transition-transform duration-700 hover:scale-[1.02]" />
              <div className="absolute inset-3 border border-primary/30 rounded-full pointer-events-none" />

              {/* Profile image container */}
              <div className="absolute inset-5 sm:inset-7 lg:inset-8 bg-gradient-to-br from-slate-700 to-slate-900 rounded-full flex items-center justify-center overflow-hidden border-2 border-primary/40 shadow-[0_0_40px_rgba(0,217,255,0.14)]">
                <div className="relative w-full h-full bg-gradient-to-br from-slate-600 via-slate-700 to-slate-900 flex items-center justify-center">
                  <Image
                    src="/ziza jas hitam.jpg"
                    alt="Nur Ngazizah Al Ma'muri"
                    fill
                    priority
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>

              {/* Decorative geometric elements */}
              <div className="animate-float-slow absolute -top-3 -right-3 sm:-top-5 sm:-right-5 w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-primary/20 border border-primary/30 rounded-lg pointer-events-none" />
              <div className="animate-float-reverse absolute -bottom-3 -left-3 sm:-bottom-4 sm:-left-4 w-20 h-20 sm:w-28 sm:h-28 lg:w-32 lg:h-32 bg-secondary/30 border border-primary/20 rounded-lg pointer-events-none" />
            </div>
          </div>

          {/* Right: Content */}
          <div
            className="lg:col-span-7 space-y-5 sm:space-y-6 text-center lg:text-left animate-fade-in-up"
            style={{ animationDelay: '120ms' }}
          >
            {/* Additional Label */}
            <div className="inline-flex items-center gap-2.5 px-3.5 sm:px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-primary text-[11px] sm:text-xs md:text-sm font-mono font-medium tracking-wider uppercase">
                INFORMATICS STUDENT · YOGYAKARTA, INDONESIA
              </span>
            </div>

            {/* Main Heading & Professional Title */}
            <div className="space-y-2.5 sm:space-y-3">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-foreground tracking-tight leading-tight">
                Hello, I&apos;m <span className="text-primary">Ziza.</span>
              </h1>
              <h2 className="text-lg sm:text-2xl md:text-3xl font-semibold text-foreground/90">
                Frontend Developer &amp; UI/UX Designer
              </h2>
            </div>

            {/* Description */}
            <p className="text-foreground/70 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
              I turn ideas into intuitive interfaces and meaningful digital experiences through code and design.
            </p>

            {/* Navigation buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start pt-2">
              <button
                type="button"
                onClick={handleExplore}
                className="px-8 py-3 sm:py-3.5 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-300 transform hover:-translate-y-0.5 hover:scale-[1.02] shadow-[0_0_20px_rgba(0,217,255,0.25)] cursor-pointer"
              >
                EXPLORE
              </button>
              <button
                type="button"
                onClick={handleAboutMe}
                className="px-8 py-3 sm:py-3.5 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/10 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
              >
                ABOUT ME
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-opacity duration-300 ${
          scrolled ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <div className="animate-bounce text-primary">
          <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}
