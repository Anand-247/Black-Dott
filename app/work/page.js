import { WorkHero } from "../../components/work-hero"
import { Portfolio } from "../../components/portfolio"

export const metadata = {
  title: "Work - Black Dott",
  description: "Explore our portfolio of successful web and app development projects.",
}

export default function WorkPage() {
  return (
    <div className="min-h-screen pt-16">
      <WorkHero />
      <Portfolio />
    </div>
  )
}
