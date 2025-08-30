import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { withAuth } from '@/lib/middleware'

const cancelSubscriptionHandler = withAuth(async (req, { params }: { params: { id: string } }) => {
  try {
    // Verify subscription belongs to user
    const subscription = await db.userSubscription.findFirst({
      where: {
        id: params.id,
        userId: req.user!.userId
      },
      include: {
        subscriptionPlan: true
      }
    })

    if (!subscription) {
      return NextResponse.json(
        { error: 'Subscription not found' },
        { status: 404 }
      )
    }

    if (subscription.status !== 'ACTIVE') {
      return NextResponse.json(
        { error: 'Subscription is not active' },
        { status: 400 }
      )
    }

    // Update subscription to cancel at period end
    const updatedSubscription = await db.$transaction(async (prisma) => {
      const updated = await prisma.userSubscription.update({
        where: { id: params.id },
        data: { 
          cancelAtPeriodEnd: true,
          status: 'CANCELLED'
        },
        include: {
          subscriptionPlan: true
        }
      })

      // Create notification
      await prisma.notification.create({
        data: {
          userId: req.user!.userId,
          type: 'GENERAL',
          title: 'Subscription Cancelled',
          message: `Your ${subscription.subscriptionPlan.name} subscription has been cancelled`,
          metadata: {
            subscriptionId: params.id,
            planName: subscription.subscriptionPlan.name
          }
        }
      })

      return updated
    })

    return NextResponse.json({ subscription: updatedSubscription })
  } catch (error: any) {
    console.error('Cancel subscription error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
})

export const POST = cancelSubscriptionHandler
