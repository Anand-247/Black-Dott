import { HeroSection } from "./home/components/hero-section"
import { CompanyIntro } from "./home/components/company-intro"
import { ServicesPreview } from "./home/components/services-preview"
import { ServicesSection } from "./home/components/services-section"
import { CallToAction } from "./home/components/call-to-action"
import { ImageSlider } from "./home/components/image-slider"
import { HowWeWork } from "./home/components/HowWeWork"
import { PortfolioGrid } from "./home/components/portfolio-grid"
import { BuildSection } from "./home/components/build-section"
import { ParallaxSection } from "./home/components/parallax-section"
import { QualitySection } from "./home/components/QualitySection"
import { Footer } from "../components/footer"

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <QualitySection />
      {/* <CompanyIntro /> */}
      <ImageSlider />
      <HowWeWork />
      <PortfolioGrid />
      {/* <ServicesPreview /> */}
      <ParallaxSection />
      <BuildSection />
      <Footer />
    </div>
  )
}
