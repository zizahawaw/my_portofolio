'use client'

import React, { useState } from 'react'
import { Award, Briefcase, GraduationCap, Users } from 'lucide-react'
import { useLanguage, type Language } from './language-provider'
import Reveal from './reveal'

const profileData: Record<
  Language,
  {
    echoLine1: string
    echoLine2: string
    eyebrow: string
    summary: string
    educationTitle: string
    education: {
      school: string
      period: string
      degree: string
      gpa: string
      highlights: string[]
    }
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
    orgTitle: string
    orgs: { org: string; role: string; period: string; points: string[] }[]
    softTitle: string
    softSkills: string[]
  }
> = {
  en: {
    echoLine1: 'ABOUT',
    echoLine2: 'ZIZA.',
    eyebrow: '03 / PROFILE & CREDENTIALS',
    summary:
      'Informatics undergraduate at Universitas Nahdlatul Ulama Yogyakarta (GPA 3.92/4.00) and Djarum Beasiswa Plus 2026 Awardee. Focused on Fullstack Development and UI/UX Design, blending technical execution with organizational leadership and national business plan experience.',
    educationTitle: 'EDUCATION',
    education: {
      school: 'Universitas Nahdlatul Ulama Yogyakarta',
      period: 'SEP 2024 – PRESENT',
      degree: 'Bachelor of Informatics · Faculty of Information Technology',
      gpa: 'GPA 3.92 / 4.00',
      highlights: [
        'Master of Ceremony (MC) for formal & non-formal campus events (100+ attendees).',
        'Moderator for sharing sessions and educational discussions.',
        'Speaker in educational & social events on leadership, achievement, and growth.',
      ],
    },
    achievementsTitle: 'ACHIEVEMENTS',
    achievements: [
      {
        year: '2026',
        badge: 'SCHOLARSHIP',
        title: 'Djarum Beasiswa Plus 2026 | Awardee',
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
      period: 'JAN 2026 – FEB 2026',
      role: 'Content Creator Freelance',
      points: [
        'Produced 20+ creative social media assets supporting branding and promotion.',
        'Developed copywriting strategies and visual content for 5+ digital campaigns.',
        'Boosted engagement across 15+ content creation initiatives.',
      ],
    },
    orgTitle: 'ORGANIZATIONAL LEADERSHIP',
    orgs: [
      {
        org: 'Himpunan Mahasiswa Informatika (HMIF)',
        role: 'Vice Chairperson',
        period: 'JUL 2026 – PRESENT',
        points: [
          'Assist the Chairperson in organizational coordination and internal problem-solving.',
          'Monitor divisional work programs and maintain effective cross-division communication.',
        ],
      },
      {
        org: 'Entrepreneurs Club · UNU Yogyakarta',
        role: 'Secretary',
        period: 'AUG 2025 – PRESENT',
        points: [
          'Manage structured organizational administration, archiving, and meeting minutes.',
          'Coordinate activity schedules and inter-divisional communication.',
        ],
      },
      {
        org: 'Entrepreneurs Club · UNU Yogyakarta',
        role: 'IT Department',
        period: 'AUG 2025 – PRESENT',
        points: [
          'Maintain and develop the community website UI and features.',
          'Manage content updates, QA, and page structure for optimal user accessibility.',
        ],
      },
    ],
    softTitle: 'SOFT SKILLS',
    softSkills: [
      'Curiosity',
      'Initiative',
      'Adaptability',
      'Growth Mindset',
      'Social & Environmental Awareness',
    ],
  },
  id: {
    echoLine1: 'TENTANG',
    echoLine2: 'ZIZA.',
    eyebrow: '03 / PROFIL & REKAM JEJAK',
    summary:
      'Mahasiswa S1 Informatika Universitas Nahdlatul Ulama Yogyakarta dengan IPK 3,92/4,00 dan penerima Djarum Beasiswa Plus 2026. Berfokus pada Fullstack Development dan UI/UX Design, memadukan kemampuan teknis dengan kepemimpinan organisasi dan pengalaman kompetisi bisnis nasional.',
    educationTitle: 'PENDIDIKAN',
    education: {
      school: 'Universitas Nahdlatul Ulama Yogyakarta',
      period: 'SEP 2024 – SEKARANG',
      degree: 'S1 Informatika · Fakultas Teknologi Informasi',
      gpa: 'IPK 3,92 / 4,00',
      highlights: [
        'Dipercaya menjadi Master of Ceremony (MC) acara formal & nonformal (>100 peserta).',
        'Moderator dalam kegiatan sharing session dan diskusi edukatif.',
        'Pembicara kegiatan edukasi dan sosial seputar organisasi, prestasi, dan pengembangan diri.',
      ],
    },
    achievementsTitle: 'PRESTASI',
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
      period: 'JAN 2026 – FEB 2026',
      role: 'Content Creator Freelance',
      points: [
        'Menghasilkan 20+ konten kreatif untuk media sosial guna mendukung branding dan promosi.',
        'Mengembangkan strategi copywriting dan konten visual untuk 5+ kampanye digital.',
        'Berkontribusi meningkatkan engagement melalui 15+ inisiatif pembuatan konten.',
      ],
    },
    orgTitle: 'PENGALAMAN ORGANISASI',
    orgs: [
      {
        org: 'Himpunan Mahasiswa Informatika (HMIF)',
        role: 'Wakil Ketua',
        period: 'JUL 2026 – SEKARANG',
        points: [
          'Mendampingi Ketua dalam koordinasi kepengurusan dan penyelesaian kendala internal.',
          'Memantau program kerja divisi dan memastikan komunikasi antar divisi berjalan efektif.',
        ],
      },
      {
        org: 'Entrepreneurs Club · UNU Yogyakarta',
        role: 'Sekretaris',
        period: 'AGU 2025 – SEKARANG',
        points: [
          'Mengelola administrasi, pengarsipan dokumen organisasi, dan notulensi rapat.',
          'Mengoordinasikan jadwal kegiatan serta komunikasi antar divisi.',
        ],
      },
      {
        org: 'Entrepreneurs Club · UNU Yogyakarta',
        role: 'Departemen IT',
        period: 'AGU 2025 – SEKARANG',
        points: [
          'Mengelola, memelihara, dan mengembangkan tampilan serta fitur website komunitas.',
          'Melakukan QA dan pengelolaan struktur halaman agar informasi mudah diakses.',
        ],
      },
    ],
    softTitle: 'SOFT SKILLS',
    softSkills: [
      'Curiosity',
      'Initiative',
      'Adaptability',
      'Growth Mindset',
      'Social & Environmental Awareness',
    ],
  },
}

