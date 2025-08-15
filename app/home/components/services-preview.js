"use client"

import { Code, Palette, Smartphone, Database, Bot } from "lucide-react"

export function ServicesPreview() {
  const services = [
    { name: "Marketing", icon: Code, active: false },
    { name: "UI/UX Design", icon: Palette, active: false },
    { name: "Web Dev", icon: Smartphone, active: true },
    { name: "DATA mining", icon: Database, active: false },
    { name: "AI Agent", icon: Bot, active: false },
  ]

  return (
    <section className="py-20 bg-black relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 gradient-blue-intense rounded-full blur-3xl opacity-30"></div>
      <div className="absolute top-0 right-0 w-96 h-96 gradient-blue rounded-full blur-3xl opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16" data-animation="slideUp">
          <p className="text-gray-400 text-sm mb-4">How we Work</p>
          <h2 className="font-headline text-3xl md:text-5xl font-bold text-white mb-4">From concept to creation</h2>
          <p className="text-gray-300 text-lg">here's what we've built.</p>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-4 mb-16" data-animation="fadeIn">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={service.name}
                className={`group relative w-24 h-24 rounded-full border-2 flex items-center justify-center cursor-pointer transition-all duration-500 hover:scale-110 ${
                  service.active
                    ? "bg-white border-white text-black"
                    : "border-white/30 text-white hover:border-white/60"
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Icon className="w-6 h-6" />
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs text-gray-400 whitespace-nowrap">
                  {service.name}
                </div>
              </div>
            )
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" data-animation="slideLeft">
          <div className="md:col-span-2 lg:col-span-2 bg-gray-200 h-64 rounded-lg group hover:scale-105 transition-all duration-500 cursor-pointer relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>

          <div className="bg-gray-200 h-64 rounded-lg group hover:scale-105 transition-all duration-500 cursor-pointer relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>

          <div className="bg-gray-200 h-32 rounded-lg group hover:scale-105 transition-all duration-500 cursor-pointer relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
          <div className="bg-gray-200 h-32 rounded-lg group hover:scale-105 transition-all duration-500 cursor-pointer relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/20 to-red-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
          <div className="bg-gray-200 h-32 rounded-lg group hover:scale-105 transition-all duration-500 cursor-pointer relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>

          <div className="md:col-span-2 lg:col-span-3 bg-gray-200 h-32 rounded-lg group hover:scale-105 transition-all duration-500 cursor-pointer relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
