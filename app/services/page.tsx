import { ServiceHeader } from "./components/service-header"
import { ServiceHero } from "./components/service-hero"
import { WhyDifferent } from "./components/why-different"
import { ServicesGrid } from "./components/services-grid"
import { ServiceFAQ } from "./components/service-faq"
import { Footer } from "../../components/footer"

export default function ServicesPage() {
  return (
    <main className="bg-black text-white">
      {/* <ServiceHeader /> */}
      <ServiceHero />
      <WhyDifferent />
      <ServicesGrid />
      <ServiceFAQ />
      <Footer />
    </main>
  )
}
