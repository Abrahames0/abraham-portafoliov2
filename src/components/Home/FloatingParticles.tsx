import { useState, useEffect } from "react"
import { useIsMobile } from "@/hooks"

interface Particle {
  id: number
  left: number
  top: number
  duration: number
  delay: number
}

export const FloatingParticles = () => {
  const isMobile = useIsMobile()
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    const generatedParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      duration: 3 + Math.random() * 4,
      delay: Math.random() * 2,
    }))
    setParticles(generatedParticles)
  }, [])

  if (isMobile || particles.length === 0) return null

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute w-1 h-1 bg-gray-300 rounded-full opacity-40"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            animation: `float ${particle.duration}s ease-in-out infinite ${particle.delay}s`,
          }}
        />
      ))}
    </div>
  )
}
