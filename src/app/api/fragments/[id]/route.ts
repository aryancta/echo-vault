import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { z } from 'zod'

const UpdateFragmentSchema = z.object({
  title: z.string().optional(),
  content: z.string().optional(),
  tags: z.string().optional(),
  status: z.enum(['active', 'archived', 'snoozed']).optional(),
  notes: z.string().optional(),
})

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const fragment = await prisma.fragment.findUnique({
      where: { id: params.id },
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
        rediscoveryCards: {
          orderBy: { generatedAt: 'desc' },
          take: 5,
        },
      },
    })

    if (!fragment) {
      return NextResponse.json(
        { error: 'Fragment not found' },
        { status: 404 }
      )
    }

    // Update lastSeenAt
    await prisma.fragment.update({
      where: { id: params.id },
      data: { lastSeenAt: new Date() },
    })

    return NextResponse.json({ item: fragment })
  } catch (error) {
    console.error(`GET /api/fragments/${params.id} error:`, error)
    return NextResponse.json(
      { error: 'Failed to fetch fragment' },
      { status: 500 }
    )
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const data = UpdateFragmentSchema.parse(body)

    const fragment = await prisma.fragment.findUnique({
      where: { id: params.id },
    })

    if (!fragment) {
      return NextResponse.json(
        { error: 'Fragment not found' },
        { status: 404 }
      )
    }

    const updatedFragment = await prisma.fragment.update({
      where: { id: params.id },
      data: {
        ...data,
        updatedAt: new Date(),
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

    // Create timeline event for significant updates
    if (data.status && data.status !== fragment.status) {
      await prisma.timelineEvent.create({
        data: {
          userId: fragment.userId,
          fragmentId: fragment.id,
          eventType: data.status === 'archived' ? 'archived' : 'updated',
          title: `Updated ${fragment.type}: ${fragment.title}`,
          description: `Status changed to ${data.status}`,
          eventDate: new Date(),
        },
      })
    }

    return NextResponse.json({ item: updatedFragment })
  } catch (error) {
    console.error(`PATCH /api/fragments/${params.id} error:`, error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid update data', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to update fragment' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const fragment = await prisma.fragment.findUnique({
      where: { id: params.id },
    })

    if (!fragment) {
      return NextResponse.json(
        { error: 'Fragment not found' },
        { status: 404 }
      )
    }

    // Soft delete by archiving
    await prisma.fragment.update({
      where: { id: params.id },
      data: {
        status: 'archived',
        updatedAt: new Date(),
      },
    })

    // Create timeline event
    await prisma.timelineEvent.create({
      data: {
        userId: fragment.userId,
        fragmentId: fragment.id,
        eventType: 'archived',
        title: `Archived ${fragment.type}: ${fragment.title}`,
        description: 'Fragment moved to archive',
        eventDate: new Date(),
      },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error(`DELETE /api/fragments/${params.id} error:`, error)
    return NextResponse.json(
      { error: 'Failed to delete fragment' },
      { status: 500 }
    )
  }
}