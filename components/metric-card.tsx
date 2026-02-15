'use client'

import { Card } from '@/components/ui/card'
import { LucideIcon } from 'lucide-react'

interface MetricCardProps {
  title: string
  value: string
  unit: string
  icon: LucideIcon
  change?: string
  trend?: 'up' | 'down'
  className?: string
}

export function MetricCard({
  title,
  value,
  unit,
  icon: Icon,
  change,
  trend,
  className = '',
}: MetricCardProps) {
  return (
    <Card className={`relative overflow-hidden backdrop-blur-xl bg-card/60 border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 ${className}`}>
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 backdrop-blur-sm">
            <Icon className="w-5 h-5 text-primary" />
          </div>
          {change && (
            <div className={`text-sm font-medium ${trend === 'up' ? 'text-success' : 'text-destructive'}`}>
              {change}
            </div>
          )}
        </div>
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">{title}</p>
          <div className="flex items-baseline gap-2">
            <p className="text-3xl font-bold bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text">
              {value}
            </p>
            <p className="text-sm text-muted-foreground">{unit}</p>
          </div>
        </div>
      </div>
      {/* Glassmorphism effect overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
    </Card>
  )
}
