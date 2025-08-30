import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { comparePassword, hashPassword } from '@/lib/auth'
import { changePasswordSchema } from '@/lib/validations'
import { withAuth } from '@/lib/middleware'

const changePasswordHandler = withAuth(async (req) => {
  try {
    const body = await req.json()
    const { currentPassword, newPassword } = changePasswordSchema.parse(body)

    // Get current user
    const user = await db.user.findUnique({
      where: { id: req.user!.userId }
    })

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // Verify current password
    const isValidPassword = await comparePassword(currentPassword, user.password)
    
    if (!isValidPassword) {
      return NextResponse.json(
        { error: 'Current password is incorrect' },
        { status: 400 }
      )
    }

    // Hash new password
    const hashedNewPassword = await hashPassword(newPassword)

    // Update password
    await db.user.update({
      where: { id: user.id },
      data: { password: hashedNewPassword }
    })

    return NextResponse.json({
      message: 'Password updated successfully'
    })

  } catch (error: any) {
    console.error('Change password error:', error)
    
    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Invalid input data' },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
})

export const POST = changePasswordHandler
