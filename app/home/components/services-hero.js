import { ChevronLeft, ChevronRight } from "lucide-react"
// import heroImage from "../assets/hero.png"

export function ServicesHero() {
  const services = ["Design", "Database designing", "SEO", "content writing", "Marketing"]

  return (
    <section 
      className="bg-black text-white py-16 px-4"
      style={{
          // backgroundImage: `url(${heroImage.src})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat"
        }}
      >
      <div 
        className="relative z-10 w-full max-w-7xl mx-auto h-[700px]"
        
      >
        {/* Dark gray vertical rectangle (left) */}
        <div
          className="absolute bg-gray-800"
          style={{
            left: "30%",
            top: "20%",
            width: "120px",
            height: "280px",
            zIndex: 1,
          }}
        />

        {/* Light gray large rectangle (center-top) */}
        <div
          className="absolute bg-gray-300"
          style={{
            left: "35%",
            top: "0%",
            width: "500px",
            height: "300px",
          }}
        />

        {/* Medium gray rectangle (right) */}
        <div
          className="absolute bg-gray-500"
          style={{
            right: "20%",
            top: "35%",
            width: "200px",
            height: "180px",
          }}
        />

        {/* Small blue accent rectangle (bottom-left of center) */}
        <div
          className="absolute bg-blue-500"
          style={{
            left: "45%",
            bottom: "15%",
            width: "80px",
            height: "60px",
          }}
        />
      </div>
    </section>
  )
}
