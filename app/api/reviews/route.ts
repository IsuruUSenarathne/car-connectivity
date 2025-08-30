import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { createReviewSchema } from '@/lib/validations'
import { withAuth } from '@/lib/middleware'

// GET reviews (with filtering)
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const serviceCenterId = searchParams.get('serviceCenterId')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const skip = (page - 1) * limit

    const whereClause: any = {
      isApproved: true
    }

    if (serviceCenterId) {
      whereClause.serviceCenterId = serviceCenterId
    }

    const [reviews, total, averageRating] = await Promise.all([
      db.review.findMany({
        where: whereClause,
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
              },
              services: {
                include: {
                  service: {
                    select: {
                      name: true
                    }
                  }
                }
              }
            }
          }
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit
      }),
      db.review.count({ where: whereClause }),
      serviceCenterId ? db.review.aggregate({
        where: {
          serviceCenterId,
          isApproved: true
        },
        _avg: { rating: true },
        _count: { rating: true }
      }) : null
    ])

    return NextResponse.json({
      reviews,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNext: page * limit < total,
        hasPrev: page > 1
      },
      stats: averageRating ? {
        averageRating: averageRating._avg.rating || 0,
        totalReviews: averageRating._count.rating || 0
      } : null
    })
  } catch (error: any) {
    console.error('Get reviews error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// CREATE review
const createReviewHandler = withAuth(async (req) => {
  try {
    const body = await req.json()
    const validatedData = createReviewSchema.parse(body)

    // Verify booking belongs to user and is completed
    const booking = await db.booking.findFirst({
      where: {
        id: validatedData.bookingId,
        userId: req.user!.userId,
        status: 'COMPLETED'
      },
      include: {
        serviceCenter: true
      }
    })

    if (!booking) {
      return NextResponse.json(
        { error: 'Booking not found or not completed' },
        { status: 404 }
      )
    }

    // Check if review already exists for this booking
    const existingReview = await db.review.findUnique({
      where: { bookingId: validatedData.bookingId }
    })

    if (existingReview) {
      return NextResponse.json(
        { error: 'Review already exists for this booking' },
        { status: 400 }
      )
    }

    // Verify service center matches
    if (booking.serviceCenterId !== validatedData.serviceCenterId) {
      return NextResponse.json(
        { error: 'Service center mismatch' },
        { status: 400 }
      )
    }

    const review = await db.$transaction(async (prisma) => {
      // Create review
      const newReview = await prisma.review.create({
        data: {
          userId: req.user!.userId,
          serviceCenterId: validatedData.serviceCenterId,
          bookingId: validatedData.bookingId,
          rating: validatedData.rating,
          comment: validatedData.comment,
          isApproved: true // Auto-approve for now
        },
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
        }
      })

      // Update service center rating
      const serviceCenter = await prisma.serviceCenter.findUnique({
        where: { id: validatedData.serviceCenterId },
        include: {
          reviews: {
            where: { isApproved: true }
          }
        }
      })

      if (serviceCenter) {
        const totalRating = serviceCenter.reviews.reduce((sum, review) => sum + review.rating, 0)
        const reviewCount = serviceCenter.reviews.length
        const averageRating = totalRating / reviewCount

        await prisma.serviceCenter.update({
          where: { id: validatedData.serviceCenterId },
          data: {
            rating: Math.round(averageRating * 100) / 100, // Round to 2 decimals
            reviewCount
          }
        })
      }

      // Create notification for service center
      await prisma.notification.create({
        data: {
          userId: booking.serviceCenter.userId,
          type: 'REVIEW_REQUEST',
          title: 'New Review Received',
          message: `You received a ${validatedData.rating}-star review`,
          metadata: {
            reviewId: newReview.id,
            rating: validatedData.rating,
            bookingId: validatedData.bookingId
          }
        }
      })

      return newReview
    })

    return NextResponse.json({ review }, { status: 201 })
  } catch (error: any) {
    console.error('Create review error:', error)
    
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
}, { roles: ['OWNER'] })

export const POST = createReviewHandler
