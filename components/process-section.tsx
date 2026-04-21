"use client"

import { Search, Palette, Code, Rocket } from "lucide-react"

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Discovery",
    description: "We understand your goals, audience, and requirements through detailed consultation.",
  },
  {
    icon: Palette,
    number: "02",
    title: "Design",
    description: "Creating stunning visuals and user experiences that align with your brand identity.",
  },
  {
    icon: Code,
    number: "03",
    title: "Development",
    description: "Building fast, responsive, and scalable solutions using modern technologies.",
  },
  {
    icon: Rocket,
    number: "04",
    title: "Launch",
    description: "Deploying your project and ensuring everything runs smoothly from day one.",
  },
]

export function ProcessSection() {
  return (
    <section className="py-24 lg:py-32 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <span className="inline-block px-4 py-2 rounded-full glass text-accent text-sm font-medium mb-4">
            How We Work
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Our <span className="gradient-text">Process</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A streamlined approach that delivers exceptional results on time, every time.
          </p>
        </div>

        {/* Process Timeline */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent -translate-y-1/2" />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="relative group"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Card */}
                <div className="p-8 rounded-2xl glass neon-border hover:border-accent/70 transition-all duration-500 text-center relative z-10 bg-background/50">
                  {/* Number Badge */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-primary to-accent text-background text-sm font-bold">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-6 mt-4 group-hover:scale-110 transition-transform duration-300">
                    <step.icon className="w-8 h-8 text-accent" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold mb-3 text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Arrow - Desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-6 -translate-y-1/2 z-20">
                    <div className="w-3 h-3 border-t-2 border-r-2 border-accent/50 rotate-45 translate-x-1" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
