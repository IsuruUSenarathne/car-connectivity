import { db } from './db'
import { sendEmail, emailTemplates } from './email'

export async function checkMaintenanceReminders() {
  try {
    // Find vehicles that need maintenance reminders
    const vehiclesNeedingMaintenance = await db.vehicle.findMany({
      where: {
        maintenanceHistory: {
          some: {
            serviceDate: {
              lt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000) // 90 days ago
            }
          }
        }
      },
      include: {
        user: true,
        maintenanceHistory: {
          orderBy: { serviceDate: 'desc' },
          take: 1
        }
      }
    })

    for (const vehicle of vehiclesNeedingMaintenance) {
      // Check if reminder was already sent recently (within 30 days)
      const recentReminder = await db.notification.findFirst({
        where: {
          userId: vehicle.userId,
          type: 'MAINTENANCE_REMINDER',
          createdAt: {
            gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
          },
          metadata: {
            path: ['vehicleId'],
            equals: vehicle.id
          }
        }
      })

      if (!recentReminder) {
        // Create notification
        await db.notification.create({
          data: {
            userId: vehicle.userId,
            type: 'MAINTENANCE_REMINDER',
            title: 'Vehicle Maintenance Due',
            message: `Your ${vehicle.make} ${vehicle.model} is due for maintenance`,
            metadata: {
              vehicleId: vehicle.id,
              vehicleMake: vehicle.make,
              vehicleModel: vehicle.model,
              lastServiceDate: vehicle.maintenanceHistory[0]?.serviceDate
            }
          }
        })

        // Send email reminder
        await sendEmail({
          to: vehicle.user.email,
          ...emailTemplates.maintenanceReminder(
            vehicle.user.firstName,
            vehicle.make,
            vehicle.model
          )
        })
      }
    }

    console.log(`Processed maintenance reminders for ${vehiclesNeedingMaintenance.length} vehicles`)
  } catch (error) {
    console.error('Maintenance reminder check failed:', error)
  }
}

export async function checkBookingReminders() {
  try {
    // Find bookings scheduled for tomorrow
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    tomorrow.setHours(0, 0, 0, 0)
    
    const dayAfterTomorrow = new Date(tomorrow)
    dayAfterTomorrow.setDate(dayAfterTomorrow.getDate() + 1)

    const upcomingBookings = await db.booking.findMany({
      where: {
        scheduledDate: {
          gte: tomorrow,
          lt: dayAfterTomorrow
        },
        status: 'CONFIRMED'
      },
      include: {
        user: true,
        serviceCenter: true
      }
    })

    for (const booking of upcomingBookings) {
      // Check if reminder was already sent
      const existingReminder = await db.notification.findFirst({
        where: {
          userId: booking.userId,
          type: 'BOOKING_REMINDER',
          metadata: {
            path: ['bookingId'],
            equals: booking.id
          }
        }
      })

      if (!existingReminder) {
        // Create notification
        await db.notification.create({
          data: {
            userId: booking.userId,
            type: 'BOOKING_REMINDER',
            title: 'Appointment Reminder',
            message: `You have an appointment tomorrow at ${booking.scheduledTime}`,
            metadata: {
              bookingId: booking.id,
              serviceCenterName: booking.serviceCenter.businessName,
              scheduledDate: booking.scheduledDate,
              scheduledTime: booking.scheduledTime
            }
          }
        })

        // Send email reminder
        await sendEmail({
          to: booking.user.email,
          ...emailTemplates.bookingReminder(
            booking.user.firstName,
            booking.serviceCenter.businessName,
            booking.scheduledDate.toLocaleDateString(),
            booking.scheduledTime
          )
        })
      }
    }

    console.log(`Processed booking reminders for ${upcomingBookings.length} appointments`)
  } catch (error) {
    console.error('Booking reminder check failed:', error)
  }
}

export async function processSubscriptionRenewals() {
  try {
    // Find subscriptions expiring in the next 7 days
    const soonToExpire = new Date()
    soonToExpire.setDate(soonToExpire.getDate() + 7)

    const expiringSubscriptions = await db.userSubscription.findMany({
      where: {
        status: 'ACTIVE',
        currentPeriodEnd: {
          lte: soonToExpire
        },
        cancelAtPeriodEnd: false
      },
      include: {
        user: true,
        subscriptionPlan: true
      }
    })

    for (const subscription of expiringSubscriptions) {
      // Calculate next period
      const nextPeriodStart = subscription.currentPeriodEnd
      const nextPeriodEnd = new Date(nextPeriodStart)
      
      if (subscription.subscriptionPlan.billingCycle === 'monthly') {
        nextPeriodEnd.setMonth(nextPeriodEnd.getMonth() + 1)
      } else if (subscription.subscriptionPlan.billingCycle === 'yearly') {
        nextPeriodEnd.setFullYear(nextPeriodEnd.getFullYear() + 1)
      }

      // Simulate payment processing (in real app, integrate with Stripe)
      const payment = await db.payment.create({
        data: {
          userId: subscription.userId,
          amount: subscription.subscriptionPlan.price,
          paymentMethod: 'auto_renewal',
          userSubscriptionId: subscription.id,
          transactionId: `renewal_${Date.now()}_${subscription.id}`,
          status: 'COMPLETED',
          description: `${subscription.subscriptionPlan.name} subscription renewal`
        }
      })

      // Update subscription period
      await db.userSubscription.update({
        where: { id: subscription.id },
        data: {
          currentPeriodStart: nextPeriodStart,
          currentPeriodEnd: nextPeriodEnd
        }
      })

      // Create notification
      await db.notification.create({
        data: {
          userId: subscription.userId,
          type: 'PAYMENT_SUCCESS',
          title: 'Subscription Renewed',
          message: `Your ${subscription.subscriptionPlan.name} subscription has been renewed`,
          metadata: {
            subscriptionId: subscription.id,
            paymentId: payment.id,
            nextPeriodEnd: nextPeriodEnd
          }
        }
      })

      console.log(`Renewed subscription ${subscription.id} for user ${subscription.userId}`)
    }

    console.log(`Processed ${expiringSubscriptions.length} subscription renewals`)
  } catch (error) {
    console.error('Subscription renewal processing failed:', error)
  }
}
