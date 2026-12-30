'use client'

import React, { useMemo, useRef, useState } from 'react'
import { ArrowDown } from 'lucide-react'
import { useLanguage } from './language-provider'

const copy = {
  en: {
    badge: 'OPEN FOR INTERNSHIP · FULLSTACK & UI/UX',
    firstName: 'NUR',
    lastName: 'NGAZIZAH',
    meta: [
      'ID · YOGYAKARTA, INDONESIA',
      'INTERNSHIP PORTFOLIO_2026',
      'UNU YOGYAKARTA · INFORMATICS',
    ],
    cta: 'VIEW PROJECTS',
    targetLabel: 'TARGET ROLE',
    targetRole: 'FULLSTACK & UI/UX INTERN',
    tapHint: 'TAP TO SWITCH VIEW',
    hoverHint: 'MOVE CURSOR TO REVEAL',
    stats: [
      { value: '09+', label: 'PROJECTS' },
      { value: '03', label: 'AWARDS' },
      { value: '3.92', label: 'GPA' },
    ],
  },
  id: {
    badge: 'TERBUKA UNTUK MAGANG · FULLSTACK & UI/UX',
    firstName: 'NUR',
    lastName: 'NGAZIZAH',
    meta: [
      'ID · YOGYAKARTA, INDONESIA',
      'PORTOFOLIO MAGANG_2026',
      'UNU YOGYAKARTA · INFORMATIKA',
    ],
    cta: 'LIHAT PROYEK',
    targetLabel: 'POSISI TARGET',
    targetRole: 'MAGANG FULLSTACK & UI/UX',
    tapHint: 'KETUK GANTI FOTO',
    hoverHint: 'GERAKKAN KURSOR',
    stats: [
      { value: '09+', label: 'PROYEK' },
      { value: '03', label: 'PRESTASI' },
      { value: '3.92', label: 'IPK' },
    ],
  },
} as const

// Deterministic pseudo-random helper so SSR and client match identically
function hashCell(r: number, c: number): number {
  const n = Math.sin(r * 127.1 + c * 311.7) * 43758.5453
  return n - Math.floor(n)
}

