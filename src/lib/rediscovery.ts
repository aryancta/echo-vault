import { Fragment, RediscoveryCard } from '@prisma/client'
import { extractKeywords } from './utils'

export interface RediscoveryScore {
  score: number
  reasons: string[]
  confidence: number
  suggestedHeadline: string
}

/**
 * Calculate when and why a fragment should be resurfaced
 */
export class RediscoveryEngine {
  /**
   * Score fragments for rediscovery based on multiple factors
   */
  scoreForRediscovery(
    fragment: Fragment,
    context: {
      currentTime: Date
      recentActivity?: string[]
      userPreferences?: {
        resurfacingFrequency: string
        preferredFragmentTypes: string[]
      }
      existingCards?: RediscoveryCard[]
    }
  ): RediscoveryScore {
    let score = 0
    const reasons = []
    let confidence = 0.5

    // Time-based scoring
    const timeSinceCapture = context.currentTime.getTime() - new Date(fragment.capturedAt).getTime()
    const daysSinceCapture = timeSinceCapture / (1000 * 60 * 60 * 24)
    const timeSinceLastSeen = fragment.lastSeenAt 
      ? context.currentTime.getTime() - new Date(fragment.lastSeenAt).getTime()
      : timeSinceCapture
    const daysSinceLastSeen = timeSinceLastSeen / (1000 * 60 * 60 * 24)

    // Sweet spot for rediscovery: 3-21 days after capture, or 1-7 days since last seen
    if (daysSinceCapture >= 3 && daysSinceCapture <= 21) {
      score += 0.3
      reasons.push(`Captured ${Math.floor(daysSinceCapture)} days ago - good timing for rediscovery`)
    }

    if (daysSinceLastSeen >= 1 && daysSinceLastSeen <= 7) {
      score += 0.2
      reasons.push('Recently relevant but not overwhelming')
    }

    // Avoid fragments that have been resurfaced too recently
    const existingCardForFragment = context.existingCards?.find(
      card => card.fragmentId === fragment.id && card.status !== 'dismissed'
    )
    if (existingCardForFragment) {
      const daysSinceCard = (context.currentTime.getTime() - new Date(existingCardForFragment.generatedAt).getTime()) / (1000 * 60 * 60 * 24)
      if (daysSinceCard < 1) {
        score -= 0.5 // Heavy penalty for recent cards
        confidence -= 0.3
      }
    }

    // Content quality scoring
    if (fragment.importanceScore > 0.7) {
      score += 0.2
      reasons.push('High importance content')
      confidence += 0.1
    }

    // Semantic relevance to recent activity
    if (context.recentActivity && context.recentActivity.length > 0) {
      const fragmentKeywords = extractKeywords(fragment.content + ' ' + fragment.tags)
      const activityKeywords = extractKeywords(context.recentActivity.join(' '))
      
      const commonKeywords = fragmentKeywords.filter(keyword => 
        activityKeywords.includes(keyword)
      )
      
      if (commonKeywords.length > 0) {
        score += 0.3
        confidence += 0.2
        reasons.push(`Related to recent activity: ${commonKeywords.slice(0, 2).join(', ')}`)
      }
    }

    // Type preference scoring
    if (context.userPreferences?.preferredFragmentTypes.includes(fragment.type)) {
      score += 0.1
      reasons.push('Matches your preferred content types')
    }

    // Frequency preference adjustment
    const frequencyMultiplier = this.getFrequencyMultiplier(
      context.userPreferences?.resurfacingFrequency || 'daily',
      daysSinceLastSeen
    )
    score *= frequencyMultiplier

    // Diminishing returns for fragments that haven't been acted on
    if (fragment.status === 'snoozed') {
      score -= 0.2
      confidence -= 0.1
    }

    // Generate contextual headline
    const headline = this.generateHeadline(fragment, reasons, context)

    return {
      score: Math.max(0, Math.min(1, score)),
      reasons,
      confidence: Math.max(0.1, Math.min(0.9, confidence)),
      suggestedHeadline: headline
    }
  }

  /**
   * Generate candidates for rediscovery
   */
  generateRediscoveryCandidates(
    fragments: Fragment[],
    context: {
      currentTime: Date
      recentActivity?: string[]
      userPreferences?: {
        resurfacingFrequency: string
        preferredFragmentTypes: string[]
      }
      existingCards?: RediscoveryCard[]
      maxCandidates?: number
    }
  ): Array<{ fragment: Fragment; rediscovery: RediscoveryScore }> {
    const candidates = fragments
      .filter(fragment => fragment.status === 'active') // Only active fragments
      .map(fragment => ({
        fragment,
        rediscovery: this.scoreForRediscovery(fragment, context)
      }))
      .filter(candidate => candidate.rediscovery.score > 0.3) // Minimum threshold
      .sort((a, b) => b.rediscovery.score - a.rediscovery.score)

    const maxCandidates = context.maxCandidates || 5
    return candidates.slice(0, maxCandidates)
  }

  private getFrequencyMultiplier(frequency: string, daysSinceLastSeen: number): number {
    switch (frequency) {
      case 'hourly':
        return daysSinceLastSeen < 1 ? 1.2 : 0.8
      case 'daily':
        return daysSinceLastSeen >= 1 && daysSinceLastSeen <= 3 ? 1.0 : 0.9
      case 'weekly':
        return daysSinceLastSeen >= 7 ? 1.1 : 0.7
      default:
        return 1.0
    }
  }

  private generateHeadline(
    fragment: Fragment,
    reasons: string[],
    context: any
  ): string {
    const keywords = extractKeywords(fragment.content)
    const contentLower = fragment.content.toLowerCase()

    // Context-specific headlines
    if (context.recentActivity?.some((activity: string) => 
      activity.toLowerCase().includes('project') || activity.toLowerCase().includes('work')
    )) {
      if (contentLower.includes('idea') || contentLower.includes('concept')) {
        return 'This idea could be perfect for your current project'
      }
      if (fragment.type === 'link') {
        return 'Resource that might help with your current work'
      }
    }

    // Content-type specific headlines
    switch (fragment.type) {
      case 'text':
        if (contentLower.includes('insight') || contentLower.includes('learning')) {
          return 'Rediscovered insight worth revisiting'
        }
        if (contentLower.includes('idea') || contentLower.includes('concept')) {
          return 'Forgotten idea that deserves another look'
        }
        return 'Important note from your past self'
      
      case 'link':
        if (contentLower.includes('research') || contentLower.includes('study')) {
          return 'Research resource ready for another read'
        }
        return 'Saved resource that might be useful now'
      
      case 'voice':
        return 'Voice note with thoughts worth hearing again'
      
      case 'image':
        return 'Visual inspiration waiting to be rediscovered'
      
      case 'conversation':
        return 'Meaningful conversation worth revisiting'
    }

    // Time-based headlines
    const daysSinceCapture = (context.currentTime.getTime() - new Date(fragment.capturedAt).getTime()) / (1000 * 60 * 60 * 24)
    
    if (daysSinceCapture > 14) {
      return 'Long-lost gem emerging from the vault'
    }
    if (daysSinceCapture > 7) {
      return 'Week-old wisdom ready to resurface'
    }
    
    return 'Perfect timing to rediscover this'
  }
}

// Singleton instance
export const rediscoveryEngine = new RediscoveryEngine()