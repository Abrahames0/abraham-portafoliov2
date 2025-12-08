"use client"

import { useEffect, useState, useRef } from "react"
import { useIntersectionObserver } from "@/hooks"
import { CustomCursor } from "./CustomCursor"
import { FloatingParticles } from "./FloatingParticles"
import { FloatingPortfolioButton } from "./FloatingPortfolioButton"
import { Navigation } from "./sections/Navigation"
import { HeroSection } from "./sections/HeroSection"
import { MobileStoryHero } from "./sections/MobileStoryHero"
import { AboutSection } from "./sections/AboutSection"
import { SkillsSection } from "./sections/SkillsSection"
import { ProjectsSection } from "./sections/ProjectsSection"
import { MusicSection } from "./sections/MusicSection"
import { ContactSection } from "./sections/ContactSection"
import { Footer } from "./sections/Footer"

// Hook para detectar sección activa basado en scroll
function useActiveSection() {
  const [activeSection, setActiveSection] = useState(-1)

  useEffect(() => {
    const sections = ["about", "skills", "work", "music", "contact"]
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3

      // Encontrar la sección activa
      let currentSection = -1
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i])
        if (element) {
          const offsetTop = element.offsetTop
          if (scrollPosition >= offsetTop) {
            currentSection = i
            break
          }
        }
      }
      
      setActiveSection(currentSection)
    }

    handleScroll() // Ejecutar al inicio
    window.addEventListener("scroll", handleScroll, { passive: true })
    
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return activeSection
}

export function PortfolioApp() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [currentTime, setCurrentTime] = useState("")
  const activeSection = useActiveSection()

  const [heroRef, heroVisible] = useIntersectionObserver({ threshold: 0.1 })
  const [mobileHeroRef, mobileHeroVisible] = useIntersectionObserver({ threshold: 0.1 })
  const [aboutRef, aboutVisible] = useIntersectionObserver({ threshold: 0.1 })
  const [skillsRef, skillsVisible] = useIntersectionObserver({ threshold: 0.1 })
  const [projectsRef, projectsVisible] = useIntersectionObserver({ threshold: 0.1 })
  const [musicRef, musicVisible] = useIntersectionObserver({ threshold: 0.1 })
  const [contactRef, contactVisible] = useIntersectionObserver({ threshold: 0.1 })

  useEffect(() => {
    setIsLoaded(true)

    const updateTime = () => {
      const now = new Date()
      setCurrentTime(
        now.toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
        }),
      )
    }

    updateTime()
    const timeInterval = setInterval(updateTime, 1000)

    return () => clearInterval(timeInterval)
  }, [])

  return (
    <div>
      <CustomCursor />
      <FloatingParticles />
      <FloatingPortfolioButton 
        portfolioUrl="https://v1.abrahames.dev" 
        label="Ver mi primer Portfolio"
      />
      <Navigation isLoaded={isLoaded} currentTime={currentTime} activeSection={activeSection} />
      <HeroSection ref={heroRef} isVisible={heroVisible} />
      <MobileStoryHero ref={mobileHeroRef} isVisible={mobileHeroVisible} />
      <AboutSection ref={aboutRef} isVisible={aboutVisible} />
      <SkillsSection ref={skillsRef} isVisible={skillsVisible} />
      <ProjectsSection ref={projectsRef} isVisible={projectsVisible} />
      <MusicSection ref={musicRef} isVisible={musicVisible} />
      <ContactSection ref={contactRef} isVisible={contactVisible} />
      <Footer currentTime={currentTime} />
    </div>
  )
}
