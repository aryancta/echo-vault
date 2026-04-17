"use client"

import { useEffect, useState } from 'react'
import { AppShell } from '@/components/app-shell'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { 
  Calendar,
  Clock,
  Plus,
  Eye,
  ExternalLink,
  Archive,
  Edit,
  Star,
  X,
  FileText,
  Link as LinkIcon,
  Image,
  Mic,
  MessageCircle,
  TrendingUp,
  Filter
} from 'lucide-react'
import { timeAgo, formatDate, formatDateTime } from '@/lib/utils'
import { TimelineEventWithFragment } from '@/lib/types'

const typeIcons = {
  text: FileText,
  link: LinkIcon,
  image: Image,
  voice: Mic,
  conversation: MessageCircle,
}

const eventTypeIcons = {
  captured: Plus,
  resurfaced: Eye,
  opened: ExternalLink,
  snoozed: Clock,
  archived: Archive,
  updated: Edit,
  saved_today: Star,
  dismissed: X,
}

const eventTypeColors = {
  captured: 'text-blue-400',
  resurfaced: 'text-purple-400',
  opened: 'text-green-400',
  snoozed: 'text-yellow-400',
  archived: 'text-gray-400',
  updated: 'text-cyan-400',
  saved_today: 'text-gold-400',
  dismissed: 'text-red-400',
}

interface TimelineGroup {
  date: string
  displayDate: string
  events: TimelineEventWithFragment[]
}

