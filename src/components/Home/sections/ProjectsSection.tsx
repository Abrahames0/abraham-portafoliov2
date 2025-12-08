"use client"

import { forwardRef, useEffect, useState } from "react"
import { ArrowUpRight, Star, GitFork, Loader2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { AnimatedNumber } from "../AnimatedNumber"
import { AnimatedLine } from "../AnimatedLine"

interface GitHubRepo {
  id: number
  name: string
  description: string | null
  html_url: string
  homepage: string | null
  stargazers_count: number
  forks_count: number
  language: string | null
  topics: string[]
  created_at: string
  updated_at: string
  fork: boolean
}

interface ManualProject {
  id: string
  name: string
  description: string
  url: string
  homepage?: string
  language?: string
  topics?: string[]
  year: string
}

interface ProjectsSectionProps {
  isVisible: boolean
}

const GITHUB_USERNAME = "Abrahames0"
const MAX_GITHUB_REPOS = 4

const manualProjects: ManualProject[] = [
  {
    id: "manual-1",
    name: "Lakam ha",
    description: "Plataforma para empresa líder en la operación de FPSO en México.",
    url: "https://lakamha.mx",
    homepage: "https://lakamha.mx",
    language: "TypeScript",
    topics: ["Astro", "React", "Tailwind CSS"],
    year: "2025",
  },
   {
    id: "manual-2",
    name: "Guardian Inteligente",
    description: "Plataforma para empresa de seguridad integral que utiliza inteligencia artificial, videovigilancia avanzada drones y conectividad en tiempo real para detectar riesgos",
    url: "https://guardianinteligente.com",
    homepage: "https://guardianinteligente.com",
    language: "TypeScript",
    topics: ["Astro", "React", "Tailwind CSS", "Express", "MongoDB"],
    year: "2025",
  },
  {
    id: "manual-3",
    name: "Petrus by SoftOil",
    description: "Plataforma de sistema de gestion de gasolineras que ayuda a obtener los valores de incertumbre de inventario de combustible en tiempo real utilizando sensores IoT y analítica avanzada.",
    url: "https://petrus.softoil.com.mx",
    homepage: "https://petrus.softoil.com.mx",
    language: "TypeScript",
    topics: ["NuxtJS", "Tailwind CSS", "NestJS", "PostgreSQL"],
    year: "2025",
  },
  {
    id: "manual-4",
    name: "Coneecta Gto",
    description: "Plataforma para conectar la busqueda de empleo conectando a empresas y candidatos en el estado de Guanajuato.",
    url: "https://coneecta.guanajuato.gob.mx",
    homepage: "https://coneecta.guanajuato.gob.mx",
    language: "JavaScript",
    topics: ["React", "Material-UI", "AWS Amplify", "DynamoDB"],
    year: "2023",
  },
]

const languageColors: Record<string, string> = {
  TypeScript: "bg-blue-500",
  JavaScript: "bg-yellow-400",
  Python: "bg-green-500",
  Java: "bg-orange-500",
  "C#": "bg-purple-500",
  CSS: "bg-pink-500",
  HTML: "bg-red-500",
  Astro: "bg-orange-400",
  Vue: "bg-emerald-500",
  React: "bg-cyan-400",
  Go: "bg-cyan-600",
  Rust: "bg-orange-600",
  PHP: "bg-indigo-400",
  Ruby: "bg-red-600",
  Swift: "bg-orange-500",
  Kotlin: "bg-purple-400",
}

interface DisplayProject {
  id: string | number
  name: string
  description: string | null
  url: string
  homepage: string | null
  stars?: number
  forks?: number
  language: string | null
  topics: string[]
  year: string
  isManual: boolean
}

export const ProjectsSection = forwardRef<HTMLDivElement, ProjectsSectionProps>(({ isVisible }, ref) => {
  const [projects, setProjects] = useState<DisplayProject[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const response = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`
        )
        
        if (!response.ok) {
          throw new Error("Error al obtener repositorios")
        }
        
        const data: GitHubRepo[] = await response.json()
        
        const githubProjects: DisplayProject[] = data
          .filter(repo => !repo.fork)
          .sort((a, b) => {
            if (b.stargazers_count !== a.stargazers_count) {
              return b.stargazers_count - a.stargazers_count
            }
            return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
          })
          .slice(0, MAX_GITHUB_REPOS)
          .map(repo => ({
            id: repo.id,
            name: repo.name,
            description: repo.description,
            url: repo.html_url,
            homepage: repo.homepage,
            stars: repo.stargazers_count,
            forks: repo.forks_count,
            language: repo.language,
            topics: repo.topics,
            year: new Date(repo.created_at).getFullYear().toString(),
            isManual: false,
          }))

        const manualDisplayProjects: DisplayProject[] = manualProjects.map(project => ({
          id: project.id,
          name: project.name,
          description: project.description,
          url: project.url,
          homepage: project.homepage || null,
          language: project.language || null,
          topics: project.topics || [],
          year: project.year,
          isManual: true,
        }))

        setProjects([...manualDisplayProjects, ...githubProjects])
      } catch (err) {
        const manualDisplayProjects: DisplayProject[] = manualProjects.map(project => ({
          id: project.id,
          name: project.name,
          description: project.description,
          url: project.url,
          homepage: project.homepage || null,
          language: project.language || null,
          topics: project.topics || [],
          year: project.year,
          isManual: true,
        }))
        setProjects(manualDisplayProjects)
        setError(err instanceof Error ? err.message : "Error al cargar repos de GitHub")
      } finally {
        setLoading(false)
      }
    }

    fetchRepos()
  }, [])

  return (
    <section id="work" ref={ref} className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 mb-12 sm:mb-16 lg:mb-20">
          <div className="lg:col-span-3">
            <div
              className={`space-y-4 text-center lg:text-left transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              <div className="text-xs sm:text-sm font-mono opacity-60 tracking-wider">
                <AnimatedNumber number="3" isVisible={isVisible} />
                <span className="ml-3">WORK</span>
              </div>
              <div className="w-8 sm:w-12 mx-auto lg:mx-0">
                <AnimatedLine isVisible={isVisible} />
              </div>
            </div>
          </div>

          <div className="lg:col-span-9">
            <div
              className={`transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-6xl font-light leading-tight text-center lg:text-left">
                My Projects
              </h2>
              <p className="mt-4 text-sm opacity-60 text-center lg:text-left">
                Featured projects and repositories from{" "}
                <a 
                  href={`https://github.com/${GITHUB_USERNAME}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="underline hover:opacity-80"
                  aria-label="Visit Abraham Espinoza's GitHub profile"
                >
                  @{GITHUB_USERNAME} on GitHub
                </a>
              </p>
            </div>
          </div>
        </div>

        {loading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin opacity-60" />
          </div>
        )}

        {error && !projects.length && (
          <div className="text-center py-20">
            <p className="text-red-500">{error}</p>
          </div>
        )}

        {!loading && projects.length > 0 && (
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {projects.map((project, index) => (
              <a
                key={project.id}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.name} project details`}
                className={`group block p-6 sm:p-8 border border-gray-200 rounded-xl hover:border-gray-400 hover:shadow-lg transition-all duration-500 interactive ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${400 + index * 100}ms` }}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <h3 className="text-xl sm:text-2xl font-light group-hover:opacity-70 transition-opacity flex items-center gap-2">
                        {project.name}
                        <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </h3>
                      <div className="text-xs font-mono opacity-60 flex items-center gap-2">
                        {project.year}
                        {project.isManual && (
                          <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                            Destacado
                          </Badge>
                        )}
                      </div>
                    </div>
                    
                    {!project.isManual && (
                      <div className="flex items-center gap-3 text-xs opacity-60">
                        {project.stars && project.stars > 0 && (
                          <span className="flex items-center gap-1">
                            <Star className="w-3 h-3" />
                            {project.stars}
                          </span>
                        )}
                        {project.forks && project.forks > 0 && (
                          <span className="flex items-center gap-1">
                            <GitFork className="w-3 h-3" />
                            {project.forks}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <p className="text-sm sm:text-base font-light leading-relaxed opacity-70 line-clamp-2">
                    {project.description || "No description"}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 pt-2">
                    {project.language && (
                      <Badge variant="outline" className="text-xs font-light flex items-center gap-1.5">
                        <span className={`w-2 h-2 rounded-full ${languageColors[project.language] || "bg-gray-400"}`} />
                        {project.language}
                      </Badge>
                    )}
                    {project.topics.slice(0, 3).map((topic) => (
                      <Badge key={topic} variant="outline" className="text-xs font-light">
                        {topic}
                      </Badge>
                    ))}
                  </div>

                  {project.homepage && (
                    <div className="pt-2">
                      <button 
                        onClick={(e) => {
                          e.preventDefault()
                          e.stopPropagation()
                          window.open(project.homepage!, "_blank")
                        }}
                        aria-label={`Visit ${project.name} live website`}
                        className="inline-flex items-center text-xs tracking-wider opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                      >
                        Visit {project.name} live site
                        <ArrowUpRight className="w-3 h-3 ml-1" />
                      </button>
                    </div>
                  )}
                </div>
              </a>
            ))}
          </div>
        )}

        {!loading && projects.length > 0 && (
          <div 
            className={`text-center mt-12 sm:mt-16 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "800ms" }}
          >
            <a
              href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View all repositories on Abraham Espinoza's GitHub profile"
              className="inline-flex items-center px-6 py-3 border border-gray-300 rounded-full text-sm tracking-wider hover:bg-gray-100 transition-colors interactive"
            >
              View all GitHub repositories
              <ArrowUpRight className="w-4 h-4 ml-2" />
            </a>
          </div>
        )}
      </div>
    </section>
  )
})

ProjectsSection.displayName = "ProjectsSection"
