"use client"

import Image from "next/image"

const projects = [
  {
    title: "TechStart SaaS",
    category: "SaaS & Startups",
    result: "+45% conversions",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop&q=80",
    gradient: "from-blue-500/30 to-cyan-500/30",
    accentColor: "text-cyan-400",
  },
  {
    title: "FreshBite Restaurant",
    category: "Restaurants & Cafes",
    result: "+60% online orders",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop&q=80",
    gradient: "from-orange-500/30 to-red-500/30",
    accentColor: "text-orange-400",
  },
  {
    title: "HealthPlus Clinic",
    category: "Healthcare",
    result: "+35% appointments",
    image: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&h=600&fit=crop&q=80",
    gradient: "from-green-500/30 to-emerald-500/30",
    accentColor: "text-emerald-400",
  },
  {
    title: "LuxeHome Realty",
    category: "Real Estate",
    result: "+50% inquiries",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop&q=80",
    gradient: "from-purple-500/30 to-pink-500/30",
    accentColor: "text-purple-400",
  },
  {
    title: "FitZone Gym",
    category: "Fitness & Gyms",
    result: "+40% memberships",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop&q=80",
    gradient: "from-red-500/30 to-orange-500/30",
    accentColor: "text-red-400",
  },
  {
    title: "StyleStudio Salon",
    category: "Beauty & Salons",
    result: "+55% bookings",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=600&fit=crop&q=80",
    gradient: "from-pink-500/30 to-rose-500/30",
    accentColor: "text-pink-400",
  },
]

export function PortfolioSection() {
  return (
    <section id="work" className="py-24 lg:py-32 relative bg-card/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <span className="inline-block px-4 py-2 rounded-full glass text-accent text-sm font-medium mb-4">
            Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
            Our <span className="gradient-text">Work</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg text-pretty">
            Real results for real businesses. See how we have helped brands transform their digital presence.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group relative rounded-2xl overflow-hidden glass neon-border hover:border-accent/70 hover:shadow-[0_0_40px_rgba(6,182,212,0.3)] transition-all duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Project Image */}
              <div className="aspect-[4/3] relative overflow-hidden">
                <Image
                  src={project.image}
                  alt={`${project.title} project mockup`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t ${project.gradient} to-transparent opacity-60`} />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                
                {/* Laptop/Device Frame Overlay */}
                <div className="absolute inset-4 rounded-lg border border-white/10 bg-background/20 backdrop-blur-[2px] overflow-hidden">
                  <div className="flex items-center gap-1.5 px-3 py-2 bg-background/40 border-b border-white/10">
                    <div className="w-2 h-2 rounded-full bg-red-500/60" />
                    <div className="w-2 h-2 rounded-full bg-yellow-500/60" />
                    <div className="w-2 h-2 rounded-full bg-green-500/60" />
                  </div>
                </div>
                
                {/* Hover Glow Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Project Info */}
              <div className="p-6">
                <span className={`text-xs font-medium ${project.accentColor} uppercase tracking-wider`}>
                  {project.category}
                </span>
                <h3 className="text-lg font-semibold mt-2 mb-2 text-foreground group-hover:text-accent transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  Result: <span className="text-accent font-medium">{project.result}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
