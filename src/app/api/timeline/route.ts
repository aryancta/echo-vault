import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { z } from 'zod'

const TimelineQuerySchema = z.object({
  limit: z.coerce.number().min(1).max(100).default(50),
  type: z.enum(['captured', 'resurfaced', 'opened', 'snoozed', 'archived', 'updated', 'saved_today', 'dismissed']).optional(),
})

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = TimelineQuerySchema.parse(Object.fromEntries(searchParams))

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
      where.eventType = query.type
    }

    // Get timeline events
    const events = await prisma.timelineEvent.findMany({
      where,
      include: {
        fragment: true,
      },
      orderBy: { eventDate: 'desc' },
      take: query.limit,
    })

    return NextResponse.json({
      items: events,
      total: events.length,
    })
  } catch (error) {
    console.error('GET /api/timeline error:', error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid query parameters', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to fetch timeline events' },
      { status: 500 }
    )
  }
}