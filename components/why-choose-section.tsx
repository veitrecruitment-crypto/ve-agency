"use client"

import { Zap, DollarSign, Heart, MessageCircle } from "lucide-react"

const reasons = [
  {
    icon: Zap,
    title: "Fast Delivery",
    description: "Get your project completed in just 3-5 days without compromising on quality.",
  },
  {
    icon: DollarSign,
    title: "Affordable Pricing",
    description: "Premium quality at competitive rates designed for growing businesses.",
  },
  {
    icon: Heart,
    title: "Startup-Friendly",
    description: "We understand startup challenges and offer flexible solutions that scale.",
  },
  {
    icon: MessageCircle,
    title: "Direct Communication",
    description: "No middle layers. Work directly with our team for faster results.",
  },
]

export function WhyChooseSection() {
  return (
    <section className="py-24 lg:py-32 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-accent/5 via-transparent to-transparent rounded-full" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <span className="inline-block px-4 py-2 rounded-full glass text-accent text-sm font-medium mb-4">
            Our Advantage
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Why Choose <span className="gradient-text">VE?</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            We combine speed, quality, and affordability to deliver exceptional results for your business.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className="group text-center p-8 rounded-2xl glass neon-border hover:border-accent/70 transition-all duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 neon-glow">
                <reason.icon className="w-8 h-8 text-background" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold mb-3 text-foreground">
                {reason.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
