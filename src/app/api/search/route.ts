import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { z } from 'zod'
import { extractKeywords } from '@/lib/utils'

const SearchQuerySchema = z.object({
  q: z.string().min(1),
  limit: z.coerce.number().min(1).max(50).default(20),
})

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = SearchQuerySchema.parse(Object.fromEntries(searchParams))

    // Get or create default user
    let user = await prisma.userProfile.findFirst()
    if (!user) {
      user = await prisma.userProfile.create({
        data: {
          name: 'Demo User',
          email: 'demo@echovault.com',
          onboardingCompleted: true,
        },
      })
    }

    const searchTerm = query.q.toLowerCase().trim()
    const searchKeywords = extractKeywords(searchTerm)

    // Search fragments using multiple fields
    const fragments = await prisma.fragment.findMany({
      where: {
        userId: user.id,
        status: 'active',
        OR: [
          { title: { contains: searchTerm, mode: 'insensitive' } },
          { content: { contains: searchTerm, mode: 'insensitive' } },
          { summary: { contains: searchTerm, mode: 'insensitive' } },
          { tags: { contains: searchTerm, mode: 'insensitive' } },
        ],
      },
      orderBy: [
        { importanceScore: 'desc' },
        { capturedAt: 'desc' },
      ],
      take: query.limit,
    })

    // Calculate relevance scores and create search results
    const results = fragments.map((fragment) => {
      let score = 0
      const matchedFields = []
      let snippet = ''

      // Title match (highest weight)
      if (fragment.title.toLowerCase().includes(searchTerm)) {
        score += 0.4
        matchedFields.push('title')
        snippet = fragment.title
      }

      // Content match
      if (fragment.content.toLowerCase().includes(searchTerm)) {
        score += 0.3
        matchedFields.push('content')
        if (!snippet) {
          // Create snippet around the match
          const contentLower = fragment.content.toLowerCase()
          const matchIndex = contentLower.indexOf(searchTerm)
          const start = Math.max(0, matchIndex - 50)
          const end = Math.min(fragment.content.length, matchIndex + searchTerm.length + 50)
          snippet = fragment.content.slice(start, end)
          if (start > 0) snippet = '...' + snippet
          if (end < fragment.content.length) snippet = snippet + '...'
        }
      }

      // Summary match
      if (fragment.summary.toLowerCase().includes(searchTerm)) {
        score += 0.2
        matchedFields.push('summary')
        if (!snippet) snippet = fragment.summary
      }

      // Tag match
      if (fragment.tags.toLowerCase().includes(searchTerm)) {
        score += 0.1
        matchedFields.push('tags')
      }

      // Keyword matches
      const fragmentKeywords = extractKeywords(fragment.content + ' ' + fragment.tags)
      const keywordMatches = searchKeywords.filter(keyword =>
        fragmentKeywords.includes(keyword)
      )
      score += keywordMatches.length * 0.05

      // Factor in importance score
      score = score * 0.8 + fragment.importanceScore * 0.2

      if (!snippet) {
        snippet = fragment.summary || fragment.content.slice(0, 100)
      }

      return {
        fragment,
        score,
        reasons: matchedFields.map(field => `Matches in ${field}`),
        snippet: snippet.length > 150 ? snippet.slice(0, 150) + '...' : snippet,
      }
    })

    // Sort by relevance score
    results.sort((a, b) => b.score - a.score)

    return NextResponse.json({
      query: query.q,
      items: results,
      total: results.length,
    })
  } catch (error) {
    console.error('GET /api/search error:', error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid search query', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Search failed' },
      { status: 500 }
    )
  }
}