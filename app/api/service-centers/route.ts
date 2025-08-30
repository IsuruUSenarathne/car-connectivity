import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { serviceCenterSearchSchema } from '@/lib/validations'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const queryParams = Object.fromEntries(searchParams.entries())
    
    // Convert string numbers to actual numbers
    const processedParams = {
      ...queryParams,
      latitude: queryParams.latitude ? parseFloat(queryParams.latitude) : undefined,
      longitude: queryParams.longitude ? parseFloat(queryParams.longitude) : undefined,
      radius: queryParams.radius ? parseFloat(queryParams.radius) : undefined,
      minRating: queryParams.minRating ? parseFloat(queryParams.minRating) : undefined,
      page: queryParams.page ? parseInt(queryParams.page) : 1,
      limit: queryParams.limit ? parseInt(queryParams.limit) : 20,
      services: queryParams.services ? queryParams.services.split(',') : undefined
    }

    const validatedParams = serviceCenterSearchSchema.parse(processedParams)
    
    const { 
      latitude, 
      longitude, 
      radius = 50, 
      services, 
      minRating, 
      city, 
      state, 
      page = 1, 
      limit = 20 
    } = validatedParams

    const skip = (page - 1) * limit

    // Build where clause
    const whereClause: any = {
      isActive: true,
      isVerified: true
    }

    // Location-based filtering
    if (latitude && longitude) {
      // Calculate approximate bounds for performance
      const latRange = radius / 111.32 // 1 degree lat ≈ 111.32 km
      const lonRange = radius / (111.32 * Math.cos(latitude * Math.PI / 180))

      whereClause.latitude = {
        gte: latitude - latRange,
        lte: latitude + latRange
      }
      whereClause.longitude = {
        gte: longitude - lonRange,
        lte: longitude + lonRange
      }
    }

    // City/State filtering
    if (city) {
      whereClause.city = {
        contains: city,
        mode: 'insensitive'
      }
    }
    if (state) {
      whereClause.state = {
        contains: state,
        mode: 'insensitive'
      }
    }

    // Rating filtering
    if (minRating) {
      whereClause.rating = {
        gte: minRating
      }
    }

    // Services filtering
    if (services && services.length > 0) {
      whereClause.services = {
        some: {
          service: {
            name: {
              in: services
            }
          },
          isAvailable: true
        }
      }
    }

    // Get service centers
    const [serviceCenters, total] = await Promise.all([
      db.serviceCenter.findMany({
        where: whereClause,
        include: {
          services: {
            where: { isAvailable: true },
            include: {
              service: true
            }
          },
          reviews: {
            take: 3,
            orderBy: { createdAt: 'desc' },
            include: {
              user: {
                select: {
                  firstName: true,
                  lastName: true
                }
              }
            }
          },
          _count: {
            select: {
              reviews: true,
              bookings: true
            }
          }
        },
        skip,
        take: limit,
        orderBy: latitude && longitude 
          ? undefined // We'll sort by distance later
          : { rating: 'desc' }
      }),
      db.serviceCenter.count({ where: whereClause })
    ])

    // Calculate distance if location provided
    let processedServiceCenters = serviceCenters
    if (latitude && longitude) {
      processedServiceCenters = serviceCenters
        .map(center => {
          const distance = calculateDistance(
            latitude,
            longitude,
            center.latitude,
            center.longitude
          )
          return {
            ...center,
            distance: Math.round(distance * 100) / 100 // Round to 2 decimal places
          }
        })
        .filter(center => center.distance <= radius)
        .sort((a, b) => a.distance - b.distance)
    }

    return NextResponse.json({
      serviceCenters: processedServiceCenters,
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
    console.error('Service centers search error:', error)
    
    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Invalid search parameters', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Haversine formula to calculate distance between two points
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371 // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLon = (lon2 - lon1) * Math.PI / 180
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
  return R * c
}
