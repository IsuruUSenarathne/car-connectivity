import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { withAuth } from '@/lib/middleware'

// GET availability for a service center
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { searchParams } = new URL(req.url)
    const startDate = searchParams.get('startDate') || new Date().toISOString().split('T')[0]
    const endDate = searchParams.get('endDate') || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]

    const availability = await db.availability.findMany({
      where: {
        serviceCenterId: params.id,
        date: {
          gte: new Date(startDate),
          lte: new Date(endDate)
        }
      },
      orderBy: { date: 'asc' }
    })

    // Get existing bookings to calculate available time slots
    const bookings = await db.booking.findMany({
      where: {
        serviceCenterId: params.id,
        scheduledDate: {
          gte: new Date(startDate),
          lte: new Date(endDate)
        },
        status: {
          in: ['PENDING', 'CONFIRMED', 'IN_PROGRESS']
        }
      },
      select: {
        scheduledDate: true,
        scheduledTime: true,
        estimatedDuration: true
      }
    })

    // Process availability with booked slots
    const processedAvailability = availability.map(slot => {
      const dateStr = slot.date.toISOString().split('T')[0]
      const dayBookings = bookings.filter(
        booking => booking.scheduledDate.toISOString().split('T')[0] === dateStr
      )

      const bookedTimes = dayBookings.map(booking => booking.scheduledTime)
      const availableSlots = slot.timeSlots.filter(time => !bookedTimes.includes(time))

      return {
        ...slot,
        availableSlots,
        bookedSlots: bookedTimes,
        totalSlots: slot.timeSlots.length,
        availableCount: availableSlots.length
      }
    })

    return NextResponse.json({ availability: processedAvailability })
  } catch (error: any) {
    console.error('Get availability error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// UPDATE availability (service center only)
const updateAvailabilityHandler = withAuth(async (req, { params }: { params: { id: string } }) => {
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
    const { date, timeSlots, isBlocked, notes } = body

    const availability = await db.availability.upsert({
      where: {
        serviceCenterId_date: {
          serviceCenterId: params.id,
          date: new Date(date)
        }
      },
      update: {
        timeSlots,
        isBlocked,
        notes
      },
      create: {
        serviceCenterId: params.id,
        date: new Date(date),
        timeSlots,
        isBlocked: isBlocked || false,
        notes
      }
    })

    return NextResponse.json({ availability })
  } catch (error: any) {
    console.error('Update availability error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}, { roles: ['SERVICE_CENTER'] })

export const POST = updateAvailabilityHandler
