import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { withAuth } from '@/lib/middleware'

const dashboardHandler = withAuth(async (req) => {
  try {
    const userId = req.user!.userId

    // Get dashboard data based on user role
    if (req.user!.role === 'SERVICE_CENTER') {
      // Service Center Dashboard
      const [
        serviceCenter,
        totalBookings,
        todayBookings,
        pendingBookings,
        completedBookings,
        totalRevenue,
        averageRating,
        recentBookings,
        recentReviews
      ] = await Promise.all([
        db.serviceCenter.findUnique({
          where: { userId },
          include: { services: true }
        }),
        db.booking.count({
          where: { 
            serviceCenter: { userId }
          }
        }),
        db.booking.count({
          where: {
            serviceCenter: { userId },
            scheduledDate: {
              gte: new Date(new Date().setHours(0, 0, 0, 0)),
              lt: new Date(new Date().setHours(23, 59, 59, 999))
            }
          }
        }),
        db.booking.count({
          where: {
            serviceCenter: { userId },
            status: 'PENDING'
          }
        }),
        db.booking.count({
          where: {
            serviceCenter: { userId },
            status: 'COMPLETED'
          }
        }),
        db.payment.aggregate({
          where: {
            booking: {
              serviceCenter: { userId }
            },
            status: 'COMPLETED'
          },
          _sum: { amount: true }
        }),
        db.serviceCenter.findUnique({
          where: { userId },
          select: { rating: true }
        }),
        db.booking.findMany({
          where: { 
            serviceCenter: { userId }
          },
          include: {
            user: true,
            vehicle: true,
            services: {
              include: { service: true }
            }
          },
          orderBy: { createdAt: 'desc' },
          take: 5
        }),
        db.review.findMany({
          where: {
            serviceCenter: { userId }
          },
          include: {
            user: true,
            booking: {
              include: { vehicle: true }
            }
          },
          orderBy: { createdAt: 'desc' },
          take: 5
        })
      ])

      return NextResponse.json({
        type: 'service_center',
        serviceCenter,
        stats: {
          totalBookings,
          todayBookings,
          pendingBookings,
          completedBookings,
          totalRevenue: totalRevenue._sum.amount || 0,
          averageRating: averageRating?.rating || 0
        },
        recentBookings,
        recentReviews
      })
    } else {
      // Car Owner Dashboard
      const [
        vehicles,
        totalBookings,
        upcomingBookings,
        completedBookings,
        totalSpent,
        maintenanceAlerts,
        recentBookings,
        subscription
      ] = await Promise.all([
        db.vehicle.findMany({
          where: { userId },
          include: {
            maintenanceHistory: {
              orderBy: { serviceDate: 'desc' },
              take: 1
            }
          }
        }),
        db.booking.count({
          where: { userId }
        }),
        db.booking.count({
          where: {
            userId,
            scheduledDate: { gte: new Date() },
            status: { in: ['PENDING', 'CONFIRMED'] }
          }
        }),
        db.booking.count({
          where: {
            userId,
            status: 'COMPLETED'
          }
        }),
        db.payment.aggregate({
          where: {
            userId,
            status: 'COMPLETED'
          },
          _sum: { amount: true }
        }),
        // Calculate maintenance alerts based on last service date
        db.vehicle.findMany({
          where: {
            userId,
            maintenanceHistory: {
              some: {
                serviceDate: {
                  lt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000) // 90 days ago
                }
              }
            }
          },
          include: {
            maintenanceHistory: {
              orderBy: { serviceDate: 'desc' },
              take: 1
            }
          }
        }),
        db.booking.findMany({
          where: { userId },
          include: {
            serviceCenter: true,
            vehicle: true,
            services: {
              include: { service: true }
            }
          },
          orderBy: { createdAt: 'desc' },
          take: 5
        }),
        db.userSubscription.findUnique({
          where: { userId },
          include: { subscriptionPlan: true }
        })
      ])

      return NextResponse.json({
        type: 'owner',
        vehicles,
        stats: {
          totalBookings,
          upcomingBookings,
          completedBookings,
          totalSpent: totalSpent._sum.amount || 0,
          maintenanceAlerts: maintenanceAlerts.length
        },
        maintenanceAlerts,
        recentBookings,
        subscription
      })
    }
  } catch (error: any) {
    console.error('Dashboard error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
})

export const GET = dashboardHandler
