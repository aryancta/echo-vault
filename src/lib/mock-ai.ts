import { extractKeywords } from './utils'

export interface SummarizationResult {
  summary: string
  tags: string[]
  resurfacingReason: string
  importanceScore: number
}

/**
 * Mock AI service for summarization and tagging
 * Uses deterministic heuristics to simulate AI behavior
 */
export class MockAIService {
  /**
   * Generate a summary, tags, and resurfacing reason for content
   */
  async summarize(
    content: string,
    type: string = 'text',
    context?: {
      title?: string
      sourceUrl?: string
      currentActivity?: string
    }
  ): Promise<SummarizationResult> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100 + Math.random() * 500))

    const summary = this.generateSummary(content, type, context?.title)
    const tags = this.generateTags(content, type, context?.sourceUrl)
    const resurfacingReason = this.generateResurfacingReason(content, type, context?.currentActivity)
    const importanceScore = this.calculateImportanceScore(content, type, tags)

    return {
      summary,
      tags,
      resurfacingReason,
      importanceScore
    }
  }

  private generateSummary(content: string, type: string, title?: string): string {
    // If title is provided and descriptive, use it as basis
    if (title && title.length > 10 && !title.startsWith('http')) {
      const expansion = this.expandTitle(content, title)
      return expansion
    }

    // Content-based summary generation
    const sentences = content.split(/[.!?]+/).map(s => s.trim()).filter(Boolean)
    
    if (sentences.length === 0) return 'Saved content'
    if (sentences.length === 1) return sentences[0].substring(0, 120)

    // For longer content, try to find the most meaningful sentence
    const keywords = extractKeywords(content)
    
    // Score sentences based on keyword density
    const scoredSentences = sentences.map(sentence => ({
      sentence,
      score: keywords.filter(keyword => 
        sentence.toLowerCase().includes(keyword)
      ).length
    }))

    // Take the highest scoring sentence, or first if all score 0
    const bestSentence = scoredSentences.sort((a, b) => b.score - a.score)[0]
    
    let summary = bestSentence.sentence
    
    // Add type-specific context
    switch (type) {
      case 'link':
        summary = `Article or resource: ${summary}`
        break
      case 'voice':
        summary = summary.startsWith('Transcript:') ? summary : `Voice note: ${summary}`
        break
      case 'image':
        summary = summary.includes('image') || summary.includes('visual') 
          ? summary 
          : `Visual content: ${summary}`
        break
      case 'conversation':
        summary = summary.includes('conversation') || summary.includes('discussion')
          ? summary
          : `Conversation: ${summary}`
        break
    }

    return summary.substring(0, 200)
  }

  private expandTitle(content: string, title: string): string {
    const keywords = extractKeywords(content)
    const context = keywords.slice(0, 3).join(', ')
    
    if (context) {
      return `${title} - exploring ${context}`
    }
    
    return title
  }

  private generateTags(content: string, type: string, sourceUrl?: string): string[] {
    const tags = new Set<string>()
    
    // Add type tag
    tags.add(type)
    
    // Extract domain-based tags for links
    if (sourceUrl) {
      try {
        const domain = new URL(sourceUrl).hostname
        if (domain.includes('github')) tags.add('development')
        if (domain.includes('dribbble') || domain.includes('behance')) tags.add('design')
        if (domain.includes('medium') || domain.includes('blog')) tags.add('article')
        if (domain.includes('youtube') || domain.includes('vimeo')) tags.add('video')
        if (domain.includes('twitter') || domain.includes('linkedin')) tags.add('social')
      } catch {
        // Invalid URL, skip domain tags
      }
    }
    
    // Content-based semantic tags
    const contentLower = content.toLowerCase()
    const contentKeywords = extractKeywords(content)
    
    // Topic categories
    const topicMap = {
      'design': ['design', 'ui', 'ux', 'interface', 'visual', 'aesthetic', 'color', 'typography'],
      'productivity': ['productivity', 'routine', 'habit', 'workflow', 'focus', 'efficiency'],
      'research': ['research', 'study', 'analysis', 'insight', 'finding', 'interview'],
      'technology': ['tech', 'code', 'programming', 'software', 'development', 'api'],
      'creativity': ['creative', 'inspiration', 'brainstorm', 'idea', 'concept', 'innovation'],
      'personal': ['personal', 'reflection', 'journal', 'thoughts', 'feeling', 'experience'],
      'project': ['project', 'work', 'task', 'goal', 'plan', 'todo'],
      'learning': ['learn', 'education', 'knowledge', 'skill', 'tutorial', 'guide'],
      'health': ['health', 'wellness', 'mental', 'physical', 'exercise', 'meditation'],
      'business': ['business', 'startup', 'entrepreneur', 'strategy', 'marketing', 'growth']
    }
    
    for (const [category, keywords] of Object.entries(topicMap)) {
      const matches = keywords.filter(keyword => 
        contentLower.includes(keyword) || contentKeywords.includes(keyword)
      )
      if (matches.length > 0) {
        tags.add(category)
      }
    }
    
    // Add specific keywords as tags
    const relevantKeywords = contentKeywords
      .filter(keyword => keyword.length > 3)
      .slice(0, 3)
    
    relevantKeywords.forEach(keyword => tags.add(keyword))
    
    // Ensure minimum tags
    if (tags.size < 2) {
      tags.add('misc')
      if (content.length > 100) tags.add('detailed')
    }
    
    return Array.from(tags).slice(0, 6) // Limit to 6 tags
  }

  private generateResurfacingReason(content: string, type: string, currentActivity?: string): string {
    const keywords = extractKeywords(content)
    const contentLower = content.toLowerCase()
    
    // Context-aware reasons
    if (currentActivity) {
      return `Relevant to your current work on ${currentActivity}`
    }
    
    // Content-based reasons
    if (contentLower.includes('idea') || contentLower.includes('concept')) {
      return 'This idea might spark new connections with your current thinking'
    }
    
    if (contentLower.includes('research') || contentLower.includes('insight')) {
      return 'These insights could inform your current research or decision-making'
    }
    
    if (contentLower.includes('design') || contentLower.includes('visual')) {
      return 'Perfect timing to revisit this design inspiration'
    }
    
    if (type === 'link') {
      return 'This resource might be exactly what you need right now'
    }
    
    if (type === 'voice') {
      return 'Your past thoughts captured in this voice note seem relevant today'
    }
    
    // Fallback reasons based on time patterns
    const timeBasedReasons = [
      'Rediscovered after being forgotten - perfect timing for a fresh perspective',
      'This content has been quietly waiting for the right moment to resurface',
      'Time to reconnect with this idea before it drifts away again',
      'Your past self wanted future self to see this - that time is now'
    ]
    
    return timeBasedReasons[Math.floor(Math.random() * timeBasedReasons.length)]
  }

  private calculateImportanceScore(content: string, type: string, tags: string[]): number {
    let score = 0.5 // Base score
    
    // Content length bonus (longer content tends to be more detailed)
    if (content.length > 200) score += 0.1
    if (content.length > 500) score += 0.1
    
    // Type-based scoring
    const typeScores = {
      'text': 0.6,
      'link': 0.5,
      'image': 0.4,
      'voice': 0.7,
      'conversation': 0.8
    }
    score = typeScores[type as keyof typeof typeScores] || 0.5
    
    // Tag-based importance
    const highValueTags = ['research', 'insight', 'important', 'critical', 'urgent', 'project']
    const highValueBonus = tags.filter(tag => highValueTags.includes(tag)).length * 0.1
    score += highValueBonus
    
    // Content quality indicators
    const qualityIndicators = ['because', 'analysis', 'conclusion', 'finding', 'discovered', 'learned']
    const qualityBonus = qualityIndicators
      .filter(indicator => content.toLowerCase().includes(indicator)).length * 0.05
    score += qualityBonus
    
    // Cap between 0.1 and 0.9
    return Math.max(0.1, Math.min(0.9, score))
  }
}

// Singleton instance
export const mockAI = new MockAIService()