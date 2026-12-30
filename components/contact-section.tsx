'use client'

import React from 'react'
import { ArrowUpRight, Github, Mail, MapPin } from 'lucide-react'
import { useLanguage } from './language-provider'

const copy = {
  en: {
    eyebrow: 'GET IN TOUCH',
    heading: "Let's build something meaningful together.",
    subtitle:
      'Open to frontend development, UI/UX design collaborations, and exciting digital product ideas.',
    githubLabel: 'GitHub',
    githubDesc: 'Explore repositories & code',
    emailLabel: 'Email',
    location: 'Yogyakarta, Indonesia',
    backToTop: 'Back to top',
  },
  id: {
    eyebrow: 'HUBUNGI SAYA',
    heading: 'Mari bangun sesuatu yang bermakna bersama.',
    subtitle:
      'Terbuka untuk kolaborasi frontend development, desain UI/UX, serta pengembangan ide produk digital.',
    githubLabel: 'GitHub',
    githubDesc: 'Lihat repositori & kode',
    emailLabel: 'Email',
    location: 'Yogyakarta, Indonesia',
    backToTop: 'Kembali ke atas',
  },
} as const

export default function ContactSection() {
  const { lang } = useLanguage()
  const t = copy[lang]

  return (
    <footer id="contact" className="w-full bg-background border-t border-border pt-20 pb-12 lg:pt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Modern Glass CTA Card */}
        <div className="relative overflow-hidden rounded-3xl bg-card/50 backdrop-blur-md border border-border p-8 sm:p-12 lg:p-16">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-primary/10 rounded-full blur-[90px] pointer-events-none" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-primary text-xs font-mono tracking-[0.2em] uppercase">
                {t.eyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-foreground leading-tight">
                {t.heading}
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base max-w-xl leading-relaxed">
                {t.subtitle}
              </p>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground pt-1">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                {t.location}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3.5">
              <a
                href="https://github.com/zizahawaw"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 rounded-2xl bg-background/70 border border-border hover:border-primary/60 transition-all duration-300"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center text-primary">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                      {t.githubLabel}
                    </p>
                    <p className="text-xs text-muted-foreground">@zizahawaw · {t.githubDesc}</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              <a
                href="mailto:nurngazizahalmamuri6@gmail.com"
                className="group flex items-center justify-between p-4 rounded-2xl bg-background/70 border border-border hover:border-primary/60 transition-all duration-300"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center text-primary">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                      {t.emailLabel}
                    </p>
                    <p className="text-xs text-muted-foreground">nurngazizahalmamuri6@gmail.com</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            </div>
          </div>
        </div>

        {/* Minimal Footer */}
        <div className="mt-12 pt-8 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Nur Ngazizah Al Ma&apos;muri</p>
          <a href="#" className="hover:text-primary transition-colors font-mono">
            {t.backToTop} ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
