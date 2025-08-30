import { NextRequest, NextResponse } from 'next/server'
import { verifyRefreshToken, generateTokens, getAuthUser } from '@/lib/auth'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { refreshToken } = body

    if (!refreshToken) {
      return NextResponse.json(
        { error: 'Refresh token required' },
        { status: 400 }
      )
    }

    // Verify refresh token
    const payload = await verifyRefreshToken(refreshToken)

    // Get fresh user data
    const user = await getAuthUser(payload.userId)

    // Generate new tokens
    const tokens = await generateTokens({
      userId: user.id,
      email: user.email,
      role: user.role
    })

    return NextResponse.json({
      user,
      ...tokens
    })

  } catch (error: any) {
    console.error('Token refresh error:', error)
    return NextResponse.json(
      { error: 'Invalid refresh token' },
      { status: 401 }
    )
  }
}
