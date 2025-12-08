import { useState } from "react"
import { Menu, X } from "lucide-react"
import { AnimatedText } from "../AnimatedText"
import { AnimatedNumber } from "../AnimatedNumber"
import { AnimatedLine } from "../AnimatedLine"

interface NavigationProps {
  isLoaded: boolean
  currentTime: string
  activeSection: number
}

const navItems = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Work", href: "#work" },
  { name: "Music", href: "#music" },
  { name: "Contact", href: "#contact" },
]

export const Navigation = ({ isLoaded, currentTime, activeSection }: NavigationProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setMobileMenuOpen(false)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <button 
            onClick={scrollToTop}
            className="text-lg sm:text-xl font-light tracking-wider hover:opacity-60 transition-opacity"
          >
            <AnimatedText>Abraham S</AnimatedText>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8 xl:space-x-12">
            {navItems.map((item, index) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className={`relative text-sm font-light tracking-wider transition-all duration-300 hover:opacity-100 interactive ${
                  activeSection === index ? "opacity-100" : "opacity-40"
                }`}
              >
                <AnimatedNumber number={(index + 1).toString()} isVisible={isLoaded} />
                <span className="ml-3">{item.name}</span>
                <span 
                  className={`absolute -bottom-1 left-0 h-0.5 bg-black transition-all duration-300 ${
                    activeSection === index ? "w-full" : "w-0"
                  }`}
                />
              </button>
            ))}
          </div>
          <div className="lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-10 h-10 flex items-center justify-center"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          <div className="hidden sm:block text-xs sm:text-sm font-mono opacity-60">{currentTime}</div>
        </div>
      </div>
      <AnimatedLine isVisible={isLoaded} />
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl border-b border-gray-200">
          <div className="px-4 py-6 space-y-4">
            {navItems.map((item, index) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className={`block w-full text-left py-3 text-lg font-light tracking-wider transition-all duration-300 hover:opacity-60 ${
                  activeSection === index ? "opacity-100 pl-4 border-l-2 border-black" : "opacity-60"
                }`}
              >
                <AnimatedNumber number={(index + 1).toString()} isVisible={isLoaded} />
                <span className="ml-3">{item.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
