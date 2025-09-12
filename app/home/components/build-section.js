"use client"

export function BuildSection() {
  return (
    <section className="min-h-screen bg-black relative overflow-hidden flex flex-col items-center justify-center">
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        {/* Main heading */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 font-sans leading-tight">
          Build smarter, launch faster.
        </h2>

        {/* Subtext */}
        <p className="text-white text-base md:text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed mb-16">
          We help brands, startups, and entrepreneurs transform ideas into powerful digital platforms - with clarity, speed, and precision.
        </p>

        {/* Publish Button */}
        <div className="relative">
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-6 px-16 rounded-2xl text-2xl transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-blue-500/50 border-2 border-blue-400 hover:shadow-blue-500/70">
            Publish
          </button>
        </div>
      </div>
    </section>
  )
}
