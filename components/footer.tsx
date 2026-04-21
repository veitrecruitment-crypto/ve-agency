"use client"

import { MapPin, Phone, Mail } from "lucide-react"

const quickLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
]

const services = [
  "Website Design",
  "Web Development",
  "Branding",
  "SEO & Growth",
]

export function Footer() {
  return (
    <footer className="py-16 lg:py-20 border-t border-border/30 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-card/50 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="relative inline-block mb-4">
              <span className="text-4xl font-bold gradient-text">VE</span>
              <div className="absolute -inset-2 bg-accent/20 blur-xl rounded-full animate-glow" />
            </div>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Building brands that stand out online. Premium digital solutions for growing businesses.
            </p>
            <div className="flex items-center gap-2 text-accent">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">Tellapur, Hyderabad</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-foreground font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-accent transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-foreground font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-muted-foreground">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-foreground font-semibold mb-6">Contact</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+918520819348"
                  className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors duration-200"
                >
                  <Phone className="w-4 h-4" />
                  <span>+91 85208 19348</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:contact@ve-agency.com"
                  className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors duration-200"
                >
                  <Mail className="w-4 h-4" />
                  <span>contact@ve-agency.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/30">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground text-sm">
              &copy; 2026 VE Agency. All rights reserved.
            </p>
            <p className="text-muted-foreground text-sm">
              Designed & Developed with care by <span className="text-accent">VE</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
