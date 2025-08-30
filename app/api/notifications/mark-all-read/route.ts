import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { withAuth } from '@/lib/middleware'

// MARK all notifications as read
const markAllReadHandler = withAuth(async (req) => {
  try {
    await db.notification.updateMany({
      where: {
        userId: req.user!.userId,
        isRead: false
      },
      data: { isRead: true }
    })

    return NextResponse.json({ message: 'All notifications marked as read' })
  } catch (error: any) {
    console.error('Mark all notifications read error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
})

export const POST = markAllReadHandler
