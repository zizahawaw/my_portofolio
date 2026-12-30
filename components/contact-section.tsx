'use client'

import React from 'react'
import { ArrowUpRight, Github, Mail, Phone } from 'lucide-react'
import { useLanguage } from './language-provider'
import Reveal from './reveal'

const copy = {
  en: {
    eyebrow: '03 / CONTACT',
    headingLine1: 'FROM THE',
    headingLine2: 'STUDIO.',
    subtitle:
      'Open to Software Development, Frontend Engineering, UI/UX Design collaborations, and speaking opportunities.',
    backToTop: 'BACK TO TOP',
  },
  id: {
    eyebrow: '03 / KONTAK',
    headingLine1: 'MARI',
    headingLine2: 'TERHUBUNG.',
    subtitle:
      'Terbuka untuk kolaborasi Software Development, Frontend Engineering, Desain UI/UX, serta kesempatan menjadi pembicara.',
    backToTop: 'KEMBALI KE ATAS',
  },
} as const

export default function ContactSection() {
  const { lang } = useLanguage()
  const t = copy[lang]

  return (
    <footer id="contact" className="w-full bg-[#f3f4f6] text-[#090d16] border-t border-black/10 pt-20 pb-12 lg:pt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Giant Editorial Closing (Video Frame 00:10) */}
          <Reveal variant="left" className="lg:col-span-6 space-y-5">
            <p className="text-[11px] font-mono font-semibold tracking-[0.22em] text-cyan-700 uppercase">
              {t.eyebrow}
            </p>
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tighter leading-[0.88] uppercase text-[#090d16]">
              <span className="block">{t.headingLine1}</span>
              <span className="block text-cyan-600">{t.headingLine2}</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-md leading-relaxed">
              {t.subtitle}
            </p>
          </Reveal>

          {/* Right: Portrait + Real CV Contact Links */}
          <Reveal variant="right" delay={100} className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
            <div className="sm:col-span-5 rounded-2xl overflow-hidden border border-black/10 bg-slate-200 min-h-[220px] relative">
              <img
                src="/ziza bebas.jpeg"
                alt="Nur Ngazizah Al Ma'muri"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            <div className="sm:col-span-7 flex flex-col justify-between gap-3">
              <a
                href="mailto:241111071@student.unu-jogja.ac.id"
                className="group flex items-center justify-between p-4 rounded-xl bg-[#090d16] text-white hover:bg-slate-900 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                  <div className="truncate">
                    <p className="text-[10px] font-mono uppercase text-slate-400">EMAIL</p>
                    <p className="text-xs font-medium truncate">241111071@student.unu-jogja.ac.id</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 shrink-0" />
              </a>

              <a
                href="tel:+6283185947881"
                className="group flex items-center justify-between p-4 rounded-xl bg-white border border-black/10 hover:border-black transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-cyan-600 shrink-0" />
                  <div>
                    <p className="text-[10px] font-mono uppercase text-slate-500">PHONE</p>
                    <p className="text-xs font-semibold text-[#090d16]">(+62) 831-8594-7881</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-black shrink-0" />
              </a>

              <a
                href="https://github.com/zizahawaw"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 rounded-xl bg-white border border-black/10 hover:border-black transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Github className="w-4 h-4 text-cyan-600 shrink-0" />
                  <div>
                    <p className="text-[10px] font-mono uppercase text-slate-500">GITHUB</p>
                    <p className="text-xs font-semibold text-[#090d16]">github.com/zizahawaw</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-black shrink-0" />
              </a>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 pt-6 border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-slate-500 uppercase tracking-wider">
          <p>© {new Date().getFullYear()} NUR NGAZIZAH AL MA&apos;MURI</p>
          <a href="#" className="hover:text-black transition-colors">
            {t.backToTop} ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
