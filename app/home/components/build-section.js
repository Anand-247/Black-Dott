"use client"



export function BuildSection() {
  return (
    <section className="min-h-screen bg-black relative overflow-hidden flex items-center justify-center">
      {/* Grid pattern background */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        {/* Logo/Icon */}
        <div className="mb-12 flex justify-center">
          <div className="relative">
            <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 p-6 shadow-2xl">
              <div className="w-full h-full relative">
                {/* Geometric F shape */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className="w-12 h-16 bg-white rounded-sm relative">
                      <div className="absolute top-0 left-0 w-8 h-3 bg-blue-600"></div>
                      <div className="absolute top-6 left-0 w-6 h-3 bg-blue-600"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Red accent element */}
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-red-500 rounded-lg transform rotate-12"></div>
          </div>
        </div>

        {/* Main heading */}
        <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 font-sans">Build smarter, launch faster.</h2>

        {/* Subtext */}
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          We help startups and enterprises build, test, and launch digital products with speed and precision. From
          concept to deployment in record time.
        </p>
      </div>
    </section>
  )
}
