"use client"

import { useRef, useEffect, useState } from "react"
import { Send, Instagram, Youtube, Twitter } from "lucide-react"

const socials = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Twitter, href: "#", label: "Twitter" },
]

export function ContactSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log(formData)
  }

  return (
    <section id="contact" ref={sectionRef} className="py-32 px-6 relative">
      {/* Neon accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-primary to-transparent neon-line" />

      <div className="max-w-3xl mx-auto">
        {/* Section header - centered minimal */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <span className="text-primary font-mono text-xs tracking-[0.3em] uppercase neon-text block mb-4">
            Contact
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-6">
            Let's Work Together
          </h2>
          <p className="text-muted-foreground text-lg">
            Have a project in mind? I'd love to hear about it.
          </p>
        </div>

        {/* Contact form - minimal */}
        <form 
          onSubmit={handleSubmit} 
          className={`space-y-8 transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <div className="grid md:grid-cols-2 gap-8">
            {/* Name field */}
            <div>
              <label htmlFor="name" className="block text-xs text-muted-foreground tracking-wider uppercase mb-3">
                Name
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-0 py-3 bg-transparent border-0 border-b border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors"
                placeholder="Your name"
                required
              />
            </div>

            {/* Email field */}
            <div>
              <label htmlFor="email" className="block text-xs text-muted-foreground tracking-wider uppercase mb-3">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-0 py-3 bg-transparent border-0 border-b border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors"
                placeholder="your@email.com"
                required
              />
            </div>
          </div>

          {/* Message field */}
          <div>
            <label htmlFor="message" className="block text-xs text-muted-foreground tracking-wider uppercase mb-3">
              Message
            </label>
            <textarea
              id="message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              rows={4}
              className="w-full px-0 py-3 bg-transparent border-0 border-b border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors resize-none"
              placeholder="Tell me about your project..."
              required
            />
          </div>

          {/* Submit button */}
          <div className="flex items-center justify-between pt-8">
            <button
              type="submit"
              className="group px-8 py-4 border border-primary text-primary font-medium tracking-wide hover:bg-primary hover:text-primary-foreground transition-all duration-300 neon-border flex items-center gap-3"
            >
              Send Message
              <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Social links */}
            <div className="flex gap-4">
              {socials.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </form>

        {/* Email link - minimal */}
        <div className={`text-center mt-20 transition-all duration-1000 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <p className="text-muted-foreground text-sm mb-2">Or reach me directly at</p>
          <a href="mailto:hello@visualstories.com" className="text-primary hover:underline underline-offset-4 neon-text">
            hello@visualstories.com
          </a>
        </div>
      </div>
    </section>
  )
}
