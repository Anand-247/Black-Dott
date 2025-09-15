"use client"

import { useEffect, useRef, useState } from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const services = [
  { title: "Website Development", description: "Custom web solutions" },
  { title: "App Development", description: "Mobile & web apps" },
  { title: "UI/UX Design", description: "User-centered design" },
  { title: "Custom Software", description: "Tailored solutions" },
  { title: "Digital Strategy", description: "Growth planning" },
  { title: "Data Mining & Analytics", description: "Insights & reporting" },
  { title: "Maintenance & Support", description: "Ongoing support" },
  { title: "Website Optimization & Security Development", description: "Performance & security" },
  { title: "Branding & Visual Identity", description: "Brand development" },
  { title: "Marketing Strategy", description: "Growth marketing" },
]

export function ServicesGrid() {
  const [visibleCards, setVisibleCards] = useState([])
  const cardRefs = useRef([])
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  useEffect(() => {
    const observers = cardRefs.current.map((ref, index) => {
      if (!ref) return null

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setVisibleCards((prev) => [...prev, index])
            }, index * 100)
          }
        },
        { threshold: 0.3 },
      )

      observer.observe(ref)
      return observer
    })

    return () => {
      observers.forEach((observer) => observer?.disconnect())
    }
  }, [])

  return (
    <section className="min-h-screen bg-black relative overflow-hidden"
      style={{
        backgroundImage: "url('/servicesPage/media/section-3_bg_1131x1131.webp')",
        backgroundSize: "contain",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-8 leading-tight">
            Everything you Need to
            <br />
            Build, Launch, and Scale
          </h1>
        </div>

        <div className="grid grid-cols-5 gap-4 mb-20 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              ref={(el) => (cardRefs.current[index] = el)}
              className={`bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-gray-700/50 transition-all duration-500 cursor-pointer group border border-gray-700/30 min-h-[180px] flex flex-col justify-center ${
                visibleCards.includes(index)
                  ? "opacity-100 translate-y-0 scale-100"
                  : "opacity-0 translate-y-10 scale-95"
              }`}
            >
              <h3 className="text-white font-medium text-sm mb-2 leading-tight">{service.title}</h3>
              <p className="text-gray-400 text-xs">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="relative">
          <div className="w-full flex backdrop-blur-sm overflow-auto space-x-36" opts={{ align: "start" }}>
              {[0, 1, 2].map((i) => (
                <div key={i} className="">
                  <div className=" bg-gray-800/30 min-w-[800px] rounded-2xl p-12 text-center backdrop-blur-sm border border-purple-500/20 relative overflow-hidden h-full">
                    <div className="relative z-10">
                      <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">
                        Create, Deploy,
                        <br />
                        and scale with Cortado
                      </h2>

                      <div className="bg-gray-900 rounded-lg p-4 mt-8 max-w-2xl mx-auto">
                        <div className="flex items-center space-x-2 mb-4">
                          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        </div>
                        <div className="bg-black rounded p-4 text-left">
                          <div className="text-gray-400 text-sm font-mono">
                            <div className="text-purple-400">// Cortado Platform</div>
                            <div className="text-blue-400 mt-2">
                              console.log(<span className="text-green-400">"Ready to deploy!"</span>)
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  )
}
  