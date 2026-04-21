"use client"

import { TrendingUp, Users, Globe, BarChart3 } from "lucide-react"

export function DashboardMockup() {
  return (
    <div className="relative">
      {/* Glow Effect Behind */}
      <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-3xl blur-2xl animate-glow" />
      
      {/* Main Dashboard Container */}
      <div className="relative glass rounded-2xl p-6 neon-border">
        {/* Browser Header */}
        <div className="flex items-center gap-2 mb-6 pb-4 border-b border-border/30">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <div className="flex-1 ml-4">
            <div className="bg-secondary/50 rounded-lg px-4 py-1.5 text-xs text-muted-foreground max-w-xs">
              ve-agency.com/analytics
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="space-y-4">
          {/* Stats Row */}
          <div className="grid grid-cols-2 gap-3">
            <StatCard
              icon={<TrendingUp className="w-4 h-4" />}
              label="Conversion Rate"
              value="12.5%"
              trend="+2.4%"
              color="text-accent"
            />
            <StatCard
              icon={<Users className="w-4 h-4" />}
              label="Active Users"
              value="2.4K"
              trend="+18%"
              color="text-primary"
            />
          </div>

          {/* Chart Placeholder */}
          <div className="bg-secondary/30 rounded-xl p-4">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium">Performance</span>
              <BarChart3 className="w-4 h-4 text-muted-foreground" />
            </div>
            <div className="flex items-end gap-2 h-24">
              {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((height, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-sm bg-gradient-to-t from-primary to-accent animate-in fade-in slide-in-from-bottom-4"
                  style={{ 
                    height: `${height}%`,
                    animationDelay: `${i * 100}ms`,
                    animationDuration: '600ms'
                  }}
                />
              ))}
            </div>
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-3 gap-3">
            <MiniStat icon={<Globe className="w-3 h-3" />} value="30+" label="Projects" />
            <MiniStat icon={<Users className="w-3 h-3" />} value="50+" label="Clients" />
            <MiniStat icon={<TrendingUp className="w-3 h-3" />} value="98%" label="Success" />
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute -top-4 -right-4 glass rounded-xl p-3 animate-float neon-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-primary flex items-center justify-center">
            <TrendingUp className="w-4 h-4 text-primary-foreground" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Revenue</p>
            <p className="text-sm font-semibold">+127%</p>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-4 -left-4 glass rounded-xl p-3 animate-float-delayed neon-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Users className="w-4 h-4 text-primary-foreground" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">New Leads</p>
            <p className="text-sm font-semibold">+24 Today</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function StatCard({ 
  icon, 
  label, 
  value, 
  trend, 
  color 
}: { 
  icon: React.ReactNode
  label: string
  value: string
  trend: string
  color: string
}) {
  return (
    <div className="bg-secondary/30 rounded-xl p-4">
      <div className="flex items-center justify-between mb-2">
        <span className={`${color}`}>{icon}</span>
        <span className="text-xs text-accent">{trend}</span>
      </div>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  )
}

function MiniStat({ 
  icon, 
  value, 
  label 
}: { 
  icon: React.ReactNode
  value: string
  label: string
}) {
  return (
    <div className="bg-secondary/20 rounded-lg p-3 text-center">
      <div className="flex items-center justify-center gap-1 text-accent mb-1">
        {icon}
        <span className="text-sm font-semibold text-foreground">{value}</span>
      </div>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  )
}
