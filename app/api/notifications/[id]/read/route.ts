import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { withAuth } from '@/lib/middleware'

// MARK notification as read
const markReadHandler = withAuth(async (req, { params }: { params: { id: string } }) => {
  try {
    // Verify notification belongs to user
    const notification = await db.notification.findFirst({
      where: {
        id: params.id,
        userId: req.user!.userId
      }
    })

    if (!notification) {
      return NextResponse.json(
        { error: 'Notification not found' },
        { status: 404 }
      )
    }

    const updatedNotification = await db.notification.update({
      where: { id: params.id },
      data: { isRead: true }
    })

    return NextResponse.json({ notification: updatedNotification })
  } catch (error: any) {
    console.error('Mark notification read error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
})

export const POST = markReadHandler
