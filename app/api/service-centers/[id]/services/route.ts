import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { createServiceCenterServiceSchema } from '@/lib/validations'
import { withAuth } from '@/lib/middleware'

// GET services for a service center
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const services = await db.serviceCenterService.findMany({
      where: { 
        serviceCenterId: params.id,
        isAvailable: true
      },
      include: {
        service: true
      },
      orderBy: {
        service: { name: 'asc' }
      }
    })

    return NextResponse.json({ services })
  } catch (error: any) {
    console.error('Get service center services error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// ADD service to service center
const addServiceHandler = withAuth(async (req, { params }: { params: { id: string } }) => {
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
    const validatedData = createServiceCenterServiceSchema.parse(body)

    // Check if service already exists for this center
    const existingService = await db.serviceCenterService.findUnique({
      where: {
        serviceCenterId_serviceId: {
          serviceCenterId: params.id,
          serviceId: validatedData.serviceId
        }
      }
    })

    if (existingService) {
      return NextResponse.json(
        { error: 'Service already exists for this center' },
        { status: 400 }
      )
    }

    const serviceCenterService = await db.serviceCenterService.create({
      data: {
        ...validatedData,
        serviceCenterId: params.id
      },
      include: {
        service: true
      }
    })

    return NextResponse.json({ service: serviceCenterService }, { status: 201 })
  } catch (error: any) {
    console.error('Add service error:', error)
    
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
}, { roles: ['SERVICE_CENTER'] })

export const POST = addServiceHandler
