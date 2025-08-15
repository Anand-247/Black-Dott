import { PricingHero } from "../../components/pricing-hero"
import { PricingTables } from "../../components/pricing-tables"

export const metadata = {
  title: "Pricing - Black Dott",
  description: "Transparent pricing for our web development, app development, and digital services.",
}

export default function PricingPage() {
  return (
    <div className="min-h-screen pt-16">
      <PricingHero />
      <PricingTables />
    </div>
  )
}
