"use client"

import { useEffect, useState } from "react"
import { ArrowDown } from "lucide-react"

export function HeroSection() {
  const [loaded, setLoaded] = useState(false)
  const [textIndex, setTextIndex] = useState(0)
  
  const roles = ["Editor", "Storyteller", "Creator"]

  useEffect(() => {
    setLoaded(true)
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % roles.length)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  const scrollToWork = () => {
    document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Minimal grid lines */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(var(--primary) 1px, transparent 1px),
                            linear-gradient(90deg, var(--primary) 1px, transparent 1px)`,
          backgroundSize: '100px 100px',
        }} />
      </div>

      {/* Single neon accent line */}
      <div className="absolute top-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary to-transparent neon-line opacity-50" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Minimal intro */}
        <div 
          className={`mb-12 transition-all duration-1000 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <span className="text-primary font-mono text-xs tracking-[0.3em] uppercase neon-text">
            Ethishkumar
          </span>
        </div>

        {/* Main heading - large and bold */}
        <h1 
          className={`text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight mb-8 transition-all duration-1000 delay-200 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <span className="text-foreground">Documentary</span>
          <br />
          <span className="text-primary neon-text animate-neon-pulse">
            {roles[textIndex]}
          </span>
        </h1>

        {/* Minimal description */}
        <p 
          className={`text-muted-foreground text-lg max-w-md mx-auto mb-16 transition-all duration-1000 delay-400 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          Crafting cinematic stories for YouTube and Instagram
        </p>

        {/* Minimal CTA */}
        <div 
          className={`transition-all duration-1000 delay-500 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <button 
            onClick={scrollToWork}
            className="group px-8 py-4 border border-primary text-primary font-medium tracking-wide hover:bg-primary hover:text-primary-foreground transition-all duration-300 neon-border"
          >
            View Work
          </button>
        </div>

        {/* Stats - minimal inline */}
        <div 
          className={`flex justify-center gap-16 mt-20 transition-all duration-1000 delay-700 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {[
            { value: "150+", label: "Projects" },
            { value: "50M+", label: "Views" },
            { value: "4+", label: "Years" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl font-bold text-primary neon-text">{stat.value}</div>
              <div className="text-xs text-muted-foreground tracking-wider uppercase mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button 
        onClick={scrollToWork}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 text-primary opacity-50 hover:opacity-100 transition-opacity"
        aria-label="Scroll to work section"
      >
        <ArrowDown className="w-5 h-5 animate-bounce" />
      </button>
    </section>
  )
}
