"use client"

const industries = [
  {
    name: "E-commerce",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
        <defs>
          <linearGradient id="ecommerce-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" stroke="url(#ecommerce-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: "Healthcare",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
        <defs>
          <linearGradient id="healthcare-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" stroke="url(#healthcare-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 11v4M10 13h4" stroke="url(#healthcare-gradient)" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: "Education",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
        <defs>
          <linearGradient id="education-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        <path d="M12 14l9-5-9-5-9 5 9 5z" stroke="url(#education-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" stroke="url(#education-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 14v7" stroke="url(#education-gradient)" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: "Real Estate",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
        <defs>
          <linearGradient id="realestate-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" stroke="url(#realestate-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: "SaaS & Startups",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
        <defs>
          <linearGradient id="saas-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        <path d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" stroke="url(#saas-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: "Restaurants & Cafes",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
        <defs>
          <linearGradient id="restaurant-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        <path d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" stroke="url(#restaurant-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: "Fitness & Gyms",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
        <defs>
          <linearGradient id="fitness-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        <path d="M3 12h1m16 0h1M5.6 5.6l.7.7m12.1-.7l-.7.7M7 12a5 5 0 015-5m5 5a5 5 0 01-5 5m-5-5h10" stroke="url(#fitness-gradient)" strokeWidth="2" strokeLinecap="round"/>
        <rect x="6" y="10" width="3" height="4" rx="0.5" stroke="url(#fitness-gradient)" strokeWidth="2"/>
        <rect x="15" y="10" width="3" height="4" rx="0.5" stroke="url(#fitness-gradient)" strokeWidth="2"/>
        <path d="M9 12h6" stroke="url(#fitness-gradient)" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: "Beauty & Salons",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
        <defs>
          <linearGradient id="beauty-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" stroke="url(#beauty-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
]

export function IndustriesSection() {
  return (
    <section className="py-24 lg:py-32 relative bg-card/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <span className="inline-block px-4 py-2 rounded-full glass text-accent text-sm font-medium mb-4">
            Our Expertise
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
            Industries We <span className="gradient-text">Work With</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg text-pretty">
            Tailored solutions for different business domains, crafted with industry-specific insights.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
          {industries.map((industry, index) => (
            <div
              key={industry.name}
              className="group relative p-6 lg:p-8 rounded-2xl glass border border-border/30 hover:border-accent/50 transition-all duration-500 hover:-translate-y-2 cursor-pointer hover:shadow-[0_0_40px_rgba(6,182,212,0.15)]"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative flex flex-col items-center text-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-primary/20 group-hover:to-accent/20 transition-all duration-500 group-hover:shadow-[0_0_30px_rgba(6,182,212,0.3)]">
                  {industry.icon}
                </div>
                <span className="font-semibold text-foreground/80 group-hover:text-foreground transition-colors duration-300">
                  {industry.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
