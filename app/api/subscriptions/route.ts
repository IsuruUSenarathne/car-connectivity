import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { createSubscriptionSchema } from '@/lib/validations'
import { withAuth } from '@/lib/middleware'

// GET user subscription
const getSubscriptionHandler = withAuth(async (req) => {
  try {
    const subscription = await db.userSubscription.findUnique({
      where: { userId: req.user!.userId },
      include: {
        subscriptionPlan: true,
        payments: {
          orderBy: { createdAt: 'desc' },
          take: 5
        }
      }
    })

    return NextResponse.json({ subscription })
  } catch (error: any) {
    console.error('Get subscription error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
})

// CREATE subscription
const createSubscriptionHandler = withAuth(async (req) => {
  try {
    const body = await req.json()
    const validatedData = createSubscriptionSchema.parse(body)

    // Check if user already has an active subscription
    const existingSubscription = await db.userSubscription.findUnique({
      where: { userId: req.user!.userId }
    })

    if (existingSubscription && existingSubscription.status === 'ACTIVE') {
      return NextResponse.json(
        { error: 'User already has an active subscription' },
        { status: 400 }
      )
    }

    // Get subscription plan
    const plan = await db.subscriptionPlan.findUnique({
      where: { id: validatedData.subscriptionPlanId }
    })

    if (!plan || !plan.isActive) {
      return NextResponse.json(
        { error: 'Subscription plan not found or inactive' },
        { status: 404 }
      )
    }

    // Calculate period dates
    const now = new Date()
    const periodEnd = new Date()
    
    if (plan.billingCycle === 'monthly') {
      periodEnd.setMonth(periodEnd.getMonth() + 1)
    } else if (plan.billingCycle === 'yearly') {
      periodEnd.setFullYear(periodEnd.getFullYear() + 1)
    }

    const subscription = await db.$transaction(async (prisma) => {
      // Cancel existing subscription if any
      if (existingSubscription) {
        await prisma.userSubscription.update({
          where: { id: existingSubscription.id },
          data: { status: 'CANCELLED' }
        })
      }

      // Create new subscription
      const newSubscription = await prisma.userSubscription.create({
        data: {
          userId: req.user!.userId,
          subscriptionPlanId: validatedData.subscriptionPlanId,
          status: 'ACTIVE',
          currentPeriodStart: now,
          currentPeriodEnd: periodEnd
        },
        include: {
          subscriptionPlan: true
        }
      })

      // Create initial payment
      await prisma.payment.create({
        data: {
          userId: req.user!.userId,
          amount: plan.price,
          paymentMethod: validatedData.paymentMethod,
          userSubscriptionId: newSubscription.id,
          transactionId: `sub_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          status: 'COMPLETED',
          description: `${plan.name} subscription - ${plan.billingCycle}`
        }
      })

      // Create notification
      await prisma.notification.create({
        data: {
          userId: req.user!.userId,
          type: 'PAYMENT_SUCCESS',
          title: 'Subscription Activated',
          message: `Your ${plan.name} subscription has been activated`,
          metadata: {
            subscriptionId: newSubscription.id,
            planName: plan.name
          }
        }
      })

      return newSubscription
    })

    return NextResponse.json({ subscription }, { status: 201 })
  } catch (error: any) {
    console.error('Create subscription error:', error)
    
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

export const GET = getSubscriptionHandler
export const POST = createSubscriptionHandler
