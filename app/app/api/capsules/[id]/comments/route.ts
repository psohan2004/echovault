
import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { content } = await request.json()

    if (!content || content.trim().length === 0) {
      return NextResponse.json(
        { error: 'Comment content is required' },
        { status: 400 }
      )
    }

    // Check if capsule exists and is unlocked
    const capsule = await prisma.capsule.findUnique({
      where: { id: params.id }
    })

    if (!capsule) {
      return NextResponse.json({ error: 'Capsule not found' }, { status: 404 })
    }

    if (!capsule.isUnlocked) {
      return NextResponse.json(
        { error: 'Cannot comment on locked capsule' },
        { status: 400 }
      )
    }

    // Check if user has access to this capsule
    const hasAccess = capsule.creatorId === session.user.id || capsule.isPublic

    if (!hasAccess) {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 })
    }

    const comment = await prisma.comment.create({
      data: {
        capsuleId: params.id,
        userId: session.user.id,
        content: content.trim()
      },
      include: {
        user: {
          select: { id: true, name: true }
        }
      }
    })

    return NextResponse.json({ comment })
  } catch (error) {
    console.error('Error creating comment:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
