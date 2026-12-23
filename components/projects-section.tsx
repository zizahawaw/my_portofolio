'use client'

import React, { useState } from 'react'
import { ExternalLink, Eye, Github, Globe, Smartphone, Layout, X } from 'lucide-react'

type ProjectCategory = 'All' | 'Desain Mobile Apps' | 'Desain Web' | 'Website'

interface ProjectItem {
  id: string
  title: string
  category: Exclude<ProjectCategory, 'All'>
  description: string
  image?: string
  tags: string[]
  githubUrl?: string
  liveUrl?: string
}

const projects: ProjectItem[] = [
  // DESAIN MOBILE APPS
  {
    id: 'stay-care',
    title: 'Stay Care',
    category: 'Desain Mobile Apps',
    description:
      'Aplikasi sistem pakar diagnosis anxiety dan insomnia menggunakan metode Forward Chaining dan Certainty Factor.',
    image: '/projects/stay-care.jpg',
    tags: ['UI/UX Design', 'Mobile App', 'Expert System'],
  },
  {
    id: 'attend',
    title: 'Attend',
    category: 'Desain Mobile Apps',
    description:
      'Aplikasi kehadiran modern yang memudahkan proses presensi menggunakan teknologi scanning wajah.',
    image: '/projects/attend.png',
    tags: ['UI/UX Design', 'Mobile App', 'Face Scanning'],
  },
  {
    id: 'resaji',
    title: 'Re-Saji',
    category: 'Desain Mobile Apps',
    description:
      'Aplikasi mobile untuk daur ulang dan pemanfaatan makanan surplus agar lebih bernilai dan mengurangi food waste.',
    image: '/projects/resaji.jpg',
    tags: ['UI/UX Design', 'Mobile App', 'Surplus Food'],
  },

  // DESAIN WEB
  {
    id: 'portfolio-ui',
    title: 'Personal Portfolio UI',
    category: 'Desain Web',
    description:
      'Eksplorasi desain antarmuka website portfolio personal bernuansa dark navy dan aksen cyan yang modern dan responsif.',
    tags: ['Web Design', 'UI/UX', 'Responsive'],
    githubUrl: 'https://github.com/zizahawaw/portofolio',
  },
  {
    id: 'entrepreneurs-unu-design',
    title: 'Entrepreneurs UNU Web',
    category: 'Desain Web',
    description:
      'Konsep desain antarmuka web komunitas mahasiswa Entrepreneurs Club Universitas Nahdlatul Ulama Yogyakarta.',
    tags: ['Web Design', 'Landing Page', 'UI Design'],
    githubUrl: 'https://github.com/zizahawaw/-Entrepreneurs-UNU',
  },

  // WEBSITE (from https://github.com/zizahawaw)
  {
    id: 'web-community-entrepreneurs-club',
    title: 'Entrepreneurs Club Community',
    category: 'Website',
    description:
      'Website komunitas untuk Entrepreneurs Club UNU Yogyakarta dengan tampilan interaktif dan terstruktur.',
    tags: ['TypeScript', 'Web App'],
    githubUrl: 'https://github.com/zizahawaw/web-community-entrepreneurs-club',
  },
  {
    id: 'web-surplus-mitra',
    title: 'Web Surplus Mitra',
    category: 'Website',
    description:
      'Platform web mitra untuk pengelolaan dan distribusi makanan surplus secara terintegrasi.',
    tags: ['JavaScript', 'Web App'],
    githubUrl: 'https://github.com/zizahawaw/web-surplus-mitra',
  },
  {
    id: 'myfound',
    title: 'MyFound',
    category: 'Website',
    description:
      'Aplikasi web untuk membantu pencarian dan pelaporan barang hilang secara cepat dan terorganisir.',
    tags: ['JavaScript', 'Vercel'],
    githubUrl: 'https://github.com/zizahawaw/myfound',
    liveUrl: 'https://myfound.vercel.app',
  },
  {
    id: 'web3-dapp-uas',
    title: 'Web3 DApp',
    category: 'Website',
    description:
      'Aplikasi web terdesentralisasi (DApp) berbasis Web3 yang dibangun menggunakan JavaScript.',
    tags: ['JavaScript', 'Web3'],
    githubUrl: 'https://github.com/zizahawaw/Web3-Dapp-uas',
  },
]

