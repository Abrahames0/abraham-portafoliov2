import { forwardRef, useState, useEffect } from "react"
import { useIsMobile } from "@/hooks"
import { AnimatedNumber } from "../AnimatedNumber"
import { AnimatedLine } from "../AnimatedLine"

interface MusicSectionProps {
  isVisible: boolean
}

interface MusicBar {
  height: number
  duration: number
  delay: number
}

const musicSection = {
  title: "AMBIENT_SOUNDS",
  description: "Curated playlist that inspires my creative process",
  playlistUrl: "https://embed.music.apple.com/mx/playlist/favorite-songs/pl.u-AZUxMAVmlP?l=en-GB",
}

export const MusicSection = forwardRef<HTMLDivElement, MusicSectionProps>(({ isVisible }, ref) => {
  const isMobile = useIsMobile()
  const [musicBars, setMusicBars] = useState<MusicBar[]>([])

  useEffect(() => {
    const barCount = isMobile ? 8 : 12
    const bars = Array.from({ length: barCount }).map(() => ({
      height: Math.random() * 100 + 20,
      duration: 0.5 + Math.random() * 1,
      delay: Math.random() * 0.5,
    }))
    setMusicBars(bars)
  }, [isMobile])

  return (
    <section id="music" ref={ref} className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-3">
            <div
              className={`space-y-4 text-center lg:text-left transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              <div className="text-xs sm:text-sm font-mono opacity-60 tracking-wider">
                <AnimatedNumber number="4" isVisible={isVisible} />
                <span className="ml-3">MUSIC</span>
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
                Sounds that <span className="italic">inspire</span> creativity
              </h2>
              <p className="text-base sm:text-lg font-light leading-relaxed opacity-80 max-w-2xl mx-auto lg:mx-0 text-center lg:text-left">
                Music is an essential part of my creative process. This carefully curated playlist accompanies me
                during coding sessions and design explorations.
              </p>
            </div>

            <div
              className={`transition-all duration-1000 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              <div className="relative group">
                <div className="hidden sm:block absolute -top-4 -left-4 w-6 sm:w-8 h-6 sm:h-8 border border-gray-300 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500" />
                <div className="hidden sm:block absolute -bottom-4 -right-4 w-4 sm:w-6 h-4 sm:h-6 bg-black rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100" />

                <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-500">
                  <div className="flex flex-col sm:flex-row items-center justify-between mb-4 sm:mb-6 space-y-4 sm:space-y-0">
                    <div className="text-center sm:text-left">
                      <h3 className="text-lg sm:text-xl font-light mb-2">Creative Flow</h3>
                      <p className="text-xs sm:text-sm font-mono opacity-60 tracking-wider">APPLE MUSIC PLAYLIST</p>
                    </div>
                  </div>
                  {/* Apple Music iframe */}
                  <div className="relative overflow-hidden rounded-lg sm:rounded-xl">
                    <iframe
                      allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write"
                      frameBorder="0"
                      height={isMobile ? "350" : "450"}
                      style={{
                        width: "100%",
                        maxWidth: "660px",
                        overflow: "hidden",
                        borderRadius: isMobile ? "8px" : "12px",
                      }}
                      sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"
                      src={musicSection.playlistUrl}
                      className="transition-all duration-500 hover:scale-[1.02] mx-auto"
                    />
                  </div>

                  <div className="flex items-end justify-center space-x-1 mt-4 sm:mt-6 h-6 sm:h-8">
                    {musicBars.map((bar, i) => (
                      <div
                        key={i}
                        className="bg-linear-to-t from-purple-500 to-pink-500 rounded-full opacity-60"
                        style={{
                          width: isMobile ? "2px" : "3px",
                          height: `${bar.height}%`,
                          animation: `musicBar ${bar.duration}s ease-in-out infinite alternate ${bar.delay}s`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`grid grid-cols-3 gap-4 sm:gap-8 transition-all duration-1000 delay-600 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-light mb-2">
                  <AnimatedNumber number="385" isVisible={isVisible} />
                </div>
                <div className="text-xs sm:text-sm font-mono opacity-60">TRACKS</div>
              </div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-light mb-2">23h y 23m</div>
                <div className="text-xs sm:text-sm font-mono opacity-60">DURATION</div>
              </div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-light mb-2">∞</div>
                <div className="text-xs sm:text-sm font-mono opacity-60">INSPIRATION</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
})

MusicSection.displayName = "MusicSection"
