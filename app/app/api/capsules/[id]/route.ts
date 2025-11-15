
import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const capsule = await prisma.capsule.findUnique({
      where: { id: params.id },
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

    if (!capsule) {
      return NextResponse.json({ error: 'Capsule not found' }, { status: 404 })
    }

    const session = await getServerSession(authOptions)
    
    // Check if user has access to this capsule
    const hasAccess = capsule.isPublic || 
                     session?.user?.id === capsule.creatorId ||
                     capsule.collaborations.some(collab => collab.userId === session?.user?.id)

    if (!hasAccess) {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 })
    }

    // Log guest access if it's a public capsule and user is not the creator
    if (capsule.isPublic && session?.user?.id !== capsule.creatorId) {
      const userAgent = request.headers.get('user-agent') || 'Unknown'
      const ipAddress = request.headers.get('x-forwarded-for') || 
                       request.headers.get('x-real-ip') || 
                       'Unknown'

      await prisma.guestAccessLog.create({
        data: {
          capsuleId: capsule.id,
          ipAddress,
          userAgent
        }
      })
    }

    return NextResponse.json({ capsule })
  } catch (error) {
    console.error('Error fetching capsule:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { title, description, theme, unlockDate, isPublic } = await request.json()

    // Check if user owns this capsule
    const existingCapsule = await prisma.capsule.findUnique({
      where: { id: params.id }
    })

    if (!existingCapsule) {
      return NextResponse.json({ error: 'Capsule not found' }, { status: 404 })
    }

    if (existingCapsule.creatorId !== session.user.id) {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 })
    }

    // Don't allow editing if capsule is already unlocked
    if (existingCapsule.isUnlocked) {
      return NextResponse.json(
        { error: 'Cannot edit unlocked capsule' },
        { status: 400 }
      )
    }

    const capsule = await prisma.capsule.update({
      where: { id: params.id },
      data: {
        title,
        description,
        theme,
        unlockDate: unlockDate ? new Date(unlockDate) : undefined,
        isPublic
      },
      include: {
        media: {
          orderBy: { order: 'asc' }
        },
        creator: {
          select: { id: true, name: true, email: true }
        }
      }
    })

    return NextResponse.json({ capsule })
  } catch (error) {
    console.error('Error updating capsule:', error)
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

    // Check if user owns this capsule
    const existingCapsule = await prisma.capsule.findUnique({
      where: { id: params.id }
    })

    if (!existingCapsule) {
      return NextResponse.json({ error: 'Capsule not found' }, { status: 404 })
    }

    if (existingCapsule.creatorId !== session.user.id) {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 })
    }

    await prisma.capsule.delete({
      where: { id: params.id }
    })

    return NextResponse.json({ message: 'Capsule deleted successfully' })
  } catch (error) {
    console.error('Error deleting capsule:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
