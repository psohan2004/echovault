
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

    const capsule = await prisma.capsule.findUnique({
      where: { id: params.id }
    })

    if (!capsule) {
      return NextResponse.json({ error: 'Capsule not found' }, { status: 404 })
    }

    // Check if user has access to this capsule
    const hasAccess = capsule.creatorId === session.user.id || capsule.isPublic

    if (!hasAccess) {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 })
    }

    // Check if capsule can be unlocked (unlock date has passed)
    if (new Date() < new Date(capsule.unlockDate)) {
      return NextResponse.json(
        { error: 'Capsule cannot be unlocked yet' },
        { status: 400 }
      )
    }

    // Update capsule to unlocked status
    const updatedCapsule = await prisma.capsule.update({
      where: { id: params.id },
      data: { isUnlocked: true },
      include: {
        media: {
          orderBy: { order: 'asc' }
        },
        creator: {
          select: { id: true, name: true, email: true }
        },
        collaborations: {
          include: {
            user: {
              select: { id: true, name: true, email: true }
            }
          }
        },
        reactions: {
          include: {
            user: {
              select: { id: true, name: true }
            }
          }
        },
        comments: {
          include: {
            user: {
              select: { id: true, name: true }
            }
          },
          orderBy: { createdAt: 'desc' }
        }
      }
    })

    return NextResponse.json({ capsule: updatedCapsule })
  } catch (error) {
    console.error('Error unlocking capsule:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
