import { useEffect, useState, useRef } from "react"

interface AnimatedTextProps {
  children: string
  delay?: number
  className?: string
}

export const AnimatedText = ({ children, delay = 0, className = "" }: AnimatedTextProps) => {
  const [displayText, setDisplayText] = useState("")
  const [isAnimating, setIsAnimating] = useState(true)
  const indexRef = useRef(0)
  const hasStarted = useRef(false)

  useEffect(() => {
    if (hasStarted.current) return
    
    const startTimer = setTimeout(() => {
      hasStarted.current = true
      
      const animateText = () => {
        if (indexRef.current < children.length) {
          indexRef.current++
          setDisplayText(children.slice(0, indexRef.current))
          setTimeout(animateText, 40)
        } else {
          setIsAnimating(false)
        }
      }
      
      animateText()
    }, delay)

    return () => clearTimeout(startTimer)
  }, [children, delay])

  return (
    <span className={`inline-block ${className}`}>
      {displayText}
      {isAnimating && displayText.length < children.length && <span className="animate-pulse">|</span>}
    </span>
  )
}
