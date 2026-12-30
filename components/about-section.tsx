'use client'

import React, { useState } from 'react'
import { Award, Briefcase, GraduationCap, Users } from 'lucide-react'
import { useLanguage, type Language } from './language-provider'
import Reveal from './reveal'

const journeyData: Record<
  Language,
  {
    eyebrow: string
    headingTop: string
    headingAccent: string
    summary: string
    nodes: { year: string; title: string; role: string; detail: string; x: number; y: number }[]
    achievementsTitle: string
    achievements: { year: string; badge: string; title: string; desc: string }[]
    experienceTitle: string
    experience: {
      company: string
      location: string
      period: string
      role: string
      points: string[]
    }
    educationTitle: string
    education: {
      school: string
      period: string
      degree: string
      highlights: string[]
    }
    orgTitle: string
    orgs: { org: string; role: string; period: string; points: string[] }[]
    skillsTitle: string
    techStack: string[]
    softSkills: string[]
  }
> = {
  en: {
    eyebrow: '02 / PROFILE & JOURNEY',
    headingTop: 'THE JOURNEY',
    headingAccent: 'SO FAR:',
    summary:
      'Informatics undergraduate at Universitas Nahdlatul Ulama Yogyakarta (GPA 3.92/4.00) and Djarum Beasiswa Plus 2026 Awardee. Focused on Software Development & UI/UX Design, combining technical execution with organizational leadership and national business plan competition experience.',
    nodes: [
      {
        year: 'SEP 2024',
        title: 'UNU Yogyakarta',
        role: 'Bachelor of Informatics (GPA 3.92/4.00)',
        detail: 'Campus MC (100+ attendees), moderator, and educational speaker.',
        x: 70,
        y: 160,
      },
      {
        year: 'AUG 2025',
        title: 'Entrepreneurs Club',
        role: 'Secretary & IT Department',
        detail: 'Managed organizational administration and maintained the community website.',
        x: 200,
        y: 75,
      },
      {
        year: '2025',
        title: 'National Business Plan',
        role: 'CTO · Laskar Pelita',
        detail: '2nd Place at UNISNU Jepara & Best Paper Award at GREATS Vol. 9.',
        x: 330,
        y: 150,
      },
      {
        year: 'JAN 2026',
        title: 'PT Banua Mitra Lestari',
        role: 'Content Creator Freelance',
        detail: 'Produced 20+ social media creatives & 5+ digital campaign strategies.',
        x: 455,
        y: 70,
      },
      {
        year: '2026',
        title: 'Djarum Plus & HMIF',
        role: 'Awardee & Vice Chairperson',
        detail: 'Djarum Beasiswa Plus 2026 Awardee & Vice Chair of HMIF UNU Yogyakarta.',
        x: 555,
        y: 120,
      },
    ],
    achievementsTitle: 'HONORS & ACHIEVEMENTS',
    achievements: [
      {
        year: '2026',
        badge: 'SCHOLARSHIP',
        title: 'Djarum Beasiswa Plus 2026 Awardee',
        desc: 'Selected national scholarship recipient for academic excellence and leadership.',
      },
      {
        year: '2025',
        badge: '2ND PLACE · CTO',
        title: 'National Business Plan UNISNU Jepara',
        desc: 'Won 2nd Place nationwide with Team Laskar Pelita.',
      },
      {
        year: '2025',
        badge: 'BEST PAPER · CTO',
        title: 'National Business Plan GREATS Vol. 9',
        desc: 'Awarded Best Paper for the top business idea presentation.',
      },
    ],
    experienceTitle: 'WORK EXPERIENCE',
    experience: {
      company: 'PT BANUA MITRA LESTARI',
      location: 'Yogyakarta',
      period: 'Jan 2026 – Feb 2026',
      role: 'Content Creator Freelance',
      points: [
        'Produced 20+ creative social media assets supporting branding and promotion.',
        'Developed copywriting strategies and visual content for 5+ digital campaigns.',
        'Boosted engagement across 15+ content creation initiatives.',
      ],
    },
    educationTitle: 'EDUCATION & CAMPUS IMPACT',
    education: {
      school: 'Universitas Nahdlatul Ulama Yogyakarta',
      period: 'Sep 2024 – Present',
      degree: 'Bachelor of Informatics · Faculty of Information Technology · GPA 3.92/4.00',
      highlights: [
        'Master of Ceremony (MC) for formal & non-formal campus events with 100+ participants.',
        'Moderator for sharing sessions and educational discussions.',
        'Speaker in educational & social events on leadership, achievements, and self-development.',
      ],
    },
    orgTitle: 'ORGANIZATIONAL LEADERSHIP',
    orgs: [
      {
        org: 'Himpunan Mahasiswa Informatika (HMIF)',
        role: 'Vice Chairperson',
        period: 'Jul 2026 – Present',
        points: [
          'Assist the Chairperson in organizational coordination and internal problem-solving.',
          'Monitor divisional work programs and maintain effective cross-division communication.',
        ],
      },
      {
        org: 'Entrepreneurs Club · UNU Yogyakarta',
        role: 'Secretary',
        period: 'Aug 2025 – Present',
        points: [
          'Manage structured organizational administration, archiving, and meeting minutes.',
          'Coordinate activity schedules and inter-divisional communication.',
        ],
      },
      {
        org: 'Entrepreneurs Club · UNU Yogyakarta',
        role: 'IT Department',
        period: 'Aug 2025 – Present',
        points: [
          'Maintain and develop the community website UI and features.',
          'Manage content updates, QA, and page structure for optimal user accessibility.',
        ],
      },
    ],
    skillsTitle: 'TECH STACK & SOFT SKILLS',
    techStack: ['React.js', 'JavaScript', 'Tailwind CSS', 'HTML', 'CSS', 'Figma', 'Python', 'Git & GitHub'],
    softSkills: ['Curiosity', 'Initiative', 'Adaptability', 'Growth Mindset', 'Social & Environmental Awareness'],
  },
  id: {
    eyebrow: '02 / PROFIL & PERJALANAN',
    headingTop: 'PERJALANAN',
    headingAccent: 'SEJAUH INI:',
    summary:
      'Mahasiswa S1 Informatika Universitas Nahdlatul Ulama Yogyakarta dengan IPK 3,92/4,00 dan penerima Djarum Beasiswa Plus 2026. Berfokus pada Software Development dan UI/UX Design, aktif sebagai Sekretaris Entrepreneurs Club, Wakil Ketua HMIF, serta berprestasi di kompetisi business plan nasional.',
    nodes: [
      {
        year: 'SEP 2024',
        title: 'UNU Yogyakarta',
        role: 'S1 Informatika (IPK 3,92/4,00)',
        detail: 'MC acara kampus (>100 peserta), moderator, dan pembicara edukatif.',
        x: 70,
        y: 160,
      },
      {
        year: 'AUG 2025',
        title: 'Entrepreneurs Club',
        role: 'Sekretaris & Departemen IT',
        detail: 'Mengelola administrasi organisasi serta mengembangkan website komunitas.',
        x: 200,
        y: 75,
      },
      {
        year: '2025',
        title: 'Business Plan Nasional',
        role: 'CTO · Tim Laskar Pelita',
        detail: 'Juara 2 UNISNU Jepara & Best Paper Award di GREATS Vol. 9.',
        x: 330,
        y: 150,
      },
      {
        year: 'JAN 2026',
        title: 'PT Banua Mitra Lestari',
        role: 'Content Creator Freelance',
        detail: 'Menghasilkan 20+ konten kreatif & strategi untuk 5+ kampanye digital.',
        x: 455,
        y: 70,
      },
      {
        year: '2026',
        title: 'Djarum Plus & HMIF',
        role: 'Awardee & Wakil Ketua',
        detail: 'Penerima Djarum Beasiswa Plus 2026 & Wakil Ketua HMIF UNU Yogyakarta.',
        x: 555,
        y: 120,
      },
    ],
    achievementsTitle: 'PRESTASI & PENGHARGAAN',
    achievements: [
      {
        year: '2026',
        badge: 'BEASISWA',
        title: 'Djarum Beasiswa Plus 2026 | Awardee',
        desc: 'Penerima beasiswa prestasi nasional dan pengembangan kepemimpinan.',
      },
      {
        year: '2025',
        badge: 'JUARA 2 · CTO',
        title: 'Kompetisi Business Plan Nasional UNISNU Jepara',
        desc: 'Meraih Juara 2 tingkat nasional bersama tim Laskar Pelita.',
      },
      {
        year: '2025',
        badge: 'BEST PAPER · CTO',
        title: 'Kompetisi Business Plan Nasional GREATS Vol. 9',
        desc: 'Penghargaan Best Paper atas presentasi ide bisnis terbaik.',
      },
    ],
    experienceTitle: 'PENGALAMAN KERJA',
    experience: {
      company: 'PT BANUA MITRA LESTARI',
      location: 'Yogyakarta',
      period: 'Jan 2026 – Feb 2026',
      role: 'Content Creator Freelance',
      points: [
        'Menghasilkan 20+ konten kreatif untuk media sosial guna mendukung branding dan promosi.',
        'Mengembangkan strategi copywriting dan konten visual untuk 5+ kampanye digital.',
        'Berkontribusi meningkatkan engagement melalui 15+ inisiatif pembuatan konten.',
      ],
    },
    educationTitle: 'PENDIDIKAN & KONTRIBUSI KAMPUS',
    education: {
      school: 'Universitas Nahdlatul Ulama Yogyakarta',
      period: 'Sep 2024 – Sekarang',
      degree: 'S1 Informatika · Fakultas Teknologi Informasi · IPK 3,92/4,00',
      highlights: [
        'Dipercaya menjadi Master of Ceremony (MC) acara formal & nonformal (>100 peserta).',
        'Moderator dalam berbagai kegiatan sharing session dan diskusi edukatif.',
        'Pembicara dalam kegiatan edukasi dan sosial mengenai organisasi, prestasi, dan pengembangan diri.',
      ],
    },
    orgTitle: 'PENGALAMAN ORGANISASI',
    orgs: [
      {
        org: 'Himpunan Mahasiswa Informatika (HMIF)',
        role: 'Wakil Ketua',
        period: 'Jul 2026 – Sekarang',
        points: [
          'Mendampingi Ketua dalam koordinasi kepengurusan dan penyelesaian kendala internal.',
          'Memantau program kerja divisi dan memastikan komunikasi antar divisi berjalan efektif.',
        ],
      },
      {
        org: 'Entrepreneurs Club · UNU Yogyakarta',
        role: 'Sekretaris',
        period: 'Aug 2025 – Sekarang',
        points: [
          'Mengelola administrasi, pengarsipan dokumen organisasi, dan notulensi rapat.',
          'Mengoordinasikan jadwal kegiatan serta komunikasi antar divisi.',
        ],
      },
      {
        org: 'Entrepreneurs Club · UNU Yogyakarta',
        role: 'Departemen IT',
        period: 'Aug 2025 – Sekarang',
        points: [
          'Mengelola, memelihara, dan mengembangkan tampilan serta fitur website komunitas.',
          'Melakukan QA dan pengelolaan struktur halaman agar informasi mudah diakses.',
        ],
      },
    ],
    skillsTitle: 'TECH STACK & SOFT SKILLS',
    techStack: ['React.js', 'JavaScript', 'Tailwind CSS', 'HTML', 'CSS', 'Figma', 'Python', 'Git & GitHub'],
    softSkills: ['Curiosity', 'Initiative', 'Adaptability', 'Growth Mindset', 'Social & Environmental Awareness'],
  },
}

