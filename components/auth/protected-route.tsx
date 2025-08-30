"use client"

import type React from "react"

import { useAuth } from "./auth-provider"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

interface ProtectedRouteProps {
  children: React.ReactNode
  requiredUserType?: "owner" | "center"
}

export function ProtectedRoute({ children, requiredUserType }: ProtectedRouteProps) {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading) {
      if (!user) {
        router.push("/auth/login")
        return
      }

      if (requiredUserType && user.type !== requiredUserType) {
        // Redirect to appropriate dashboard
        const redirectPath = user.type === "owner" ? "/dashboard/owner" : "/dashboard/center"
        router.push(redirectPath)
        return
      }
    }
  }, [user, isLoading, requiredUserType, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  if (requiredUserType && user.type !== requiredUserType) {
    return null
  }

  return <>{children}</>
}
