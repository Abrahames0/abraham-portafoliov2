import { forwardRef } from "react"
import { Github, Instagram, Linkedin, Mail } from "lucide-react"
import { AnimatedText } from "../AnimatedText"
import { AnimatedLine } from "../AnimatedLine"

interface HeroSectionProps {
  isVisible: boolean
}

export const HeroSection = forwardRef<HTMLDivElement, HeroSectionProps>(({ isVisible }, ref) => {
  return (
    <section
      ref={ref}
      className="hidden lg:flex min-h-screen items-center justify-center px-4 sm:px-6 lg:px-8 relative pt-20 sm:pt-0"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="space-y-6 sm:space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <div className="text-xs sm:text-sm font-mono opacity-60 tracking-wider">
                <AnimatedText delay={500}>FULL STACK DEVELOPER</AnimatedText>
              </div>
              <h1 className="text-4xl sm:text-6xl lg:text-8xl font-light leading-none">
                <div className="overflow-hidden">
                  <div
                    className={`transition-transform duration-1000 ease-out ${isVisible ? "translate-y-0" : "translate-y-full"}`}
                  >
                    Creating
                  </div>
                </div>
                <div className="overflow-hidden">
                  <div
                    className={`transition-transform duration-1000 ease-out delay-200 ${isVisible ? "translate-y-0" : "translate-y-full"}`}
                  >
                    Digital
                  </div>
                </div>
                <div className="overflow-hidden">
                  <div
                    className={`transition-transform duration-1000 ease-out delay-400 ${isVisible ? "translate-y-0" : "translate-y-full"}`}
                  >
                    <span className="italic">Experiences</span>
                  </div>
                </div>
              </h1>
            </div>

            <div className="space-y-6">
              <div
                className={`w-16 sm:w-20 mx-auto lg:mx-0 transition-all duration-1000 delay-600 ${isVisible ? "opacity-100" : "opacity-0"}`}
              >
                <AnimatedLine isVisible={isVisible} />
              </div>
              <p
                className={`text-base sm:text-lg font-light leading-relaxed max-w-md mx-auto lg:mx-0 transition-all duration-1000 delay-800 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
              >
                Full Stack Developer with a passion for frontend. I build modern interfaces and user experiences that blend design with functionality.
              </p>
            </div>

            <div
              className={`flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-6 lg:space-x-8 transition-all duration-1000 delay-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            >
              <div className="flex space-x-4">
                {[
                  { Icon: Github, href: "https://github.com/Abrahames0", label: "GitHub" },
                  { Icon: Linkedin, href: "https://linkedin.com/in/abrahames", label: "LinkedIn" },
                  { Icon: Instagram, href: "https://instagram.com/abrahames.js", label: "Instagram" },
                  { Icon: Mail, href: "mailto:abrahames0212@gmail.com", label: "Email" },
                ].map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("mailto") ? undefined : "_blank"}
                    rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    aria-label={label}
                    className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center hover:border-black hover:bg-black hover:text-white transition-all duration-300 interactive"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="relative order-first lg:order-last">
            <div
              className={`transition-all duration-1500 delay-1200 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
            >
              <div className="aspect-4/5 bg-gray-100 rounded-lg overflow-hidden max-w-sm mx-auto lg:max-w-none relative group">
                <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-black/20 z-10 pointer-events-none" />
                <img
                  src="/img.JPEG?height=700&width=540"
                  alt="Abraham S Espinoza Developer"
                  width={540}
                  height={700}
                  className="w-full h-full object-cover grayscale-20 contrast-110 brightness-95 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  style={{
                    filter: 'saturate(0.85)'
                  }}
                />
              </div>
            </div>
            <div
              className={`hidden sm:block absolute -top-4 -right-4 w-16 lg:w-20 h-16 lg:h-20 border border-gray-300 rounded-full transition-all duration-1000 delay-1400 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-0"}`}
            />
            <div
              className={`hidden sm:block absolute -bottom-4 -left-4 w-10 lg:w-12 h-10 lg:h-12 bg-black rounded-full transition-all duration-1000 delay-1600 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-0"}`}
            />
          </div>
        </div>
      </div>
      <div className="hidden sm:block absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div
          className={`w-px h-16 lg:h-20 bg-gray-300 transition-all duration-1000 delay-2000 ${isVisible ? "opacity-100" : "opacity-0"}`}
        >
          <div className="w-full h-6 lg:h-8 bg-black animate-pulse" />
        </div>
      </div>
    </section>
  )
})

HeroSection.displayName = "HeroSection"
