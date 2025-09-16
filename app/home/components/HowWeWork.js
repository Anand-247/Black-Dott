"use client"

import { useState } from "react"

const workSteps = [
  {
    id: "strategy",
    title: "Strategy",
    description: "We analyze your business goals and create a comprehensive strategy.",
  },
  {
    id: "research",
    title: "User Research",
    description: "Deep dive into user behavior and market analysis.",
  },
  {
    id: "design",
    title: "UX/UI Design",
    description: "Crafting beautiful and functional user experiences.",
  },
  {
    id: "development",
    title: "Development",
    description: "Building robust and scalable solutions.",
  },
  {
    id: "launch",
    title: "Launch",
    description: "Deploying and optimizing for maximum impact.",
  },
]

const projectShowcase = [
  {
    id: 1,
    title: "Mobile App Design",
    image: "/modern-mobile-app-interface-dark-theme.jpg",
  },
  {
    id: 2,
    title: "Dashboard Analytics",
    image: "/analytics-dashboard.png",
  },
  {
    id: 3,
    title: "Brand Identity",
    image: "/brand-identity-design-colorful-modern.jpg",
  },
  {
    id: 4,
    title: "Web Application",
    image: "/web-application-interface-clean-design.jpg",
  },
  {
    id: 5,
    title: "E-commerce Platform",
    image: "/ecommerce-website-product-showcase.jpg",
  },
  {
    id: 6,
    title: "Marketing Campaign",
    image: "/marketing-campaign-design-vibrant-colors.jpg",
  },
]

export function HowWeWork() {
  const [activeStep, setActiveStep] = useState("design")

  return (
    <section className="min-h-screen bg-black text-white relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600 rounded-full blur-[120px] opacity-20 -translate-x-1/3 translate-y-1/3"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500 rounded-full blur-[100px] opacity-15 translate-x-1/3 translate-y-1/3"></div>
      <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] bg-blue-400 rounded-full blur-[80px] opacity-10 -translate-x-1/2 -translate-y-1/2"></div>

      <div className="relative z-10 container mx-auto px-4 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gray-400 text-sm mb-4 tracking-[0.2em] uppercase font-medium">How We Work</p>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-balance">From concept to creation</h2>
          <p className="text-gray-300 text-xl">Here's what we've built</p>
        </div>

        <div className="flex justify-center items-center mb-20 -space-x-4">
          {workSteps.map((step, index) => (
            <button
              key={step.id}
              onClick={() => setActiveStep(step.id)}
              className={`w-20 h-20 rounded-full border-2 transition-all duration-300 flex items-center justify-center text-sm font-medium relative z-10 ${
                activeStep === step.id
                  ? "bg-white text-black border-white scale-110 z-20"
                  : "bg-black text-white border-gray-500 hover:border-white hover:scale-105"
              }`}
              style={{ zIndex: activeStep === step.id ? 20 : 10 - index }}
            >
              <span className="text-center leading-tight">
                {step.title.split(" ").map((word, i) => (
                  <div key={i} className="block text-xs">
                    {word}
                  </div>
                ))}
              </span>
            </button>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-3 grid-rows-2 gap-6 max-w-3xl mx-auto">
            {projectShowcase.map((project) => (
              <div
                key={project.id}
                className="aspect-square rounded-2xl overflow-hidden group cursor-pointer transform transition-all duration-500 hover:scale-105"
              >
                <div
                  className="w-full h-full bg-cover bg-center relative"
                  style={{ backgroundImage: `url(${project.image})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:from-black/60"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-lg font-bold text-white">{project.title}</h3>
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
