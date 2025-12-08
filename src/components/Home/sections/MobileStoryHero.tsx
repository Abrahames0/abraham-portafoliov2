import { forwardRef } from "react"
import { Github, Linkedin, Mail, ArrowDown, Icon, Instagram } from "lucide-react"

interface MobileStoryHeroProps {
  isVisible: boolean
}

export const MobileStoryHero = forwardRef<HTMLDivElement, MobileStoryHeroProps>(({ isVisible }, ref) => {
  return (
    <section
      ref={ref}
      className="lg:hidden min-h-screen relative overflow-hidden"
    >
      <div className="absolute inset-0">
        <img
          src="/img.JPEG"
          alt="Abraham S Espinoza"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      <div className="relative z-10 flex flex-col justify-between min-h-screen p-6 text-white">
        <div className="pt-20 space-y-6">
          <div
            className={`flex items-center space-x-3 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}
          >
            <div className="w-12 h-12 rounded-full border-2 border-white/80 overflow-hidden bg-white/10 backdrop-blur-sm">
              <img
                src="/img.JPEG"
                alt="Abraham"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="font-medium text-sm">Abraham Espinoza</h3>
              <p className="text-xs text-white/80 font-mono">Full Stack Developer</p>
            </div>
          </div>
          <div
            className={`space-y-2 transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <h1 className="text-5xl font-light leading-tight">
              Creating
              <br />
              Digital
              <br />
              <span className="italic font-normal">Experiences</span>
            </h1>
          </div>
          <p
            className={`text-sm font-light leading-relaxed text-white/90 max-w-xs transition-all duration-1000 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            I build modern interfaces and user experiences that blend design with functionality.
          </p>
        </div>

        <div className="pb-8 space-y-6">
          <div
            className={`flex justify-center space-x-6 transition-all duration-1000 delay-600 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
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
                className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300 active:scale-95"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
          <div
            className={`flex flex-col items-center space-y-2 transition-all duration-1000 delay-800 ${isVisible ? "opacity-100" : "opacity-0"}`}
          >
            <p className="text-xs font-mono text-white/60 uppercase tracking-wider">Swipe up</p>
            <ArrowDown className="w-5 h-5 animate-bounce text-white/80" />
          </div>
        </div>
      </div>

      <div className="absolute top-0 left-0 right-0 z-20 p-2">
        <div className="h-0.5 bg-white/30 rounded-full overflow-hidden">
          <div
            className={`h-full bg-white transition-all duration-3000 ease-linear ${isVisible ? "w-full" : "w-0"}`}
          />
        </div>
      </div>
    </section>
  )
})

MobileStoryHero.displayName = "MobileStoryHero"
