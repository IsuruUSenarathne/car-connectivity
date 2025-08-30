import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { withAuth } from '@/lib/middleware'

// MODERATE review (admin only)
const moderateReviewHandler = withAuth(async (req, { params }: { params: { id: string } }) => {
  try {
    const body = await req.json()
    const { isApproved, moderatorNotes } = body

    const review = await db.review.findUnique({
      where: { id: params.id }
    })

    if (!review) {
      return NextResponse.json(
        { error: 'Review not found' },
        { status: 404 }
      )
    }

    const updatedReview = await db.$transaction(async (prisma) => {
      // Update review moderation
      const moderated = await prisma.review.update({
        where: { id: params.id },
        data: {
          isApproved,
          isModerated: true,
          moderatorNotes
        }
      })

      // Recalculate service center rating if approval status changed
      if (review.isApproved !== isApproved) {
        const serviceCenter = await prisma.serviceCenter.findUnique({
          where: { id: review.serviceCenterId },
          include: {
            reviews: {
              where: { isApproved: true }
            }
          }
        })

        if (serviceCenter) {
          let totalRating: number
          let reviewCount: number

          if (isApproved) {
            // Adding approved review
            totalRating = serviceCenter.reviews.reduce((sum, r) => sum + r.rating, 0) + review.rating
            reviewCount = serviceCenter.reviews.length + 1
          } else {
            // Removing approved review
            totalRating = serviceCenter.reviews
              .filter(r => r.id !== params.id)
              .reduce((sum, r) => sum + r.rating, 0)
            reviewCount = Math.max(0, serviceCenter.reviews.length - 1)
          }

          const averageRating = reviewCount > 0 ? totalRating / reviewCount : 0

          await prisma.serviceCenter.update({
            where: { id: review.serviceCenterId },
            data: {
              rating: Math.round(averageRating * 100) / 100,
              reviewCount
            }
          })
        }
      }

      // Create notification for review author if rejected
      if (!isApproved && review.isApproved) {
        await prisma.notification.create({
          data: {
            userId: review.userId,
            type: 'GENERAL',
            title: 'Review Moderated',
            message: 'Your review has been moderated by our team',
            metadata: {
              reviewId: params.id,
              reason: moderatorNotes
            }
          }
        })
      }

      return moderated
    })

    return NextResponse.json({ review: updatedReview })
  } catch (error: any) {
    console.error('Moderate review error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}, { roles: ['ADMIN'] })

export const POST = moderateReviewHandler
