"use client"

export function PricingHero() {
  return (
    <section className="py-20 bg-black relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 gradient-blue-intense rounded-full blur-3xl opacity-30"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="font-headline text-4xl md:text-6xl font-bold text-white mb-6" data-animation="slideUp">
          Simple{" "}
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Pricing</span>
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto" data-animation="fadeIn">
          Choose the perfect plan for your project needs. No hidden fees, no surprises.
        </p>
      </div>
    </section>
  )
}
