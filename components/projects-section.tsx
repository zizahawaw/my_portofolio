'use client'

import React, { useState } from 'react'
import { ExternalLink, Eye, Github, Globe, Smartphone, Layout, X } from 'lucide-react'
import { useLanguage, type Language } from './language-provider'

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
      en: 'An expert system mobile app for diagnosing anxiety and insomnia using Forward Chaining and Certainty Factor methods.',
      id: 'Aplikasi sistem pakar diagnosis anxiety dan insomnia menggunakan metode Forward Chaining dan Certainty Factor.',
    },
    image: '/projects/stay-care.png',
    tags: ['UI/UX Design', 'Mobile App', 'Expert System'],
  },
  {
    id: 'attend',
    title: 'Attend',
    category: 'Desain Mobile Apps',
    description: {
      en: 'A modern attendance mobile application that streamlines check-ins using face scanning technology.',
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
      en: 'A mobile application for recycling and repurposing surplus food to reduce food waste and create impact.',
      id: 'Aplikasi mobile untuk daur ulang dan pemanfaatan makanan surplus agar lebih bernilai dan mengurangi food waste.',
    },
    image: '/projects/resaji.png',
    tags: ['UI/UX Design', 'Mobile App', 'Surplus Food'],
  },
  {
    id: 'panganora-mitra',
    title: 'PanganOra — Web Mitra',
    category: 'Desain Web',
    description: {
      en: 'Partner web design for PanganOra surplus food platform, enabling partners to manage and monitor the surplus food they sell.',
      id: 'Desain web mitra PanganOra untuk pengelolaan dan pemantauan makanan surplus yang dijual oleh mitra secara terintegrasi.',
    },
    image: '/projects/panganora-mitra.png',
    tags: ['Web Design', 'UI/UX', 'Surplus Food'],
    githubUrl: 'https://github.com/zizahawaw/web-surplus-mitra',
  },
  {
    id: 'portfolio-ui',
    title: 'Personal Portfolio UI',
    category: 'Desain Web',
    description: {
      en: 'A responsive personal portfolio web interface exploration featuring a modern dark navy and cyan aesthetic.',
      id: 'Eksplorasi desain antarmuka website portfolio personal bernuansa dark navy dan aksen cyan yang modern dan responsif.',
    },
    tags: ['Web Design', 'UI/UX', 'Responsive'],
    githubUrl: 'https://github.com/zizahawaw/portofolio',
  },
  {
    id: 'entrepreneurs-unu-design',
    title: 'Entrepreneurs UNU Web',
    category: 'Desain Web',
    description: {
      en: 'Web interface design concept for the Entrepreneurs Club student organization at Universitas Nahdlatul Ulama Yogyakarta.',
      id: 'Konsep desain antarmuka web komunitas mahasiswa Entrepreneurs Club Universitas Nahdlatul Ulama Yogyakarta.',
    },
    tags: ['Web Design', 'Landing Page', 'UI Design'],
    githubUrl: 'https://github.com/zizahawaw/-Entrepreneurs-UNU',
  },
  {
    id: 'web-community-entrepreneurs-club',
    title: 'Entrepreneurs Club Community',
    category: 'Website',
    description: {
      en: 'Community website for Entrepreneurs Club UNU Yogyakarta built with a clean and interactive layout.',
      id: 'Website komunitas untuk Entrepreneurs Club UNU Yogyakarta dengan tampilan interaktif dan terstruktur.',
    },
    tags: ['TypeScript', 'Web App'],
    githubUrl: 'https://github.com/zizahawaw/web-community-entrepreneurs-club',
  },
  {
    id: 'web-surplus-mitra',
    title: 'Web Surplus Mitra',
    category: 'Website',
    description: {
      en: 'Partner web platform for managing and distributing surplus food in an integrated workflow.',
      id: 'Platform web mitra untuk pengelolaan dan distribusi makanan surplus secara terintegrasi.',
    },
    tags: ['JavaScript', 'Web App'],
    githubUrl: 'https://github.com/zizahawaw/web-surplus-mitra',
  },
  {
    id: 'myfound',
    title: 'MyFound',
    category: 'Website',
    description: {
      en: 'A web application designed to help users search and report lost-and-found items quickly.',
      id: 'Aplikasi web untuk membantu pencarian dan pelaporan barang hilang secara cepat dan terorganisir.',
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
      en: 'A decentralized web application (DApp) built with Web3 and JavaScript.',
      id: 'Aplikasi web terdesentralisasi (DApp) berbasis Web3 yang dibangun menggunakan JavaScript.',
    },
    tags: ['JavaScript', 'Web3'],
    githubUrl: 'https://github.com/zizahawaw/Web3-Dapp-uas',
  },
]

