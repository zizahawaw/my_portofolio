'use client'

import React, { useState } from 'react'
import { ExternalLink, Eye, Github, Globe, Layout, Smartphone, X } from 'lucide-react'
import { useLanguage, type Language } from './language-provider'
import Reveal from './reveal'

type ProjectCategory = 'All' | 'Desain Mobile Apps' | 'Desain Web' | 'Website'

interface ProjectItem {
  id: string
  title: string
  category: Exclude<ProjectCategory, 'All'>
  description: Record<Language, string>
  image?: string
  tags: string[]
  githubUrl?: string
  liveUrl?: string
}

const projects: ProjectItem[] = [
  {
    id: 'stay-care',
    title: 'Stay Care',
    category: 'Desain Mobile Apps',
    description: {
      en: 'Expert system mobile app UI/UX to identify early symptoms of anxiety and insomnia using Forward Chaining & Certainty Factor.',
      id: 'Desain UI/UX aplikasi mobile sistem pakar untuk identifikasi gejala awal anxiety & insomnia menggunakan Forward Chaining & Certainty Factor.',
    },
    image: '/projects/stay-care.png',
    tags: ['Figma', 'Mobile App', 'Expert System'],
  },
  {
    id: 'attend',
    title: 'Attend',
    category: 'Desain Mobile Apps',
    description: {
      en: 'Modern attendance mobile application streamlining check-ins using face scanning technology.',
      id: 'Aplikasi kehadiran modern yang memudahkan proses presensi menggunakan teknologi scanning wajah.',
    },
    image: '/projects/attend.png',
    tags: ['UI/UX Design', 'Mobile App', 'Face Scanning'],
  },
  {
    id: 'resaji',
    title: 'Re-Saji',
    category: 'Desain Mobile Apps',
    description: {
      en: 'Mobile application for recycling and repurposing surplus food to reduce food waste.',
      id: 'Aplikasi mobile untuk daur ulang dan pemanfaatan makanan surplus agar lebih bernilai.',
    },
    image: '/projects/resaji.png',
    tags: ['UI/UX Design', 'Mobile App', 'Surplus Food'],
  },
  {
    id: 'marketplace-uiux',
    title: 'Marketplace UI/UX Design',
    category: 'Desain Mobile Apps',
    description: {
      en: 'Collaborative team project designing an interactive marketplace prototype in Figma covering wireframes, user flows, and UI.',
      id: 'Proyek tim merancang prototype aplikasi marketplace interaktif di Figma meliputi wireframe, user flow, dan desain antarmuka.',
    },
    tags: ['Figma', 'Wireframe', 'User Flow'],
  },
  {
    id: 'panganora-mitra',
    title: 'PanganOra — Web Mitra',
    category: 'Desain Web',
    description: {
      en: 'Partner web design for PanganOra surplus food platform to manage and monitor surplus food listings.',
      id: 'Desain web mitra PanganOra untuk pengelolaan dan pemantauan makanan surplus yang dijual oleh mitra.',
    },
    image: '/projects/panganora-mitra.png',
    tags: ['Web Design', 'UI/UX', 'Surplus Food'],
    githubUrl: 'https://github.com/zizahawaw/web-surplus-mitra',
  },
  {
    id: 'entrepreneurs-club-web',
    title: 'Entrepreneurs Club UNU Yogyakarta',
    category: 'Website',
    description: {
      en: 'Official organization website for profile, programs, events, news, and product catalog.',
      id: 'Website resmi organisasi Entrepreneurs Club UNU Yogyakarta untuk profil, program, kegiatan, berita, dan katalog produk.',
    },
    tags: ['React.js', 'Tailwind CSS', 'TypeScript'],
    githubUrl: 'https://github.com/zizahawaw/web-community-entrepreneurs-club',
  },
  {
    id: 'web-surplus-mitra',
    title: 'Web Surplus Mitra',
    category: 'Website',
    description: {
      en: 'Partner web platform for managing and distributing surplus food.',
      id: 'Platform web mitra untuk pengelolaan dan distribusi makanan surplus.',
    },
    tags: ['JavaScript', 'Web App'],
    githubUrl: 'https://github.com/zizahawaw/web-surplus-mitra',
  },
  {
    id: 'myfound',
    title: 'MyFound',
    category: 'Website',
    description: {
      en: 'Web application helping users search and report lost-and-found items.',
      id: 'Aplikasi web untuk membantu pencarian dan pelaporan barang hilang secara terorganisir.',
    },
    tags: ['JavaScript', 'Vercel'],
    githubUrl: 'https://github.com/zizahawaw/myfound',
    liveUrl: 'https://myfound.vercel.app',
  },
  {
    id: 'web3-dapp-uas',
    title: 'Web3 DApp',
    category: 'Website',
    description: {
      en: 'Decentralized web application (DApp) built with Web3 and JavaScript.',
      id: 'Aplikasi web terdesentralisasi (DApp) berbasis Web3 dan JavaScript.',
    },
    tags: ['JavaScript', 'Web3'],
    githubUrl: 'https://github.com/zizahawaw/Web3-Dapp-uas',
  },
]

