"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Star, Clock, Phone } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

interface ServiceCenter {
  id: string
  name: string
  rating: number
  reviewCount: number
  distance: string
  address: string
  phone: string
  services: string[]
  openHours: string
  nextAvailable: string
  priceRange: string
  image: string
}

interface ServiceCenterCardProps {
  center: ServiceCenter
}

export function ServiceCenterCard({ center }: ServiceCenterCardProps) {
  const router = useRouter()

  const handleBookNow = () => {
    router.push(`/book?center=${center.id}`)
  }

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <div className="aspect-video relative overflow-hidden rounded-t-lg">
        <img src={center.image || "/placeholder.svg"} alt={center.name} className="w-full h-full object-cover" />
        <div className="absolute top-4 right-4">
          <Badge className="bg-accent">{center.priceRange}</Badge>
        </div>
      </div>

      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-xl">{center.name}</CardTitle>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="font-medium">{center.rating}</span>
              </div>
              <span className="text-muted-foreground">({center.reviewCount} reviews)</span>
            </div>
          </div>
          <Badge variant="outline">{center.distance}</Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex items-center gap-2 text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span className="text-sm">{center.address}</span>
        </div>

        <div className="flex items-center gap-2 text-muted-foreground">
          <Phone className="h-4 w-4" />
          <span className="text-sm">{center.phone}</span>
        </div>

        <div className="flex items-center gap-2 text-muted-foreground">
          <Clock className="h-4 w-4" />
          <span className="text-sm">{center.openHours}</span>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-medium">Services Offered:</p>
          <div className="flex flex-wrap gap-2">
            {center.services.slice(0, 3).map((service) => (
              <Badge key={service} variant="secondary" className="text-xs">
                {service}
              </Badge>
            ))}
            {center.services.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{center.services.length - 3} more
              </Badge>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t">
          <div>
            <p className="text-sm font-medium text-accent">Next Available</p>
            <p className="text-sm text-muted-foreground">{center.nextAvailable}</p>
          </div>
          <div className="flex gap-2">
            <Link href={`/services/${center.id}`}>
              <Button variant="outline" size="sm">
                View Details
              </Button>
            </Link>
            <Button size="sm" className="bg-accent hover:bg-accent/90" onClick={handleBookNow}>
              Book Now
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
