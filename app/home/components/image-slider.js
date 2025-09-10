"use client"

import { useState } from "react"

export function ImageSlider() {
  const [activeIndex, setActiveIndex] = useState(2) // SEO is initially active (index 2)
  const [isAnimating, setIsAnimating] = useState(false)

  const services = [
    {
      name: "Design",
      image: "/homePage/media/section-3/design.webp",
    },
    {
      name: "Database Designing",
      image: "/homePage/media/section-3/database.webp",
    },
    {
      name: "SEO",
      image: "/homePage/media/section-3/seo.webp",
    },
    {
      name: "Content Writing",
      image: "/homePage/media/section-3/content-writing.webp",
    },
    {
      name: "Marketing",
      image: "/homePage/media/section-3/marketing.webp",
    },
  ]

  const handleBoxClick = (index) => {
    if (isAnimating || index === activeIndex) return

    setIsAnimating(true)
    setActiveIndex(index)

    // Reset animation state after transition
    setTimeout(() => setIsAnimating(false), 500)
  }

  return (
    <div className="bg-black text-white min-h-screen w-full flex flex-col">
      {/* Header Text */}
      <div className="pt-16 pb-8 px-8 w-full">
        <h1 className="text-4xl md:text-5xl max-w-7xl mx-auto font-bold leading-tight">
          Crafting clarity from complexity one idea, one solution, one success at a time.
        </h1>
      </div>

      {/* 5 Box Gallery */}
      <div className="flex-1 flex items-center justify-center px-8 py-8">
        <div className="flex items-center justify-center gap-2 max-w-6xl w-full h-96">
          {services.map((service, index) => (
            <div
              key={index}
              className={`
                relative cursor-pointer transition-all duration-500 ease-in-out h-full
                ${index === activeIndex ? "flex-[3] opacity-100" : "flex-[0.5] opacity-80 hover:opacity-90"}
                ${isAnimating ? "pointer-events-none" : ""}
              `}
              onClick={() => handleBoxClick(index)}
            >
              <div className="w-full h-full bg-gray-800 rounded-lg overflow-hidden relative">
                <img
                  src={service.image || "/placeholder.svg"}
                  alt={service.name}
                  className="w-full h-full object-cover transition-transform duration-500"
                />

                {/* Service Name Overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3
                    className={`
                    font-semibold transition-all duration-500
                    ${index === activeIndex ? "text-2xl text-white" : "text-sm text-gray-300"}
                  `}
                  >
                    {service.name}
                  </h3>
                </div>

                {/* Hover Effect */}
                {index !== activeIndex && (
                  <div className="absolute inset-0 bg-black bg-opacity-40 transition-opacity duration-300 hover:bg-opacity-20" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="pb-8 px-8">
        <div className="flex justify-center gap-8 text-sm">
          {services.map((service, index) => (
            <span
              key={index}
              className={`
                transition-colors cursor-pointer
                ${index === activeIndex ? "text-white font-semibold" : "text-gray-400 hover:text-white"}
              `}
              onClick={() => handleBoxClick(index)}
            >
              {service.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
