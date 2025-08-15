"use client"

import { useEffect, useState } from "react"
// import { Button } from "../components/]"

export function ServiceHero() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section className="relative min-h-screen bg-black flex items-center overflow-hidden pt-20">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
              All-in-one
              <br />
              <span className="text-blue-400">digital service</span>
              <br />
              provider
            </h1>
            <p className="text-xl text-gray-300 max-w-lg">
              From concept to launch, we provide comprehensive digital solutions that help your business thrive in the
              modern world.
            </p>
          </div>

          {/* <div className="flex flex-col sm:flex-row gap-4">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg">Start Your Project</Button>
            <Button
              variant="outline"
              className="border-gray-600 text-white hover:bg-gray-800 px-8 py-3 text-lg bg-transparent"
            >
              View Our Work
            </Button>
          </div> */}
        </div>

        <div
          className="relative"
          style={{
            transform: `translateY(${scrollY * 0.1}px)`,
          }}
        >
          <div className="relative bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 shadow-2xl">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/service%20page%201920x1024%20%20light%20mode.png-sVmj1IzPZp9xrLfDyJHL0ipe8YJRVC.jpeg"
              alt="ICE LAND Digital Service"
              className="w-full h-auto rounded-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
