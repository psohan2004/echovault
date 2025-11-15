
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

    const { type } = await request.json()

    if (!type) {
      return NextResponse.json(
        { error: 'Reaction type is required' },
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
        { error: 'Cannot react to locked capsule' },
        { status: 400 }
      )
    }

    // Check if user has access to this capsule
    const hasAccess = capsule.creatorId === session.user.id || capsule.isPublic

    if (!hasAccess) {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 })
    }

    // Create or update reaction
    const reaction = await prisma.reaction.upsert({
      where: {
        capsuleId_userId_type: {
          capsuleId: params.id,
          userId: session.user.id,
          type
        }
      },
      update: {},
      create: {
        capsuleId: params.id,
        userId: session.user.id,
        type
      },
      include: {
        user: {
          select: { id: true, name: true }
        }
      }
    })

    return NextResponse.json({ reaction })
  } catch (error) {
    console.error('Error creating reaction:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')

    if (!type) {
      return NextResponse.json(
        { error: 'Reaction type is required' },
        { status: 400 }
      )
    }

    await prisma.reaction.deleteMany({
      where: {
        capsuleId: params.id,
        userId: session.user.id,
        type: type as any
      }
    })

    return NextResponse.json({ message: 'Reaction removed' })
  } catch (error) {
    console.error('Error removing reaction:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
