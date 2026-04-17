import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  try {
    // Get research insights and iteration notes
    const [insights, iterations] = await Promise.all([
      prisma.researchInsight.findMany({
        orderBy: { createdAt: 'desc' },
      }),
      prisma.iterationNote.findMany({
        orderBy: { createdAt: 'desc' },
      }),
    ])

    // Sample quotes (in a real app, these might come from a separate table)
    const quotes = [
      {
        id: '1',
        text: 'I had completely forgotten about this! I wish I had seen this when I needed it.',
        source: 'User Interview - Sarah, Product Designer',
        context: 'When shown forgotten content during usability testing',
      },
      {
        id: '2',
        text: 'I have this graveyard of good intentions on my phone.',
        source: 'User Interview - Mike, Developer',
        context: 'Describing saved links and screenshots never revisited',
      },
      {
        id: '3',
        text: 'It feels like having a medicine cabinet full of remedies but forgetting what treats what.',
        source: 'User Interview - Alex, Writer',
        context: 'Explaining frustration with content organization',
      },
      {
        id: '4',
        text: 'This feels like everything else. I want something that makes me want to explore.',
        source: 'Usability Test Feedback',
        context: 'Reaction to early folder-based prototype',
      },
      {
        id: '5',
        text: 'The space metaphor makes me curious. I want to see what\'s connected.',
        source: 'Usability Test Feedback',
        context: 'Reaction to constellation visualization',
      },
    ]

    return NextResponse.json({
      insights,
      quotes,
      iterations,
    })
  } catch (error) {
    console.error('GET /api/research error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch research data' },
      { status: 500 }
    )
  }
}