export default function AboutSection() {
  const { lang } = useLanguage()
  const [activeNode, setActiveNode] = useState(4)
  const t = journeyData[lang]

  return (
    <section id="about" className="relative w-full bg-[#080a0f] text-slate-100 py-20 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Scene 2: THE JOURNEY SO FAR + Animated SVG Circuit (Video Frame 00:04) */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-[11px] font-mono font-semibold tracking-[0.22em] text-cyan-400 uppercase">
                {t.eyebrow}
              </p>
              <h2 className="text-4xl sm:text-5xl font-black tracking-tight uppercase leading-[0.94]">
                <span className="block text-white">{t.headingTop}</span>
                <span className="block text-cyan-400">{t.headingAccent}</span>
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed">{t.summary}</p>

              {/* Active Milestone Readout */}
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
                <span className="text-[11px] font-mono text-cyan-400">{t.nodes[activeNode].year}</span>
                <p className="text-base font-bold text-white">{t.nodes[activeNode].title}</p>
                <p className="text-xs font-medium text-cyan-300/90">{t.nodes[activeNode].role}</p>
                <p className="text-xs text-slate-400 pt-1">{t.nodes[activeNode].detail}</p>
              </div>
            </div>

            {/* Glowing Interactive SVG Circuit */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white/[0.02] border border-white/10 p-4 sm:p-6">
                <svg viewBox="0 0 620 210" className="w-full h-auto overflow-visible">
                  <defs>
                    <filter id="route-glow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="4" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                  </defs>
                  <path
                    d="M 40 165 C 120 165, 130 75, 200 75 C 270 75, 265 150, 330 150 C 395 150, 395 70, 455 70 C 510 70, 515 120, 580 120"
                    fill="none"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 40 165 C 120 165, 130 75, 200 75 C 270 75, 265 150, 330 150 C 395 150, 395 70, 455 70 C 510 70, 515 120, 580 120"
                    fill="none"
                    stroke="#22d3ee"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    filter="url(#route-glow)"
                    className="animate-draw-path"
                  />
                  {t.nodes.map((node, idx) => {
                    const active = activeNode === idx
                    return (
                      <g
                        key={node.title}
                        onMouseEnter={() => setActiveNode(idx)}
                        onClick={() => setActiveNode(idx)}
                        className="cursor-pointer"
                      >
                        {active && (
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r="16"
                            fill="rgba(34,211,238,0.18)"
                            className="animate-pulse"
                          />
                        )}
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={active ? 7 : 5}
                          fill={active ? '#22d3ee' : '#080a0f'}
                          stroke="#22d3ee"
                          strokeWidth="2.5"
                        />
                        <text
                          x={node.x}
                          y={node.y - 14}
                          textAnchor="middle"
                          className="fill-slate-300 text-[9px] font-mono font-semibold"
                        >
                          {node.year}
                        </text>
                      </g>
                    )
                  })}
                </svg>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Credentials Grid: Achievements, Work, Education, Organizations, Skills */}
        <div id="credentials" className="space-y-14 pt-6 border-t border-white/10">
          {/* Achievements */}
          <Reveal>
            <div className="space-y-5">
              <div className="flex items-center gap-2.5 text-xs font-mono font-semibold tracking-[0.2em] text-cyan-400 uppercase">
                <Award className="w-4 h-4" />
                {t.achievementsTitle}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {t.achievements.map((item) => (
                  <div
                    key={item.title}
                    className="p-5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/50 transition-colors space-y-2"
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono uppercase">
                      <span className="text-cyan-400 font-semibold">{item.badge}</span>
                      <span className="text-slate-500">{item.year}</span>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Work Experience & Education */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Reveal delay={60}>
              <div className="h-full p-6 rounded-xl bg-white/[0.03] border border-white/10 space-y-4">
                <div className="flex items-center gap-2.5 text-xs font-mono font-semibold tracking-[0.2em] text-cyan-400 uppercase">
                  <Briefcase className="w-4 h-4" />
                  {t.experienceTitle}
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono text-slate-400">{t.experience.period}</span>
                    <span className="text-xs text-slate-500">{t.experience.location}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{t.experience.role}</h3>
                  <p className="text-xs font-semibold text-cyan-400">{t.experience.company}</p>
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc list-inside leading-relaxed">
                  {t.experience.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="h-full p-6 rounded-xl bg-white/[0.03] border border-white/10 space-y-4">
                <div className="flex items-center gap-2.5 text-xs font-mono font-semibold tracking-[0.2em] text-cyan-400 uppercase">
                  <GraduationCap className="w-4 h-4" />
                  {t.educationTitle}
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-mono text-slate-400">{t.education.period}</span>
                  <h3 className="text-lg font-bold text-white">{t.education.school}</h3>
                  <p className="text-xs font-semibold text-cyan-400">{t.education.degree}</p>
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc list-inside leading-relaxed">
                  {t.education.highlights.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Organizational Leadership */}
          <Reveal>
            <div className="space-y-5">
              <div className="flex items-center gap-2.5 text-xs font-mono font-semibold tracking-[0.2em] text-cyan-400 uppercase">
                <Users className="w-4 h-4" />
                {t.orgTitle}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {t.orgs.map((org) => (
                  <div
                    key={org.org + org.role}
                    className="p-5 rounded-xl bg-white/[0.03] border border-white/10 space-y-2.5"
                  >
                    <span className="text-[10px] font-mono text-slate-400 uppercase">{org.period}</span>
                    <div>
                      <h3 className="text-base font-bold text-white">{org.role}</h3>
                      <p className="text-xs font-medium text-cyan-400">{org.org}</p>
                    </div>
                    <ul className="space-y-1 text-xs text-slate-300 list-disc list-inside leading-relaxed">
                      {org.points.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Tech Stack & Soft Skills */}
          <Reveal>
            <div className="p-6 rounded-xl bg-white/[0.02] border border-white/10 space-y-4">
              <p className="text-xs font-mono font-semibold tracking-[0.2em] text-cyan-400 uppercase">
                {t.skillsTitle}
              </p>
              <div className="flex flex-wrap gap-2">
                {t.techStack.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-lg bg-cyan-400/10 border border-cyan-400/25 text-xs font-mono text-cyan-300"
                  >
                    {item}
                  </span>
                ))}
                {t.softSkills.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
