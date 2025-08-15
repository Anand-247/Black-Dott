"use client"

import { Target, Users, Award, Lightbulb } from "lucide-react"

export function AboutContent() {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description:
        "To empower businesses with cutting-edge digital solutions that drive growth and success in the modern world.",
    },
    {
      icon: Users,
      title: "Our Team",
      description:
        "A diverse group of talented professionals united by our passion for innovation and excellence in digital craftsmanship.",
    },
    {
      icon: Award,
      title: "Our Quality",
      description:
        "We maintain the highest standards in every project, ensuring pixel-perfect designs and robust, scalable solutions.",
    },
    {
      icon: Lightbulb,
      title: "Our Innovation",
      description:
        "We stay ahead of technology trends, constantly learning and adapting to provide the most advanced solutions.",
    },
  ]

  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Story Section */}
        <div className="mb-20" data-animation="slideUp">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-white mb-8">Our Story</h2>
            <p className="text-lg text-gray-300 mb-6">
              Founded in 2020, Black Dott emerged from a simple belief: that every business deserves access to
              world-class digital solutions. What started as a small team of passionate developers has grown into a
              full-service digital agency serving clients worldwide.
            </p>
            <p className="text-lg text-gray-300">
              We've helped over 200+ businesses transform their digital presence, from startups taking their first steps
              online to established enterprises modernizing their technology stack. Our commitment to excellence and
              innovation drives everything we do.
            </p>
          </div>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <div
                key={value.title}
                className="group bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-8 hover:border-blue-500/50 transition-all duration-500 hover:scale-105"
                data-animation="slideLeft"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-headline text-xl font-bold text-white mb-4">{value.title}</h3>
                <p className="text-gray-300">{value.description}</p>
              </div>
            )
          })}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center" data-animation="fadeIn">
          {[
            { number: "200+", label: "Projects Completed" },
            { number: "50+", label: "Happy Clients" },
            { number: "4+", label: "Years Experience" },
            { number: "24/7", label: "Support Available" },
          ].map((stat, index) => (
            <div key={stat.label} className="group">
              <div className="text-3xl md:text-4xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">
                {stat.number}
              </div>
              <div className="text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