const copy = {
  en: {
    eyebrow: 'SELECTED WORKS',
    headingPrefix: 'PROJECTS &',
    headingAccent: 'DOCUMENTATION',
    allLabel: 'All',
    previewDesign: 'Preview Design',
    code: 'Code',
    live: 'Live',
    exploreGithub: 'EXPLORE MORE ON GITHUB',
  },
  id: {
    eyebrow: 'KARYA PILIHAN',
    headingPrefix: 'PROYEK &',
    headingAccent: 'DOKUMENTASI',
    allLabel: 'Semua',
    previewDesign: 'Lihat Desain',
    code: 'Kode',
    live: 'Demo',
    exploreGithub: 'LIHAT LAINNYA DI GITHUB',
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
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null)
  const { lang } = useLanguage()
  const t = copy[lang]

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory)

  return (
    <section id="projects" className="w-full bg-background border-t border-border py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title & Segmented Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <p className="text-primary text-xs font-mono tracking-[0.2em] uppercase mb-2">
              {t.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              {t.headingPrefix}{' '}
              <span className="bg-gradient-to-r from-primary to-cyan-200 bg-clip-text text-transparent">
                {t.headingAccent}
              </span>
            </h2>
          </div>

          <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-card/60 backdrop-blur-md border border-border">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.label
              return (
                <button
                  key={cat.label}
                  type="button"
                  onClick={() => setActiveCategory(cat.label)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-primary text-primary-foreground shadow-[0_4px_16px_rgba(34,211,238,0.25)]'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {cat.icon}
                  {cat.label === 'All' ? t.allLabel : cat.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl bg-card/50 backdrop-blur-sm border border-border hover:border-primary/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.45)]"
            >
              {/* Visual / Mockup Container */}
              {project.image ? (
                <div
                  onClick={() => setPreviewProject(project)}
                  className="relative w-full h-64 sm:h-72 bg-gradient-to-b from-background/60 via-card/40 to-secondary/15 flex items-center justify-center p-5 overflow-hidden cursor-pointer"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.1)_0%,transparent_65%)] pointer-events-none" />
                  <img
                    src={project.image}
                    alt={project.title}
                    className="relative z-10 w-full h-full object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 z-20 bg-background/0 group-hover:bg-background/25 transition-colors duration-300 flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-background/90 border border-primary/50 text-primary text-xs font-medium">
                      <Eye className="w-3.5 h-3.5" />
                      {t.previewDesign}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="relative w-full h-40 bg-gradient-to-br from-secondary/30 via-card to-background flex flex-col justify-between p-5 overflow-hidden">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-primary/10 border border-primary/25 text-primary text-[11px] font-mono uppercase">
                      {project.category === 'Website' ? (
                        <Globe className="w-3.5 h-3.5" />
                      ) : (
                        <Layout className="w-3.5 h-3.5" />
                      )}
                      {project.category}
                    </span>
                    <div className="flex gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-foreground/15" />
                      <span className="w-2 h-2 rounded-full bg-foreground/15" />
                      <span className="w-2 h-2 rounded-full bg-primary/60" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="w-2/3 h-2 rounded-full bg-primary/25 group-hover:w-4/5 transition-all duration-500" />
                    <div className="w-1/2 h-1.5 rounded-full bg-foreground/10" />
                  </div>
                </div>
              )}

              {/* Content */}
              <div className="flex-1 flex flex-col justify-between p-5 border-t border-border/70">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-primary">
                    {project.category}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-foreground mt-1 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-2 leading-relaxed">
                    {project.description[lang]}
                  </p>
                </div>

                {/* Tags & Action Links */}
                <div className="pt-4 mt-4 border-t border-border/60 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg bg-background/70 border border-border text-[11px] font-medium text-foreground/75"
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
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-background border border-border hover:border-primary text-xs font-medium text-foreground/85 hover:text-primary transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        {t.code}
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/40 hover:bg-primary hover:text-primary-foreground text-xs font-medium text-primary transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        {t.live}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More on GitHub */}
        <div className="text-center pt-8">
          <a
            href="https://github.com/zizahawaw"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-card/70 border border-border hover:border-primary text-foreground hover:text-primary font-semibold text-sm rounded-xl transition-all duration-300 group"
          >
            <Github className="w-4 h-4" />
            {t.exploreGithub}
            <ExternalLink className="w-4 h-4 opacity-70 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>
      </div>

      {/* Interactive Image Preview Modal */}
      {previewProject && previewProject.image && (
        <div
          className="fixed inset-0 z-50 bg-background/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setPreviewProject(null)}
        >
          <div
            className="relative max-w-3xl w-full rounded-2xl bg-card border border-primary/40 p-4 sm:p-6 shadow-2xl animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewProject(null)}
              aria-label="Close preview"
              className="absolute top-4 right-4 p-2 rounded-lg bg-background/80 border border-border text-foreground/70 hover:text-primary hover:border-primary transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-4 pr-10">
              <span className="text-xs font-mono uppercase tracking-wider text-primary">
                {previewProject.category}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground mt-0.5">
                {previewProject.title}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">{previewProject.description[lang]}</p>
            </div>

            <div className="relative w-full max-h-[65vh] rounded-xl bg-gradient-to-b from-background to-card border border-border overflow-hidden flex items-center justify-center p-4">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.12)_0%,transparent_65%)] pointer-events-none" />
              <img
                src={previewProject.image}
                alt={previewProject.title}
                className="relative z-10 max-h-[60vh] w-auto object-contain rounded-lg drop-shadow-[0_16px_32px_rgba(0,0,0,0.5)]"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
