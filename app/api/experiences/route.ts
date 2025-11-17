import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { generateSlug } from '@/lib/utils'

export async function GET(request: NextRequest) {
  try {
    // In a real app, get workspaceId from authenticated user
    const workspaceId = 'demo-workspace'

    const experiences = await prisma.experience.findMany({
      where: { workspaceId },
      include: {
        questions: {
          orderBy: { order: 'asc' }
        },
        _count: {
          select: { responses: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json(experiences)
  } catch (error) {
    console.error('Get experiences error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    // In a real app, get these from authenticated user
    const workspaceId = 'demo-workspace'
    const userId = 'demo-user'

    // Generate unique slug
    const baseSlug = generateSlug(data.title)
    let slug = baseSlug
    let counter = 1

    while (await prisma.experience.findUnique({ where: { slug } })) {
      slug = `${baseSlug}-${counter}`
      counter++
    }

    // Create experience with questions
    const experience = await prisma.experience.create({
      data: {
        title: data.title,
        description: data.description,
        slug,
        type: data.type || 'feedback',
        status: 'draft',
        workspaceId,
        createdById: userId,
        designSettings: data.designSettings || {},
        rewardEnabled: data.rewardEnabled || false,
        rewardConfig: data.rewardConfig || {},
        questions: {
          create: data.questions.map((q: any) => ({
            title: q.title,
            description: q.description,
            type: q.type,
            options: q.options || {},
            required: q.required || false,
            validation: q.validation || {},
            logicRules: q.logicRules || {},
            order: q.order
          }))
        }
      },
      include: {
        questions: true
      }
    })

    return NextResponse.json(experience)
  } catch (error) {
    console.error('Create experience error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
