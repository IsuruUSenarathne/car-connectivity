import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { withAuth } from '@/lib/middleware'

// GET platform statistics (admin only)
const getStatsHandler = withAuth(async (req) => {
  try {
    const [
      totalUsers,
      totalOwners,
      totalServiceCenters,
      totalBookings,
      totalRevenue,
      completedBookings,
      pendingBookings,
      activeSubscriptions,
      totalReviews,
      averageRating,
      recentActivity
    ] = await Promise.all([
      // User stats
      db.user.count(),
      db.user.count({ where: { role: 'OWNER' } }),
      db.user.count({ where: { role: 'SERVICE_CENTER' } }),
      
      // Booking stats
      db.booking.count(),
      db.payment.aggregate({
        where: { status: 'COMPLETED' },
        _sum: { amount: true }
      }),
      db.booking.count({ where: { status: 'COMPLETED' } }),
      db.booking.count({ where: { status: 'PENDING' } }),
      
      // Subscription stats
      db.userSubscription.count({ where: { status: 'ACTIVE' } }),
      
      // Review stats
      db.review.count({ where: { isApproved: true } }),
      db.review.aggregate({
        where: { isApproved: true },
        _avg: { rating: true }
      }),
      
      // Recent activity
      db.booking.findMany({
        take: 10,
        orderBy: { createdAt: 'desc' },
        include: {
          user: {
            select: { firstName: true, lastName: true }
          },
          serviceCenter: {
            select: { businessName: true }
          }
        }
      })
    ])

    // Monthly growth stats (last 12 months)
    const monthlyGrowth = await Promise.all(
      Array.from({ length: 12 }, async (_, i) => {
        const month = new Date()
        month.setMonth(month.getMonth() - i)
        const startOfMonth = new Date(month.getFullYear(), month.getMonth(), 1)
        const endOfMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0)

        const [users, bookings, revenue] = await Promise.all([
          db.user.count({
            where: {
              createdAt: {
                gte: startOfMonth,
                lte: endOfMonth
              }
            }
          }),
          db.booking.count({
            where: {
              createdAt: {
                gte: startOfMonth,
                lte: endOfMonth
              }
            }
          }),
          db.payment.aggregate({
            where: {
              status: 'COMPLETED',
              createdAt: {
                gte: startOfMonth,
                lte: endOfMonth
              }
            },
            _sum: { amount: true }
          })
        ])

        return {
          month: month.toISOString().slice(0, 7), // YYYY-MM format
          users,
          bookings,
          revenue: revenue._sum.amount || 0
        }
      })
    )

    return NextResponse.json({
      overview: {
        totalUsers,
        totalOwners,
        totalServiceCenters,
        totalBookings,
        totalRevenue: totalRevenue._sum.amount || 0,
        completedBookings,
        pendingBookings,
        activeSubscriptions,
        totalReviews,
        averageRating: averageRating._avg.rating || 0
      },
      monthlyGrowth: monthlyGrowth.reverse(), // Most recent first
      recentActivity
    })
  } catch (error: any) {
    console.error('Get stats error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}, { roles: ['ADMIN'] })

export const GET = getStatsHandler
