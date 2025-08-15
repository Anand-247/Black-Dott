"use client"

import { ExternalLink, Github } from "lucide-react"

export function Portfolio() {
  const projects = [
    {
      title: "E-Commerce Platform",
      category: "Web Development",
      image: "/placeholder.svg?height=400&width=600&text=E-Commerce",
      description: "Modern e-commerce platform with advanced features and seamless user experience.",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Mobile Banking App",
      category: "Mobile Development",
      image: "/placeholder.svg?height=400&width=600&text=Banking+App",
      description: "Secure and intuitive mobile banking application with biometric authentication.",
      technologies: ["React Native", "Firebase", "Redux", "Biometrics"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "SaaS Dashboard",
      category: "UI/UX Design",
      image: "/placeholder.svg?height=400&width=600&text=SaaS+Dashboard",
      description: "Clean and modern dashboard design for a SaaS analytics platform.",
      technologies: ["Figma", "React", "Chart.js", "Tailwind"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "AI Chatbot Platform",
      category: "AI Development",
      image: "/placeholder.svg?height=400&width=600&text=AI+Chatbot",
      description: "Intelligent chatbot platform with natural language processing capabilities.",
      technologies: ["Python", "TensorFlow", "React", "WebSocket"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Real Estate Website",
      category: "Web Development",
      image: "/placeholder.svg?height=400&width=600&text=Real+Estate",
      description: "Comprehensive real estate platform with property listings and virtual tours.",
      technologies: ["Next.js", "PostgreSQL", "Mapbox", "AWS"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Fitness Tracking App",
      category: "Mobile Development",
      image: "/placeholder.svg?height=400&width=600&text=Fitness+App",
      description: "Comprehensive fitness tracking app with workout plans and progress monitoring.",
      technologies: ["Flutter", "Firebase", "HealthKit", "Charts"],
      liveUrl: "#",
      githubUrl: "#",
    },
  ]

  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl overflow-hidden hover:border-blue-500/50 transition-all duration-500 hover:scale-105"
              data-animation="slideUp"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.liveUrl}
                    className="p-2 bg-black/50 rounded-lg hover:bg-blue-600 transition-colors duration-200"
                  >
                    <ExternalLink className="w-4 h-4 text-white" />
                  </a>
                  <a
                    href={project.githubUrl}
                    className="p-2 bg-black/50 rounded-lg hover:bg-blue-600 transition-colors duration-200"
                  >
                    <Github className="w-4 h-4 text-white" />
                  </a>
                </div>
              </div>

              <div className="p-6">
                <div className="mb-3">
                  <span className="px-2 py-1 bg-blue-500/20 text-blue-300 text-xs rounded-full">
                    {project.category}
                  </span>
                </div>
                <h3 className="font-headline text-xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-gray-300 text-sm mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