export default function TimelinePage() {
  const [events, setEvents] = useState<TimelineEventWithFragment[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<string | null>(null)

  useEffect(() => {
    fetchTimeline()
  }, [filter])

  const fetchTimeline = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams({
        limit: '50'
      })
      
      if (filter) {
        params.append('type', filter)
      }

      const response = await fetch(`/api/timeline?${params}`)
      const data = await response.json()
      
      if (response.ok) {
        setEvents(data.items || [])
      }
    } catch (error) {
      console.error('Failed to fetch timeline:', error)
    } finally {
      setLoading(false)
    }
  }

  // Group events by date
  const groupedEvents: TimelineGroup[] = events.reduce((groups, event) => {
    const dateKey = formatDate(event.eventDate)
    const existingGroup = groups.find(g => g.date === dateKey)
    
    if (existingGroup) {
      existingGroup.events.push(event)
    } else {
      groups.push({
        date: dateKey,
        displayDate: formatDisplayDate(new Date(event.eventDate)),
        events: [event]
      })
    }
    
    return groups
  }, [] as TimelineGroup[])

  // Sort events within each group by time
  groupedEvents.forEach(group => {
    group.events.sort((a, b) => 
      new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime()
    )
  })

  const stats = {
    totalEvents: events.length,
    capturedCount: events.filter(e => e.eventType === 'captured').length,
    resurfacedCount: events.filter(e => e.eventType === 'resurfaced').length,
    openedCount: events.filter(e => e.eventType === 'opened').length,
  }

  function formatDisplayDate(date: Date): string {
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)

    if (isSameDay(date, today)) return 'Today'
    if (isSameDay(date, yesterday)) return 'Yesterday'
    
    return formatDate(date)
  }

  function isSameDay(date1: Date, date2: Date): boolean {
    return date1.getFullYear() === date2.getFullYear() &&
           date1.getMonth() === date2.getMonth() &&
           date1.getDate() === date2.getDate()
  }

  return (
    <AppShell>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="p-6 border-b border-white/10">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-white mb-2">
                  Memory Timeline
                </h1>
                <p className="text-white/60">
                  Your journey through capture, rediscovery, and connection
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setFilter(null)}
                  className={`border-white/20 text-white hover:bg-white/10 ${!filter ? 'bg-white/10' : ''}`}
                >
                  <Filter className="h-4 w-4 mr-2" />
                  All Events
                </Button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <StatCard 
                label="Total Events" 
                value={stats.totalEvents} 
                icon={TrendingUp}
                color="text-purple-400"
              />
              <StatCard 
                label="Captured" 
                value={stats.capturedCount} 
                icon={Plus}
                color="text-blue-400"
              />
              <StatCard 
                label="Resurfaced" 
                value={stats.resurfacedCount} 
                icon={Eye}
                color="text-purple-400"
              />
              <StatCard 
                label="Opened" 
                value={stats.openedCount} 
                icon={ExternalLink}
                color="text-green-400"
              />
            </div>
          </div>
        </div>

        {/* Timeline Content */}
        <div className="flex-1 overflow-auto">
          <div className="max-w-4xl mx-auto p-6">
            {loading ? (
              <div className="text-center py-12">
                <div className="h-8 w-8 border-2 border-purple-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="text-white/60">Loading timeline...</p>
              </div>
            ) : groupedEvents.length === 0 ? (
              <div className="text-center py-12">
                <div className="h-16 w-16 mx-auto mb-6 bg-gradient-to-br from-gray-500/20 to-gray-400/20 rounded-2xl flex items-center justify-center">
                  <Calendar className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-white mb-2">
                  No Timeline Events
                </h3>
                <p className="text-white/60">
                  Start capturing fragments to build your timeline
                </p>
              </div>
            ) : (
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-purple-400/50 via-cyan-400/30 to-transparent" />

                <div className="space-y-8">
                  {groupedEvents.map((group, groupIndex) => (
                    <motion.div
                      key={group.date}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: groupIndex * 0.1 }}
                    >
                      {/* Date header */}
                      <div className="relative flex items-center gap-4 mb-6">
                        <div className="h-4 w-4 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full ring-4 ring-cosmic-void z-10" />
                        <h2 className="text-lg font-medium text-white">
                          {group.displayDate}
                        </h2>
                        <div className="h-px bg-white/10 flex-1" />
                      </div>

                      {/* Events for this date */}
                      <div className="ml-12 space-y-4">
                        {group.events.map((event, eventIndex) => (
                          <TimelineEventCard
                            key={event.id}
                            event={event}
                            delay={eventIndex * 0.05}
                          />
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  )
}

function StatCard({ 
  label, 
  value, 
  icon: Icon, 
  color 
}: { 
  label: string
  value: number
  icon: any
  color: string 
}) {
  return (
    <Card className="glass p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-white/60 mb-1">{label}</p>
          <p className="text-xl font-bold text-white">{value}</p>
        </div>
        <Icon className={`h-5 w-5 ${color}`} />
      </div>
    </Card>
  )
}

function TimelineEventCard({ 
  event, 
  delay 
}: { 
  event: TimelineEventWithFragment
  delay: number 
}) {
  const EventIcon = eventTypeIcons[event.eventType as keyof typeof eventTypeIcons]
  const eventColor = eventTypeColors[event.eventType as keyof typeof eventTypeColors]
  const TypeIcon = event.fragment ? typeIcons[event.fragment.type as keyof typeof typeIcons] : null

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
    >
      <Card className="glass p-4 hover:bg-white/10 transition-colors">
        <div className="flex items-start gap-4">
          <div className={`h-10 w-10 rounded-lg bg-gradient-to-br from-current/20 to-current/10 flex items-center justify-center flex-shrink-0 ${eventColor}`}>
            <EventIcon className="h-5 w-5" />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-medium text-white text-sm">
                {event.title}
              </h3>
              <time className="text-xs text-white/50 flex-shrink-0 ml-4">
                {formatDateTime(event.eventDate)}
              </time>
            </div>
            
            <p className="text-sm text-white/70 mb-3">
              {event.description}
            </p>
            
            {event.fragment && (
              <div className="flex items-center gap-2">
                {TypeIcon && <TypeIcon className="h-4 w-4 text-white/50" />}
                <Badge variant="outline" className="text-xs border-white/20 text-white/60">
                  {event.fragment.type}
                </Badge>
                <span className="text-xs text-white/50">
                  {event.fragment.title}
                </span>
              </div>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  )
}