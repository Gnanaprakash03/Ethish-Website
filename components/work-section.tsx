"use client"

import { useState, useRef, useEffect } from "react"
import { Play, Instagram, Youtube } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "Urban Rhythms",
    category: "Documentary",
    platform: "youtube",
    views: "2.4M",
    thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=450&fit=crop",
  },
  {
    id: 2,
    title: "Silent Stories",
    category: "Short Film",
    platform: "instagram",
    views: "850K",
    thumbnail: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&h=450&fit=crop",
  },
  {
    id: 3,
    title: "Beyond the Waves",
    category: "Travel",
    platform: "youtube",
    views: "5.1M",
    thumbnail: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800&h=450&fit=crop",
  },
  {
    id: 4,
    title: "Neon Dreams",
    category: "Reel",
    platform: "instagram",
    views: "1.2M",
    thumbnail: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=450&fit=crop",
  },
]

export function WorkSection() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="work" ref={sectionRef} className="py-32 px-6 relative">
      {/* Neon accent line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-primary to-transparent neon-line" />
      
      <div className="max-w-6xl mx-auto">
        {/* Section header - minimal */}
        <div className={`mb-20 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <span className="text-primary font-mono text-xs tracking-[0.3em] uppercase neon-text block mb-4">
            Selected Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight">
            Featured Projects
          </h2>
        </div>

        {/* Projects grid - minimal cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`group relative overflow-hidden transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${200 + index * 150}ms` }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Thumbnail */}
              <div className="relative aspect-video overflow-hidden bg-card">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:opacity-50"
                />
                
                {/* Play overlay */}
                <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
                  hoveredProject === project.id ? "opacity-100" : "opacity-0"
                }`}>
                  <div className="w-16 h-16 border border-primary flex items-center justify-center neon-box">
                    <Play className="w-6 h-6 text-primary" fill="currentColor" />
                  </div>
                </div>

                {/* Neon border on hover */}
                <div className={`absolute inset-0 border transition-all duration-300 ${
                  hoveredProject === project.id ? "border-primary neon-border" : "border-transparent"
                }`} />
              </div>

              {/* Content - minimal */}
              <div className="pt-5 flex items-start justify-between">
                <div>
                  <p className="text-xs text-primary font-mono tracking-wider uppercase mb-1">
                    {project.category}
                  </p>
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  {project.platform === "youtube" ? (
                    <Youtube className="w-4 h-4" />
                  ) : (
                    <Instagram className="w-4 h-4" />
                  )}
                  <span className="text-sm">{project.views}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View all - minimal */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <button className="text-primary text-sm tracking-wide hover:underline underline-offset-4">
            View All Projects
          </button>
        </div>
      </div>
    </section>
  )
}
