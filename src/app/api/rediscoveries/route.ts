import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { z } from 'zod'

const RediscoveryQuerySchema = z.object({
  limit: z.coerce.number().min(1).max(20).default(10),
  status: z.enum(['pending', 'opened', 'snoozed', 'dismissed', 'saved_today']).optional(),
})

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = RediscoveryQuerySchema.parse(Object.fromEntries(searchParams))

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
      fragment: {
        userId: user.id,
      },
      expiresAt: {
        gt: new Date(),
      },
    }

    if (query.status) {
      where.status = query.status
    } else {
      // Default to pending and opened cards
      where.status = {
        in: ['pending', 'opened'],
      }
    }

    // Get rediscovery cards
    const cards = await prisma.rediscoveryCard.findMany({
      where,
      include: {
        fragment: true,
      },
      orderBy: [
        { confidence: 'desc' },
        { generatedAt: 'desc' },
      ],
      take: query.limit,
    })

    return NextResponse.json({
      items: cards,
      total: cards.length,
    })
  } catch (error) {
    console.error('GET /api/rediscoveries error:', error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid query parameters', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to fetch rediscovery cards' },
      { status: 500 }
    )
  }
}