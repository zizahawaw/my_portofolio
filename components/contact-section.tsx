import React from 'react'

interface SocialLink {
  name: string
  icon: string
  label: string
  handle: string
  url?: string
}

const socialLinks: SocialLink[] = [
  {
    name: 'Instagram',
    icon: '📷',
    label: 'INSTAGRAM',
    handle: '@yourname',
  },
  {
    name: 'TikTok',
    icon: '🎵',
    label: 'TIKTOK',
    handle: '@yourname',
  },
  {
    name: 'YouTube',
    icon: '▶️',
    label: 'YOUTUBE',
    handle: 'Your Channel',
  },
  {
    name: 'Pinterest',
    icon: '📌',
    label: 'PINTEREST',
    handle: '@yourname',
  },
]

export default function ContactSection() {
  return (
    <section id="contact" className="w-full bg-background border-t border-border py-20 lg:py-32">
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
            className="text-foreground/40 font-semibold text-base sm:text-lg hover:text-foreground/80 transition-colors pb-2"
          >
            PROJECT
          </a>
          <a
            href="#contact"
            className="text-primary font-semibold text-base sm:text-lg border-b-2 border-primary pb-2 transition-colors"
          >
            CONTACT PERSON
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left: Profile Image & Social Links */}
          <div className="flex flex-col items-center lg:items-start space-y-8">
            <div className="w-64 h-64 bg-gradient-to-br from-secondary via-slate-700 to-slate-900 rounded-full overflow-hidden flex items-center justify-center shadow-2xl">
              <span className="text-9xl">👤</span>
            </div>

            <div className="text-center lg:text-left">
              <p className="text-foreground/50 text-sm font-medium mb-2">YOUR NAME</p>
              <h3 className="text-3xl font-bold text-foreground mb-8">CONTACT ME</h3>

              {/* Social Links Grid */}
              <div className="grid grid-cols-2 gap-6">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href="#"
                    className="group p-4 rounded-lg bg-card border border-border hover:border-primary hover:bg-card/80 transition-all duration-300"
                  >
                    <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                      {social.icon}
                    </div>
                    <p className="text-foreground/50 text-xs font-medium group-hover:text-primary transition-colors">
                      {social.label}
                    </p>
                    <p className="text-foreground font-bold text-sm mt-1">
                      {social.handle}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Thank You Section */}
          <div className="text-center lg:text-right space-y-12">
            <div>
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
                THANK YOU
                <span className="block text-primary mt-4">2025</span>
              </h2>
            </div>

            {/* Decorative image placeholder */}
            <div className="hidden lg:flex justify-end">
              <div className="w-56 h-72 bg-gradient-to-br from-accent/20 via-slate-800 to-slate-900 rounded-xl flex items-center justify-center">
                <span className="text-7xl">🎬</span>
              </div>
            </div>
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="mb-20 py-16 border-t border-b border-border">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="group relative overflow-hidden rounded-lg bg-card border border-border hover:border-primary transition-all duration-300 cursor-pointer h-56">
              <div className="w-full h-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center">
                <span className="text-5xl">2023</span>
              </div>
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                <p className="text-foreground font-bold">PORTOFOLIO</p>
                <p className="text-foreground/70 text-sm">My First Portfolio</p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-lg bg-card border border-border hover:border-primary transition-all duration-300 cursor-pointer h-56">
              <div className="w-full h-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center">
                <span className="text-5xl">2024</span>
              </div>
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                <p className="text-foreground font-bold">PORTFOLIO DESIGN</p>
                <p className="text-foreground/70 text-sm">Updated Version</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Contact Info */}
        <div className="space-y-12">
          <h3 className="text-3xl font-bold text-foreground">CONTACT</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h4 className="text-lg font-bold text-foreground mb-4">Mail</h4>
              <a href="mailto:your.email@example.com" className="text-primary font-semibold hover:text-primary/80 transition-colors">
                your.email@example.com
              </a>
            </div>

            <div>
              <h4 className="text-lg font-bold text-foreground mb-6">Social Media</h4>
              <div className="space-y-3">
                <a href="#" className="block text-foreground/70 hover:text-primary transition-colors">
                  X/Twitter: @yourhandle
                </a>
                <a href="#" className="block text-foreground/70 hover:text-primary transition-colors">
                  LinkedIn: Your Name
                </a>
                <a href="#" className="block text-foreground/70 hover:text-primary transition-colors">
                  GitHub: yourname
                </a>
                <a href="#" className="block text-foreground/70 hover:text-primary transition-colors">
                  Bluesky: @yourhandle
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <p className="text-foreground/70 text-lg mb-6">
            Interested in working together? Let&apos;s create something amazing!
          </p>
          <button className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-bold rounded-lg hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 text-lg">
            GET IN TOUCH
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
