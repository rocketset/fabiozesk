import { useState } from 'react'
import Header from './components/Header'
import PrintResume from './components/PrintResume'
import HeroSection from './sections/HeroSection'
import AboutSection from './sections/AboutSection'
import ProjectsSection from './sections/ProjectsSection'
import ExperienceSection from './sections/ExperienceSection'
import EducationSection from './sections/EducationSection'
import SkillsSection from './sections/SkillsSection'
import ContactSection from './sections/ContactSection'

export default function App() {
  const [showResume, setShowResume] = useState(false)

  return (
    <div className="bg-[#050509] min-h-screen">
      <Header onOpenResume={() => setShowResume(true)} />
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ExperienceSection />
        <EducationSection />
        <SkillsSection />
        <ContactSection />
      </main>
      {showResume && <PrintResume onClose={() => setShowResume(false)} />}
    </div>
  )
}
