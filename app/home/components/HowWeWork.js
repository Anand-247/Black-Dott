"use client"

import { useState } from "react"

const workSteps = [
  {
    id: "strategy",
    title: "Strategy",
    description: "We analyze your business goals and create a comprehensive strategy.",
    image: "/homePage/media/section-1/section-1_tab_418x875.webp",
  },
  {
    id: "research",
    title: "User Research",
    description: "Deep dive into user behavior and market analysis.",
    image: "/homePage/media/section - 4/UI_UX_Design_img_1_343x519.webp",
  },
  {
    id: "design",
    title: "UX/UI Design",
    description: "Crafting beautiful and functional user experiences.",
    image: "/homePage/media/section - 4/UI_UX_Design_img_1_343x519.webp",
  },
  {
    id: "development",
    title: "Development",
    description: "Building robust and scalable solutions.",
    image: "/development-image.png",
  },
  {
    id: "launch",
    title: "Launch",
    description: "Deploying and optimizing for maximum impact.",
    image: "/launch-image.png",
  },
]

export function HowWeWork() {
  const [activeStep, setActiveStep] = useState("design")

  return (
    <section className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Blue gradient background effects */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600 rounded-full blur-3xl opacity-30 -translate-x-1/2 translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-25 translate-x-1/2 translate-y-1/2"></div>

      <div className="relative z-10 container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gray-400 text-sm mb-2 tracking-wider uppercase">How We Work</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">From concept to creation</h2>
          <p className="text-gray-300 text-lg">Here's what we've built</p>
        </div>

        {/* Navigation Circles */}
        <div className="flex justify-center gap-4 mb-16">
          {workSteps.map((step) => (
            <button
              key={step.id}
              onClick={() => setActiveStep(step.id)}
              className={`w-16 h-16 rounded-full border-2 transition-all duration-300 flex items-center justify-center text-xs font-medium ${
                activeStep === step.id
                  ? "bg-white text-black border-white"
                  : "bg-transparent text-white border-gray-600 hover:border-white"
              }`}
            >
              {step.title
                .split(" ")
                .map((word) => word.charAt(0))
                .join("")}
            </button>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-6 grid-rows-4 gap-2 h-[500px]">
            {/* Strategy - Top Left */}
            <div
              className={`rounded-lg cursor-pointer transition-all duration-500 overflow-hidden ${
                activeStep === "strategy" ? "col-span-3 row-span-2" : "col-span-2 row-span-1"
              }`}
              onClick={() => setActiveStep("strategy")}
            >
              <div
                className="w-full h-full bg-cover bg-center flex items-end"
                style={{ backgroundImage: `url(${workSteps[0].image})` }}
              >
                <div className="bg-black bg-opacity-50 text-white p-2 w-full">
                  <span className="text-sm font-medium">Strategy</span>
                </div>
              </div>
            </div>

            {/* User Research - Top Right */}
            <div
              className={`rounded-lg cursor-pointer transition-all duration-500 overflow-hidden ${
                activeStep === "research" ? "col-span-3 row-span-2" : "col-span-2 row-span-1"
              }`}
              onClick={() => setActiveStep("research")}
            >
              <div
                className="w-full h-full bg-cover bg-center flex items-end"
                style={{ backgroundImage: `url(${workSteps[1].image})` }}
              >
                <div className="bg-black bg-opacity-50 text-white p-2 w-full">
                  <span className="text-sm font-medium">User Research</span>
                </div>
              </div>
            </div>

            {/* UX/UI Design - Center (Main) */}
            <div
              className={`rounded-lg cursor-pointer transition-all duration-500 overflow-hidden ${
                activeStep === "design" ? "col-span-4 row-span-3" : "col-span-2 row-span-2"
              }`}
              onClick={() => setActiveStep("design")}
            >
              <div
                className="w-full h-full bg-cover bg-center flex items-end"
                style={{ backgroundImage: `url(${workSteps[2].image})` }}
              >
                <div className="bg-black bg-opacity-50 text-white p-2 w-full">
                  <span className="text-sm font-medium">UX/UI Design</span>
                </div>
              </div>
            </div>

            {/* Development - Bottom Left */}
            <div
              className={`rounded-lg cursor-pointer transition-all duration-500 overflow-hidden ${
                activeStep === "development" ? "col-span-3 row-span-2" : "col-span-2 row-span-1"
              }`}
              onClick={() => setActiveStep("development")}
            >
              <div
                className="w-full h-full bg-cover bg-center flex items-end"
                style={{ backgroundImage: `url(${workSteps[3].image})` }}
              >
                <div className="bg-black bg-opacity-50 text-white p-2 w-full">
                  <span className="text-sm font-medium">Development</span>
                </div>
              </div>
            </div>

            {/* Launch - Bottom Right */}
            <div
              className={`rounded-lg cursor-pointer transition-all duration-500 overflow-hidden ${
                activeStep === "launch" ? "col-span-3 row-span-2" : "col-span-2 row-span-1"
              }`}
              onClick={() => setActiveStep("launch")}
            >
              <div
                className="w-full h-full bg-cover bg-center flex items-end"
                style={{ backgroundImage: `url(${workSteps[4].image})` }}
              >
                <div className="bg-black bg-opacity-50 text-white p-2 w-full">
                  <span className="text-sm font-medium">Launch</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
