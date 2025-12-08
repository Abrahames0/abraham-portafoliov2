import { forwardRef } from "react"
import { AnimatedNumber } from "../AnimatedNumber"
import { AnimatedLine } from "../AnimatedLine"

interface SkillsSectionProps {
  isVisible: boolean
}

const skillCategories = [
  {
    category: "Frontend",
    skills: ["React", "Next.js", "Vue", "Nuxt", "Astro", "Tailwind CSS"],
  },
  {
    category: "Languages",
    skills: ["JavaScript", "TypeScript", "Python", "Java"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "NestJS", "Spring Boot", "GraphQL", "REST API", "WebSockets"],
  },
  {
    category: "Databases",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "DynamoDB", "Firebase", "Supabase"],
  },
  {
    category: "DevOps & Cloud",
    skills: ["AWS", "Digital Ocean", "Docker", "Kubernetes", "CI/CD", "Git"],
  },
  {
    category: "Mobile & Testing",
    skills: ["Flutter", "React Native", "Cypress", "Jest"],
  },
  {
    category: "Design",
    skills: ["Figma", "UI/UX"],
  },
]

export const SkillsSection = forwardRef<HTMLDivElement, SkillsSectionProps>(({ isVisible }, ref) => {
  return (
    <section id="skills" ref={ref} className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-3">
            <div
              className={`space-y-4 text-center lg:text-left transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              <div className="text-xs sm:text-sm font-mono opacity-60 tracking-wider">
                <AnimatedNumber number="2" isVisible={isVisible} />
                <span className="ml-3">SKILLS</span>
              </div>
              <div className="w-8 sm:w-12 mx-auto lg:mx-0">
                <AnimatedLine isVisible={isVisible} />
              </div>
            </div>
          </div>

          <div className="lg:col-span-9">
            <div
              className={`mb-8 sm:mb-12 transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-6xl font-light leading-tight text-center lg:text-left">
                Technologies I work with
              </h2>
            </div>

            <div className="grid grid-cols-12 gap-3 sm:gap-4">
              <div 
                className={`col-span-12 sm:col-span-8 bg-black text-white p-8 sm:p-10 rounded-3xl transition-all duration-1000 hover:scale-[1.02] ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: "400ms" }}
              >
                <span className="text-xs font-mono opacity-50 tracking-widest">01 — FRONTEND</span>
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                  {skillCategories[0].skills.map((skill) => (
                    <span key={skill} className="text-2xl sm:text-3xl lg:text-4xl font-light">{skill}</span>
                  ))}
                </div>
              </div>

              <div 
                className={`col-span-6 sm:col-span-4 bg-white border border-gray-200 p-6 sm:p-8 rounded-3xl transition-all duration-1000 hover:scale-[1.02] hover:border-gray-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: "500ms" }}
              >
                <span className="text-xs font-mono opacity-40 tracking-widest">02 — LANGUAGES</span>
                <div className="mt-4 space-y-1">
                  {skillCategories[1].skills.map((skill) => (
                    <p key={skill} className="text-lg sm:text-xl font-light">{skill}</p>
                  ))}
                </div>
              </div>

              <div 
                className={`col-span-6 sm:col-span-4 bg-gray-100 p-6 sm:p-8 rounded-3xl transition-all duration-1000 hover:scale-[1.02] ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: "600ms" }}
              >
                <span className="text-xs font-mono opacity-40 tracking-widest">03 — BACKEND</span>
                <div className="mt-4 space-y-1">
                  {skillCategories[2].skills.map((skill) => (
                    <p key={skill} className="text-base sm:text-lg font-light">{skill}</p>
                  ))}
                </div>
              </div>

              <div 
                className={`col-span-12 sm:col-span-4 bg-white border border-gray-200 p-6 sm:p-8 rounded-3xl transition-all duration-1000 hover:scale-[1.02] hover:border-gray-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: "700ms" }}
              >
                <span className="text-xs font-mono opacity-40 tracking-widest">04 — DATABASES</span>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
                  {skillCategories[3].skills.map((skill) => (
                    <span key={skill} className="text-base sm:text-lg font-light">{skill}</span>
                  ))}
                </div>
              </div>
              <div 
                className={`col-span-12 sm:col-span-4 bg-gray-900 text-white p-6 sm:p-8 rounded-3xl transition-all duration-1000 hover:scale-[1.02] ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: "800ms" }}
              >
                <span className="text-xs font-mono opacity-50 tracking-widest">05 — DEVOPS</span>
                <div className="mt-4 space-y-1">
                  {skillCategories[4].skills.map((skill) => (
                    <p key={skill} className="text-base sm:text-lg font-light">{skill}</p>
                  ))}
                </div>
              </div>
              <div 
                className={`col-span-6 sm:col-span-4 bg-gray-100 p-6 sm:p-8 rounded-3xl transition-all duration-1000 hover:scale-[1.02] ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: "900ms" }}
              >
                <span className="text-xs font-mono opacity-40 tracking-widest">06 — MOBILE</span>
                <div className="mt-4 space-y-1">
                  {skillCategories[5].skills.map((skill) => (
                    <p key={skill} className="text-base sm:text-lg font-light">{skill}</p>
                  ))}
                </div>
              </div>
              <div 
                className={`col-span-6 sm:col-span-4 bg-linear-to-br from-gray-100 to-white border border-gray-200 p-6 sm:p-8 rounded-3xl transition-all duration-1000 hover:scale-[1.02] hover:shadow-xl ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: "1000ms" }}
              >
                <span className="text-xs font-mono opacity-40 tracking-widest">07 — DESIGN</span>
                <div className="mt-4 space-y-1">
                  {skillCategories[6].skills.map((skill) => (
                    <p key={skill} className="text-xl sm:text-2xl font-light">{skill}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
})

SkillsSection.displayName = "SkillsSection"
