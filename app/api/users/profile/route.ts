import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { updateProfileSchema } from '@/lib/validations'
import { withAuth } from '@/lib/middleware'

// GET user profile
const getProfileHandler = withAuth(async (req) => {
  try {
    const user = await db.user.findUnique({
      where: { id: req.user!.userId },
      include: {
        serviceCenter: true,
        subscription: {
          include: {
            subscriptionPlan: true
          }
        },
        vehicles: true
      }
    })

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // Remove password from response
    const { password, ...userWithoutPassword } = user

    return NextResponse.json({ user: userWithoutPassword })
  } catch (error: any) {
    console.error('Get profile error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
})

// UPDATE user profile
const updateProfileHandler = withAuth(async (req) => {
  try {
    const body = await req.json()
    const validatedData = updateProfileSchema.parse(body)

    const updatedUser = await db.user.update({
      where: { id: req.user!.userId },
      data: {
        ...validatedData,
        dateOfBirth: validatedData.dateOfBirth ? new Date(validatedData.dateOfBirth) : undefined
      },
      include: {
        serviceCenter: true,
        subscription: {
          include: {
            subscriptionPlan: true
          }
        }
      }
    })

    // Remove password from response
    const { password, ...userWithoutPassword } = updatedUser

    return NextResponse.json({ user: userWithoutPassword })
  } catch (error: any) {
    console.error('Update profile error:', error)
    
    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Invalid input data', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
})

export const GET = getProfileHandler
export const PUT = updateProfileHandler
