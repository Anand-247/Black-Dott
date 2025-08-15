"use client"

import { Check, Star } from "lucide-react"

export function PricingTables() {
  const plans = [
    {
      name: "Starter",
      price: "$2,999",
      period: "per project",
      description: "Perfect for small businesses and startups",
      features: [
        "Responsive Website Design",
        "Up to 5 Pages",
        "Basic SEO Optimization",
        "Contact Form Integration",
        "1 Month Support",
        "Mobile Optimization",
      ],
      popular: false,
    },
    {
      name: "Professional",
      price: "$7,999",
      period: "per project",
      description: "Ideal for growing businesses",
      features: [
        "Custom Web Application",
        "Up to 15 Pages",
        "Advanced SEO & Analytics",
        "CMS Integration",
        "E-commerce Functionality",
        "3 Months Support",
        "Performance Optimization",
        "Security Features",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      price: "$15,999",
      period: "per project",
      description: "For large-scale applications",
      features: [
        "Full-Stack Application",
        "Unlimited Pages",
        "Custom API Development",
        "Database Design",
        "Third-party Integrations",
        "6 Months Support",
        "Load Balancing",
        "Advanced Security",
        "Dedicated Project Manager",
      ],
      popular: false,
    },
  ]

  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`group relative bg-gray-900/50 backdrop-blur-sm border rounded-xl p-8 transition-all duration-500 hover:scale-105 ${
                plan.popular ? "border-blue-500 ring-2 ring-blue-500/20" : "border-gray-800 hover:border-blue-500/50"
              }`}
              data-animation="zoomIn"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                    <Star className="w-4 h-4" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="font-headline text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-gray-400 mb-4">{plan.description}</p>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-gray-400 ml-2">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center text-gray-300">
                    <Check className="w-5 h-5 text-blue-400 mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                  plan.popular
                    ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700"
                    : "bg-transparent border border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white"
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center" data-animation="fadeIn">
          <p className="text-gray-400 mb-4">Need a custom solution?</p>
          <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300">
            Contact Us for Custom Quote
          </button>
        </div>
      </div>
    </section>
  )
}
