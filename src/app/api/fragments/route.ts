import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { mockAI } from '@/lib/mock-ai'
import { z } from 'zod'

const CreateFragmentSchema = z.object({
  type: z.enum(['text', 'link', 'image', 'voice', 'conversation']),
  title: z.string().optional(),
  content: z.string().min(1),
  sourceUrl: z.string().url().optional(),
  metadata: z.record(z.any()).optional(),
  capturedAt: z.string().datetime().optional(),
})

const FragmentQuerySchema = z.object({
  type: z.enum(['text', 'link', 'image', 'voice', 'conversation']).optional(),
  status: z.enum(['active', 'archived', 'snoozed']).optional(),
  q: z.string().optional(),
  limit: z.coerce.number().min(1).max(100).default(20),
  offset: z.coerce.number().min(0).default(0),
})

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = FragmentQuerySchema.parse(Object.fromEntries(searchParams))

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

    // Build where clause
    const where: any = {
      userId: user.id,
    }

    if (query.type) {
      where.type = query.type
    }

    if (query.status) {
      where.status = query.status
    }

    if (query.q) {
      where.OR = [
        { title: { contains: query.q, mode: 'insensitive' } },
        { content: { contains: query.q, mode: 'insensitive' } },
        { tags: { contains: query.q, mode: 'insensitive' } },
        { summary: { contains: query.q, mode: 'insensitive' } },
      ]
    }

    // Get fragments
    const [fragments, total] = await Promise.all([
      prisma.fragment.findMany({
        where,
        orderBy: { capturedAt: 'desc' },
        take: query.limit,
        skip: query.offset,
        include: {
          sourceRelations: {
            include: {
              targetFragment: true,
            },
          },
          targetRelations: {
            include: {
              sourceFragment: true,
            },
          },
        },
      }),
      prisma.fragment.count({ where }),
    ])

    return NextResponse.json({
      items: fragments,
      total,
      limit: query.limit,
      offset: query.offset,
      hasMore: query.offset + query.limit < total,
    })
  } catch (error) {
    console.error('GET /api/fragments error:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid query parameters', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to fetch fragments' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const data = CreateFragmentSchema.parse(body)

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

    // Use mock AI to generate summary and tags
    const aiResult = await mockAI.summarize(
      data.content,
      data.type,
      {
        title: data.title,
        sourceUrl: data.sourceUrl,
      }
    )

    // Create fragment
    const fragment = await prisma.fragment.create({
      data: {
        userId: user.id,
        type: data.type,
        title: data.title || aiResult.summary.split('.')[0] || 'Untitled Fragment',
        content: data.content,
        summary: aiResult.summary,
        sourceUrl: data.sourceUrl,
        tags: aiResult.tags.join(','),
        importanceScore: aiResult.importanceScore,
        resurfacingScore: 0.5, // Initial score
        capturedAt: data.capturedAt ? new Date(data.capturedAt) : new Date(),
      },
      include: {
        sourceRelations: {
          include: {
            targetFragment: true,
          },
        },
        targetRelations: {
          include: {
            sourceFragment: true,
          },
        },
      },
    })

    // Create timeline event
    await prisma.timelineEvent.create({
      data: {
        userId: user.id,
        fragmentId: fragment.id,
        eventType: 'captured',
        title: `Captured ${fragment.type}: ${fragment.title}`,
        description: fragment.summary,
        eventDate: fragment.capturedAt,
      },
    })

    return NextResponse.json({ item: fragment }, { status: 201 })
  } catch (error) {
    console.error('POST /api/fragments error:', error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid fragment data', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to create fragment' },
      { status: 500 }
    )
  }
}