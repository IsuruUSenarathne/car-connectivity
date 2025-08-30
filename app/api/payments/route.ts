import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { createPaymentSchema } from '@/lib/validations'
import { withAuth } from '@/lib/middleware'
import { sendEmail, emailTemplates } from '@/lib/email'

// GET user payments
const getPaymentsHandler = withAuth(async (req) => {
  try {
    const { searchParams } = new URL(req.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const skip = (page - 1) * limit

    const [payments, total] = await Promise.all([
      db.payment.findMany({
        where: { userId: req.user!.userId },
        include: {
          booking: {
            include: {
              serviceCenter: {
                select: {
                  businessName: true
                }
              },
              vehicle: {
                select: {
                  make: true,
                  model: true,
                  year: true
                }
              }
            }
          },
          userSubscription: {
            include: {
              subscriptionPlan: {
                select: {
                  name: true
                }
              }
            }
          }
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit
      }),
      db.payment.count({ where: { userId: req.user!.userId } })
    ])

    return NextResponse.json({
      payments,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNext: page * limit < total,
        hasPrev: page > 1
      }
    })
  } catch (error: any) {
    console.error('Get payments error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
})

// CREATE payment
const createPaymentHandler = withAuth(async (req) => {
  try {
    const body = await req.json()
    const validatedData = createPaymentSchema.parse(body)

    // Verify booking or subscription belongs to user
    if (validatedData.bookingId) {
      const booking = await db.booking.findFirst({
        where: {
          id: validatedData.bookingId,
          userId: req.user!.userId
        }
      })

      if (!booking) {
        return NextResponse.json(
          { error: 'Booking not found' },
          { status: 404 }
        )
      }

      // Check if booking already has a completed payment
      const existingPayment = await db.payment.findFirst({
        where: {
          bookingId: validatedData.bookingId,
          status: 'COMPLETED'
        }
      })

      if (existingPayment) {
        return NextResponse.json(
          { error: 'Booking already paid' },
          { status: 400 }
        )
      }
    }

    if (validatedData.userSubscriptionId) {
      const subscription = await db.userSubscription.findFirst({
        where: {
          id: validatedData.userSubscriptionId,
          userId: req.user!.userId
        }
      })

      if (!subscription) {
        return NextResponse.json(
          { error: 'Subscription not found' },
          { status: 404 }
        )
      }
    }

    // In a real implementation, you would integrate with Stripe here
    // For now, we'll simulate payment processing
    const transactionId = `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

    const payment = await db.$transaction(async (prisma) => {
      // Create payment record
      const newPayment = await prisma.payment.create({
        data: {
          userId: req.user!.userId,
          amount: validatedData.amount,
          paymentMethod: validatedData.paymentMethod,
          bookingId: validatedData.bookingId,
          userSubscriptionId: validatedData.userSubscriptionId,
          transactionId,
          status: 'COMPLETED', // In real app, would be PENDING initially
          description: validatedData.bookingId 
            ? 'Service booking payment'
            : 'Subscription payment'
        },
        include: {
          booking: {
            include: {
              serviceCenter: true
            }
          },
          userSubscription: {
            include: {
              subscriptionPlan: true
            }
          }
        }
      })

      // Update booking status if it's a booking payment
      if (validatedData.bookingId) {
        await prisma.booking.update({
          where: { id: validatedData.bookingId },
          data: { status: 'CONFIRMED' }
        })
      }

      // Create notification
      await prisma.notification.create({
        data: {
          userId: req.user!.userId,
          type: 'PAYMENT_SUCCESS',
          title: 'Payment Successful',
          message: `Payment of $${validatedData.amount} has been processed successfully`,
          metadata: {
            paymentId: newPayment.id,
            amount: validatedData.amount,
            transactionId
          }
        }
      })

      return newPayment
    })

    // Send confirmation email
    const user = await db.user.findUnique({
      where: { id: req.user!.userId }
    })

    if (user) {
      await sendEmail({
        to: user.email,
        ...emailTemplates.paymentSuccess(user.firstName, validatedData.amount.toString())
      })
    }

    return NextResponse.json({ payment }, { status: 201 })
  } catch (error: any) {
    console.error('Create payment error:', error)
    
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

export const GET = getPaymentsHandler
export const POST = createPaymentHandler
