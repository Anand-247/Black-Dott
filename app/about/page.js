import { AboutHero } from "../../components/about-hero"
import { AboutContent } from "../../components/about-content"

export const metadata = {
  title: "About - Black Dott",
  description: "Learn about Black Dott, our mission, values, and commitment to excellence in digital services.",
}

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-16">
      <AboutHero />
      <AboutContent />
    </div>
  )
}
