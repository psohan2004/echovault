
import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { generateAccessCode } from '@/lib/utils'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const capsules = await prisma.capsule.findMany({
      where: {
        creatorId: session.user.id
      },
      include: {
        media: {
          orderBy: { order: 'asc' }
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
      },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json({ capsules })
  } catch (error) {
    console.error('Error fetching capsules:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { title, description, theme, unlockDate, isPublic, media } = await request.json()

    // Validate required fields
    if (!title || !unlockDate) {
      return NextResponse.json(
        { error: 'Title and unlock date are required' },
        { status: 400 }
      )
    }

    // Validate unlock date is in the future
    if (new Date(unlockDate) <= new Date()) {
      return NextResponse.json(
        { error: 'Unlock date must be in the future' },
        { status: 400 }
      )
    }

    // Generate unique access code
    let accessCode = generateAccessCode()
    let isUnique = false
    
    while (!isUnique) {
      const existingCapsule = await prisma.capsule.findUnique({
        where: { accessCode }
      })
      
      if (!existingCapsule) {
        isUnique = true
      } else {
        accessCode = generateAccessCode()
      }
    }

    // Create capsule
    const capsule = await prisma.capsule.create({
      data: {
        title,
        description,
        theme: theme || 'PERSONAL_GROWTH',
        unlockDate: new Date(unlockDate),
        isPublic: isPublic || false,
        accessCode,
        creatorId: session.user.id,
        media: media ? {
          create: media.map((item: any, index: number) => ({
            type: item.type,
            url: item.url,
            blurUrl: item.blurUrl,
            title: item.title,
            description: item.description,
            order: index
          }))
        } : undefined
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

    return NextResponse.json({ capsule }, { status: 201 })
  } catch (error) {
    console.error('Error creating capsule:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
