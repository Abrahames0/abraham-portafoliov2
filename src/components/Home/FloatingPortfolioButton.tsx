import { useState } from "react"
import { Sparkles, X } from "lucide-react"

interface FloatingPortfolioButtonProps {
  portfolioUrl: string
  label?: string
}

export const FloatingPortfolioButton = ({ 
  portfolioUrl = "https://v1.abrahames.dev",
  label = "View Portfolio v1"
}: FloatingPortfolioButtonProps) => {
  const [isHovered, setIsHovered] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)

  if (isDismissed) return null

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2">
      <div 
        className={`
          bg-black text-white text-sm px-4 py-2 rounded-full
          transition-all duration-300 whitespace-nowrap
          ${isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4 pointer-events-none"}
        `}
      >
        {label}
      </div>
      <a
        href={portfolioUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`
          relative group flex items-center justify-center
          w-14 h-14 rounded-full
          bg-linear-to-br from-gray-900 to-gray-700
          text-white shadow-lg
          transition-all duration-300 ease-out
          hover:scale-110 hover:shadow-xl
          hover:from-gray-800 hover:to-gray-600
          interactive
        `}
      >
        <span className="absolute inset-0 rounded-full bg-gray-900 animate-ping opacity-20" />
        
        <Sparkles className="w-6 h-6 relative z-10" />

        <span className="absolute -top-1 -right-1 bg-white text-black text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow-md">
          v1
        </span>
      </a>

      <button
        onClick={() => setIsDismissed(true)}
        className={`
          absolute -top-2 -left-2
          w-5 h-5 rounded-full
          bg-gray-200 hover:bg-gray-300
          flex items-center justify-center
          transition-all duration-200
          ${isHovered ? "opacity-100 scale-100" : "opacity-0 scale-75"}
        `}
        aria-label="Cerrar"
      >
        <X className="w-3 h-3 text-gray-600" />
      </button>
    </div>
  )
}
