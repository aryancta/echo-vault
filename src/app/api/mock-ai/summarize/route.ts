import { NextRequest, NextResponse } from 'next/server'
import { mockAI } from '@/lib/mock-ai'
import { z } from 'zod'

const SummarizeSchema = z.object({
  content: z.string().min(1),
  type: z.enum(['text', 'link', 'image', 'voice', 'conversation']).default('text'),
  context: z.object({
    title: z.string().optional(),
    sourceUrl: z.string().optional(),
    currentActivity: z.string().optional(),
  }).optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const data = SummarizeSchema.parse(body)

    const result = await mockAI.summarize(
      data.content,
      data.type,
      data.context
    )

    return NextResponse.json(result)
  } catch (error) {
    console.error('POST /api/mock-ai/summarize error:', error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid request data', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to process content' },
      { status: 500 }
    )
  }
}