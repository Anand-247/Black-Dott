"use client"

import { useState } from "react"
import { Plus, Minus } from "lucide-react"

const faqs = [
  {
    question: "How does your pricing work?",
    answer:
      "Our pricing is project-based and depends on the scope, complexity, and timeline. We provide detailed quotes after understanding your specific requirements during our initial consultation.",
  },
  {
    question: "Do you provide SEO-optimized websites?",
    answer:
      "Yes, all our websites are built with SEO best practices in mind. We implement proper meta tags, structured data, optimized loading speeds, and mobile-responsive designs to ensure better search engine rankings.",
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
    <section className="py-20 bg-gray-700">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
              Frequently asked
              <br />
              questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-800">
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full py-6 text-left flex items-center justify-between hover:opacity-80 transition-opacity duration-200"
                >
                  <span className="text-white font-medium text-lg pr-4">{faq.question}</span>
                  {openItems.includes(index) ? (
                    <Minus className="w-5 h-5 text-white flex-shrink-0" />
                  ) : (
                    <Plus className="w-5 h-5 text-white flex-shrink-0" />
                  )}
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openItems.includes(index) ? "max-h-96 opacity-100 pb-6" : "max-h-0 opacity-0"
                  }`}
                >
                  <div>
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