export default function HeroSection() {
  const { lang } = useLanguage()
  const t = copy[lang]
  const portraitRef = useRef<HTMLDivElement>(null)
  const [lens, setLens] = useState<{ x: number; y: number; active: boolean }>({
    x: 190,
    y: 190,
    active: false,
  })
  const [swapped, setSwapped] = useState(false)

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return
    const rect = portraitRef.current?.getBoundingClientRect()
    if (!rect) return
    setLens({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    })
  }

  const handlePointerLeave = () => {
    setLens((prev) => ({ ...prev, active: false }))
  }

  const handleTap = () => {
    setSwapped((prev) => !prev)
  }

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  // Build deterministic 5-row x 28-col pixel wipe mosaic (t=4.5s-4.6s)
  const pixelRows = useMemo(() => {
    const rows = 5
    const cols = 28
    return Array.from({ length: rows }, (_, r) => {
      const darkProb = (r + 0.5) / rows
      return Array.from({ length: cols }, (_, c) => {
        const h = hashCell(r, c)
        const h2 = hashCell(r + 17, c + 31)
        let color = '#f3f4f4'
        if (h < darkProb * darkProb * 1.15) {
          color = h2 > 0.88 && r >= 1 && r <= 3 ? '#2ef2e0' : '#050709'
        } else if (h2 > 0.94 && r >= 1 && r <= 3) {
          color = '#2ef2e0'
        }
        return {
          key: `${r}-${c}`,
          color,
          isCyan: color === '#2ef2e0',
          delay: `${(h * 2.2).toFixed(2)}s`,
        }
      })
    })
  }, [])

  const revealClip = swapped
    ? 'circle(150% at 50% 45%)'
    : lens.active
    ? `circle(110px at ${lens.x}px ${lens.y}px)`
    : 'circle(0px at 50% 45%)'

  return (
    <section className="relative w-full min-h-[100svh] bg-[#f3f4f4] text-[#090d16] overflow-hidden flex flex-col justify-between pt-20 sm:pt-24">
      {/* Subtle 1px Architectural Grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(9,13,22,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(9,13,22,0.05) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Main 3-Column Editorial Hero */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex items-center lg:items-end">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 w-full items-center lg:items-end">
          {/* Left Column */}
          <div className="lg:col-span-4 space-y-5 text-center lg:text-left pb-4 lg:pb-16 animate-fade-in-up order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/[0.04] border border-black/15">
              <span className="w-2 h-2 rounded-full bg-[#0891b2] animate-pulse" />
              <span className="text-[10px] font-mono font-bold tracking-[0.16em] text-[#0891b2] uppercase">
                {t.badge}
              </span>
            </div>

            <h1 className="font-display text-6xl sm:text-7xl xl:text-[5.5rem] font-black uppercase leading-[0.86] tracking-tight text-[#090d16]">
              <span className="block">{t.firstName}</span>
              <span className="block">{t.lastName}</span>
            </h1>

            <ul className="space-y-1.5 text-[11px] font-mono font-medium tracking-[0.14em] text-slate-600 uppercase pt-1">
              {t.meta.map((line) => (
                <li
                  key={line}
                  className="flex items-center justify-center lg:justify-start gap-2.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0891b2] shrink-0" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 flex flex-wrap justify-center lg:justify-start gap-3">
              <button
                type="button"
                onClick={scrollToProjects}
                className="group inline-flex items-center gap-2.5 px-7 py-3 bg-[#090d16] text-white font-mono text-xs font-bold tracking-[0.18em] uppercase rounded hover:bg-[#0891b2] transition-colors duration-300 cursor-pointer"
              >
                {t.cta}
                <ArrowDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
              </button>
            </div>
          </div>

          {/* Center Column: Interactive Frameless Cutout Portrait (t=1.0s-4.0s) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-end order-1 lg:order-2 animate-fade-in-up" style={{ animationDelay: '90ms' }}>
            <div
              ref={portraitRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              onClick={handleTap}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  handleTap()
                }
              }}
              aria-label="Toggle portrait view"
              className="relative w-72 h-[22rem] sm:w-80 sm:h-[26rem] lg:w-[25rem] lg:h-[32rem] select-none cursor-crosshair focus:outline-none"
            >
              {/* Base Cutout (Black Blazer Studio) */}
              <img
                src="/ziza-cutout-1.png"
                alt="Nur Ngazizah Al Ma'muri"
                draggable={false}
                className="absolute inset-0 w-full h-full object-contain object-bottom pointer-events-none drop-shadow-[0_12px_28px_rgba(9,13,22,0.12)]"
              />

              {/* Revealed Cutout (UNU Yogyakarta Blazer) clipped by cursor circle mask */}
              <img
                src="/ziza-cutout-2.png"
                alt="Nur Ngazizah Al Ma'muri UNU Yogyakarta"
                draggable={false}
                style={{
                  clipPath: revealClip,
                  transition: lens.active && !swapped
                    ? 'clip-path 0.08s ease-out'
                    : 'clip-path 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className="absolute inset-0 w-full h-full object-contain object-bottom pointer-events-none"
              />

              {/* Subtle cyan lens ring following cursor */}
              {lens.active && !swapped && (
                <div
                  style={{
                    transform: `translate(${lens.x - 110}px, ${lens.y - 110}px)`,
                  }}
                  className="hidden lg:block absolute top-0 left-0 w-[220px] h-[220px] rounded-full border-2 border-[#2ef2e0] shadow-[0_0_24px_rgba(46,242,224,0.45)] pointer-events-none transition-transform duration-75 ease-out"
                />
              )}

              {/* Subtle interaction cue */}
              <span className="absolute bottom-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[#090d16]/75 backdrop-blur-sm text-[9px] font-mono tracking-[0.18em] text-[#2ef2e0] uppercase whitespace-nowrap pointer-events-none">
                <span className="hidden lg:inline">{t.hoverHint}</span>
                <span className="lg:hidden">{t.tapHint}</span>
              </span>
            </div>
          </div>

          {/* Right Column: Telemetry Block + Horizontal Stats (t=2.0s: 12 | 3 | 118) */}
          <div
            className="lg:col-span-3 flex flex-col justify-between items-center lg:items-end gap-8 pb-6 lg:pb-16 animate-fade-in-up order-3"
            style={{ animationDelay: '160ms' }}
          >
            {/* Top-right micro-telemetry */}
            <div className="hidden lg:flex flex-col items-end text-right space-y-2">
              <span className="text-[9px] font-mono tracking-[0.22em] text-slate-500 uppercase">
                {t.targetLabel}
              </span>
              <span className="text-xs font-mono font-bold tracking-[0.12em] text-[#090d16] uppercase">
                {t.targetRole}
              </span>
              <svg viewBox="0 0 120 34" className="w-28 h-8 overflow-visible" fill="none">
                <path
                  d="M4 26 C 22 26, 28 8, 46 10 C 64 12, 68 28, 86 24 C 102 20, 106 8, 116 6"
                  stroke="#0891b2"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  className="animate-draw-path"
                />
                <circle cx="116" cy="6" r="3" fill="#2ef2e0" stroke="#090d16" strokeWidth="1" />
              </svg>
            </div>

            {/* Bottom-right horizontal stats matching 12 | 3 | 118 */}
            <div className="flex items-end divide-x divide-black/15 border-t border-black/10 lg:border-t-0 pt-5 lg:pt-0">
              {t.stats.map((stat) => (
                <div key={stat.label} className="px-4 sm:px-5 first:pl-0 last:pr-0 text-center lg:text-right">
                  <p className="font-display text-3xl sm:text-4xl font-black leading-none text-[#090d16]">
                    {stat.value}
                  </p>
                  <p className="text-[9px] font-mono tracking-[0.18em] text-slate-500 uppercase mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Staggered Pixel-Block Mosaic Transition into #050709 (t=4.5s-4.6s) */}
      <div className="relative z-20 w-full mt-4 lg:mt-0 pointer-events-none leading-none" aria-hidden="true">
        {pixelRows.map((row, ri) => (
          <div
            key={ri}
            className="grid w-full"
            style={{ gridTemplateColumns: `repeat(${row.length}, minmax(0, 1fr))` }}
          >
            {row.map((cell) => (
              <div
                key={cell.key}
                className={`h-3 sm:h-4 md:h-5 ${cell.isCyan ? 'animate-pixel-float' : ''}`}
                style={{
                  backgroundColor: cell.color,
                  animationDelay: cell.isCyan ? cell.delay : undefined,
                }}
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
