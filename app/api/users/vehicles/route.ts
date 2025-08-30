import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { createVehicleSchema } from '@/lib/validations'
import { withAuth } from '@/lib/middleware'

// GET user vehicles
const getVehiclesHandler = withAuth(async (req) => {
  try {
    const vehicles = await db.vehicle.findMany({
      where: { userId: req.user!.userId },
      include: {
        maintenanceHistory: {
          orderBy: { serviceDate: 'desc' },
          take: 5
        }
      },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json({ vehicles })
  } catch (error: any) {
    console.error('Get vehicles error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
})

// CREATE new vehicle
const createVehicleHandler = withAuth(async (req) => {
  try {
    const body = await req.json()
    const validatedData = createVehicleSchema.parse(body)

    // Check if VIN already exists (if provided)
    if (validatedData.vin) {
      const existingVehicle = await db.vehicle.findUnique({
        where: { vin: validatedData.vin }
      })

      if (existingVehicle) {
        return NextResponse.json(
          { error: 'Vehicle with this VIN already exists' },
          { status: 400 }
        )
      }
    }

    const vehicle = await db.vehicle.create({
      data: {
        ...validatedData,
        userId: req.user!.userId
      }
    })

    return NextResponse.json({ vehicle }, { status: 201 })
  } catch (error: any) {
    console.error('Create vehicle error:', error)
    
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

export const GET = getVehiclesHandler
export const POST = createVehicleHandler
