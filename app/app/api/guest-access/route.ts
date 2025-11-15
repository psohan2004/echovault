
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  try {
    const { accessCode } = await request.json()

    if (!accessCode) {
      return NextResponse.json(
        { error: 'Access code is required' },
        { status: 400 }
      )
    }

    // Find capsule by access code
    const capsule = await prisma.capsule.findUnique({
      where: { accessCode },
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
      return NextResponse.json(
        { error: 'Invalid access code' },
        { status: 404 }
      )
    }

    // Check if capsule is public
    if (!capsule.isPublic) {
      return NextResponse.json(
        { error: 'This capsule is private' },
        { status: 403 }
      )
    }

    // Log guest access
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

    return NextResponse.json({ capsule })
  } catch (error) {
    console.error('Error accessing capsule:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
