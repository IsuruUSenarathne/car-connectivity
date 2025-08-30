"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

// This component redirects to the main booking page with center context
export default function CenterBookingPage({ params }: { params: { centerId: string } }) {
  const router = useRouter()

  useEffect(() => {
    // Redirect to main booking page with center ID as query param
    router.push(`/book?center=${params.centerId}`)
  }, [params.centerId, router])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
    </div>
  )
}
