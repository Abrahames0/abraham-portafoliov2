import { useEffect, useState } from "react"
import { useIsMobile } from "@/hooks"

export const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const isMobile = useIsMobile()

  useEffect(() => {
    if (isMobile) return

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    const handleMouseDown = () => setIsClicking(true)
    const handleMouseUp = () => setIsClicking(false)

    const handleMouseEnter = () => setIsHovering(true)
    const handleMouseLeave = () => setIsHovering(false)

    window.addEventListener("mousemove", updateMousePosition)
    window.addEventListener("mousedown", handleMouseDown)
    window.addEventListener("mouseup", handleMouseUp)

    const interactiveElements = document.querySelectorAll('button, a, [role="button"], .interactive')
    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnter)
      el.addEventListener("mouseleave", handleMouseLeave)
    })

    return () => {
      window.removeEventListener("mousemove", updateMousePosition)
      window.removeEventListener("mousedown", handleMouseDown)
      window.removeEventListener("mouseup", handleMouseUp)
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter)
        el.removeEventListener("mouseleave", handleMouseLeave)
      })
    }
  }, [isMobile])

  if (isMobile) return null

  return (
    <>
      <div
        className={`fixed pointer-events-none z-50 transition-all duration-300 ease-out ${
          isHovering ? "scale-150" : "scale-100"
        } ${isClicking ? "scale-75" : ""}`}
        style={{
          left: mousePosition.x - 6,
          top: mousePosition.y - 6,
        }}
      >
        <div className="w-3 h-3 bg-black rounded-full" />
      </div>
      <div
        className={`fixed pointer-events-none z-40 transition-all duration-500 ease-out ${
          isHovering ? "scale-150 opacity-30" : "scale-100 opacity-20"
        }`}
        style={{
          left: mousePosition.x - 20,
          top: mousePosition.y - 20,
        }}
      >
        <div className="w-10 h-10 border border-black rounded-full" />
      </div>
    </>
  )
}