export default function AboutSection() {
  const { lang } = useLanguage()
  const t = profileData[lang]
  const [parallax, setParallax] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setParallax({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 14,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 14,
    })
  }

  return (
    <section
      id="about"
      onMouseMove={handleMouseMove}
      className="relative w-full bg-[#f3f4f4] text-[#090d16] py-20 lg:py-28 overflow-hidden border-t border-black/10"
    >
      {/* Subtle Light Grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(9,13,22,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(9,13,22,0.04) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Top Feature Row matching t=11.0s "FROM THE PADDOCK" vertical echo headline + cutout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end border-b border-black/10 pb-0">
          <Reveal variant="left" className="lg:col-span-5 pb-10 lg:pb-16 space-y-6">
            {/* Stacked Vertical Echo Display Heading */}
            <div className="relative select-none" aria-label={`${t.echoLine1} ${t.echoLine2}`}>
              <div className="font-display text-6xl sm:text-7xl xl:text-[5.5rem] font-black uppercase leading-[0.84] tracking-tight text-[#090d16]/10 absolute top-0 left-0 translate-y-10 pointer-events-none">
                <span className="block">{t.echoLine1}</span>
                <span className="block">{t.echoLine2}</span>
              </div>
              <div className="font-display text-6xl sm:text-7xl xl:text-[5.5rem] font-black uppercase leading-[0.84] tracking-tight text-[#090d16]/25 absolute top-0 left-0 translate-y-5 pointer-events-none">
                <span className="block">{t.echoLine1}</span>
                <span className="block">{t.echoLine2}</span>
              </div>
              <h2 className="relative font-display text-6xl sm:text-7xl xl:text-[5.5rem] font-black uppercase leading-[0.84] tracking-tight text-[#090d16]">
                <span className="block">{t.echoLine1}</span>
                <span className="block text-[#0891b2]">{t.echoLine2}</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed pt-8 max-w-md">
              {t.summary}
            </p>
          </Reveal>

          {/* Center Cutout Portrait */}
          <div className="lg:col-span-4 flex justify-center items-end">
            <div
              className="relative w-64 h-80 sm:w-72 sm:h-[23rem] lg:w-full lg:h-[27rem]"
              style={{
                transform: `translate3d(${parallax.x * 0.4}px, ${parallax.y * 0.3}px, 0)`,
                transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <img
                src="/ziza-cutout-1.png"
                alt="Nur Ngazizah Al Ma'muri"
                className="w-full h-full object-contain object-bottom drop-shadow-[0_14px_30px_rgba(9,13,22,0.14)]"
              />
            </div>
          </div>

          {/* Right Quick Credentials */}
          <Reveal variant="right" delay={120} className="lg:col-span-3 pb-10 lg:pb-16 space-y-5">
            <div className="p-5 rounded-xl bg-white/80 border border-black/10 space-y-2">
              <div className="flex items-center gap-2 text-[10px] font-mono font-bold tracking-[0.2em] text-[#0891b2] uppercase">
                <GraduationCap className="w-3.5 h-3.5" />
                {t.educationTitle}
              </div>
              <p className="text-sm font-bold text-[#090d16] leading-snug">{t.education.school}</p>
              <p className="text-[11px] font-mono text-slate-500">{t.education.period}</p>
              <p className="text-xs font-semibold text-[#0891b2]">{t.education.gpa}</p>
            </div>

            <div className="space-y-2">
              <p className="text-[10px] font-mono font-bold tracking-[0.2em] text-slate-500 uppercase">
                {t.softTitle}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {t.softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded bg-white border border-black/10 text-[11px] font-medium text-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Concise Internship Credentials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Achievements */}
          <Reveal className="lg:col-span-4">
            <div className="h-full p-6 rounded-2xl bg-white border border-black/10 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-[0.2em] text-[#0891b2] uppercase">
                <Award className="w-4 h-4" />
                {t.achievementsTitle}
              </div>
              <div className="space-y-4 divide-y divide-black/10">
                {t.achievements.map((item) => (
                  <div key={item.title} className="pt-4 first:pt-0 space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span className="font-bold text-[#0891b2]">{item.badge}</span>
                      <span className="text-slate-500">{item.year}</span>
                    </div>
                    <h3 className="text-sm font-bold text-[#090d16] leading-snug">{item.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Work Experience + Campus Impact */}
          <Reveal delay={80} className="lg:col-span-4">
            <div className="h-full flex flex-col gap-6">
              <div className="p-6 rounded-2xl bg-white border border-black/10 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-[0.2em] text-[#0891b2] uppercase">
                  <Briefcase className="w-4 h-4" />
                  {t.experienceTitle}
                </div>
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                    <span>{t.experience.period}</span>
                    <span>{t.experience.location}</span>
                  </div>
                  <h3 className="text-base font-bold text-[#090d16] mt-1">{t.experience.role}</h3>
                  <p className="text-xs font-semibold text-[#0891b2]">{t.experience.company}</p>
                </div>
                <ul className="space-y-1 text-xs text-slate-600 list-disc list-inside leading-relaxed">
                  {t.experience.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-black/10 space-y-3 flex-1">
                <p className="text-xs font-mono font-bold tracking-[0.2em] text-[#0891b2] uppercase">
                  {t.education.degree}
                </p>
                <ul className="space-y-1.5 text-xs text-slate-600 list-disc list-inside leading-relaxed">
                  {t.education.highlights.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Organizations */}
          <Reveal delay={160} className="lg:col-span-4">
            <div className="h-full p-6 rounded-2xl bg-white border border-black/10 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-[0.2em] text-[#0891b2] uppercase">
                <Users className="w-4 h-4" />
                {t.orgTitle}
              </div>
              <div className="space-y-4 divide-y divide-black/10">
                {t.orgs.map((org) => (
                  <div key={org.org + org.role} className="pt-4 first:pt-0 space-y-1.5">
                    <span className="text-[10px] font-mono text-slate-500 uppercase">
                      {org.period}
                    </span>
                    <h3 className="text-sm font-bold text-[#090d16]">{org.role}</h3>
                    <p className="text-xs font-semibold text-[#0891b2]">{org.org}</p>
                    <ul className="space-y-1 text-xs text-slate-600 list-disc list-inside leading-relaxed">
                      {org.points.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
