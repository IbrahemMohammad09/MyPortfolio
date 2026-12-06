import React from 'react'
import { MotionConfig } from 'framer-motion'
import ScrollProgress from './components/ScrollProgress'
import { ThemeProvider } from './context/ThemeContext'
import Navbar from './components/Navbar'
import HeroSections from './components/Sections/HeroSections'
import SkillsSections from './components/Sections/SkillsSections'
import ProjectsSections from './components/Sections/ProjectsSections'
import AboutSections from './components/Sections/AboutSections'
import ContactSection from './components/Sections/ContactSection'
import Footer from './components/Sections/Footer'

const App = () => {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <div>
          <ScrollProgress />
          <Navbar />
          <main>
            <HeroSections />
            <SkillsSections />
            <ProjectsSections />
            <AboutSections />
            <ContactSection />
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </ThemeProvider>

  )
}

export default App