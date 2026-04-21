"use client"

import { MapPin, Award, Users, Target } from "lucide-react"

const highlights = [
  { icon: Award, label: "Premium Quality" },
  { icon: Users, label: "Dedicated Team" },
  { icon: Target, label: "Results Focused" },
]

export function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-32 relative bg-card/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Content */}
          <div>
            <span className="inline-block px-4 py-2 rounded-full glass text-accent text-sm font-medium mb-6">
              About Us
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              About <span className="gradient-text">VE</span>
            </h2>
            
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>
                At VE, we specialize in building modern, high-performing websites that help brands stand out in a crowded digital space.
              </p>
              <p>
                Based in Hyderabad, we work closely with startups and growing businesses to deliver fast, affordable, and impactful digital solutions.
              </p>
              <p>
                Our focus is simple — design that converts, speed that performs, and strategies that scale.
              </p>
            </div>

            {/* Location Badge */}
            <div className="flex items-center gap-2 mt-8 text-accent">
              <MapPin className="w-5 h-5" />
              <span className="font-medium">Hyderabad</span>
            </div>

            {/* Highlights */}
            <div className="flex flex-wrap gap-4 mt-8">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 px-5 py-3 rounded-full glass neon-border"
                >
                  <item.icon className="w-5 h-5 text-accent" />
                  <span className="text-sm font-medium text-foreground">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Visual */}
          <div className="relative">
            {/* Main Card */}
            <div className="relative p-8 lg:p-12 rounded-3xl glass neon-border">
              {/* Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-accent to-primary rounded-2xl opacity-20 blur-2xl" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-primary to-accent rounded-2xl opacity-20 blur-2xl" />
              
              <div className="relative">
                <div className="text-6xl lg:text-8xl font-bold gradient-text mb-4">VE</div>
                <p className="text-xl lg:text-2xl font-medium text-foreground mb-2">
                  Building Brands That
                </p>
                <p className="text-xl lg:text-2xl font-bold text-accent">
                  Stand Out Online
                </p>
                
                {/* Stats Row */}
                <div className="grid grid-cols-3 gap-4 mt-10 pt-8 border-t border-border/30">
                  <div className="text-center">
                    <div className="text-2xl lg:text-3xl font-bold gradient-text">3-5</div>
                    <div className="text-xs text-muted-foreground mt-1">Days Delivery</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl lg:text-3xl font-bold gradient-text">24/7</div>
                    <div className="text-xs text-muted-foreground mt-1">Support</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl lg:text-3xl font-bold gradient-text">100%</div>
                    <div className="text-xs text-muted-foreground mt-1">Satisfaction</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
