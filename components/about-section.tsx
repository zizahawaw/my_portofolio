import React from 'react'

interface SkillItem {
  name: string
  icon: React.ReactNode
}

interface SkillCategory {
  title: string
  skills: SkillItem[]
}

const skillCategories: SkillCategory[] = [
  {
    title: 'FRONTEND DEVELOPMENT',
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
          <svg className="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <line x1="3" y1="9" x2="21" y2="9" />
            <line x1="9" y1="9" x2="9" y2="20" />
          </svg>
        ),
      },
      {
        name: 'User Flow',
        icon: (
          <svg className="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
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
          <svg className="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" strokeLinejoin="round" />
            <path d="M2 12L12 17L22 12" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M2 17L12 22L22 17" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
      {
        name: 'UI Design',
        icon: (
          <svg className="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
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
          <svg className="w-5 h-5 text-foreground" viewBox="0 0 24 24" fill="currentColor">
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

const organizationalExperiences = [
  {
    position: 'VICE CHAIRPERSON',
    organization: 'Himpunan Mahasiswa Informatika',
    institution: 'Universitas Nahdlatul Ulama Yogyakarta',
    period: 'July 2026 – Present',
    responsibilities: [
      'Assist the chairperson in organizational coordination and management.',
      'Monitor divisional work programs and support internal problem-solving.',
      'Coordinate activities and maintain effective communication between divisions.',
    ],
  },
  {
    position: 'SECRETARY',
    organization: 'Entrepreneurs Club',
    institution: 'Universitas Nahdlatul Ulama Yogyakarta',
    period: 'August 2025 – Present',
    responsibilities: [
      'Manage organizational administration and documentation.',
      'Prepare meeting minutes and document organizational decisions.',
      'Coordinate activity schedules and interdivisional communication.',
    ],
  },
]

const coreCompetencies = [
  'Communication',
  'Teamwork & Collaboration',
  'Leadership',
  'Problem Solving',
  'Creative Thinking',
  'Time Management',
  'Adaptability',
  'Copywriting',
]

export default function AboutSection() {
  return (
    <section id="about" className="w-full bg-background border-t border-border py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation tabs */}
        <div className="flex flex-wrap gap-6 mb-12 lg:mb-16 pb-6 lg:pb-8 border-b border-border">
          <a
            href="#about"
            className="text-primary font-semibold text-base sm:text-lg border-b-2 border-primary pb-2 transition-colors"
          >
            PROFILE
          </a>
          <a
            href="#projects"
            className="text-foreground/40 font-semibold text-base sm:text-lg hover:text-foreground/80 transition-colors pb-2"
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Profile Image & Name */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col items-center lg:items-start">
            <div className="w-full max-w-[300px] sm:max-w-[320px] rounded-2xl bg-gradient-to-b from-secondary/40 via-card to-background p-4 border border-border shadow-2xl mb-6">
              <div className="w-full aspect-[3/4] rounded-xl overflow-hidden bg-slate-900">
                <img
                  src="/ziza bebas.jpeg"
                  alt="Nur Ngazizah Al Ma'muri"
                  className="w-full h-full object-cover scale-105 hover:scale-110 transition duration-500"
                />
              </div>
            </div>

            <div className="text-center lg:text-left space-y-1.5">
              <p className="text-foreground/50 text-xs sm:text-sm font-mono tracking-widest uppercase">
                HELLO, I AM
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-foreground leading-tight">
                Nur Ngazizah Al Ma&apos;muri
              </h3>
              <p className="text-primary text-base sm:text-lg font-semibold pt-1">
                Frontend Developer &amp; UI/UX Designer
              </p>
            </div>
          </div>

          {/* Right Column: About Content */}
          <div className="lg:col-span-8 space-y-14">
            {/* 1. ABOUT ME */}
            <div id="about-me">
              <h4 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
                <span className="w-1 h-7 bg-primary rounded-full" />
                ABOUT ME
              </h4>
              <div className="space-y-4 text-foreground/75 leading-relaxed text-base sm:text-lg">
                <p>
                  I&apos;m Nur Ngazizah Al Ma&apos;muri, an Informatics student at Universitas Nahdlatul Ulama Yogyakarta with a strong interest in Frontend Development and UI/UX Design.
                </p>
                <p>
                  I enjoy building responsive websites, designing intuitive user interfaces, and exploring how technology can turn ideas into meaningful digital experiences.
                </p>
                <p>
                  I&apos;m a curious and adaptable learner who loves collaborating, solving problems, and continuously improving my skills through new challenges.
                </p>
              </div>
            </div>

            {/* 2. SOFTWARE SKILLS */}
            <div>
              <div className="mb-6">
                <h4 className="text-2xl font-bold text-foreground flex items-center gap-3">
                  <span className="w-1 h-7 bg-primary rounded-full" />
                  SOFTWARE SKILLS
                </h4>
                <p className="text-foreground/50 text-sm mt-1.5 ml-4">
                  Technologies and tools I work with
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {skillCategories.map((category) => (
                  <div
                    key={category.title}
                    className="p-5 rounded-xl bg-card/50 border border-border hover:border-primary/40 transition-colors duration-300"
                  >
                    <h5 className="text-xs font-mono font-semibold tracking-wider text-primary uppercase mb-4">
                      {category.title}
                    </h5>
                    <div className="flex flex-wrap gap-2.5">
                      {category.skills.map((skill) => (
                        <div
                          key={skill.name}
                          className="inline-flex items-center gap-2.5 px-3 py-2 rounded-lg bg-background/80 border border-border/80 hover:border-primary/60 transition-all duration-200"
                        >
                          <span className="flex-shrink-0 flex items-center justify-center">
                            {skill.icon}
                          </span>
                          <span className="text-sm font-medium text-foreground/90">
                            {skill.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. EDUCATION & EXPERIENCE */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
              {/* EDUCATION */}
              <div>
                <h4 className="text-xl font-bold text-foreground mb-5 flex items-center gap-3">
                  <span className="w-1 h-6 bg-primary rounded-full" />
                  EDUCATION
                </h4>
                <div className="relative pl-5 border-l-2 border-primary/40 space-y-2 py-1">
                  <span className="inline-block text-xs font-mono font-semibold tracking-wider text-primary uppercase">
                    2024 – PRESENT
                  </span>
                  <h5 className="text-base font-bold text-foreground leading-snug">
                    UNIVERSITAS NAHDLATUL ULAMA YOGYAKARTA
                  </h5>
                  <p className="text-sm font-medium text-foreground/85">
                    Bachelor&apos;s Degree in Informatics
                  </p>
                  <p className="text-sm text-foreground/55">
                    Faculty of Technology and Information
                  </p>
                </div>
              </div>

              {/* EXPERIENCE */}
              <div>
                <h4 className="text-xl font-bold text-foreground mb-5 flex items-center gap-3">
                  <span className="w-1 h-6 bg-primary rounded-full" />
                  EXPERIENCE
                </h4>
                <div className="relative pl-5 border-l-2 border-primary/40 space-y-2 py-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono font-semibold tracking-wider text-primary uppercase">
                      January 2026 – February 2026
                    </span>
                    <span className="text-xs text-foreground/50">Yogyakarta</span>
                  </div>
                  <h5 className="text-base font-bold text-foreground leading-snug">
                    CONTENT CREATOR – FREELANCE
                  </h5>
                  <p className="text-sm font-semibold text-foreground/80">
                    PT BANUA MITRA LESTARI
                  </p>
                  <ul className="space-y-1.5 pt-2 text-sm text-foreground/70 list-disc list-inside leading-relaxed">
                    <li>Created 20+ creative social media content pieces to support branding and promotion.</li>
                    <li>Developed copywriting strategies and visual content for 5+ digital campaigns.</li>
                    <li>Contributed to 15+ content creation initiatives.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 4. ORGANIZATIONAL EXPERIENCE */}
            <div className="pt-2">
              <h4 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
                <span className="w-1 h-6 bg-primary rounded-full" />
                ORGANIZATIONAL EXPERIENCE
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {organizationalExperiences.map((item) => (
                  <div
                    key={item.position + item.organization}
                    className="relative pl-5 border-l-2 border-primary/40 space-y-2 py-1"
                  >
                    <span className="inline-block text-xs font-mono font-semibold tracking-wider text-primary uppercase">
                      {item.period}
                    </span>
                    <h5 className="text-base font-bold text-foreground tracking-wide">
                      {item.position}
                    </h5>
                    <div>
                      <p className="text-sm font-semibold text-primary/90">
                        {item.organization}
                      </p>
                      <p className="text-xs text-foreground/55">
                        {item.institution}
                      </p>
                    </div>
                    <ul className="space-y-1.5 pt-2 text-sm text-foreground/70 list-disc list-inside leading-relaxed">
                      {item.responsibilities.map((resp, idx) => (
                        <li key={idx}>{resp}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. CORE COMPETENCIES */}
            <div className="pt-2">
              <h4 className="text-xl font-bold text-foreground mb-5 flex items-center gap-3">
                <span className="w-1 h-6 bg-primary rounded-full" />
                CORE COMPETENCIES
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {coreCompetencies.map((competency) => (
                  <span
                    key={competency}
                    className="px-4 py-2 rounded-lg bg-card/60 border border-border text-sm font-medium text-foreground/85 hover:border-primary/60 hover:text-primary transition-colors duration-200"
                  >
                    {competency}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
