"use client"

import { useState } from "react"
// import { ChevronDownIcon } from "@heroicons/react/24/outline"

const faqs = [
  {
    question: "How does your pricing work?",
    answer:
      "Our pricing is project-based and depends on the scope, complexity, and timeline. We provide detailed quotes after understanding your specific requirements during our initial consultation.",
  },
  {
    question: "Do you provide ongoing support?",
    answer:
      "Yes, we offer comprehensive 12-month support packages that include maintenance, updates, security monitoring, and technical assistance. Extended support plans are also available.",
  },
  {
    question: "How long does it take to build a website or app?",
    answer:
      "Timeline varies based on project complexity. Simple websites typically take 2-4 weeks, while complex web applications can take 8-16 weeks. We'll provide a detailed timeline during planning.",
  },
  {
    question: "Will I have control over my website?",
    answer:
      "Absolutely. You'll have full access to your website, hosting accounts, and all source code. We believe in complete transparency and client ownership of their digital assets.",
  },
  {
    question: "Do you offer support after the project is complete?",
    answer:
      "Yes, all projects include our comprehensive 12-month support package. This covers technical support, security updates, performance monitoring, and minor content updates.",
  },
]

export function ServiceFAQ() {
  const [openItems, setOpenItems] = useState([])

  const toggleItem = (index) => {
    setOpenItems((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))
  }

  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-bold text-white text-center mb-16">Frequently asked questions</h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-gray-800 rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-900 transition-colors duration-200"
                >
                  <span className="text-white font-medium text-lg">{faq.question}</span>
                  {/* <Mat
                    className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
                      openItems.includes(index) ? "rotate-180" : ""
                    }`}
                  /> */}
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openItems.includes(index) ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-6 pb-4">
                    <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
