"use client"

import { useEffect } from "react"
import { ArrowRight, Play } from "lucide-react"

export function HeroSection() {
  useEffect(() => {
    if (typeof window !== "undefined" && window.anime) {
      window.anime
        .timeline({
          easing: "easeOutExpo",
          duration: 800,
        })
        .add({
          targets: ".hero-title",
          translateY: [100, 0],
          opacity: [0, 1],
          delay: 200,
        })
        .add(
          {
            targets: ".hero-subtitle",
            translateY: [50, 0],
            opacity: [0, 1],
            delay: 100,
          },
          "-=600",
        )
        .add(
          {
            targets: ".hero-buttons",
            translateY: [30, 0],
            opacity: [0, 1],
            delay: 50,
          },
          "-=500",
        )
        .add(
          {
            targets: ".hero-shapes",
            scale: [0, 1],
            opacity: [0, 1],
            delay: window.anime.stagger(100),
          },
          "-=400",
        )

      window.anime({
        targets: ".floating-shape",
        translateY: [-10, 10],
        duration: 3000,
        direction: "alternate",
        loop: true,
        easing: "easeInOutSine",
        delay: window.anime.stagger(500),
      })
    }
  }, [])

  return (
    <section className="relative items-center justify-center overflow-hidden bg-black">
      {/* <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 gradient-blue-intense rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 gradient-blue rounded-full blur-3xl opacity-20"></div>
      </div> */}

      <div className=" min-h-screen relative z-10 max-w-7xl content-center m-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="hero-title font-headline text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 opacity-0">
          A hub for all your
          <br />
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            freelance needs
          </span>
        </h1>

        <p className="hero-subtitle text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto opacity-0">
          start your journey with us
        </p>

        <div className="hero-buttons flex flex-col sm:flex-row gap-4 justify-center items-center opacity-0">
          <button className="group bg-white text-black px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 flex items-center gap-2">
            Work Flow
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="group bg-transparent border border-white/30 text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/10 transition-all duration-300 flex items-center gap-2">
            Contact us
            <Play className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  )
}
