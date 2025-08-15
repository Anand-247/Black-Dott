import { ChevronLeft, ChevronRight } from "lucide-react"

export function ServicesSection() {
  const services = ["Design", "Database designing", "SEO", "content writing", "Marketing"]

  return (
    <section className="bg-black text-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-4xl">
            Crafting clarity from complexity
            <br />
            one idea, one solution, one success at
            <br />a time.
          </h2>
        </div>

        {/* Large content area */}
        <div className="mb-8">
          <div className="bg-gray-300 h-96 md:h-[500px] w-full rounded-none"></div>
        </div>

        {/* Services navigation */}
        <div className="flex items-center justify-between">
          <button className="p-2 hover:bg-gray-800 rounded-full transition-colors">
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="flex items-center gap-8 md:gap-12">
            {services.map((service, index) => (
              <span
                key={index}
                className="text-sm md:text-base text-gray-300 hover:text-white cursor-pointer transition-colors"
              >
                {service}
              </span>
            ))}
          </div>

          <button className="p-2 hover:bg-gray-800 rounded-full transition-colors">
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  )
}
