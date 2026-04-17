import { extractKeywords } from './utils'

export interface SimilarityResult {
  score: number
  reason: string
  relationType: 'shared_topic' | 'same_project' | 'similar_phrase' | 'same_time'
}

/**
 * Calculate similarity between two text fragments using multiple heuristics
 */
export function calculateSimilarity(
  text1: string,
  text2: string,
  tags1: string = '',
  tags2: string = '',
  type1: string = 'text',
  type2: string = 'text',
  capturedAt1?: Date,
  capturedAt2?: Date
): SimilarityResult {
  // Extract keywords from content and tags
  const keywords1 = extractKeywords(text1 + ' ' + tags1)
  const keywords2 = extractKeywords(text2 + ' ' + tags2)

  // Keyword overlap scoring
  const commonKeywords = keywords1.filter(word => keywords2.includes(word))
  const keywordScore = commonKeywords.length > 0 
    ? (2 * commonKeywords.length) / (keywords1.length + keywords2.length)
    : 0

  // Tag overlap scoring (higher weight than keywords)
  const tagSet1 = new Set(tags1.split(',').map(t => t.trim().toLowerCase()).filter(Boolean))
  const tagSet2 = new Set(tags2.split(',').map(t => t.trim().toLowerCase()).filter(Boolean))
  const commonTags = [...tagSet1].filter(tag => tagSet2.has(tag))
  const tagScore = commonTags.length > 0
    ? (2 * commonTags.length) / (tagSet1.size + tagSet2.size)
    : 0

  // Time proximity scoring (captured within same week gets bonus)
  let timeScore = 0
  let timeBased = false
  if (capturedAt1 && capturedAt2) {
    const timeDiff = Math.abs(capturedAt1.getTime() - capturedAt2.getTime())
    const weekInMs = 7 * 24 * 60 * 60 * 1000
    if (timeDiff < weekInMs) {
      timeScore = 0.3 * (1 - timeDiff / weekInMs)
      timeBased = true
    }
  }

  // Content similarity (simple phrase matching)
  const phrases1 = extractPhrases(text1)
  const phrases2 = extractPhrases(text2)
  const commonPhrases = phrases1.filter(phrase => phrases2.includes(phrase))
  const phraseScore = commonPhrases.length > 0
    ? (2 * commonPhrases.length) / (phrases1.length + phrases2.length)
    : 0

  // Calculate final score (weighted average)
  const totalScore = (
    keywordScore * 0.3 +
    tagScore * 0.4 +
    phraseScore * 0.2 +
    timeScore * 0.1
  )

  // Determine relation type and reason
  let relationType: SimilarityResult['relationType'] = 'shared_topic'
  let reason = 'Related by topic'

  if (commonTags.length > 0) {
    reason = `Share ${commonTags.length} topic${commonTags.length > 1 ? 's' : ''}: ${commonTags.slice(0, 3).join(', ')}`
  } else if (commonKeywords.length > 0) {
    reason = `Similar keywords: ${commonKeywords.slice(0, 3).join(', ')}`
  }

  if (timeBased && commonTags.some(tag => ['project', 'hackathon', 'work'].some(p => tag.includes(p)))) {
    relationType = 'same_project'
    reason = 'Captured during same project timeframe'
  } else if (commonPhrases.length > 0) {
    relationType = 'similar_phrase'
    reason = `Similar phrasing: "${commonPhrases[0]}"`
  } else if (timeBased) {
    relationType = 'same_time'
    reason = 'Captured around the same time'
  }

  return {
    score: Math.min(totalScore, 1), // Cap at 1.0
    reason,
    relationType
  }
}

/**
 * Extract meaningful phrases from text (2-3 word combinations)
 */
function extractPhrases(text: string): string[] {
  const words = text.toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter(word => word.length > 2)

  const phrases = []
  
  // Extract 2-word phrases
  for (let i = 0; i < words.length - 1; i++) {
    phrases.push(words[i] + ' ' + words[i + 1])
  }
  
  // Extract 3-word phrases
  for (let i = 0; i < words.length - 2; i++) {
    phrases.push(words[i] + ' ' + words[i + 1] + ' ' + words[i + 2])
  }

  return phrases.slice(0, 20) // Limit phrases for performance
}

/**
 * Find similar fragments for a given fragment
 */
export function findSimilarFragments(
  targetFragment: any,
  allFragments: any[],
  minScore = 0.2
): Array<{ fragment: any; similarity: SimilarityResult }> {
  const similarities = allFragments
    .filter(f => f.id !== targetFragment.id)
    .map(fragment => ({
      fragment,
      similarity: calculateSimilarity(
        targetFragment.content,
        fragment.content,
        targetFragment.tags,
        fragment.tags,
        targetFragment.type,
        fragment.type,
        new Date(targetFragment.capturedAt),
        new Date(fragment.capturedAt)
      )
    }))
    .filter(result => result.similarity.score >= minScore)
    .sort((a, b) => b.similarity.score - a.similarity.score)

  return similarities.slice(0, 5) // Return top 5 matches
}