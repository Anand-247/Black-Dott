"use client"

import { useEffect, useRef, useState } from "react"

const features = [
  {
    title: "Speed Meets Simplicity",
    description:
      "We're redefining the way you think about digital solutions. Our streamlined approach ensures rapid delivery without compromising on quality or functionality.",
    image: "/services page/media/section_2_speed_meets_720x544.mp4",
  },
  {
    title: "Your First 12 Months, Fully Covered",
    description:
      "Complete peace of mind with our comprehensive 12-month coverage including updates, maintenance, and dedicated support.",
    features: ["24/7 Technical Support", "Regular Updates", "Performance Analytics", "Security Monitoring"],
    image: "/services page/media/Section_2_SEO-Friendly_800x600.mp4",
  },
  {
    title: "Fully SEO-Friendly, Built with Modern Technology",
    description:
      "Every project is optimized for search engines from day one, using cutting-edge technology and best practices for maximum visibility.",
    image: "/services page/media/section_2_Strategic Partnership_2160x3840.mp4",
  },
  {
    title: "Strategic Partnership & Ongoing Support",
    description:
      "More than just service providers, we become your strategic partners, offering ongoing consultation, support, and growth strategies.",
    image: "/services page/media/section_2_speed_meets_720x544.mp4",
  },
]

export function WhyDifferent() {
  const [visibleItems, setVisibleItems] = useState([])
  const itemRefs = useRef([])

  useEffect(() => {
    const observers = itemRefs.current.map((ref, index) => {
      if (!ref) return null

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleItems((prev) => [...prev, index])
          }
        },
        { threshold: 0.2 },
      )

      observer.observe(ref)
      return observer
    })

    return () => {
      observers.forEach((observer) => observer?.disconnect())
    }
  }, [])

  return (
    <section 
      className="py-20 bg-black"
      style={{
        backgroundImage: "url('/services page/section-2-bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">Why We're Different</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We're not just another digital agency. We're your partners in creating exceptional digital experiences that
            drive real business results.
          </p>
        </div>

        <div className="space-y-32">
          {features.map((feature, index) => (
            <div
              key={index}
              ref={(el) => (itemRefs.current[index] = el)}
              className={`grid lg:grid-cols-2 gap-12 items-center transition-all duration-1000 ${
                visibleItems.includes(index) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
              } ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}
            >
              <div className={`space-y-6 ${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                <h3 className="text-3xl lg:text-4xl font-bold text-white">{feature.title}</h3>
                <p className="text-lg text-gray-300 leading-relaxed">{feature.description}</p>
                {feature.features && (
                  <ul className="space-y-3">
                    {feature.features.map((item, i) => (
                      <li key={i} className="flex items-center text-gray-300">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mr-3" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className={`${index % 2 === 1 ? "lg:col-start-1" : ""}`}>
                <div className="bg-gray-800 rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
                  <video
                    src={feature.image || "/placeholder.svg"}
                    alt={feature.title}
                    playsInline
                    autoPlay
                    loop
                    muted
                    className="w-full h-80 object-cover rounded-lg"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
