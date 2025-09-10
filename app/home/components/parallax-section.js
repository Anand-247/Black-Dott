"use client"

import { useEffect, useRef } from "react"

const images = [
  "homePage/media/section - 4/UI_UX_Design_img_1_343x519.webp",
  "homePage/media/section - 4/UI_UX_Design_img_3_1410x2250.webp",
  "homePage/media/section - 4/UI_UX_Design_img_5_1410x2250.webp",
  "homePage/media/section - 4/UI_UX_Design_img_1_343x519.webp",
]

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
      {/* Floating Images - Four Corners */}
      {/* Top Left */}
      <div
        ref={(el) => addBoxRef(el, 0)}
        className="absolute top-8 left-8 w-32 h-32 rounded-lg overflow-hidden shadow-lg transition-transform duration-100 ease-out bg-gray-600"
      >
        <img
          src={images[0]}
          alt="Portfolio 1"
          className="object-cover w-full h-full"
          draggable={false}
        />
      </div>
      {/* Top Right */}
      <div
        ref={(el) => addBoxRef(el, 1)}
        className="absolute top-8 right-8 w-32 h-32 rounded-lg overflow-hidden shadow-lg transition-transform duration-100 ease-out bg-gray-600"
      >
        <img
          src={images[1]}
          alt="Portfolio 2"
          className="object-cover w-full h-full"
          draggable={false}
        />
      </div>
      {/* Bottom Left */}
      <div
        ref={(el) => addBoxRef(el, 2)}
        className="absolute bottom-8 left-8 w-32 h-32 rounded-lg overflow-hidden shadow-lg transition-transform duration-100 ease-out bg-gray-600"
      >
        <img
          src={images[2]}
          alt="Portfolio 3"
          className="object-cover w-full h-full"
          draggable={false}
        />
      </div>
      {/* Bottom Right */}
      <div
        ref={(el) => addBoxRef(el, 3)}
        className="absolute bottom-8 right-8 w-32 h-32 rounded-lg overflow-hidden shadow-lg transition-transform duration-100 ease-out bg-gray-600"
      >
        <img
          src={images[3]}
          alt="Portfolio 4"
          className="object-cover w-full h-full"
          draggable={false}
        />
      </div>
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
