"use client"

import { Zap, Clock, Shield, Award } from "lucide-react"

const badges = [
  {
    icon: <Zap className="w-4 h-4" />,
    label: "Fast Delivery",
  },
  {
    icon: <Clock className="w-4 h-4" />,
    label: "24/7 Support",
  },
  {
    icon: <Shield className="w-4 h-4" />,
    label: "Secure",
  },
  {
    icon: <Award className="w-4 h-4" />,
    label: "Affordable",
  },
]

export function TrustBadges() {
  return (
    <div className="flex flex-wrap gap-3 pt-4">
      {badges.map((badge, index) => (
        <div
          key={index}
          className="flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-muted-foreground hover:text-foreground hover:border-accent/50 transition-all duration-300 cursor-default"
        >
          <span className="text-accent">{badge.icon}</span>
          {badge.label}
        </div>
      ))}
    </div>
  )
}
