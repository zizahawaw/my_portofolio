'use client'

import React, { useEffect, useRef, useState } from 'react'
import { ExternalLink, Eye, Github, Globe, Layout, Smartphone, X } from 'lucide-react'
import { useLanguage, type Language } from './language-provider'

type ProjectCategory = 'All' | 'Desain Mobile Apps' | 'Desain Web' | 'Website'

interface ProjectItem {
  id: string
  index: string
  year: string
  title: string
  category: Exclude<ProjectCategory, 'All'>
  description: Record<Language, string>
  image?: string
  tags: string[]
  githubUrl?: string
  liveUrl?: string
  figmaUrl?: string
  codeLabel?: string
}

interface SkillItem {
  name: string
  icon: React.ReactNode
}

interface SkillCategory {
  title: string
  skills: SkillItem[]
}

// Exact official colored SVG icons restored from the earlier design
const skillCategories: SkillCategory[] = [
  {
    title: 'FULLSTACK DEVELOPMENT',
    skills: [
      {
        name: 'HTML',
        icon: (
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
            <path d="M4 2L5.8 20L12 22L18.2 20L20 2H4Z" stroke="#E34F26" strokeWidth="1.75" strokeLinejoin="round" />
            <path d="M16.5 6.5H7.5L8 11.5H15.5L15 16L12 17L9 16L8.8 14" stroke="#E34F26" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
      {
        name: 'CSS',
        icon: (
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
            <path d="M4 2L5.8 20L12 22L18.2 20L20 2H4Z" stroke="#1572B6" strokeWidth="1.75" strokeLinejoin="round" />
            <path d="M7.5 6.5H16.5L16 11.5H8.5L8.8 16L12 17L15.2 16L15.5 11.5" stroke="#1572B6" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
      {
        name: 'JavaScript',
        icon: (
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="3" width="18" height="18" rx="2.5" stroke="#F7DF1E" strokeWidth="1.75" />
            <path d="M11 11V16.2C11 17.2 10.2 18 9.2 18C8.4 18 7.8 17.5 7.5 16.9" stroke="#F7DF1E" strokeWidth="1.75" strokeLinecap="round" />
            <path d="M17.2 12.2C16.8 11.5 16.1 11 15.2 11C14.1 11 13.5 11.7 13.5 12.6C13.5 13.5 14.2 14 15.4 14.4C16.6 14.8 17.4 15.3 17.4 16.4C17.4 17.4 16.5 18 15.3 18C14.2 18 13.4 17.4 13 16.6" stroke="#F7DF1E" strokeWidth="1.75" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        name: 'React.js',
        icon: (
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="2" fill="#00D9FF" />
            <ellipse cx="12" cy="12" rx="9.5" ry="4" stroke="#00D9FF" strokeWidth="1.5" />
            <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(60 12 12)" stroke="#00D9FF" strokeWidth="1.5" />
            <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(120 12 12)" stroke="#00D9FF" strokeWidth="1.5" />
          </svg>
        ),
      },
      {
        name: 'Tailwind CSS',
        icon: (
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 6C9.33 6 7.67 7.33 7 10C8 8.67 9.17 8.17 10.5 8.5C11.26 8.69 11.8 9.24 12.4 9.85C13.38 10.85 14.52 12 17 12C19.67 12 21.33 10.67 22 8C21 9.33 19.83 9.83 18.5 9.5C17.74 9.31 17.2 8.76 16.6 8.15C15.62 7.15 14.48 6 12 6ZM7 12C4.33 12 2.67 13.33 2 16C3 14.67 4.17 14.17 5.5 14.5C6.26 14.69 6.8 15.24 7.4 15.85C8.38 16.85 9.52 18 12 18C14.67 18 16.33 16.67 17 14C16 15.33 14.83 15.83 13.5 15.5C12.74 15.31 12.2 14.76 11.6 14.15C10.62 13.15 9.48 12 7 12Z"
              fill="#38BDF8"
            />
          </svg>
        ),
      },
    ],
  },
  {
    title: 'UI/UX DESIGN',
    skills: [
      {
        name: 'Figma',
        icon: (
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
            <path d="M9 3H12V9H9C7.34315 9 6 7.65685 6 6C6 4.34315 7.34315 3 9 3Z" stroke="#F24E1E" strokeWidth="1.75" />
            <path d="M12 3H15C16.6569 3 18 4.34315 18 6C18 7.65685 16.6569 9 15 9H12V3Z" stroke="#FF7262" strokeWidth="1.75" />
            <path d="M12 12C12 10.3431 13.3431 9 15 9C16.6569 9 18 10.3431 18 12C18 13.6569 16.6569 15 15 15C13.3431 15 12 13.6569 12 12Z" stroke="#1ABCFE" strokeWidth="1.75" />
            <path d="M9 9H12V15H9C7.34315 15 6 13.6569 6 12C6 10.3431 7.34315 9 9 9Z" stroke="#A259FF" strokeWidth="1.75" />
            <path d="M9 15H12V18C12 19.6569 10.6569 21 9 21C7.34315 21 6 19.6569 6 18C6 16.3431 7.34315 15 9 15Z" stroke="#0ACF83" strokeWidth="1.75" />
          </svg>
        ),
      },
      {
        name: 'Canva',
        icon: (
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" stroke="#00C4CC" strokeWidth="1.75" />
            <path d="M14.8 9.2C14.1 8.4 13.1 8 12 8C9.8 8 8 9.8 8 12C8 14.2 9.8 16 12 16C13.2 16 14.2 15.5 14.9 14.6" stroke="#00C4CC" strokeWidth="1.85" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        name: 'Wireframing',
        icon: (
          <svg className="w-5 h-5 text-[#2ef2e0]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <line x1="3" y1="9" x2="21" y2="9" />
            <line x1="9" y1="9" x2="9" y2="20" />
          </svg>
        ),
      },
      {
        name: 'User Flow',
        icon: (
          <svg className="w-5 h-5 text-[#2ef2e0]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
            <rect x="3" y="4" width="6" height="5" rx="1" />
            <rect x="15" y="4" width="6" height="5" rx="1" />
            <rect x="9" y="15" width="6" height="5" rx="1" />
            <path d="M9 6.5H15M12 6.5V15" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        name: 'Prototyping',
        icon: (
          <svg className="w-5 h-5 text-[#2ef2e0]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" strokeLinejoin="round" />
            <path d="M2 12L12 17L22 12" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M2 17L12 22L22 17" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
      {
        name: 'UI Design',
        icon: (
          <svg className="w-5 h-5 text-[#2ef2e0]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
            <rect x="3" y="3" width="7" height="7" rx="1.5" />
            <rect x="14" y="3" width="7" height="7" rx="1.5" />
            <rect x="14" y="14" width="7" height="7" rx="1.5" />
            <rect x="3" y="14" width="7" height="7" rx="1.5" />
          </svg>
        ),
      },
    ],
  },
  {
    title: 'PROGRAMMING',
    skills: [
      {
        name: 'Python',
        icon: (
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
            <path d="M12 3C8.5 3 8.5 4.5 8.5 6V8.5H12.5V9.5H6.5C4.5 9.5 3 11 3 13.5C3 16 4.5 17.5 6.5 17.5H8V15C8 13.3 9.3 12 11 12H15C16.4 12 17.5 10.9 17.5 9.5V6C17.5 4 15.5 3 12 3Z" stroke="#3776AB" strokeWidth="1.65" />
            <path d="M12 21C15.5 21 15.5 19.5 15.5 18V15.5H11.5V14.5H17.5C19.5 14.5 21 13 21 10.5C21 8 19.5 6.5 17.5 6.5H16V9C16 10.7 14.7 12 13 12H9C7.6 12 6.5 13.1 6.5 14.5V18C6.5 20 8.5 21 12 21Z" stroke="#FFD43B" strokeWidth="1.65" />
          </svg>
        ),
      },
      {
        name: 'JavaScript',
        icon: (
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="3" width="18" height="18" rx="2.5" stroke="#F7DF1E" strokeWidth="1.75" />
            <path d="M11 11V16.2C11 17.2 10.2 18 9.2 18C8.4 18 7.8 17.5 7.5 16.9" stroke="#F7DF1E" strokeWidth="1.75" strokeLinecap="round" />
            <path d="M17.2 12.2C16.8 11.5 16.1 11 15.2 11C14.1 11 13.5 11.7 13.5 12.6C13.5 13.5 14.2 14 15.4 14.4C16.6 14.8 17.4 15.3 17.4 16.4C17.4 17.4 16.5 18 15.3 18C14.2 18 13.4 17.4 13 16.6" stroke="#F7DF1E" strokeWidth="1.75" strokeLinecap="round" />
          </svg>
        ),
      },
    ],
  },
  {
    title: 'DEVELOPMENT TOOLS',
    skills: [
      {
        name: 'Git',
        icon: (
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
            <path d="M13.4 2.6L21.4 10.6C22.2 11.4 22.2 12.6 21.4 13.4L13.4 21.4C12.6 22.2 11.4 22.2 10.6 21.4L2.6 13.4C1.8 12.6 1.8 11.4 2.6 10.6L10.6 2.6C11.4 1.8 12.6 1.8 13.4 2.6Z" stroke="#F05032" strokeWidth="1.75" />
            <path d="M9.5 6.5L15.5 12.5M12 9V15.5" stroke="#F05032" strokeWidth="1.75" strokeLinecap="round" />
            <circle cx="12" cy="9" r="1.4" fill="#F05032" />
            <circle cx="15.5" cy="12.5" r="1.4" fill="#F05032" />
            <circle cx="12" cy="15.5" r="1.4" fill="#F05032" />
          </svg>
        ),
      },
      {
        name: 'GitHub',
        icon: (
          <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
            />
          </svg>
        ),
      },
      {
        name: 'Visual Studio Code',
        icon: (
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
            <path d="M17 3L21 5V19L17 21L7 12L17 3Z" stroke="#007ACC" strokeWidth="1.75" strokeLinejoin="round" />
            <path d="M17 6.5L5.5 17L3 15.5L13 6.5" stroke="#007ACC" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M17 17.5L5.5 7L3 8.5L13 17.5" stroke="#007ACC" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
    ],
  },
]

const projects: ProjectItem[] = [
  {
    id: 'stay-care',
    index: '01',
    year: '2026',
    title: 'Stay Care',
    category: 'Desain Mobile Apps',
    description: {
      en: 'Expert system mobile app UI/UX designed in Figma to detect early symptoms of anxiety and insomnia using Forward Chaining and Certainty Factor methods, delivering clear diagnosis outcomes and initial care guidance.',
      id: 'Desain UI/UX aplikasi mobile sistem pakar di Figma untuk mengidentifikasi gejala awal anxiety dan insomnia menggunakan metode Forward Chaining dan Certainty Factor beserta rekomendasi penanganan awal.',
    },
    image: '/projects/stay-care.png',
    tags: ['Figma', 'Mobile App', 'Expert System'],
    figmaUrl:
      'https://www.figma.com/proto/fhkTcsS23zlRogK1Tw2bKZ/Stay-Care?node-id=1-5&t=n0IvagowvpqNX6Hr-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A3&show-proto-sidebar=1',
  },
  {
    id: 'attend',
    index: '02',
    year: '2026',
    title: 'Attend',
    category: 'Desain Mobile Apps',
    description: {
      en: 'Modern mobile attendance interface simplifying daily check-ins for students and lecturers through real-time face scanning verification.',
      id: 'Desain aplikasi kehadiran mobile modern yang mempermudah proses presensi dosen dan mahasiswa melalui verifikasi scanning wajah secara cepat.',
    },
    image: '/projects/attend.png',
    tags: ['UI/UX Design', 'Mobile App', 'Face Scanning'],
  },
  {
    id: 'resaji',
    index: '03',
    year: '2026',
    title: 'Re-Saji',
    category: 'Desain Mobile Apps',
    description: {
      en: 'Circular-economy mobile application connecting users with surplus food listings to reduce food waste and promote sustainable consumption.',
      id: 'Aplikasi mobile daur ulang dan penyelamatan makanan surplus agar bernilai kembali sekaligus menekan limbah pangan.',
    },
    image: '/projects/resaji.png',
    tags: ['UI/UX Design', 'Mobile App', 'Surplus Food'],
  },
  {
    id: 'panganora-mitra',
    index: '04',
    year: '2026',
    title: 'PanganOra — Web Mitra',
    category: 'Desain Web',
    description: {
      en: 'Partner web portal design for PanganOra surplus food ecosystem, enabling merchants to manage listings, monitor orders, and track impact metrics.',
      id: 'Desain portal web mitra PanganOra yang memungkinkan mitra mengelola katalog makanan surplus, memantau pesanan, dan melihat dampak keberlanjutan.',
    },
    image: '/projects/panganora-mitra.png',
    tags: ['Web Design', 'UI/UX', 'Surplus Food'],
    githubUrl: 'https://github.com/zizahawaw/web-surplus-mitra',
  },
  {
    id: 'entrepreneurs-club-web',
    index: '05',
    year: '2026',
    title: 'Entrepreneurs Club UNU Yogyakarta',
    category: 'Website',
    description: {
      en: 'Official organization web platform showcasing club profile, programs, events, news, and product catalog with a responsive user-friendly architecture.',
      id: 'Website resmi organisasi Entrepreneurs Club UNU Yogyakarta sebagai pusat informasi profil, program, kegiatan, berita, dan katalog produk.',
    },
    tags: ['React.js', 'Tailwind CSS', 'TypeScript'],
    githubUrl: 'https://github.com/zizahawaw/web-community-entrepreneurs-club',
    codeLabel: 'web-community-entrepreneurs-club',
  },
  {
    id: 'marketplace-uiux',
    index: '06',
    year: '2026',
    title: 'Marketplace UI/UX Design',
    category: 'Desain Mobile Apps',
    description: {
      en: 'Collaborative team project crafting an interactive marketplace prototype in Figma covering wireframes, user flows, and cohesive mobile interface screens.',
      id: 'Proyek kolaborasi tim merancang prototype aplikasi marketplace interaktif di Figma mencakup wireframe, user flow, dan desain antarmuka.',
    },
    tags: ['Figma', 'Wireframe', 'User Flow', 'Prototype'],
    codeLabel: 'team-project // figma-prototype',
  },
  {
    id: 'web-surplus-mitra',
    index: '07',
    year: '2026',
    title: 'Web Surplus Mitra',
    category: 'Website',
    description: {
      en: 'Partner web application built in JavaScript to coordinate surplus food inventory, merchant publishing, and distribution workflows.',
      id: 'Aplikasi web mitra berbasis JavaScript untuk mengelola inventaris, publikasi, dan alur distribusi makanan surplus secara terintegrasi.',
    },
    tags: ['JavaScript', 'Web App'],
    githubUrl: 'https://github.com/zizahawaw/web-surplus-mitra',
    codeLabel: 'web-surplus-mitra',
  },
  {
    id: 'myfound',
    index: '08',
    year: '2025',
    title: 'MyFound',
    category: 'Website',
    description: {
      en: 'Web application helping campus and community users quickly search, report, and recover lost-and-found items. Deployed live on Vercel.',
      id: 'Aplikasi web yang membantu pengguna mencari dan melaporkan barang hilang secara cepat dan terorganisir. Aktif di Vercel.',
    },
    tags: ['JavaScript', 'Vercel'],
    githubUrl: 'https://github.com/zizahawaw/myfound',
    liveUrl: 'https://myfound.vercel.app',
    codeLabel: 'myfound.vercel.app',
  },
  {
    id: 'web3-dapp-uas',
    index: '09',
    year: '2025',
    title: 'Web3 DApp',
    category: 'Website',
    description: {
      en: 'Decentralized web application (DApp) built with Web3 integration and JavaScript for exploring smart-contract driven web flows.',
      id: 'Aplikasi web terdesentralisasi (DApp) berbasis integrasi Web3 dan JavaScript untuk eksplorasi antarmuka terhubung smart contract.',
    },
    tags: ['JavaScript', 'Web3'],
    githubUrl: 'https://github.com/zizahawaw/Web3-Dapp-uas',
    codeLabel: 'Web3-Dapp-uas',
  },
]

const trackNodes = {
  en: [
    { id: 0, label: 'MOBILE UI/UX', metric: '04 APPS', x: 105, y: 205 },
    { id: 1, label: 'WEB DESIGN', metric: 'PORTAL & UI', x: 255, y: 92 },
    { id: 2, label: 'FULLSTACK WEB', metric: '04 REPOS', x: 430, y: 170 },
    { id: 3, label: 'INTERNSHIP', metric: 'READY 2026', x: 565, y: 78 },
  ],
  id: [
    { id: 0, label: 'UI/UX MOBILE', metric: '04 APLIKASI', x: 105, y: 205 },
    { id: 1, label: 'DESAIN WEB', metric: 'PORTAL & UI', x: 255, y: 92 },
    { id: 2, label: 'FULLSTACK WEB', metric: '04 REPO', x: 430, y: 170 },
    { id: 3, label: 'MAGANG', metric: 'SIAP 2026', x: 565, y: 78 },
  ],
} as const

const copy = {
  en: {
    overviewEyebrow: '01 / INTERNSHIP SHOWCASE',
    overviewTitle1: 'THE WORK',
    overviewTitle2: 'SO FAR.',
    overviewSub:
      'EVERY PROJECT IS A STEP FORWARD. BUILDING RESPONSIVE WEB APPS & USER-CENTERED INTERFACES FOR REAL NEEDS.',
    stackEyebrow: '01B / CORE TOOLS',
    stackTitle: 'TECH STACK',
    stackSubtitle: 'Technologies and tools I work with',
    spineTitle1: 'FROM CONCEPT',
    spineTitle2: 'TO PRODUCT.',
    allLabel: 'ALL',
    preview: 'PREVIEW',
    code: 'GITHUB',
    live: 'LIVE DEMO',
    moreGithub: 'EXPLORE ALL REPOS ON GITHUB',
  },
  id: {
    overviewEyebrow: '01 / PORTOFOLIO MAGANG',
    overviewTitle1: 'KARYA',
    overviewTitle2: 'TERPILIH.',
    overviewSub:
      'SETIAP PROYEK ADALAH LANGKAH MAJU. MEMBANGUN WEB RESPONSIF DAN ANTARMUKA MOBILE UNTUK KEBUTUHAN NYATA.',
    stackEyebrow: '01B / TEKNOLOGI & TOOLS',
    stackTitle: 'TECH STACK',
    stackSubtitle: 'Teknologi dan tools yang saya gunakan',
    spineTitle1: 'DARI KONSEP',
    spineTitle2: 'KE PRODUK.',
    allLabel: 'SEMUA',
    preview: 'LIHAT DESAIN',
    code: 'GITHUB',
    live: 'DEMO LIVE',
    moreGithub: 'LIHAT SEMUA REPO DI GITHUB',
  },
} as const

const categories: { label: ProjectCategory; icon: React.ReactNode }[] = [
  { label: 'All', icon: null },
  { label: 'Desain Mobile Apps', icon: <Smartphone className="w-3.5 h-3.5" /> },
  { label: 'Desain Web', icon: <Layout className="w-3.5 h-3.5" /> },
  { label: 'Website', icon: <Globe className="w-3.5 h-3.5" /> },
]

export default function ProjectsSection() {
  const { lang } = useLanguage()
  const t = copy[lang]
  const nodes = trackNodes[lang]

  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All')
  const [activeTrackNode, setActiveTrackNode] = useState(3)
  const [activeIndex, setActiveIndex] = useState(0)
  const [spineProgress, setSpineProgress] = useState(0)
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null)

  const timelineRef = useRef<HTMLDivElement>(null)
  const rowRefs = useRef<(HTMLDivElement | null)[]>([])

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory)

  useEffect(() => {
    setActiveIndex(0)
    rowRefs.current = rowRefs.current.slice(0, filteredProjects.length)
  }, [activeCategory, filteredProjects.length])

  useEffect(() => {
    let rafId = 0
    const updateScrollFocus = () => {
      rafId = 0
      const vh = window.innerHeight
      const center = vh * 0.5

      // Progress line down the vertical center spine
      const wrap = timelineRef.current
      if (wrap) {
        const rect = wrap.getBoundingClientRect()
        const raw = (center - rect.top) / Math.max(1, rect.height)
        setSpineProgress(Math.max(0, Math.min(1, raw)))
      }

      // Focus the single project closest to viewport vertical center
      let closestIdx = 0
      let closestDist = Infinity
      rowRefs.current.forEach((el, idx) => {
        if (!el) return
        const r = el.getBoundingClientRect()
        const itemCenter = r.top + r.height / 2
        const dist = Math.abs(itemCenter - center)
        if (dist < closestDist) {
          closestDist = dist
          closestIdx = idx
        }
      })
      setActiveIndex(closestIdx)
    }

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScrollFocus)
    }

    updateScrollFocus()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [filteredProjects.length])

  return (
    <section
      id="projects"
      className="relative w-full bg-[#050709] text-white overflow-hidden"
    >
      {/* Subtle Matrix & Grid Atmosphere */}
      <div className="absolute inset-0 bg-dot-matrix opacity-35 pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      {/* PART A: Dark Circuit Overview (t=5.0s - 6.2s) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 lg:pt-28 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-display text-6xl sm:text-7xl xl:text-[5.5rem] font-black uppercase leading-[0.86] text-[#2ef2e0]">
              <span className="block">{t.overviewTitle1}</span>
              <span className="block">{t.overviewTitle2}</span>
            </h2>
            <div className="w-10 h-0.5 bg-[#2ef2e0]/60" />
            <p className="text-xs font-mono tracking-[0.12em] text-slate-300 leading-relaxed max-w-sm uppercase">
              {t.overviewSub}
            </p>

            {/* Active node readout */}
            <div className="inline-flex items-center gap-4 px-4 py-2.5 rounded border border-[#2ef2e0]/30 bg-[#2ef2e0]/[0.06]">
              <span className="w-2 h-2 rounded-full bg-[#2ef2e0] animate-pulse" />
              <div className="font-mono text-[11px] uppercase tracking-[0.16em]">
                <span className="text-white font-bold">{nodes[activeTrackNode].label}</span>
                <span className="text-[#2ef2e0] ml-3">{nodes[activeTrackNode].metric}</span>
              </div>
            </div>
          </div>

          {/* Glowing Animated SVG Track */}
          <div className="lg:col-span-7">
            <svg viewBox="0 0 640 260" className="w-full h-auto overflow-visible">
              <defs>
                <filter id="neon-track-glow" x="-25%" y="-25%" width="150%" height="150%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              {/* Faint dotted base loop echoing circuit outline */}
              <path
                d="M 40 218 L 105 205 C 155 192, 165 92, 255 92 C 330 92, 340 198, 430 170 C 495 150, 505 78, 565 78 L 608 78"
                fill="none"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {/* Secondary ghost contour */}
              <path
                d="M 60 236 C 145 230, 175 130, 275 128 C 365 126, 390 220, 480 185 C 535 162, 550 112, 600 112"
                fill="none"
                stroke="rgba(46,242,224,0.14)"
                strokeWidth="1.25"
                strokeDasharray="4 6"
              />
              {/* Active neon cyan glowing track */}
              <path
                d="M 40 218 L 105 205 C 155 192, 165 92, 255 92 C 330 92, 340 198, 430 170 C 495 150, 505 78, 565 78 L 608 78"
                fill="none"
                stroke="#2ef2e0"
                strokeWidth="3"
                strokeLinecap="round"
                filter="url(#neon-track-glow)"
                className="animate-draw-circuit animate-trace-pulse"
              />
              {nodes.map((node) => {
                const isSelected = activeTrackNode === node.id
                return (
                  <g
                    key={node.label}
                    onMouseEnter={() => setActiveTrackNode(node.id)}
                    onClick={() => setActiveTrackNode(node.id)}
                    className="cursor-pointer"
                  >
                    {isSelected && (
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r="18"
                        fill="rgba(46,242,224,0.16)"
                        className="animate-pulse"
                      />
                    )}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isSelected ? 7.5 : 5.5}
                      fill={isSelected ? '#2ef2e0' : '#050709'}
                      stroke="#2ef2e0"
                      strokeWidth="2.5"
                    />
                    <text
                      x={node.x}
                      y={node.y - 16}
                      textAnchor="middle"
                      className="fill-white text-[10px] font-mono font-bold tracking-wider"
                    >
                      {node.label}
                    </text>
                    <text
                      x={node.x}
                      y={node.y + 24}
                      textAnchor="middle"
                      className="fill-[#2ef2e0] text-[9px] font-mono"
                    >
                      {node.metric}
                    </text>
                  </g>
                )
              })}
            </svg>
          </div>
        </div>
      </div>

      {/* PART B: Official-Logo Tech Stack Strip (restored SVG icons) */}
      <div
        id="tech-stack"
        className="relative z-10 border-y border-white/10 bg-white/[0.015]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h3 className="font-display text-4xl sm:text-5xl font-black uppercase leading-none text-white">
                {t.stackTitle}
              </h3>
            </div>
            <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">
              {t.stackSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {skillCategories.map((category) => (
              <div
                key={category.title}
                className="p-5 border border-white/10 bg-[#050709]/80 hover:border-[#2ef2e0]/40 transition-colors duration-300"
              >
                <h4 className="text-[10px] font-mono font-bold tracking-[0.2em] text-[#2ef2e0] uppercase mb-4">
                  {category.title}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded bg-white/[0.04] border border-white/10 hover:border-[#2ef2e0]/50 transition-colors duration-200"
                    >
                      <span className="flex-shrink-0 flex items-center justify-center">
                        {skill.icon}
                      </span>
                      <span className="text-xs font-medium text-slate-200">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PART C: One-by-One Vertical Center-Line Project Showcase (t=6.5s - 10.5s) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        {/* Right-aligned headline echoing "FROM KARTS TO F1." */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 lg:mb-20">
          {/* Minimal category filter */}
          <div className="inline-flex flex-wrap gap-1.5 p-1 rounded border border-white/15 bg-white/[0.03] order-2 md:order-1">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.label
              return (
                <button
                  key={cat.label}
                  type="button"
                  onClick={() => setActiveCategory(cat.label)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-[10px] sm:text-[11px] font-mono font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#2ef2e0] text-[#050709]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {cat.icon}
                  {cat.label === 'All' ? t.allLabel : cat.label}
                </button>
              )
            })}
          </div>

          <div className="md:text-right order-1 md:order-2">
            <h3 className="font-display text-5xl sm:text-6xl font-black uppercase leading-[0.86] text-[#2ef2e0]">
              <span className="block">{t.spineTitle1}</span>
              <span className="block">{t.spineTitle2}</span>
            </h3>
          </div>
        </div>

        {/* Continuous Vertical Center Spine + Sequential Single-Project Rows */}
        <div ref={timelineRef} className="relative">
          {/* Base vertical center spine (desktop) */}
          <div
            className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-white/15 pointer-events-none"
            aria-hidden="true"
          />
          {/* Scroll-driven glowing cyan progress fill inside spine */}
          <div
            className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-[2px] bg-[#2ef2e0] shadow-[0_0_14px_rgba(46,242,224,0.8)] pointer-events-none transition-[height] duration-100 ease-out"
            style={{ height: `${spineProgress * 100}%` }}
            aria-hidden="true"
          />

          <div className="space-y-24 lg:space-y-32">
            {filteredProjects.map((project, idx) => {
              const isActive = activeIndex === idx
              return (
                <div
                  key={project.id}
                  ref={(el) => {
                    rowRefs.current[idx] = el
                  }}
                  className={`relative transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive
                      ? 'opacity-100 scale-100'
                      : 'md:opacity-40 md:scale-[0.93]'
                  }`}
                >
                  {/* Glowing Cyan Index Marker sitting right on the Center Spine */}
                  <div className="flex md:justify-center items-center gap-3 mb-5 relative z-20">
                    <span
                      className={`font-display text-2xl sm:text-3xl font-black tracking-tight px-3 py-0.5 bg-[#050709] border transition-colors duration-500 ${
                        isActive
                          ? 'text-[#2ef2e0] border-[#2ef2e0]/60 shadow-[0_0_20px_rgba(46,242,224,0.3)]'
                          : 'text-slate-500 border-white/15'
                      }`}
                    >
                      {project.index}
                    </span>
                    <span className="text-[10px] font-mono tracking-[0.2em] text-slate-400 uppercase bg-[#050709] px-1.5 md:hidden">
                      {project.year}
                    </span>
                  </div>

                  {/* Single-Project Center Composition matching t=7.0s / t=8.6s / t=10.0s */}
                  <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-center">
                    {/* Left peripheral index / year cue (desktop xl depth) */}
                    <div className="hidden md:flex md:col-span-2 lg:col-span-3 flex-col items-end text-right pr-2 select-none">
                      <span
                        className={`font-display text-5xl xl:text-6xl font-black leading-none transition-colors duration-500 ${
                          isActive ? 'text-white/15' : 'text-white/[0.05]'
                        }`}
                      >
                        {project.year}
                      </span>
                      <span className="text-[10px] font-mono tracking-[0.2em] text-slate-500 uppercase mt-2">
                        {project.category}
                      </span>
                    </div>

                    {/* Center Large Showcase Frame (straddles vertical spine) */}
                    <div className="md:col-span-6 lg:col-span-5">
                      {project.image ? (
                        <button
                          type="button"
                          onClick={() => setPreviewProject(project)}
                          className={`group relative block w-full aspect-[4/3] sm:aspect-[16/11] bg-[#0a0f18] border overflow-hidden p-4 sm:p-6 cursor-pointer transition-all duration-500 ${
                            isActive
                              ? 'border-[#2ef2e0]/65 shadow-[0_24px_60px_rgba(0,0,0,0.7),0_0_32px_rgba(46,242,224,0.12)]'
                              : 'border-white/15'
                          }`}
                        >
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(46,242,224,0.12)_0%,transparent_65%)] pointer-events-none" />
                          <img
                            src={project.image}
                            alt={project.title}
                            className="relative z-10 w-full h-full object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 z-20 bg-black/0 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                            <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#050709]/90 border border-[#2ef2e0] text-[#2ef2e0] text-[10px] font-mono font-bold tracking-[0.18em] uppercase">
                              <Eye className="w-3.5 h-3.5" />
                              {t.preview}
                            </span>
                          </div>
                        </button>
                      ) : (
                        <div
                          className={`relative w-full aspect-[16/10] bg-[#0a0f18] border overflow-hidden flex flex-col justify-between p-6 transition-all duration-500 ${
                            isActive
                              ? 'border-[#2ef2e0]/65 shadow-[0_24px_60px_rgba(0,0,0,0.7),0_0_28px_rgba(46,242,224,0.1)]'
                              : 'border-white/15'
                          }`}
                        >
                          {/* Minimalist browser chrome */}
                          <div className="flex items-center justify-between border-b border-white/10 pb-3">
                            <div className="flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                              <span className="w-2.5 h-2.5 rounded-full bg-[#2ef2e0]/70" />
                            </div>
                            <span className="text-[10px] font-mono text-slate-400 truncate max-w-[70%]">
                              {project.codeLabel ?? project.id}
                            </span>
                          </div>

                          <div className="my-auto py-4 space-y-2">
                            <span className="text-[10px] font-mono tracking-[0.2em] text-[#2ef2e0] uppercase">
                              {project.category}
                            </span>
                            <p className="font-display text-3xl sm:text-4xl font-black uppercase leading-none text-white">
                              {project.title}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="h-1 flex-1 bg-white/10 overflow-hidden">
                              <span
                                className={`block h-full bg-[#2ef2e0] transition-all duration-700 ${
                                  isActive ? 'w-3/4' : 'w-1/4'
                                }`}
                              />
                            </span>
                            <span className="text-[10px] font-mono text-[#2ef2e0]">
                              {project.year}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Right Editorial Caption (mirroring t=7.0s / t=8.6s / t=10.0s) */}
                    <div className="md:col-span-4 lg:col-span-4 space-y-4 md:pl-2">
                      <div>
                        <p className="text-[10px] font-mono tracking-[0.22em] text-[#2ef2e0] uppercase">
                          {project.index} // {project.category}
                        </p>
                        <h4 className="font-display text-3xl sm:text-4xl font-black uppercase leading-[0.95] text-white mt-1.5">
                          {project.title}
                        </h4>
                      </div>

                      <p className="text-xs sm:text-sm font-mono text-slate-300 leading-relaxed">
                        {project.description[lang]}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 border border-white/15 bg-white/[0.03] text-[10px] font-mono text-slate-300 uppercase tracking-wider"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        {project.image && (
                          <button
                            type="button"
                            onClick={() => setPreviewProject(project)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#2ef2e0] text-[#2ef2e0] hover:bg-[#2ef2e0] hover:text-[#050709] text-[10px] font-mono font-bold tracking-[0.16em] uppercase transition-colors cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            {t.preview}
                          </button>
                        )}
                        {project.figmaUrl && (
                          <a
                            href={project.figmaUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#2ef2e0] text-[#050709] hover:bg-white text-[10px] font-mono font-bold tracking-[0.16em] uppercase transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            FIGMA
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-white/25 text-white hover:border-[#2ef2e0] hover:text-[#2ef2e0] text-[10px] font-mono font-bold tracking-[0.16em] uppercase transition-colors"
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
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#2ef2e0] text-[#050709] hover:bg-white text-[10px] font-mono font-bold tracking-[0.16em] uppercase transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            {t.live}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Bottom GitHub Link */}
        <div className="text-center pt-20">
          <a
            href="https://github.com/zizahawaw"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 border border-white/25 hover:border-[#2ef2e0] text-xs font-mono font-bold tracking-[0.18em] uppercase text-white hover:text-[#2ef2e0] transition-colors"
          >
            <Github className="w-4 h-4" />
            {t.moreGithub}
          </a>
        </div>
      </div>

      {/* Full-Screen Preview Modal */}
      {previewProject && previewProject.image && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setPreviewProject(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#0a0f18] border border-[#2ef2e0]/60 p-5 sm:p-7 shadow-[0_0_50px_rgba(46,242,224,0.18)] animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewProject(null)}
              aria-label="Close preview"
              className="absolute top-4 right-4 p-2 border border-white/20 text-slate-300 hover:border-[#2ef2e0] hover:text-[#2ef2e0] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="pr-12 mb-4">
              <p className="text-[10px] font-mono tracking-[0.2em] text-[#2ef2e0] uppercase">
                {previewProject.index} // {previewProject.category}
              </p>
              <h4 className="font-display text-3xl sm:text-4xl font-black uppercase text-white mt-0.5">
                {previewProject.title}
              </h4>
              <p className="text-xs sm:text-sm font-mono text-slate-300 mt-1.5">
                {previewProject.description[lang]}
              </p>
            </div>

            <div className="relative w-full max-h-[65vh] bg-[#050709] border border-white/10 overflow-hidden flex items-center justify-center p-4">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(46,242,224,0.12)_0%,transparent_65%)] pointer-events-none" />
              <img
                src={previewProject.image}
                alt={previewProject.title}
                className="relative z-10 max-h-[58vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
