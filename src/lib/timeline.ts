import { TimelineEvent, Fragment } from '@prisma/client'
import { formatDate, formatDateTime } from './utils'

export interface TimelineEventWithFragment extends TimelineEvent {
  fragment?: Fragment | null
}

export interface TimelineGroup {
  date: string
  displayDate: string
  events: TimelineEventWithFragment[]
}

/**
 * Helper functions for timeline management
 */
export class TimelineService {
  /**
   * Create a timeline event
   */
  createEvent(
    userId: string,
    eventType: string,
    title: string,
    description: string,
    fragmentId?: string,
    eventDate?: Date
  ): Omit<TimelineEvent, 'id' | 'createdAt'> {
    return {
      userId,
      fragmentId: fragmentId || null,
      eventType,
      title,
      description,
      eventDate: eventDate || new Date()
    }
  }

  /**
   * Group timeline events by date
   */
  groupEventsByDate(events: TimelineEventWithFragment[]): TimelineGroup[] {
    const groups = new Map<string, TimelineEventWithFragment[]>()

    events.forEach(event => {
      const dateKey = formatDate(event.eventDate)
      if (!groups.has(dateKey)) {
        groups.set(dateKey, [])
      }
      groups.get(dateKey)!.push(event)
    })

    // Sort groups by date (newest first) and events within groups by time (newest first)
    const sortedGroups = Array.from(groups.entries())
      .map(([date, events]) => ({
        date,
        displayDate: this.formatDisplayDate(new Date(events[0].eventDate)),
        events: events.sort((a, b) => 
          new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime()
        )
      }))
      .sort((a, b) => new Date(b.events[0].eventDate).getTime() - new Date(a.events[0].eventDate).getTime())

    return sortedGroups
  }

  /**
   * Generate event types for different fragment actions
   */
  getEventTypeInfo(eventType: string): {
    icon: string
    label: string
    color: string
  } {
    const eventTypes: Record<string, { icon: string; label: string; color: string }> = {
      'captured': {
        icon: 'Plus',
        label: 'Captured',
        color: 'text-blue-400'
      },
      'resurfaced': {
        icon: 'Eye',
        label: 'Resurfaced',
        color: 'text-purple-400'
      },
      'opened': {
        icon: 'ExternalLink',
        label: 'Opened',
        color: 'text-green-400'
      },
      'snoozed': {
        icon: 'Clock',
        label: 'Snoozed',
        color: 'text-yellow-400'
      },
      'archived': {
        icon: 'Archive',
        label: 'Archived',
        color: 'text-gray-400'
      },
      'updated': {
        icon: 'Edit',
        label: 'Updated',
        color: 'text-cyan-400'
      },
      'saved_today': {
        icon: 'Star',
        label: 'Saved for Today',
        color: 'text-gold-400'
      },
      'dismissed': {
        icon: 'X',
        label: 'Dismissed',
        color: 'text-red-400'
      }
    }

    return eventTypes[eventType] || {
      icon: 'Circle',
      label: 'Event',
      color: 'text-gray-400'
    }
  }

  /**
   * Generate summary statistics from timeline events
   */
  generateTimelineStats(events: TimelineEventWithFragment[]): {
    totalEvents: number
    fragmentsCaptured: number
    fragmentsResurfaced: number
    fragmentsOpened: number
    mostActiveDay: string | null
    streakDays: number
  } {
    const totalEvents = events.length
    const fragmentsCaptured = events.filter(e => e.eventType === 'captured').length
    const fragmentsResurfaced = events.filter(e => e.eventType === 'resurfaced').length
    const fragmentsOpened = events.filter(e => e.eventType === 'opened').length

    // Find most active day
    const dayActivity = new Map<string, number>()
    events.forEach(event => {
      const day = formatDate(event.eventDate)
      dayActivity.set(day, (dayActivity.get(day) || 0) + 1)
    })

    const mostActiveDay = dayActivity.size > 0 
      ? Array.from(dayActivity.entries())
          .sort((a, b) => b[1] - a[1])[0][0]
      : null

    // Calculate streak (consecutive days with activity)
    const uniqueDays = Array.from(dayActivity.keys())
      .map(day => new Date(day))
      .sort((a, b) => b.getTime() - a.getTime())

    let streakDays = 0
    if (uniqueDays.length > 0) {
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      
      let currentDate = new Date(today)
      
      for (const day of uniqueDays) {
        if (this.isSameDay(day, currentDate)) {
          streakDays++
          currentDate.setDate(currentDate.getDate() - 1)
        } else {
          break
        }
      }
    }

    return {
      totalEvents,
      fragmentsCaptured,
      fragmentsResurfaced,
      fragmentsOpened,
      mostActiveDay,
      streakDays
    }
  }

  private formatDisplayDate(date: Date): string {
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)

    if (this.isSameDay(date, today)) {
      return 'Today'
    } else if (this.isSameDay(date, yesterday)) {
      return 'Yesterday'
    } else {
      return formatDate(date)
    }
  }

  private isSameDay(date1: Date, date2: Date): boolean {
    return date1.getFullYear() === date2.getFullYear() &&
           date1.getMonth() === date2.getMonth() &&
           date1.getDate() === date2.getDate()
  }

  /**
   * Create standard timeline events for fragment lifecycle
   */
  static createFragmentCapturedEvent(
    userId: string,
    fragment: Fragment
  ): Omit<TimelineEvent, 'id' | 'createdAt'> {
    return {
      userId,
      fragmentId: fragment.id,
      eventType: 'captured',
      title: `Captured ${fragment.type}: ${fragment.title}`,
      description: fragment.summary,
      eventDate: fragment.capturedAt
    }
  }

  static createFragmentResurfacedEvent(
    userId: string,
    fragment: Fragment,
    reason: string
  ): Omit<TimelineEvent, 'id' | 'createdAt'> {
    return {
      userId,
      fragmentId: fragment.id,
      eventType: 'resurfaced',
      title: `Resurfaced: ${fragment.title}`,
      description: reason,
      eventDate: new Date()
    }
  }

  static createRediscoveryActionEvent(
    userId: string,
    fragment: Fragment,
    action: string,
    note?: string
  ): Omit<TimelineEvent, 'id' | 'createdAt'> {
    const actionLabels = {
      'opened': 'Opened',
      'snoozed': 'Snoozed',
      'dismissed': 'Dismissed',
      'saved_today': 'Saved for today'
    }

    return {
      userId,
      fragmentId: fragment.id,
      eventType: action,
      title: `${actionLabels[action as keyof typeof actionLabels] || action}: ${fragment.title}`,
      description: note || `${action} rediscovery card`,
      eventDate: new Date()
    }
  }
}

// Singleton instance
export const timelineService = new TimelineService()