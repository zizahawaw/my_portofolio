import { LanguageProvider } from '@/components/language-provider'
import Navbar from '@/components/navbar'
import HeroSection from '@/components/hero-section'
import AboutSection from '@/components/about-section'
import ProjectsSection from '@/components/projects-section'
import ContactSection from '@/components/contact-section'

export default function Page() {
  return (
    <LanguageProvider>
      <Navbar />
      <main className="min-h-screen bg-background">
        <HeroSection />
        <ProjectsSection />
        <AboutSection />
        <ContactSection />
      </main>
    </LanguageProvider>
  )
}
