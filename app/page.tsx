'use client'

import { Card } from '@/components/ui/card'
import { SidebarNav } from '@/components/sidebar-nav'
import { MetricCard } from '@/components/metric-card'
import { ProgressRing } from '@/components/progress-ring'
import { ActivityItem } from '@/components/activity-item'
import { Footprints, Flame, Heart, Route, Dumbbell, Bike, TrendingUp, Moon, Star } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const weeklyData = [
  { day: 'Mon', steps: 8500, calories: 420 },
  { day: 'Tue', steps: 12000, calories: 580 },
  { day: 'Wed', steps: 9800, calories: 490 },
  { day: 'Thu', steps: 15000, calories: 720 },
  { day: 'Fri', steps: 11200, calories: 550 },
  { day: 'Sat', steps: 13500, calories: 650 },
  { day: 'Sun', steps: 10800, calories: 530 },
]

const recentActivities = [
  { icon: Dumbbell, title: 'Strength Training', duration: '45 min', calories: '320 kcal', time: '2h ago' },
  { icon: Bike, title: 'Cycling', duration: '60 min', calories: '480 kcal', time: '1d ago' },
  { icon: TrendingUp, title: 'HIIT Workout', duration: '30 min', calories: '280 kcal', time: '2d ago' },
  { icon: Dumbbell, title: 'Upper Body', duration: '50 min', calories: '340 kcal', time: '3d ago' },
]

export default function DashboardPage() {
  const currentSteps = 10847
  const goalSteps = 12000
  const progressPercentage = (currentSteps / goalSteps) * 100

  return (
    <div className="min-h-screen bg-background">
      <SidebarNav />
      
      <main className="ml-20 lg:ml-64 p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-balance mb-2">
            {'Welcome back, Alex'}
          </h1>
          <p className="text-muted-foreground">
            {"Here's your fitness overview for today"}
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
          <MetricCard
            title="Steps Today"
            value="10,847"
            unit="steps"
            icon={Footprints}
            change="+12%"
            trend="up"
          />
          <MetricCard
            title="Calories Burned"
            value="2,340"
            unit="kcal"
            icon={Flame}
            change="+8%"
            trend="up"
          />
          <MetricCard
            title="Heart Rate"
            value="72"
            unit="bpm"
            icon={Heart}
            change="-3%"
            trend="down"
          />
          <MetricCard
            title="Distance"
            value="8.2"
            unit="km"
            icon={Route}
            change="+15%"
            trend="up"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Daily Step Goal */}
          <Card className="lg:col-span-1 backdrop-blur-xl bg-card/60 border-border/50 overflow-hidden relative">
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-6">{'Daily Step Goal'}</h2>
              <div className="flex justify-center py-4">
                <ProgressRing
                  progress={progressPercentage}
                  size={220}
                  strokeWidth={14}
                  label="of goal"
                  value={`${Math.round(progressPercentage)}%`}
                  goal={`${currentSteps.toLocaleString()} / ${goalSteps.toLocaleString()}`}
                />
              </div>
              <div className="mt-6 p-4 rounded-xl bg-success/10 border border-success/20">
                <p className="text-sm text-center">
                  <span className="font-semibold text-success">{'Only 1,153 steps'}</span>
                  <span className="text-muted-foreground">{' to reach your goal!'}</span>
                </p>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
          </Card>

          {/* Weekly Progress Chart */}
          <Card className="lg:col-span-2 backdrop-blur-xl bg-card/60 border-border/50 overflow-hidden relative">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">{'Weekly Activity'}</h2>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-blue-400" />
                    <span className="text-muted-foreground">Steps</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-500 to-purple-400" />
                    <span className="text-muted-foreground">Calories</span>
                  </div>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={weeklyData} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                  <XAxis 
                    dataKey="day" 
                    stroke="rgba(255,255,255,0.5)"
                    tick={{ fill: 'rgba(255,255,255,0.7)' }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis 
                    stroke="rgba(255,255,255,0.5)"
                    tick={{ fill: 'rgba(255,255,255,0.7)' }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'rgba(30, 30, 40, 0.95)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                      backdropFilter: 'blur(12px)',
                    }}
                    labelStyle={{ color: 'rgba(255,255,255,0.9)' }}
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  />
                  <Bar 
                    dataKey="steps" 
                    fill="url(#blueGradient)" 
                    radius={[8, 8, 0, 0]}
                    maxBarSize={40}
                  />
                  <Bar 
                    dataKey="calories" 
                    fill="url(#purpleGradient)" 
                    radius={[8, 8, 0, 0]}
                    maxBarSize={40}
                  />
                  <defs>
                    <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity={1} />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.7} />
                    </linearGradient>
                    <linearGradient id="purpleGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8b5cf6" stopOpacity={1} />
                      <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.7} />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
          </Card>
        </div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Workouts */}
          <Card className="lg:col-span-2 backdrop-blur-xl bg-card/60 border-border/50 overflow-hidden relative">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">{'Recent Workouts'}</h2>
                <button className="text-sm text-primary hover:text-primary/80 transition-colors font-medium">
                  {'View All'}
                </button>
              </div>
              <div className="space-y-1">
                {recentActivities.map((activity, index) => (
                  <ActivityItem key={index} {...activity} />
                ))}
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
          </Card>

          {/* Sleep Analysis */}
          <Card className="backdrop-blur-xl bg-card/60 border-border/50 overflow-hidden relative">
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-6">{'Sleep Analysis'}</h2>
              
              <div className="space-y-6">
                <div className="flex items-center justify-center">
                  <div className="relative">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                      <Moon className="w-12 h-12 text-primary" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-success flex items-center justify-center shadow-lg shadow-success/30">
                      <Star className="w-5 h-5 text-white fill-white" />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-muted/30 border border-border/50">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-muted-foreground">Duration</span>
                      <span className="text-lg font-semibold">7h 34m</span>
                    </div>
                    <div className="w-full h-2 bg-muted/50 rounded-full overflow-hidden">
                      <div className="h-full w-[85%] bg-gradient-to-r from-primary to-secondary rounded-full" />
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-muted/30 border border-border/50">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-muted-foreground">Quality Score</span>
                      <span className="text-lg font-semibold text-success">85/100</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      {'Excellent! You had a restful night.'}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-lg bg-muted/20 border border-border/30">
                      <p className="text-xs text-muted-foreground mb-1">Deep Sleep</p>
                      <p className="text-lg font-semibold">2h 12m</p>
                    </div>
                    <div className="p-3 rounded-lg bg-muted/20 border border-border/30">
                      <p className="text-xs text-muted-foreground mb-1">REM Sleep</p>
                      <p className="text-lg font-semibold">1h 45m</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
          </Card>
        </div>
      </main>
    </div>
  )
}
