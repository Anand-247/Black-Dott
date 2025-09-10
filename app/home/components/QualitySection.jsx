"use client"

export function QualitySection() {
  return (
    <section className="relative w-full bg-black py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {/* Part 1: Heading + 2 items with Image A */}
        <div className="flex flex-col lg:flex-row items-start justify-between">
          {/* Left: Heading + 2 items */}
          <div className="lg:w-1/2 lg:pr-12 mb-12 lg:mb-0">
            <h2 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Creating value through innovation
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Design without boundaries</h3>
                <p className="text-gray-300">Craft visually stunning, responsive, and user-focused designs across web and mobile.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Develop smart, scalable solutions</h3>
                <p className="text-gray-300">Build robust systems that grow with your business needs.</p>
              </div>
            </div>
          </div>
          {/* Right: Image A */}
          <div className="lg:w-1/2 lg:pl-8">
            <div className="relative h-[420px] bg-gray-800 rounded-lg overflow-hidden">
              <img
                src="/homePage/media/section - 4/UI_UX_Design_img_1_343x519.webp"
                alt="Design showcase"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Part 2: 2 items with Image B */}
        <div className="flex flex-col-reverse lg:flex-row items-start justify-between">
          {/* Left: Image B */}
          <div className="lg:w-1/2 lg:pr-8 mt-12 lg:mt-0">
            <div className="relative h-[420px] bg-gray-800 rounded-lg overflow-hidden">
              <img
                src="/homePage/media/section - 5/section-5_img_3_525x327.webp"
                alt="Project portfolio"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
          {/* Right: 2 items */}
          <div className="lg:w-1/2 lg:pl-12">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Deliver real results, fast</h3>
                <p className="text-gray-300">Execute projects efficiently with measurable outcomes.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Collaborate with clarity</h3>
                <p className="text-gray-300">Transparent communication and seamless project management.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
