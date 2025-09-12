"use client"

import { useEffect, useRef } from "react"

const images = [
  "homePage/media/section - 5/section_5_img_1_348x327.webp",
  "homePage/media/section - 5/section-5_img_2_503x262.webp",
  "homePage/media/section - 5/section-5_img_3_525x327.webp",
  "homePage/media/section - 5/section-5_img_4_241x158.webp",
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
      className="relative min-h-screen bg-black overflow-hidden flex items-center justify-center"
    >
      {/* Blurred Background Images */}
      <div className="absolute inset-0">
        {/* Top Left - Square shaped */}
        <div
          ref={(el) => addBoxRef(el, 0)}
          className="absolute top-16 left-16 w-32 h-32 rounded-lg overflow-hidden transition-transform duration-100 ease-out"
        >
          <img
            src={images[0]}
            alt="Portfolio 1"
            className="object-cover w-full h-full blur-sm opacity-60"
            draggable={false}
          />
        </div>
        
        {/* Top Right - Rectangular */}
        <div
          ref={(el) => addBoxRef(el, 1)}
          className="absolute top-20 right-20 w-40 h-24 rounded-lg overflow-hidden transition-transform duration-100 ease-out"
        >
          <img
            src={images[1]}
            alt="Portfolio 2"
            className="object-cover w-full h-full blur-sm opacity-60"
            draggable={false}
          />
        </div>
        
        {/* Bottom Left - Rectangular */}
        <div
          ref={(el) => addBoxRef(el, 2)}
          className="absolute bottom-20 left-20 w-36 h-28 rounded-lg overflow-hidden transition-transform duration-100 ease-out"
        >
          <img
            src={images[2]}
            alt="Portfolio 3"
            className="object-cover w-full h-full blur-sm opacity-60"
            draggable={false}
          />
        </div>
        
        {/* Bottom Right - Two images */}
        <div
          ref={(el) => addBoxRef(el, 3)}
          className="absolute bottom-16 right-16 w-32 h-20 rounded-lg overflow-hidden transition-transform duration-100 ease-out"
        >
          <img
            src={images[3]}
            alt="Portfolio 4"
            className="object-cover w-full h-full blur-sm opacity-60"
            draggable={false}
          />
        </div>
        
        {/* Additional bottom right image */}
        <div
          ref={(el) => addBoxRef(el, 4)}
          className="absolute bottom-32 right-32 w-20 h-32 rounded-lg overflow-hidden transition-transform duration-100 ease-out"
        >
          <img
            src={images[0]}
            alt="Portfolio 5"
            className="object-cover w-full h-full blur-sm opacity-60"
            draggable={false}
          />
        </div>
      </div>
      
      {/* Central Content */}
      <div className="text-center z-10 relative">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Built by us, backed by us</h2>
        <div className="text-3xl md:text-5xl font-semibold text-white">
          12 months
        </div>
      </div>
    </section>
  )
}
