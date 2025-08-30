import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { generateTokens } from '@/lib/auth'
import { resetPasswordSchema } from '@/lib/validations'
import { sendEmail, emailTemplates } from '@/lib/email'
import { withRateLimit } from '@/lib/middleware'

async function resetPasswordHandler(req: NextRequest) {
  try {
    const body = await req.json()
    const { email } = resetPasswordSchema.parse(body)

    // Find user
    const user = await db.user.findUnique({
      where: { email }
    })

    if (!user) {
      // Don't reveal if email exists or not
      return NextResponse.json({
        message: 'If the email exists, a reset link has been sent'
      })
    }

    // Generate reset token (using JWT with short expiry)
    const { accessToken } = await generateTokens({
      userId: user.id,
      email: user.email,
      role: user.role
    })

    // Create reset link
    const resetLink = `${process.env.FRONTEND_URL}/auth/reset-password?token=${accessToken}`

    // Send reset email
    await sendEmail({
      to: user.email,
      ...emailTemplates.resetPassword(user.firstName, resetLink)
    })

    return NextResponse.json({
      message: 'If the email exists, a reset link has been sent'
    })

  } catch (error: any) {
    console.error('Password reset error:', error)
    
    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export const POST = withRateLimit(resetPasswordHandler, { maxRequests: 3 })
