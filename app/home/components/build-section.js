"use client"

export function BuildSection() {
  return (
    <section className="min-h-screen bg-black relative overflow-hidden flex flex-col items-center justify-center">
      <div className="relative flex-1 z-10 h-full text-center max-w-xl mx-auto px-6"
        style={{
          backgroundImage: "url('/homePage/media/section - 6/section-6 bg_1024x1389.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat"
        }}
      >
        {/* Main heading */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl text-white mb-8 font-sans leading-tight">
          Build smarter, launch faster.
        </h2>

        {/* Subtext */}
        <p className="text-white text-base md:text-md lg:text-lg max-w-3xl mx-auto leading-relaxed mb-16">
          We help brands, startups, and entrepreneurs transform ideas into powerful digital platforms - with clarity, speed, and precision.
        </p>
      </div>
    </section>
  )
}
