import { NextRequest, NextResponse } from 'next/server'
import { verifyToken, JWTPayload } from './auth'
import { UserRole } from '@prisma/client'

export interface AuthenticatedRequest extends NextRequest {
  user?: JWTPayload
}

export function withAuth(
  handler: (req: AuthenticatedRequest, params?: any) => Promise<NextResponse>,
  options: { roles?: UserRole[] } = {}
) {
  return async (req: NextRequest, params?: any) => {
    try {
      const authHeader = req.headers.get('authorization')
      
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return NextResponse.json(
          { error: 'Missing or invalid authorization header' },
          { status: 401 }
        )
      }

      const token = authHeader.substring(7)
      const payload = await verifyToken(token)

      // Check role permissions
      if (options.roles && !options.roles.includes(payload.role)) {
        return NextResponse.json(
          { error: 'Insufficient permissions' },
          { status: 403 }
        )
      }

      // Attach user to request
      const authenticatedReq = req as AuthenticatedRequest
      authenticatedReq.user = payload

      return handler(authenticatedReq, params)
    } catch (error) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      )
    }
  }
}

export function validateRequest(schema: any) {
  return async (req: NextRequest) => {
    try {
      const body = await req.json()
      const validatedData = schema.parse(body)
      return { success: true, data: validatedData }
    } catch (error: any) {
      return {
        success: false,
        error: error.errors || 'Invalid request data',
        status: 400
      }
    }
  }
}

// Rate limiting store
const rateLimitStore = new Map<string, { count: number; resetTime: number }>()

export function withRateLimit(
  handler: Function,
  options: { windowMs?: number; maxRequests?: number } = {}
) {
  const windowMs = options.windowMs || 15 * 60 * 1000 // 15 minutes
  const maxRequests = options.maxRequests || 100

  return async (req: NextRequest, ...args: any[]) => {
    const clientIp = req.ip || req.headers.get('x-forwarded-for') || 'unknown'
    const now = Date.now()
    const windowStart = now - windowMs

    // Clean up old entries
    for (const [key, value] of rateLimitStore.entries()) {
      if (value.resetTime < now) {
        rateLimitStore.delete(key)
      }
    }

    const current = rateLimitStore.get(clientIp)
    
    if (!current || current.resetTime < now) {
      rateLimitStore.set(clientIp, { count: 1, resetTime: now + windowMs })
      return handler(req, ...args)
    }

    if (current.count >= maxRequests) {
      return NextResponse.json(
        { error: 'Too many requests' },
        { 
          status: 429,
          headers: {
            'X-RateLimit-Limit': maxRequests.toString(),
            'X-RateLimit-Remaining': '0',
            'X-RateLimit-Reset': Math.ceil(current.resetTime / 1000).toString()
          }
        }
      )
    }

    current.count++
    return handler(req, ...args)
  }
}
