"use client"

import { ArrowRight } from "lucide-react"

export function CallToAction() {
  return (
    <section className="py-20 bg-black relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 w-96 h-96 gradient-blue-intense rounded-full blur-3xl opacity-40 -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center" data-animation="zoomIn">
        <h2 className="font-headline text-3xl md:text-5xl font-bold text-white mb-6">Ready to start your project?</h2>
        <p className="text-xl text-gray-300 mb-8">Let's bring your ideas to life with our expert team</p>
        <button className="group bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 flex items-center gap-2 mx-auto">
          Get Started Today
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </section>
  )
}
