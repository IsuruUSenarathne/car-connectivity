import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { hashPassword, generateTokens } from '@/lib/auth'
import { registerSchema } from '@/lib/validations'
import { sendEmail, emailTemplates } from '@/lib/email'
import { withRateLimit } from '@/lib/middleware'

async function registerHandler(req: NextRequest) {
  try {
    const body = await req.json()
    const validatedData = registerSchema.parse(body)

    // Check if user already exists
    const existingUser = await db.user.findUnique({
      where: { email: validatedData.email }
    })

    if (existingUser) {
      return NextResponse.json(
        { error: 'User already exists' },
        { status: 400 }
      )
    }

    // Hash password
    const hashedPassword = await hashPassword(validatedData.password)

    // Create user
    const user = await db.user.create({
      data: {
        email: validatedData.email,
        password: hashedPassword,
        firstName: validatedData.firstName,
        lastName: validatedData.lastName,
        phone: validatedData.phone,
        role: validatedData.role,
      }
    })

    // Create service center if role is SERVICE_CENTER
    if (validatedData.role === 'SERVICE_CENTER' && validatedData.businessName) {
      await db.serviceCenter.create({
        data: {
          userId: user.id,
          businessName: validatedData.businessName,
          address: validatedData.address || '',
          city: validatedData.city || '',
          state: validatedData.state || '',
          zipCode: validatedData.zipCode || '',
          latitude: 0, // To be updated later with geocoding
          longitude: 0,
          phone: validatedData.phone || '',
          email: validatedData.email,
          licenseNumber: validatedData.licenseNumber,
        }
      })
    }

    // Generate tokens
    const tokens = await generateTokens({
      userId: user.id,
      email: user.email,
      role: user.role
    })

    // Send welcome email
    const emailTemplate = user.role === 'SERVICE_CENTER' 
      ? emailTemplates.welcomeServiceCenter(validatedData.businessName || '')
      : emailTemplates.welcomeUser(user.firstName)

    await sendEmail({
      to: user.email,
      ...emailTemplate
    })

    // Remove password from response
    const { password, ...userWithoutPassword } = user

    return NextResponse.json({
      user: userWithoutPassword,
      ...tokens
    }, { status: 201 })

  } catch (error: any) {
    console.error('Registration error:', error)
    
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
}

export const POST = withRateLimit(registerHandler, { maxRequests: 5 })
