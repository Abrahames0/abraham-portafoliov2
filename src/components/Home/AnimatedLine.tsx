interface AnimatedLineProps {
  isVisible: boolean
  direction?: "horizontal" | "vertical"
}

export const AnimatedLine = ({ isVisible, direction = "horizontal" }: AnimatedLineProps) => (
  <div className={`relative ${direction === "horizontal" ? "h-px w-full" : "w-px h-full"} bg-gray-200 overflow-hidden`}>
    <div
      className={`absolute inset-0 bg-black transition-transform duration-1000 ease-out ${
        isVisible
          ? "translate-x-0 translate-y-0"
          : direction === "horizontal"
            ? "-translate-x-full"
            : "-translate-y-full"
      }`}
    />
  </div>
)
