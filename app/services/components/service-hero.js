"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"

export function ServiceHero() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section className="relative min-h-screen bg-black flex items-center overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
                All-in-one
                <br />
                <span className="text-white">digital service</span>
                <br />
                provider
              </h1>
              <p className="text-lg text-gray-300 max-w-lg leading-relaxed">
                From startups to global brands, teams are trading complexity for creativity.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg font-medium">
                Explore Services
              </Button>
            </div>
          </div>

          <div
            className="relative"
            style={{
              transform: `translateY(${scrollY * 0.1}px)`,
            }}
          >
            <div className="relative rounded-2xl shadow-2xl overflow-hidden">
              <img
                src="/services page/media/section-1 banner_971x673.webp"
                alt="ICE LAND - Experience the excitement of the slopes and the cozy atmosphere of the mountain lifestyle"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
