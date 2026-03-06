"use client"

import { useRef, useEffect, useState } from "react"
import { Film, Palette, Video, Sparkles } from "lucide-react"

const services = [
  {
    icon: Film,
    title: "Documentary Editing",
    description: "Transform raw footage into compelling documentary stories.",
  },
  {
    icon: Video,
    title: "Short-Form Reels",
    description: "Create scroll-stopping content for YouTube Shorts and Instagram.",
  },
  {
    icon: Palette,
    title: "Color Grading",
    description: "Professional color correction for cinematic looks.",
  },
  {
    icon: Sparkles,
    title: "Motion Graphics",
    description: "Dynamic motion graphics, titles, and visual effects.",
  },
]

export function ServicesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredService, setHoveredService] = useState<number | null>(null)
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
    <section id="services" ref={sectionRef} className="py-32 px-6 relative">
      {/* Neon accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-primary to-transparent neon-line" />

      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className={`mb-20 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <span className="text-primary font-mono text-xs tracking-[0.3em] uppercase neon-text block mb-4">
            Services
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight">
            What I Offer
          </h2>
        </div>

        {/* Services grid - minimal */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group p-12 bg-background transition-all duration-700 cursor-pointer ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              } ${hoveredService === index ? "bg-card" : ""}`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
              onMouseEnter={() => setHoveredService(index)}
              onMouseLeave={() => setHoveredService(null)}
            >
              {/* Icon */}
              <service.icon className={`w-8 h-8 mb-6 transition-all duration-300 ${
                hoveredService === index ? "text-primary neon-text" : "text-muted-foreground"
              }`} />

              {/* Title */}
              <h3 className={`text-xl font-semibold mb-3 transition-colors duration-300 ${
                hoveredService === index ? "text-primary" : "text-foreground"
              }`}>
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>

              {/* Neon line indicator */}
              <div className={`mt-8 h-px transition-all duration-500 ${
                hoveredService === index ? "bg-primary neon-line w-12" : "bg-border w-0"
              }`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
