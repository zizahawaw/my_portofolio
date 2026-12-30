'use client'

import React from 'react'
import { useLanguage } from './language-provider'

const copy = {
  en: {
    subtitle: 'PORTFOLIO SYSTEM',
    tagline1: 'KEEP BUILDING',
    tagline2: 'FORWARD.',
    links: [
      { label: 'PROJECTS', href: '#projects', external: false },
      { label: 'TECH STACK', href: '#tech-stack', external: false },
      { label: 'ABOUT', href: '#about', external: false },
      { label: 'GITHUB', href: 'https://github.com/zizahawaw', external: true },
      { label: 'EMAIL', href: 'mailto:241111071@student.unu-jogja.ac.id', external: false },
      { label: 'WHATSAPP', href: 'https://wa.me/6283185947881', external: true },
    ],
    backToTop: 'BACK TO TOP ↑',
    role: 'OPEN FOR INTERNSHIP · YOGYAKARTA, ID',
  },
  id: {
    subtitle: 'SISTEM PORTOFOLIO',
    tagline1: 'TERUS BERKARYA',
    tagline2: 'MAJU.',
    links: [
      { label: 'PROYEK', href: '#projects', external: false },
      { label: 'TECH STACK', href: '#tech-stack', external: false },
      { label: 'PROFIL', href: '#about', external: false },
      { label: 'GITHUB', href: 'https://github.com/zizahawaw', external: true },
      { label: 'EMAIL', href: 'mailto:241111071@student.unu-jogja.ac.id', external: false },
      { label: 'WHATSAPP', href: 'https://wa.me/6283185947881', external: true },
    ],
    backToTop: 'KEMBALI KE ATAS ↑',
    role: 'TERBUKA UNTUK MAGANG · YOGYAKARTA, ID',
  },
} as const

export default function ContactSection() {
  const { lang } = useLanguage()
  const t = copy[lang]

  return (
    <footer id="contact" className="w-full bg-[#050709] text-white p-4 sm:p-6 lg:p-8">
      {/* Neon Cyan-Framed Finale (t=12.5s exact aesthetic) */}
      <div className="relative max-w-[1440px] mx-auto border-2 border-[#2ef2e0] shadow-[0_0_32px_rgba(46,242,224,0.14),inset_0_0_32px_rgba(46,242,224,0.06)] bg-[#050709] overflow-hidden min-h-[540px] sm:min-h-[600px] flex flex-col justify-between">
        {/* Subtle dark grid inside frame */}
        <div
          className="absolute inset-0 pointer-events-none opacity-45"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(46,242,224,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(46,242,224,0.04) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />

        {/* Top Bar inside frame */}
        <div className="relative z-20 flex items-start justify-between gap-6 p-6 sm:p-8 lg:p-10">
          <div className="leading-none">
            <p className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight">
              ZIZA<span className="text-[#2ef2e0]">01</span>
            </p>
            <p className="text-[9px] font-mono tracking-[0.26em] text-slate-400 uppercase mt-1">
              {t.subtitle}
            </p>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.75rem] font-black uppercase leading-[0.86] text-[#2ef2e0] text-right">
            <span className="block">{t.tagline1}</span>
            <span className="block">{t.tagline2}</span>
          </h2>
        </div>

        {/* Center Main Composition */}
        <div className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-12 items-end px-6 sm:px-8 lg:px-10 gap-8">
          {/* Left: Stacked Giant Condensed Interactive Links */}
          <nav className="lg:col-span-4 pb-8 lg:pb-12 flex flex-col items-start gap-1">
            {t.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-black uppercase leading-[0.94] text-white hover:text-[#2ef2e0] transition-all duration-300 hover:translate-x-2"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Center: Dramatic Monochrome-to-Color Cutout anchored to bottom edge */}
          <div className="lg:col-span-5 flex justify-center items-end order-3 lg:order-2">
            <div className="relative w-60 h-72 sm:w-72 sm:h-88 lg:w-[23rem] lg:h-[26rem] group">
              <img
                src="/ziza-cutout-1.png"
                alt="Nur Ngazizah Al Ma'muri"
                className="w-full h-full object-contain object-bottom grayscale contrast-125 group-hover:grayscale-0 group-hover:contrast-105 transition-all duration-700 drop-shadow-[0_0_30px_rgba(46,242,224,0.12)]"
              />
            </div>
          </div>

          {/* Right: Direct CV Contact Metadata */}
          <div className="lg:col-span-3 pb-4 lg:pb-12 space-y-3 text-left lg:text-right order-2 lg:order-3">
            <p className="text-[10px] font-mono tracking-[0.2em] text-[#2ef2e0] uppercase">
              {t.role}
            </p>
            <div className="space-y-1 text-xs font-mono text-slate-300">
              <a
                href="mailto:241111071@student.unu-jogja.ac.id"
                className="block hover:text-[#2ef2e0] transition-colors break-all"
              >
                241111071@student.unu-jogja.ac.id
              </a>
              <a
                href="tel:+6283185947881"
                className="block hover:text-[#2ef2e0] transition-colors"
              >
                (+62) 831-8594-7881
              </a>
              <a
                href="https://github.com/zizahawaw"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-[#2ef2e0] transition-colors"
              >
                github.com/zizahawaw
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="relative z-20 border-t border-white/10 px-6 sm:px-8 lg:px-10 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] font-mono tracking-[0.18em] text-slate-400 uppercase bg-[#050709]/80">
          <p>© {new Date().getFullYear()} NUR NGAZIZAH AL MA&apos;MURI</p>
          <a href="#" className="hover:text-[#2ef2e0] transition-colors">
            {t.backToTop}
          </a>
        </div>
      </div>
    </footer>
  )
}
