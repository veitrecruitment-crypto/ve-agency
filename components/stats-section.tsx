"use client"

const stats = [
  { value: "30+", label: "Projects Completed" },
  { value: "50+", label: "Happy Clients" },
  { value: "98%", label: "Success Rate" },
  { value: "+127%", label: "Revenue Growth" },
  { value: "+24", label: "New Leads Today" },
]

export function StatsSection() {
  return (
    <section className="py-20 lg:py-24 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10" />
      <div className="absolute inset-0 glass" />

      <div className="container mx-auto px-4 lg:px-8 relative">
        <div className="flex flex-wrap justify-center gap-8 lg:gap-16">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform duration-300">
                {stat.value}
              </div>
              <div className="text-muted-foreground text-sm md:text-base">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
