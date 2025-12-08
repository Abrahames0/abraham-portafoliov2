import { forwardRef } from "react"
import { AnimatedNumber } from "../AnimatedNumber"
import { AnimatedLine } from "../AnimatedLine"

interface AboutSectionProps {
  isVisible: boolean
}

export const AboutSection = forwardRef<HTMLDivElement, AboutSectionProps>(({ isVisible }, ref) => {
  return (
    <section id="about" ref={ref} className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-3">
            <div
              className={`space-y-4 text-center lg:text-left transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              <div className="text-xs sm:text-sm font-mono opacity-60 tracking-wider">
                <AnimatedNumber number="1" isVisible={isVisible} />
                <span className="ml-3">ABOUT</span>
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
              <h2 className="text-3xl sm:text-4xl lg:text-6xl font-light leading-tight mb-6 sm:mb-8 text-center lg:text-left">
                Full Stack Developer with a <span className="italic">frontend soul</span> and an obsession for{" "}
                <span className="italic">details</span>.
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8 sm:gap-12">
              <div
                className={`space-y-4 sm:space-y-6 transition-all duration-1000 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              >
                <p className="text-base sm:text-lg font-light leading-relaxed">
                  With over 2 years of experience in full-stack development, I specialize in building digital products that not only work well, but feel amazing to use.
                </p>
                <p className="text-base sm:text-lg font-light leading-relaxed">
                  While I master the backend, my passion lies in frontend: bringing designs to life, crafting smooth animations, and building interfaces that users love.
                </p>
              </div>

              <div
                className={`space-y-6 sm:space-y-8 transition-all duration-1000 delay-600 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              >
                <div>
                  <div className="text-xs sm:text-sm font-mono opacity-60 mb-2">LOCATION</div>
                  <div className="text-base sm:text-lg">Mexico City, Mexico</div>
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-mono opacity-60 mb-2">EXPERIENCE</div>
                  <div className="text-base sm:text-lg">2+ Years</div>
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-mono opacity-60 mb-2">FOCUS</div>
                  <div className="text-base sm:text-lg">Full Stack Development</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
})

AboutSection.displayName = "AboutSection"
