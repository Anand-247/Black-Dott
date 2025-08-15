"use client"

import { useEffect, useRef, useState } from "react"

const services = [
  { title: "Web Design", icon: "🎨", description: "Beautiful, responsive designs" },
  { title: "Development", icon: "💻", description: "Custom web applications" },
  { title: "SEO Optimization", icon: "🔍", description: "Search engine visibility" },
  { title: "E-commerce", icon: "🛒", description: "Online store solutions" },
  { title: "Mobile Apps", icon: "📱", description: "iOS & Android development" },
  { title: "Branding", icon: "✨", description: "Complete brand identity" },
  { title: "Analytics", icon: "📊", description: "Data-driven insights" },
  { title: "Support", icon: "🛠️", description: "24/7 technical support" },
  { title: "Hosting", icon: "☁️", description: "Reliable cloud hosting" },
  { title: "Security", icon: "🔒", description: "Advanced protection" },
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
    <section className="py-20 bg-black relative overflow-hidden">
      {/* Animated gradient background */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(59, 130, 246, 0.15), transparent 40%)`,
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Everything you Need to
            <br />
            <span className="text-blue-400">Build, Launch, and Scale</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive digital solutions designed to take your business from concept to success.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-16">
          {services.map((service, index) => (
            <div
              key={index}
              ref={(el) => (cardRefs.current[index] = el)}
              className={`bg-gray-900 rounded-xl p-6 text-center hover:bg-gray-800 transition-all duration-500 cursor-pointer group ${
                visibleCards.includes(index)
                  ? "opacity-100 translate-y-0 scale-100"
                  : "opacity-0 translate-y-10 scale-95"
              }`}
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-white font-semibold mb-2">{service.title}</h3>
              <p className="text-gray-400 text-sm">{service.description}</p>
            </div>
          ))}
        </div>

        {/* Flowing gradient elements */}
        <div className="relative h-32 mb-16">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 rounded-full blur-3xl opacity-20 animate-pulse" />
          <div
            className="absolute inset-0 bg-gradient-to-l from-orange-500 via-purple-600 to-blue-600 rounded-full blur-2xl opacity-30 animate-pulse"
            style={{ animationDelay: "1s" }}
          />
        </div>

        <div className="bg-gradient-to-br from-purple-900/50 to-blue-900/50 rounded-2xl p-8 text-center backdrop-blur-sm border border-purple-500/20">
          <h3 className="text-3xl font-bold text-white mb-4">Create, Deploy, and Scale with Confidence</h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Our integrated platform provides everything you need to bring your digital vision to life, from initial
            concept to global scale.
          </p>
          <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105">
            Start Building Today
          </button>
        </div>
      </div>
    </section>
  )
}
