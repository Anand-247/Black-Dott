"use client"

import { Github, Linkedin, Twitter } from "lucide-react"

export function TeamMembers() {
  const teamMembers = [
    {
      name: "Alex Johnson",
      role: "Lead Developer",
      image: "/placeholder.svg?height=300&width=300&text=Alex",
      bio: "Full-stack developer with 8+ years of experience in modern web technologies.",
      skills: ["React", "Node.js", "Python", "AWS"],
      social: {
        github: "#",
        linkedin: "#",
        twitter: "#",
      },
    },
    {
      name: "Sarah Chen",
      role: "UI/UX Designer",
      image: "/placeholder.svg?height=300&width=300&text=Sarah",
      bio: "Creative designer passionate about creating intuitive and beautiful user experiences.",
      skills: ["Figma", "Adobe XD", "Prototyping", "User Research"],
      social: {
        github: "#",
        linkedin: "#",
        twitter: "#",
      },
    },
    {
      name: "Mike Rodriguez",
      role: "Mobile Developer",
      image: "/placeholder.svg?height=300&width=300&text=Mike",
      bio: "Mobile app specialist with expertise in both native and cross-platform development.",
      skills: ["React Native", "Flutter", "iOS", "Android"],
      social: {
        github: "#",
        linkedin: "#",
        twitter: "#",
      },
    },
    {
      name: "Emily Davis",
      role: "Digital Marketer",
      image: "/placeholder.svg?height=300&width=300&text=Emily",
      bio: "Marketing strategist focused on driving growth through data-driven campaigns.",
      skills: ["SEO", "Google Ads", "Analytics", "Content Strategy"],
      social: {
        github: "#",
        linkedin: "#",
        twitter: "#",
      },
    },
    {
      name: "David Kim",
      role: "Data Scientist",
      image: "/placeholder.svg?height=300&width=300&text=David",
      bio: "Data expert specializing in machine learning and business intelligence solutions.",
      skills: ["Python", "Machine Learning", "SQL", "Tableau"],
      social: {
        github: "#",
        linkedin: "#",
        twitter: "#",
      },
    },
    {
      name: "Lisa Wang",
      role: "Project Manager",
      image: "/placeholder.svg?height=300&width=300&text=Lisa",
      bio: "Experienced project manager ensuring smooth delivery of complex digital projects.",
      skills: ["Agile", "Scrum", "Leadership", "Communication"],
      social: {
        github: "#",
        linkedin: "#",
        twitter: "#",
      },
    },
  ]

  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={member.name}
              className="group bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6 hover:border-blue-500/50 transition-all duration-500 hover:scale-105"
              data-animation="zoomIn"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-center mb-6">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 p-1">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
                <h3 className="font-headline text-xl font-bold text-white mb-1">{member.name}</h3>
                <p className="text-blue-400 text-sm font-semibold mb-3">{member.role}</p>
                <p className="text-gray-300 text-sm mb-4">{member.bio}</p>
              </div>

              <div className="mb-6">
                <h4 className="text-white font-semibold mb-2">Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {member.skills.map((skill) => (
                    <span key={skill} className="px-2 py-1 bg-blue-500/20 text-blue-300 text-xs rounded-full">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex justify-center space-x-4">
                <a
                  href={member.social.github}
                  className="p-2 bg-gray-800 rounded-lg hover:bg-blue-600 transition-colors duration-200"
                >
                  <Github className="w-4 h-4 text-gray-300" />
                </a>
                <a
                  href={member.social.linkedin}
                  className="p-2 bg-gray-800 rounded-lg hover:bg-blue-600 transition-colors duration-200"
                >
                  <Linkedin className="w-4 h-4 text-gray-300" />
                </a>
                <a
                  href={member.social.twitter}
                  className="p-2 bg-gray-800 rounded-lg hover:bg-blue-600 transition-colors duration-200"
                >
                  <Twitter className="w-4 h-4 text-gray-300" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
