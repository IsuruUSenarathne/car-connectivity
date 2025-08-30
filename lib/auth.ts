import { SignJWT, jwtVerify } from 'jose'
import bcrypt from 'bcryptjs'
import { db } from './db'
import { UserRole } from '@prisma/client'

const secret = new TextEncoder().encode(process.env.JWT_SECRET!)
const refreshSecret = new TextEncoder().encode(process.env.JWT_REFRESH_SECRET!)

export interface JWTPayload {
  userId: string
  email: string
  role: UserRole
  iat?: number
  exp?: number
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

export async function comparePassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

export async function generateTokens(payload: Omit<JWTPayload, 'iat' | 'exp'>) {
  const accessToken = await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('15m')
    .sign(secret)

  const refreshToken = await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(refreshSecret)

  return { accessToken, refreshToken }
}

export async function verifyToken(token: string): Promise<JWTPayload> {
  try {
    const { payload } = await jwtVerify(token, secret)
    return payload as JWTPayload
  } catch (error) {
    throw new Error('Invalid token')
  }
}

export async function verifyRefreshToken(token: string): Promise<JWTPayload> {
  try {
    const { payload } = await jwtVerify(token, refreshSecret)
    return payload as JWTPayload
  } catch (error) {
    throw new Error('Invalid refresh token')
  }
}

export async function getAuthUser(userId: string) {
  const user = await db.user.findUnique({
    where: { id: userId },
    include: {
      serviceCenter: true,
      subscription: {
        include: {
          subscriptionPlan: true
        }
      }
    }
  })

  if (!user) {
    throw new Error('User not found')
  }

  // Remove password from response
  const { password, ...userWithoutPassword } = user
  return userWithoutPassword
}
