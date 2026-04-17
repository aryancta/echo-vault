import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { z } from 'zod'

const ActionSchema = z.object({
  action: z.enum(['open', 'snooze', 'dismiss', 'save_today']),
  note: z.string().optional(),
})

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const data = ActionSchema.parse(body)

    // Get the rediscovery card
    const card = await prisma.rediscoveryCard.findUnique({
      where: { id: params.id },
      include: { fragment: true },
    })

    if (!card) {
      return NextResponse.json(
        { error: 'Rediscovery card not found' },
        { status: 404 }
      )
    }

    // Map actions to statuses
    const statusMap = {
      open: 'opened',
      snooze: 'snoozed',
      dismiss: 'dismissed',
      save_today: 'saved_today',
    } as const

    // Update card status
    const updatedCard = await prisma.rediscoveryCard.update({
      where: { id: params.id },
      data: {
        status: statusMap[data.action],
        updatedAt: new Date(),
      },
    })

    // Create rediscovery action record
    const actionRecord = await prisma.rediscoveryAction.create({
      data: {
        rediscoveryCardId: card.id,
        fragmentId: card.fragmentId,
        action: data.action,
        note: data.note,
      },
    })

    // Update fragment's lastSeenAt if opened
    if (data.action === 'open') {
      await prisma.fragment.update({
        where: { id: card.fragmentId },
        data: { lastSeenAt: new Date() },
      })
    }

    // Create timeline event
    const actionLabels = {
      open: 'Opened',
      snooze: 'Snoozed',
      dismiss: 'Dismissed',
      save_today: 'Saved for today',
    }

    await prisma.timelineEvent.create({
      data: {
        userId: card.fragment.userId,
        fragmentId: card.fragmentId,
        eventType: data.action,
        title: `${actionLabels[data.action]}: ${card.fragment.title}`,
        description: data.note || `${actionLabels[data.action]} rediscovery card`,
        eventDate: new Date(),
      },
    })

    // For snooze, extend the card expiry
    if (data.action === 'snooze') {
      const newExpiry = new Date()
      newExpiry.setDate(newExpiry.getDate() + 3) // Snooze for 3 days
      
      await prisma.rediscoveryCard.update({
        where: { id: params.id },
        data: { expiresAt: newExpiry },
      })
    }

    return NextResponse.json({
      success: true,
      item: actionRecord,
    })
  } catch (error) {
    console.error(`POST /api/rediscoveries/${params.id}/action error:`, error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid action data', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to perform action' },
      { status: 500 }
    )
  }
}