const categories: { label: ProjectCategory; icon: React.ReactNode }[] = [
  { label: 'All', icon: null },
  { label: 'Desain Mobile Apps', icon: <Smartphone className="w-4 h-4" /> },
  { label: 'Desain Web', icon: <Layout className="w-4 h-4" /> },
  { label: 'Website', icon: <Globe className="w-4 h-4" /> },
]

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All')
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null)

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory)

  return (
    <section id="projects" className="w-full bg-background border-t border-border py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation tabs */}
        <div className="flex flex-wrap gap-6 mb-12 lg:mb-16 pb-6 lg:pb-8 border-b border-border">
          <a
            href="#about"
            className="text-foreground/40 font-semibold text-base sm:text-lg hover:text-foreground/80 transition-colors pb-2"
          >
            PROFILE
          </a>
          <a
            href="#projects"
            className="text-primary font-semibold text-base sm:text-lg border-b-2 border-primary pb-2 transition-colors"
          >
            PROJECT
          </a>
          <a
            href="#contact"
            className="text-foreground/40 font-semibold text-base sm:text-lg hover:text-foreground/80 transition-colors pb-2"
          >
            CONTACT PERSON
          </a>
        </div>

        {/* Section Title & Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <p className="text-primary text-xs sm:text-sm font-mono tracking-widest uppercase mb-2">
              SELECTED WORKS
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
              PROJECTS &amp; <span className="text-primary">DOCUMENTATION</span>
            </h2>
          </div>

          {/* 3 Category Filter Tabs (+ All) */}
          <div className="flex flex-wrap gap-2.5">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.label
              return (
                <button
                  key={cat.label}
                  type="button"
                  onClick={() => setActiveCategory(cat.label)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-primary text-primary-foreground shadow-[0_0_18px_rgba(0,217,255,0.25)]'
                      : 'bg-card/60 text-foreground/75 border border-border hover:border-primary/50 hover:text-primary'
                  }`}
                >
                  {cat.icon}
                  {cat.label}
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
              className="group relative flex flex-col overflow-hidden rounded-2xl bg-card/70 border border-border hover:border-primary/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,217,255,0.08)]"
            >
              {/* Visual / Mockup Container */}
              {project.image ? (
                <div
                  onClick={() => setPreviewProject(project)}
                  className="relative w-full h-64 sm:h-72 bg-gradient-to-br from-slate-900 via-card to-secondary/20 flex items-center justify-center p-4 overflow-hidden cursor-pointer"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-background/0 group-hover:bg-background/30 transition-colors duration-300 flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-background/90 border border-primary/50 text-primary text-xs font-medium">
                      <Eye className="w-3.5 h-3.5" />
                      Preview Design
                    </span>
                  </div>
                </div>
              ) : (
                <div className="relative w-full h-44 bg-gradient-to-br from-secondary/30 via-card to-slate-900/90 flex flex-col justify-between p-5 overflow-hidden">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-primary/10 border border-primary/30 text-primary text-[11px] font-mono uppercase">
                      {project.category === 'Website' ? (
                        <Globe className="w-3.5 h-3.5" />
                      ) : (
                        <Layout className="w-3.5 h-3.5" />
                      )}
                      {project.category}
                    </span>
                    <div className="flex gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-foreground/15" />
                      <span className="w-2.5 h-2.5 rounded-full bg-foreground/15" />
                      <span className="w-2.5 h-2.5 rounded-full bg-primary/50" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <div className="w-2/3 h-2.5 rounded-full bg-primary/20 group-hover:w-4/5 transition-all duration-500" />
                    <div className="w-1/2 h-2 rounded-full bg-foreground/10" />
                  </div>
                </div>
              )}

              {/* Content */}
              <div className="flex-1 flex flex-col justify-between p-5 border-t border-border/80">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-primary">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-foreground/70 mt-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tags & Action Links */}
                <div className="pt-4 mt-4 border-t border-border/60 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-background/80 border border-border text-[11px] font-medium text-foreground/75"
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
                        Code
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
                        Live
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More on GitHub */}
        <div className="text-center pt-10 border-t border-border">
          <a
            href="https://github.com/zizahawaw"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary hover:text-primary-foreground transition-all duration-300 group"
          >
            <Github className="w-5 h-5" />
            EXPLORE MORE ON GITHUB
            <svg
              className="w-4 h-4 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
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
              <p className="text-sm text-foreground/70 mt-1">{previewProject.description}</p>
            </div>

            <div className="w-full max-h-[65vh] rounded-xl bg-slate-950/80 border border-border overflow-hidden flex items-center justify-center p-3">
              <img
                src={previewProject.image}
                alt={previewProject.title}
                className="max-h-[60vh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
