import { forwardRef } from "react"
import { Github, Linkedin, Mail, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AnimatedNumber } from "../AnimatedNumber"
import { AnimatedLine } from "../AnimatedLine"

interface ContactSectionProps {
  isVisible: boolean
}

export const ContactSection = forwardRef<HTMLDivElement, ContactSectionProps>(({ isVisible }, ref) => {
  return (
    <section id="contact" ref={ref} className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-black text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-3">
            <div
              className={`space-y-4 text-center lg:text-left transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              <div className="text-xs sm:text-sm font-mono opacity-60 tracking-wider">
                <AnimatedNumber number="5" isVisible={isVisible} />
                <span className="ml-3">CONTACT</span>
              </div>
              <div className="w-8 sm:w-12 mx-auto lg:mx-0">
                <AnimatedLine isVisible={isVisible} />
              </div>
            </div>
          </div>

          <div className="lg:col-span-9 space-y-8 sm:space-y-12">
            <div
              className={`transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-6xl font-light leading-tight text-center lg:text-left">
                Let's create something <span className="italic">amazing</span> together
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8 sm:gap-12">
              <div
                className={`space-y-6 sm:space-y-8 text-center md:text-left transition-all duration-1000 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              >
                <div>
                  <div className="text-xs sm:text-sm font-mono opacity-60 mb-2">EMAIL</div>
                  <a
                    href="mailto:abrahames0212@gmail.com"
                    className="text-base sm:text-lg hover:opacity-60 transition-opacity interactive"
                  >
                    abrahames0212@gmail.com
                  </a>
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-mono opacity-60 mb-2">SOCIAL</div>
                  <div className="flex space-x-4 justify-center md:justify-start">
                    {[
                      { icon: Github, href: "https://github.com/Abrahames0", label: "GitHub" },
                      { icon: Linkedin, href: "https://www.linkedin.com/in/abrahames", label: "LinkedIn" },
                      { icon: Mail, href: "mailto:abrahames0212@gmail.com", label: "Email" },
                    ].map(({ icon: Icon, href, label }) => (
                      <a
                        key={label}
                        href={href}
                        className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center hover:border-white transition-colors interactive"
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
})

ContactSection.displayName = "ContactSection"
