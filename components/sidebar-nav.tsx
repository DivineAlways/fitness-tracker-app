'use client'

import { Activity, Home, Moon, User } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { icon: Home, label: 'Dashboard', active: true },
  { icon: Activity, label: 'Workouts', active: false },
  { icon: Moon, label: 'Sleep', active: false },
  { icon: User, label: 'Profile', active: false },
]

export function SidebarNav() {
  return (
    <nav className="fixed left-0 top-0 h-screen w-20 lg:w-64 bg-sidebar border-r border-sidebar-border backdrop-blur-xl flex flex-col items-center lg:items-start p-4 gap-2">
      <div className="mb-8 mt-2">
        <div className="flex items-center gap-3 px-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/20">
            <Activity className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent hidden lg:block">
            FitTrack
          </span>
        </div>
      </div>
      
      <div className="flex-1 w-full space-y-1">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={cn(
              'w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200',
              item.active
                ? 'bg-sidebar-accent text-sidebar-accent-foreground shadow-lg shadow-primary/10'
                : 'text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50'
            )}
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            <span className="font-medium hidden lg:block">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}
