import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { updateVehicleSchema } from '@/lib/validations'
import { withAuth } from '@/lib/middleware'

// GET vehicle by ID
const getVehicleHandler = withAuth(async (req, { params }: { params: { id: string } }) => {
  try {
    const vehicle = await db.vehicle.findFirst({
      where: { 
        id: params.id,
        userId: req.user!.userId
      },
      include: {
        maintenanceHistory: {
          include: {
            serviceCenter: true
          },
          orderBy: { serviceDate: 'desc' }
        },
        bookings: {
          include: {
            serviceCenter: true,
            services: {
              include: {
                service: true
              }
            }
          },
          orderBy: { scheduledDate: 'desc' }
        }
      }
    })

    if (!vehicle) {
      return NextResponse.json(
        { error: 'Vehicle not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({ vehicle })
  } catch (error: any) {
    console.error('Get vehicle error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
})

// UPDATE vehicle
const updateVehicleHandler = withAuth(async (req, { params }: { params: { id: string } }) => {
  try {
    const body = await req.json()
    const validatedData = updateVehicleSchema.parse(body)

    // Check if vehicle belongs to user
    const existingVehicle = await db.vehicle.findFirst({
      where: { 
        id: params.id,
        userId: req.user!.userId
      }
    })

    if (!existingVehicle) {
      return NextResponse.json(
        { error: 'Vehicle not found' },
        { status: 404 }
      )
    }

    // Check if VIN already exists (if being updated)
    if (validatedData.vin && validatedData.vin !== existingVehicle.vin) {
      const vinExists = await db.vehicle.findUnique({
        where: { vin: validatedData.vin }
      })

      if (vinExists) {
        return NextResponse.json(
          { error: 'Vehicle with this VIN already exists' },
          { status: 400 }
        )
      }
    }

    const updatedVehicle = await db.vehicle.update({
      where: { id: params.id },
      data: validatedData
    })

    return NextResponse.json({ vehicle: updatedVehicle })
  } catch (error: any) {
    console.error('Update vehicle error:', error)
    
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

// DELETE vehicle
const deleteVehicleHandler = withAuth(async (req, { params }: { params: { id: string } }) => {
  try {
    // Check if vehicle belongs to user
    const vehicle = await db.vehicle.findFirst({
      where: { 
        id: params.id,
        userId: req.user!.userId
      }
    })

    if (!vehicle) {
      return NextResponse.json(
        { error: 'Vehicle not found' },
        { status: 404 }
      )
    }

    // Check if vehicle has active bookings
    const activeBookings = await db.booking.findMany({
      where: {
        vehicleId: params.id,
        status: {
          in: ['PENDING', 'CONFIRMED', 'IN_PROGRESS']
        }
      }
    })

    if (activeBookings.length > 0) {
      return NextResponse.json(
        { error: 'Cannot delete vehicle with active bookings' },
        { status: 400 }
      )
    }

    await db.vehicle.delete({
      where: { id: params.id }
    })

    return NextResponse.json({ message: 'Vehicle deleted successfully' })
  } catch (error: any) {
    console.error('Delete vehicle error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
})

export const GET = getVehicleHandler
export const PUT = updateVehicleHandler
export const DELETE = deleteVehicleHandler
