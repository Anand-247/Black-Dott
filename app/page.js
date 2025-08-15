import { HeroSection } from "./home/components/hero-section"
import { CompanyIntro } from "./home/components/company-intro"
import { ServicesPreview } from "./home/components/services-preview"
import { ServicesSection } from "./home/components/services-section"
import { CallToAction } from "./home/components/call-to-action"
import { ServicesHero } from "./home/components/services-hero"
import { ImageSlider } from "./home/components/image-slider"
import { HowWeWork } from "./home/components/HowWeWork"
import { PortfolioGrid } from "./home/components/portfolio-grid"
import { BuildSection } from "./home/components/build-section"
import { ParallaxSection } from "./home/components/parallax-section"
import { Footer } from "../components/footer"

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ServicesHero />
      <ServicesSection />
      <CompanyIntro />
      <ImageSlider />
      <HowWeWork />
      <PortfolioGrid />
      <BuildSection />
      {/* <ServicesPreview /> */}
      <ParallaxSection />
      <Footer />
    </div>
  )
}
