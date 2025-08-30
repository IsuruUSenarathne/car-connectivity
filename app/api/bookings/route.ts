import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { createBookingSchema } from '@/lib/validations'
import { withAuth } from '@/lib/middleware'
import { sendEmail, emailTemplates } from '@/lib/email'

// GET user bookings
const getBookingsHandler = withAuth(async (req) => {
  try {
    const { searchParams } = new URL(req.url)
    const status = searchParams.get('status')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const skip = (page - 1) * limit

    const whereClause: any = {}

    // Filter by user role
    if (req.user!.role === 'SERVICE_CENTER') {
      // Service center sees bookings for their center
      const serviceCenter = await db.serviceCenter.findUnique({
        where: { userId: req.user!.userId }
      })
      
      if (!serviceCenter) {
        return NextResponse.json(
          { error: 'Service center not found' },
          { status: 404 }
        )
      }
      
      whereClause.serviceCenterId = serviceCenter.id
    } else {
      // Car owners see their own bookings
      whereClause.userId = req.user!.userId
    }

    // Filter by status if provided
    if (status) {
      whereClause.status = status
    }

    const [bookings, total] = await Promise.all([
      db.booking.findMany({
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
            select: {
              businessName: true,
              address: true,
              city: true,
              state: true,
              phone: true,
              email: true
            }
          },
          vehicle: true,
          services: {
            include: {
              service: true
            }
          },
          payments: true,
          review: {
            select: {
              rating: true,
              comment: true
            }
          }
        },
        orderBy: { scheduledDate: 'desc' },
        skip,
        take: limit
      }),
      db.booking.count({ where: whereClause })
    ])

    return NextResponse.json({
      bookings,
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
    console.error('Get bookings error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
})

// CREATE new booking
const createBookingHandler = withAuth(async (req) => {
  try {
    const body = await req.json()
    const validatedData = createBookingSchema.parse(body)

    // Verify user owns the vehicle
    const vehicle = await db.vehicle.findFirst({
      where: {
        id: validatedData.vehicleId,
        userId: req.user!.userId
      }
    })

    if (!vehicle) {
      return NextResponse.json(
        { error: 'Vehicle not found' },
        { status: 404 }
      )
    }

    // Verify service center exists and is active
    const serviceCenter = await db.serviceCenter.findFirst({
      where: {
        id: validatedData.serviceCenterId,
        isActive: true,
        isVerified: true
      },
      include: {
        user: true
      }
    })

    if (!serviceCenter) {
      return NextResponse.json(
        { error: 'Service center not found or inactive' },
        { status: 404 }
      )
    }

    // Get services and calculate total
    const services = await db.serviceCenterService.findMany({
      where: {
        serviceCenterId: validatedData.serviceCenterId,
        serviceId: {
          in: validatedData.serviceIds
        },
        isAvailable: true
      },
      include: {
        service: true
      }
    })

    if (services.length !== validatedData.serviceIds.length) {
      return NextResponse.json(
        { error: 'Some services are not available' },
        { status: 400 }
      )
    }

    const totalAmount = services.reduce((sum, service) => sum + Number(service.price), 0)
    const estimatedDuration = services.reduce((sum, service) => sum + service.estimatedTime, 0)

    // Check for booking conflicts
    const scheduledDateTime = new Date(`${validatedData.scheduledDate.split('T')[0]}T${validatedData.scheduledTime}:00`)
    
    const conflictingBooking = await db.booking.findFirst({
      where: {
        serviceCenterId: validatedData.serviceCenterId,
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

    // Check availability
    const availability = await db.availability.findUnique({
      where: {
        serviceCenterId_date: {
          serviceCenterId: validatedData.serviceCenterId,
          date: new Date(validatedData.scheduledDate)
        }
      }
    })

    if (availability && availability.isBlocked) {
      return NextResponse.json(
        { error: 'Service center is not available on this date' },
        { status: 400 }
      )
    }

    if (availability && !availability.timeSlots.includes(validatedData.scheduledTime)) {
      return NextResponse.json(
        { error: 'This time slot is not available' },
        { status: 400 }
      )
    }

    // Create booking with transaction
    const booking = await db.$transaction(async (prisma) => {
      // Create booking
      const newBooking = await prisma.booking.create({
        data: {
          userId: req.user!.userId,
          serviceCenterId: validatedData.serviceCenterId,
          vehicleId: validatedData.vehicleId,
          scheduledDate: new Date(validatedData.scheduledDate),
          scheduledTime: validatedData.scheduledTime,
          estimatedDuration,
          totalAmount,
          notes: validatedData.notes,
          status: 'PENDING'
        }
      })

      // Create booking services
      await prisma.bookingService.createMany({
        data: services.map(service => ({
          bookingId: newBooking.id,
          serviceId: service.serviceId,
          price: service.price
        }))
      })

      // Create notification for service center
      await prisma.notification.create({
        data: {
          userId: serviceCenter.userId,
          type: 'BOOKING_CONFIRMATION',
          title: 'New Booking Request',
          message: `New booking request from ${req.user!.email} for ${scheduledDateTime.toLocaleDateString()}`,
          metadata: {
            bookingId: newBooking.id,
            customerName: `${req.user!.email}`,
            scheduledDate: validatedData.scheduledDate,
            scheduledTime: validatedData.scheduledTime
          }
        }
      })

      return newBooking
    })

    // Send confirmation emails
    const user = await db.user.findUnique({
      where: { id: req.user!.userId }
    })

    if (user) {
      await sendEmail({
        to: user.email,
        ...emailTemplates.bookingConfirmation(
          user.firstName,
          serviceCenter.businessName,
          new Date(validatedData.scheduledDate).toLocaleDateString(),
          validatedData.scheduledTime
        )
      })
    }

    // Get full booking data for response
    const fullBooking = await db.booking.findUnique({
      where: { id: booking.id },
      include: {
        serviceCenter: true,
        vehicle: true,
        services: {
          include: {
            service: true
          }
        }
      }
    })

    return NextResponse.json({ booking: fullBooking }, { status: 201 })
  } catch (error: any) {
    console.error('Create booking error:', error)
    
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

export const GET = getBookingsHandler
export const POST = createBookingHandler
