import { NextRequest, NextResponse } from 'next/server'
import { generateExperienceFromPrompt } from '@/lib/openai'

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json()

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      )
    }

    const experience = await generateExperienceFromPrompt(prompt)

    if (!experience) {
      return NextResponse.json(
        { error: 'Failed to generate experience' },
        { status: 500 }
      )
    }

    // Add IDs to questions
    experience.questions = experience.questions.map((q: any, i: number) => ({
      ...q,
      id: `q${i + 1}`,
      order: i
    }))

    return NextResponse.json(experience)
  } catch (error) {
    console.error('Generate experience error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
