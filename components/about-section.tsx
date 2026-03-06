"use client"

import { useRef, useEffect, useState } from "react"

const skills = [
  { name: "Premiere Pro", level: 95 },
  { name: "After Effects", level: 90 },
  { name: "DaVinci Resolve", level: 85 },
  { name: "Color Grading", level: 92 },
]

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [animatedSkills, setAnimatedSkills] = useState<boolean>(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          setTimeout(() => setAnimatedSkills(true), 500)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-32 px-6 relative">
      {/* Neon accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-primary to-transparent neon-line" />

      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left - Image */}
          <div className={`relative transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"}`}>
            <div className="relative">
              {/* Main image */}
              <div className="relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=600&h=700&fit=crop"
                  alt="Video Editor"
                  className="w-full aspect-[3/4] object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
                {/* Neon frame */}
                <div className="absolute inset-0 border border-primary/30 hover:border-primary transition-colors duration-300" />
              </div>
              
              {/* Floating stats */}
              <div className="absolute -bottom-6 -right-6 p-6 bg-background border border-border">
                <div className="text-3xl font-bold text-primary neon-text">4+</div>
                <div className="text-xs text-muted-foreground tracking-wider uppercase">Years</div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className={`transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"}`}>
            <span className="text-primary font-mono text-xs tracking-[0.3em] uppercase neon-text block mb-4">
              About
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-8">
              Turning Stories Into Visual Experiences
            </h2>
            
            <p className="text-muted-foreground text-lg leading-relaxed mb-12">
              I specialize in documentary-style content for YouTube and Instagram. 
              My approach combines cinematic techniques with modern editing to create 
              content that captures and holds attention.
            </p>

            {/* Skills - minimal bars */}
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div key={skill.name}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-foreground">{skill.name}</span>
                    <span className="text-primary font-mono">{skill.level}%</span>
                  </div>
                  <div className="h-px bg-border relative">
                    <div 
                      className="h-px bg-primary neon-line absolute top-0 left-0 transition-all duration-1000 ease-out"
                      style={{ 
                        width: animatedSkills ? `${skill.level}%` : "0%",
                        transitionDelay: `${index * 150}ms`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
