import { useEffect, useState, useRef } from "react"

interface AnimatedNumberProps {
  number: string
  isVisible: boolean
}

export const AnimatedNumber = ({ number, isVisible }: AnimatedNumberProps) => {
  const [displayNumber, setDisplayNumber] = useState("00")
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (!isVisible || hasAnimated.current) return
    
    hasAnimated.current = true
    let current = 0
    const target = Number.parseInt(number)
    
    if (isNaN(target) || target === 0) {
      setDisplayNumber(number.padStart(2, "0"))
      return
    }
    
    const increment = Math.max(target / 30, 0.1)

    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setDisplayNumber(number.padStart(2, "0"))
        clearInterval(timer)
      } else {
        setDisplayNumber(Math.floor(current).toString().padStart(2, "0"))
      }
    }, 50)

    return () => clearInterval(timer)
  }, [isVisible, number])

  return <span className="font-mono">{displayNumber}</span>
}
