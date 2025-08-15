"use client"

import { useEffect } from "react"

export function AnimationProvider({ children }) {
  useEffect(() => {
    // Scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const element = entry.target
          const animationType = element.dataset.animation

          if (typeof window !== "undefined" && window.anime && animationType) {
            switch (animationType) {
              case "slideUp":
                window.anime({
                  targets: element,
                  translateY: [50, 0],
                  opacity: [0, 1],
                  duration: 800,
                  easing: "easeOutExpo",
                })
                break
              case "slideLeft":
                window.anime({
                  targets: element,
                  translateX: [100, 0],
                  opacity: [0, 1],
                  duration: 800,
                  easing: "easeOutExpo",
                })
                break
              case "slideRight":
                window.anime({
                  targets: element,
                  translateX: [-100, 0],
                  opacity: [0, 1],
                  duration: 800,
                  easing: "easeOutExpo",
                })
                break
              case "zoomIn":
                window.anime({
                  targets: element,
                  scale: [0.8, 1],
                  opacity: [0, 1],
                  duration: 800,
                  easing: "easeOutExpo",
                })
                break
              case "fadeIn":
                window.anime({
                  targets: element,
                  opacity: [0, 1],
                  duration: 800,
                  easing: "easeOutExpo",
                })
                break
              case "rotate":
                window.anime({
                  targets: element,
                  rotate: [180, 0],
                  opacity: [0, 1],
                  duration: 1000,
                  easing: "easeOutExpo",
                })
                break
            }
          }
        }
      })
    }, observerOptions)

    // Wait for DOM to be ready
    const initializeObserver = () => {
      const animatedElements = document.querySelectorAll("[data-animation]")
      animatedElements.forEach((el) => observer.observe(el))
    }

    // Initialize after a short delay
    const timer = setTimeout(initializeObserver, 100)

    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [])

  return <>{children}</>
}
