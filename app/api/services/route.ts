import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { createServiceSchema } from '@/lib/validations'
import { withAuth } from '@/lib/middleware'

// GET all services
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const category = searchParams.get('category')

    const whereClause: any = {
      isActive: true
    }

    if (category) {
      whereClause.category = category
    }

    const services = await db.service.findMany({
      where: whereClause,
      orderBy: { name: 'asc' }
    })

    // Get unique categories
    const categories = await db.service.findMany({
      where: { isActive: true },
      select: { category: true },
      distinct: ['category']
    })

    return NextResponse.json({
      services,
      categories: categories.map(c => c.category)
    })
  } catch (error: any) {
    console.error('Get services error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// CREATE service (admin only)
const createServiceHandler = withAuth(async (req) => {
  try {
    const body = await req.json()
    const validatedData = createServiceSchema.parse(body)

    // Check if service with same name exists
    const existingService = await db.service.findFirst({
      where: { 
        name: {
          equals: validatedData.name,
          mode: 'insensitive'
        }
      }
    })

    if (existingService) {
      return NextResponse.json(
        { error: 'Service with this name already exists' },
        { status: 400 }
      )
    }

    const service = await db.service.create({
      data: validatedData
    })

    return NextResponse.json({ service }, { status: 201 })
  } catch (error: any) {
    console.error('Create service error:', error)
    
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
}, { roles: ['ADMIN'] })

export const POST = createServiceHandler
