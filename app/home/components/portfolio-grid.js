"use client"

import { useState } from "react"

const portfolioItems = [
  {
    id: 1,
    title: "Brand Identity",
    image: "/portfolio-1.png",
    gridArea: "item1",
  },
  {
    id: 2,
    title: "Web Design",
    image: "/portfolio-2.png",
    gridArea: "item2",
  },
  {
    id: 3,
    title: "Mobile App",
    image: "/portfolio-3.png",
    gridArea: "item3",
  },
  {
    id: 4,
    title: "Logo Design",
    image: "/portfolio-4.png",
    gridArea: "item4",
  },
  {
    id: 5,
    title: "Print Design",
    image: "/portfolio-5.png",
    gridArea: "item5",
  },
]

export function PortfolioGrid() {
  const [hoveredItem, setHoveredItem] = useState(null)

  return (
    <section className="w-full min-h-screen bg-gray-50 py-20 px-8">
      <div className="max-w-7xl mx-auto">
        <div
          className="grid gap-6 h-[80vh]"
          style={{
            gridTemplateColumns: "1fr 2fr",
            gridTemplateRows: "1fr 1fr",
            gridTemplateAreas: `
              "item1 item2"
              "item3 item4-5"
            `,
          }}
        >
          {/* Top Left - Square */}
          <div
            className="bg-gray-600 rounded-lg overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl"
            style={{ gridArea: "item1" }}
            onMouseEnter={() => setHoveredItem(1)}
            onMouseLeave={() => setHoveredItem(null)}
          >
            <div className="w-full h-full bg-gradient-to-br from-gray-600 to-gray-700 flex items-center justify-center">
              <span className="text-white text-lg font-medium opacity-0 hover:opacity-100 transition-opacity duration-300">
                {portfolioItems[0].title}
              </span>
            </div>
          </div>

          {/* Top Right - Wide Rectangle */}
          <div
            className="bg-gray-600 rounded-lg overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl"
            style={{ gridArea: "item2" }}
            onMouseEnter={() => setHoveredItem(2)}
            onMouseLeave={() => setHoveredItem(null)}
          >
            <div className="w-full h-full bg-gradient-to-br from-gray-600 to-gray-700 flex items-center justify-center">
              <span className="text-white text-lg font-medium opacity-0 hover:opacity-100 transition-opacity duration-300">
                {portfolioItems[1].title}
              </span>
            </div>
          </div>

          {/* Bottom Left - Wide Rectangle */}
          <div
            className="bg-gray-600 rounded-lg overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl"
            style={{ gridArea: "item3" }}
            onMouseEnter={() => setHoveredItem(3)}
            onMouseLeave={() => setHoveredItem(null)}
          >
            <div className="w-full h-full bg-gradient-to-br from-gray-600 to-gray-700 flex items-center justify-center">
              <span className="text-white text-lg font-medium opacity-0 hover:opacity-100 transition-opacity duration-300">
                {portfolioItems[2].title}
              </span>
            </div>
          </div>

          {/* Bottom Right Area - Contains two items */}
          <div
            className="grid gap-6"
            style={{
              gridArea: "item4-5",
              gridTemplateColumns: "1fr 1fr",
              gridTemplateRows: "1fr",
            }}
          >
            {/* Small Square */}
            <div
              className="bg-gray-600 rounded-lg overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl"
              onMouseEnter={() => setHoveredItem(4)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <div className="w-full h-full bg-gradient-to-br from-gray-600 to-gray-700 flex items-center justify-center">
                <span className="text-white text-lg font-medium opacity-0 hover:opacity-100 transition-opacity duration-300">
                  {portfolioItems[3].title}
                </span>
              </div>
            </div>

            {/* Tall Rectangle */}
            <div
              className="bg-gray-600 rounded-lg overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl"
              onMouseEnter={() => setHoveredItem(5)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <div className="w-full h-full bg-gradient-to-br from-gray-600 to-gray-700 flex items-center justify-center">
                <span className="text-white text-lg font-medium opacity-0 hover:opacity-100 transition-opacity duration-300">
                  {portfolioItems[4].title}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
