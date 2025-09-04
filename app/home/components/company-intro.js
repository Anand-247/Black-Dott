"use client"
// import heroImage from "../assets/hero.png"


export function CompanyIntro() {
  return (
    <section
      className="relative w-screen overflow-hidden bg-black"
      style={{
        // backgroundImage: `url(${heroImage.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: '1312px',
        width: "100%",
        backgroundRepeat: "no-repeat"
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex flex-col items-center justify-center h-full py-20">
          <div className="text-center mb-16">
            <h2 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8">New in Logo</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="bg-gray-300 h-48 md:h-56 rounded-lg shadow-lg"
                style={{
                  backgroundColor: "#d1d5db", // Match the gray color from the design
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
