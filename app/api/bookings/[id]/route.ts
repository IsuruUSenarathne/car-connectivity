import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { updateBookingSchema } from '@/lib/validations'
import { withAuth } from '@/lib/middleware'
import { sendEmail, emailTemplates } from '@/lib/email'

// GET booking by ID
const getBookingHandler = withAuth(async (req, { params }: { params: { id: string } }) => {
  try {
    const whereClause: any = { id: params.id }

    // Check access permissions
    if (req.user!.role === 'SERVICE_CENTER') {
      const serviceCenter = await db.serviceCenter.findUnique({
        where: { userId: req.user!.userId }
      })
      
      if (serviceCenter) {
        whereClause.serviceCenterId = serviceCenter.id
      } else {
        return NextResponse.json(
          { error: 'Service center not found' },
          { status: 404 }
        )
      }
    } else {
      whereClause.userId = req.user!.userId
    }

    const booking = await db.booking.findFirst({
      where: whereClause,
      include: {
        user: {
          select: {
            firstName: true,
            lastName: true,
            email: true,
            phone: true
          }
        },
        serviceCenter: {
          include: {
            user: {
              select: {
                firstName: true,
                lastName: true,
                email: true,
                phone: true
              }
            }
          }
        },
        vehicle: true,
        services: {
          include: {
            service: true
          }
        },
        payments: true,
        review: true
      }
    })

    if (!booking) {
      return NextResponse.json(
        { error: 'Booking not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({ booking })
  } catch (error: any) {
    console.error('Get booking error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
})

// UPDATE booking
const updateBookingHandler = withAuth(async (req, { params }: { params: { id: string } }) => {
  try {
    const body = await req.json()
    const validatedData = updateBookingSchema.parse(body)

    // Get existing booking
    const existingBooking = await db.booking.findUnique({
      where: { id: params.id },
      include: {
        user: true,
        serviceCenter: {
          include: { user: true }
        }
      }
    })

    if (!existingBooking) {
      return NextResponse.json(
        { error: 'Booking not found' },
        { status: 404 }
      )
    }

    // Check permissions
    const canEdit = 
      req.user!.userId === existingBooking.userId || // Owner can edit
      (req.user!.role === 'SERVICE_CENTER' && existingBooking.serviceCenter.userId === req.user!.userId) // Service center can edit

    if (!canEdit) {
      return NextResponse.json(
        { error: 'Access denied' },
        { status: 403 }
      )
    }

    // Validate status changes
    if (validatedData.status) {
      const allowedTransitions: Record<string, string[]> = {
        'PENDING': ['CONFIRMED', 'CANCELLED'],
        'CONFIRMED': ['IN_PROGRESS', 'CANCELLED', 'RESCHEDULED'],
        'IN_PROGRESS': ['COMPLETED'],
        'COMPLETED': [], // No transitions from completed
        'CANCELLED': [], // No transitions from cancelled
        'RESCHEDULED': ['CONFIRMED', 'CANCELLED']
      }

      const allowed = allowedTransitions[existingBooking.status] || []
      if (!allowed.includes(validatedData.status)) {
        return NextResponse.json(
          { error: `Cannot change status from ${existingBooking.status} to ${validatedData.status}` },
          { status: 400 }
        )
      }

      // Only service centers can confirm bookings
      if (validatedData.status === 'CONFIRMED' && req.user!.role !== 'SERVICE_CENTER') {
        return NextResponse.json(
          { error: 'Only service centers can confirm bookings' },
          { status: 403 }
        )
      }
    }

    // Check for conflicts if rescheduling
    if (validatedData.scheduledDate && validatedData.scheduledTime) {
      const conflictingBooking = await db.booking.findFirst({
        where: {
          id: { not: params.id },
          serviceCenterId: existingBooking.serviceCenterId,
          scheduledDate: new Date(validatedData.scheduledDate),
          scheduledTime: validatedData.scheduledTime,
          status: {
            in: ['PENDING', 'CONFIRMED', 'IN_PROGRESS']
          }
        }
      })

      if (conflictingBooking) {
        return NextResponse.json(
          { error: 'This time slot is already booked' },
          { status: 400 }
        )
      }
    }

    // Update booking
    const updatedBooking = await db.$transaction(async (prisma) => {
      const booking = await prisma.booking.update({
        where: { id: params.id },
        data: {
          ...validatedData,
          scheduledDate: validatedData.scheduledDate ? new Date(validatedData.scheduledDate) : undefined
        },
        include: {
          user: true,
          serviceCenter: true,
          vehicle: true,
          services: {
            include: { service: true }
          }
        }
      })

      // Create notification for status changes
      if (validatedData.status) {
        const notificationUserId = req.user!.role === 'SERVICE_CENTER' 
          ? existingBooking.userId 
          : existingBooking.serviceCenter.userId

        await prisma.notification.create({
          data: {
            userId: notificationUserId,
            type: 'BOOKING_CONFIRMATION',
            title: `Booking ${validatedData.status}`,
            message: `Your booking has been ${validatedData.status.toLowerCase()}`,
            metadata: {
              bookingId: params.id,
              status: validatedData.status
            }
          }
        })
      }

      return booking
    })

    // Send email notifications for important status changes
    if (validatedData.status === 'CONFIRMED') {
      await sendEmail({
        to: existingBooking.user.email,
        ...emailTemplates.bookingConfirmation(
          existingBooking.user.firstName,
          existingBooking.serviceCenter.businessName,
          existingBooking.scheduledDate.toLocaleDateString(),
          existingBooking.scheduledTime
        )
      })
    }

    return NextResponse.json({ booking: updatedBooking })
  } catch (error: any) {
    console.error('Update booking error:', error)
    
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

// DELETE booking (cancel)
const cancelBookingHandler = withAuth(async (req, { params }: { params: { id: string } }) => {
  try {
    const existingBooking = await db.booking.findUnique({
      where: { id: params.id },
      include: {
        user: true,
        serviceCenter: { include: { user: true } }
      }
    })

    if (!existingBooking) {
      return NextResponse.json(
        { error: 'Booking not found' },
        { status: 404 }
      )
    }

    // Check permissions
    const canCancel = 
      req.user!.userId === existingBooking.userId || 
      (req.user!.role === 'SERVICE_CENTER' && existingBooking.serviceCenter.userId === req.user!.userId)

    if (!canCancel) {
      return NextResponse.json(
        { error: 'Access denied' },
        { status: 403 }
      )
    }

    // Can only cancel pending or confirmed bookings
    if (!['PENDING', 'CONFIRMED'].includes(existingBooking.status)) {
      return NextResponse.json(
        { error: 'Cannot cancel booking in current status' },
        { status: 400 }
      )
    }

    // Update booking status
    const updatedBooking = await db.$transaction(async (prisma) => {
      const booking = await prisma.booking.update({
        where: { id: params.id },
        data: { 
          status: 'CANCELLED',
          cancellationReason: 'Cancelled by user'
        }
      })

      // Create notification
      const notificationUserId = req.user!.role === 'SERVICE_CENTER' 
        ? existingBooking.userId 
        : existingBooking.serviceCenter.userId

      await prisma.notification.create({
        data: {
          userId: notificationUserId,
          type: 'BOOKING_CONFIRMATION',
          title: 'Booking Cancelled',
          message: `Booking for ${existingBooking.scheduledDate.toLocaleDateString()} has been cancelled`,
          metadata: {
            bookingId: params.id,
            status: 'CANCELLED'
          }
        }
      })

      return booking
    })

    return NextResponse.json({ booking: updatedBooking })
  } catch (error: any) {
    console.error('Cancel booking error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
})

export const GET = getBookingHandler
export const PUT = updateBookingHandler
export const DELETE = cancelBookingHandler