const copy = {
  en: {
    eyebrow: '01 / INTERNSHIP PORTFOLIO',
    heading: 'FEATURED PROJECTS',
    allLabel: 'All',
    previewDesign: 'Preview',
    code: 'Code',
    live: 'Live',
    exploreGithub: 'MORE ON GITHUB',
  },
  id: {
    eyebrow: '01 / PORTOFOLIO MAGANG',
    heading: 'PROYEK UNGGULAN',
    allLabel: 'Semua',
    previewDesign: 'Lihat',
    code: 'Kode',
    live: 'Demo',
    exploreGithub: 'LAINNYA DI GITHUB',
  },
} as const

const categories: { label: ProjectCategory; icon: React.ReactNode }[] = [
  { label: 'All', icon: null },
  { label: 'Desain Mobile Apps', icon: <Smartphone className="w-3.5 h-3.5" /> },
  { label: 'Desain Web', icon: <Layout className="w-3.5 h-3.5" /> },
  { label: 'Website', icon: <Globe className="w-3.5 h-3.5" /> },
]

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All')
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null)
  const { lang } = useLanguage()
  const t = copy[lang]

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory)

  return (
    <section id="projects" className="relative w-full bg-[#05070b] text-slate-100 border-t border-white/10 py-20 lg:py-28 overflow-hidden">
      {/* Giant Editorial Watermark (Video Frames 00:06-00:08) */}
      <div className="absolute inset-x-0 top-10 flex justify-center pointer-events-none select-none">
        <span className="text-[7rem] sm:text-[13rem] font-black tracking-tighter text-white/[0.03] leading-none">
          2026
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <p className="text-cyan-400 text-[11px] font-mono tracking-[0.22em] uppercase mb-2">
              {t.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight uppercase text-white">
              {t.heading}
            </h2>
          </div>

          <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl bg-white/[0.04] border border-white/10">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.label
              return (
                <button
                  key={cat.label}
                  type="button"
                  onClick={() => setActiveCategory(cat.label)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                    isActive
                      ? 'bg-cyan-400 text-black font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {cat.icon}
                  {cat.label === 'All' ? t.allLabel : cat.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Staggered Editorial Spotlight Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {filteredProjects.map((project, idx) => {
            const isDimmed = hoveredId !== null && hoveredId !== project.id
            return (
              <Reveal key={project.id} delay={(idx % 3) * 80}>
                <div
                  onMouseEnter={() => setHoveredId(project.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={`group h-full flex flex-col overflow-hidden rounded-2xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/70 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:scale-[1.02] ${
                    isDimmed ? 'lg:opacity-45 lg:scale-[0.98]' : 'opacity-100'
                  }`}
                >
                  {project.image ? (
                    <div
                      onClick={() => setPreviewProject(project)}
                      className="relative w-full h-60 sm:h-68 bg-gradient-to-b from-[#0b101b] to-[#05070b] flex items-center justify-center p-5 overflow-hidden cursor-pointer"
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.6)] transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/80 border border-cyan-400/50 text-cyan-400 text-[11px] font-mono uppercase">
                          <Eye className="w-3.5 h-3.5" />
                          {t.previewDesign}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-36 bg-gradient-to-br from-white/[0.04] to-transparent flex flex-col justify-between p-5">
                      <span className="inline-flex w-fit items-center gap-1.5 px-2.5 py-1 rounded bg-cyan-400/10 border border-cyan-400/25 text-cyan-400 text-[10px] font-mono uppercase">
                        {project.category}
                      </span>
                      <div className="w-2/3 h-1.5 rounded-full bg-cyan-400/25 group-hover:w-full transition-all duration-500" />
                    </div>
                  )}

                  <div className="flex-1 flex flex-col justify-between p-5 border-t border-white/10">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400">
                        {project.category}
                      </span>
                      <h3 className="text-lg font-bold text-white mt-1 group-hover:text-cyan-400 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                        {project.description[lang]}
                      </p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-2 ml-auto">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/5 border border-white/15 hover:border-cyan-400 text-[11px] font-mono text-slate-200 hover:text-cyan-400 transition-colors"
                          >
                            <Github className="w-3 h-3" />
                            {t.code}
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-cyan-400/15 border border-cyan-400/40 hover:bg-cyan-400 hover:text-black text-[11px] font-mono text-cyan-300 transition-colors"
                          >
                            <ExternalLink className="w-3 h-3" />
                            {t.live}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>

        <div className="text-center">
          <a
            href="https://github.com/zizahawaw"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3 border border-white/20 hover:border-cyan-400 text-xs font-mono font-semibold tracking-widest uppercase text-white hover:text-cyan-400 rounded-lg transition-colors"
          >
            <Github className="w-4 h-4" />
            {t.exploreGithub}
          </a>
        </div>
      </div>

      {previewProject && previewProject.image && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setPreviewProject(null)}
        >
          <div
            className="relative max-w-3xl w-full rounded-2xl bg-[#0d121c] border border-cyan-400/40 p-5 shadow-2xl animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewProject(null)}
              aria-label="Close preview"
              className="absolute top-4 right-4 p-2 rounded-lg bg-white/5 border border-white/15 text-slate-300 hover:text-cyan-400 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400">
              {previewProject.category}
            </span>
            <h3 className="text-xl font-bold text-white mt-0.5">{previewProject.title}</h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 mb-4">
              {previewProject.description[lang]}
            </p>
            <div className="w-full max-h-[65vh] rounded-xl bg-[#05070b] border border-white/10 overflow-hidden flex items-center justify-center p-4">
              <img
                src={previewProject.image}
                alt={previewProject.title}
                className="max-h-[60vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
