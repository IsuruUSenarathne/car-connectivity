import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { updateServiceCenterSchema } from '@/lib/validations'
import { withAuth } from '@/lib/middleware'

// GET service center by ID
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const serviceCenter = await db.serviceCenter.findFirst({
      where: { 
        id: params.id,
        isActive: true 
      },
      include: {
        user: {
          select: {
            firstName: true,
            lastName: true,
            email: true,
            phone: true
          }
        },
        services: {
          where: { isAvailable: true },
          include: {
            service: true
          },
          orderBy: {
            service: { name: 'asc' }
          }
        },
        reviews: {
          include: {
            user: {
              select: {
                firstName: true,
                lastName: true,
                avatar: true
              }
            },
            booking: {
              include: {
                vehicle: {
                  select: {
                    make: true,
                    model: true,
                    year: true
                  }
                }
              }
            }
          },
          orderBy: { createdAt: 'desc' },
          take: 20
        },
        availability: {
          where: {
            date: {
              gte: new Date()
            }
          },
          orderBy: { date: 'asc' },
          take: 30
        },
        _count: {
          select: {
            reviews: true,
            bookings: true
          }
        }
      }
    })

    if (!serviceCenter) {
      return NextResponse.json(
        { error: 'Service center not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({ serviceCenter })
  } catch (error: any) {
    console.error('Get service center error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// UPDATE service center (only by owner)
const updateServiceCenterHandler = withAuth(async (req, { params }: { params: { id: string } }) => {
  try {
    // Check if user owns this service center
    const serviceCenter = await db.serviceCenter.findFirst({
      where: { 
        id: params.id,
        userId: req.user!.userId
      }
    })

    if (!serviceCenter) {
      return NextResponse.json(
        { error: 'Service center not found or access denied' },
        { status: 404 }
      )
    }

    const body = await req.json()
    const validatedData = updateServiceCenterSchema.parse(body)

    const updatedServiceCenter = await db.serviceCenter.update({
      where: { id: params.id },
      data: validatedData,
      include: {
        services: {
          include: { service: true }
        }
      }
    })

    return NextResponse.json({ serviceCenter: updatedServiceCenter })
  } catch (error: any) {
    console.error('Update service center error:', error)
    
    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Invalid input data', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}, { roles: ['SERVICE_CENTER'] })

export const PUT = updateServiceCenterHandler
