import { TeamHero } from "../../components/team-hero"
import { TeamMembers } from "../../components/team-members"

export const metadata = {
  title: "Team - Black Dott",
  description: "Meet our talented team of developers, designers, and digital experts.",
}

export default function TeamPage() {
  return (
    <div className="min-h-screen pt-16">
      <TeamHero />
      <TeamMembers />
    </div>
  )
}
