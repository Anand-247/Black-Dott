"use client"

import { useEffect, useRef } from "react"

export function ParallaxSection() {
  const sectionRef = useRef(null)
  const boxesRef = useRef([])

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return

      const rect = sectionRef.current.getBoundingClientRect()
      const scrollProgress = Math.max(
        0,
        Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)),
      )

      boxesRef.current.forEach((box, index) => {
        if (box) {
          // Different movement speeds and directions for each box
          const speed = (index % 2 === 0 ? 1 : -1) * (0.5 + index * 0.2)
          const translateY = scrollProgress * speed * 50
          const translateX = scrollProgress * speed * 20

          box.style.transform = `translate(${translateX}px, ${translateY}px)`
        }
      })
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll() // Initial call

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const addBoxRef = (el, index) => {
    if (el) {
      boxesRef.current[index] = el
    }
  }

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-gray-800 overflow-hidden flex items-center justify-center"
    >
      {/* Floating Boxes */}
      <div
        ref={(el) => addBoxRef(el, 0)}
        className="absolute top-20 left-20 w-32 h-32 bg-gray-600 rounded-lg transition-transform duration-100 ease-out"
      />
      <div
        ref={(el) => addBoxRef(el, 1)}
        className="absolute top-16 right-20 w-40 h-24 bg-gray-600 rounded-lg transition-transform duration-100 ease-out"
      />
      <div
        ref={(el) => addBoxRef(el, 2)}
        className="absolute bottom-32 left-16 w-48 h-32 bg-gray-600 rounded-lg transition-transform duration-100 ease-out"
      />
      <div
        ref={(el) => addBoxRef(el, 3)}
        className="absolute bottom-40 right-32 w-28 h-28 bg-gray-600 rounded-lg transition-transform duration-100 ease-out"
      />
      <div
        ref={(el) => addBoxRef(el, 4)}
        className="absolute bottom-20 right-16 w-36 h-48 bg-gray-600 rounded-lg transition-transform duration-100 ease-out"
      />
      <div
        ref={(el) => addBoxRef(el, 5)}
        className="absolute top-1/2 left-8 w-24 h-40 bg-gray-600 rounded-lg transition-transform duration-100 ease-out"
      />
      <div
        ref={(el) => addBoxRef(el, 6)}
        className="absolute top-1/3 right-8 w-32 h-20 bg-gray-600 rounded-lg transition-transform duration-100 ease-out"
      />

      {/* Central Content */}
      <div className="text-center z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Built by us, backed by us</h2>
        <div className="text-3xl md:text-4xl font-semibold text-white">
          12 months <span className="text-red-500 text-lg font-normal">no extra cost.</span>
        </div>
      </div>
    </section>
  )
}
