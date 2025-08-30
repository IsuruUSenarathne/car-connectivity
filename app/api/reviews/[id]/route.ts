import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { updateReviewSchema } from '@/lib/validations'
import { withAuth } from '@/lib/middleware'

// GET review by ID
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const review = await db.review.findUnique({
      where: { id: params.id },
      include: {
        user: {
          select: {
            firstName: true,
            lastName: true,
            avatar: true
          }
        },
        serviceCenter: {
          select: {
            businessName: true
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
      }
    })

    if (!review) {
      return NextResponse.json(
        { error: 'Review not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({ review })
  } catch (error: any) {
    console.error('Get review error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// UPDATE review (only by author)
const updateReviewHandler = withAuth(async (req, { params }: { params: { id: string } }) => {
  try {
    // Verify review belongs to user
    const existingReview = await db.review.findFirst({
      where: {
        id: params.id,
        userId: req.user!.userId
      }
    })

    if (!existingReview) {
      return NextResponse.json(
        { error: 'Review not found or access denied' },
        { status: 404 }
      )
    }

    const body = await req.json()
    const validatedData = updateReviewSchema.parse(body)

    const updatedReview = await db.$transaction(async (prisma) => {
      // Update review
      const review = await prisma.review.update({
        where: { id: params.id },
        data: {
          ...validatedData,
          isModerated: false, // Reset moderation if content changed
          isApproved: true // Auto-approve for now
        },
        include: {
          user: {
            select: {
              firstName: true,
              lastName: true,
              avatar: true
            }
          }
        }
      })

      // Recalculate service center rating if rating changed
      if (validatedData.rating) {
        const serviceCenter = await prisma.serviceCenter.findUnique({
          where: { id: existingReview.serviceCenterId },
          include: {
            reviews: {
              where: { isApproved: true }
            }
          }
        })

        if (serviceCenter) {
          const totalRating = serviceCenter.reviews.reduce((sum, r) => 
            r.id === params.id ? sum + validatedData.rating! : sum + r.rating, 0
          )
          const reviewCount = serviceCenter.reviews.length
          const averageRating = totalRating / reviewCount

          await prisma.serviceCenter.update({
            where: { id: existingReview.serviceCenterId },
            data: {
              rating: Math.round(averageRating * 100) / 100
            }
          })
        }
      }

      return review
    })

    return NextResponse.json({ review: updatedReview })
  } catch (error: any) {
    console.error('Update review error:', error)
    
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
})

// DELETE review (only by author)
const deleteReviewHandler = withAuth(async (req, { params }: { params: { id: string } }) => {
  try {
    // Verify review belongs to user
    const existingReview = await db.review.findFirst({
      where: {
        id: params.id,
        userId: req.user!.userId
      }
    })

    if (!existingReview) {
      return NextResponse.json(
        { error: 'Review not found or access denied' },
        { status: 404 }
      )
    }

    await db.$transaction(async (prisma) => {
      // Delete review
      await prisma.review.delete({
        where: { id: params.id }
      })

      // Recalculate service center rating
      const serviceCenter = await prisma.serviceCenter.findUnique({
        where: { id: existingReview.serviceCenterId },
        include: {
          reviews: {
            where: { isApproved: true }
          }
        }
      })

      if (serviceCenter) {
        if (serviceCenter.reviews.length === 0) {
          await prisma.serviceCenter.update({
            where: { id: existingReview.serviceCenterId },
            data: {
              rating: 0,
              reviewCount: 0
            }
          })
        } else {
          const totalRating = serviceCenter.reviews.reduce((sum, review) => sum + review.rating, 0)
          const reviewCount = serviceCenter.reviews.length
          const averageRating = totalRating / reviewCount

          await prisma.serviceCenter.update({
            where: { id: existingReview.serviceCenterId },
            data: {
              rating: Math.round(averageRating * 100) / 100,
              reviewCount
            }
          })
        }
      }
    })

    return NextResponse.json({ message: 'Review deleted successfully' })
  } catch (error: any) {
    console.error('Delete review error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
})

export const PUT = updateReviewHandler
export const DELETE = deleteReviewHandler
