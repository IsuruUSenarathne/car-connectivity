import { NextResponse } from 'next/server'
import { getAuthUser } from '@/lib/auth'
import { withAuth } from '@/lib/middleware'

const meHandler = withAuth(async (req) => {
  try {
    const user = await getAuthUser(req.user!.userId)
    return NextResponse.json({ user })
  } catch (error: any) {
    console.error('Get user error:', error)
    return NextResponse.json(
      { error: 'User not found' },
      { status: 404 }
    )
  }
})

export const GET = meHandler
