import { LucideIcon } from 'lucide-react'

interface ActivityItemProps {
  icon: LucideIcon
  title: string
  duration: string
  calories: string
  time: string
}

export function ActivityItem({ icon: Icon, title, duration, calories, time }: ActivityItemProps) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-lg hover:bg-muted/50 transition-colors">
      <div className="p-2.5 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20">
        <Icon className="w-5 h-5 text-primary" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-foreground">{title}</p>
        <div className="flex items-center gap-3 text-sm text-muted-foreground mt-0.5">
          <span>{duration}</span>
          <span>•</span>
          <span className="text-success">{calories}</span>
        </div>
      </div>
      <div className="text-sm text-muted-foreground">{time}</div>
    </div>
  )
}
