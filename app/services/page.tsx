"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { MapPin, Star, Clock, Phone, Wrench, Filter, Search } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

// Mock data for service centers
const mockServiceCenters = [
  {
    id: "1",
    name: "ABC Auto Service",
    rating: 4.8,
    reviewCount: 127,
    distance: "0.8 miles",
    address: "123 Main St, Downtown",
    phone: "(555) 123-4567",
    services: ["Oil Change", "Brake Repair", "Tire Service", "Engine Diagnostics"],
    openHours: "Mon-Fri 8AM-6PM",
    nextAvailable: "Today 2:30 PM",
    priceRange: "$$",
    image: "/modern-auto-service-center.png",
  },
  {
    id: "2",
    name: "Quick Fix Garage",
    rating: 4.6,
    reviewCount: 89,
    distance: "1.2 miles",
    address: "456 Oak Ave, Midtown",
    phone: "(555) 987-6543",
    services: ["Oil Change", "Inspection", "Battery Service", "AC Repair"],
    openHours: "Mon-Sat 7AM-7PM",
    nextAvailable: "Tomorrow 10:00 AM",
    priceRange: "$",
    image: "/quick-auto-repair-garage.png",
  },
  {
    id: "3",
    name: "Premium Auto Care",
    rating: 4.9,
    reviewCount: 203,
    distance: "2.1 miles",
    address: "789 Elm St, Uptown",
    phone: "(555) 456-7890",
    services: ["Full Service", "Luxury Vehicle Care", "Detailing", "Performance Tuning"],
    openHours: "Mon-Fri 9AM-5PM",
    nextAvailable: "Next Week",
    priceRange: "$$$",
    image: "/luxury-auto-service.png",
  },
  {
    id: "4",
    name: "City Motors Service",
    rating: 4.5,
    reviewCount: 156,
    distance: "3.0 miles",
    address: "321 Pine St, Eastside",
    phone: "(555) 234-5678",
    services: ["General Repair", "Transmission", "Electrical", "Towing"],
    openHours: "Mon-Sun 6AM-8PM",
    nextAvailable: "Today 4:00 PM",
    priceRange: "$$",
    image: "/placeholder-47nnw.png",
  },
]

export default function ServicesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedServices, setSelectedServices] = useState<string[]>([])
  const [sortBy, setSortBy] = useState("distance")
  const [showFilters, setShowFilters] = useState(false)
  const router = useRouter()

  const serviceTypes = [
    "Oil Change",
    "Brake Repair",
    "Tire Service",
    "Engine Diagnostics",
    "Inspection",
    "Battery Service",
    "AC Repair",
    "Transmission",
    "Electrical",
    "Detailing",
  ]

  const filteredCenters = mockServiceCenters.filter((center) => {
    const matchesSearch =
      center.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      center.address.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesServices =
      selectedServices.length === 0 || selectedServices.some((service) => center.services.includes(service))

    return matchesSearch && matchesServices
  })

  const handleViewDetails = (centerId: string) => {
    router.push(`/services/${centerId}`)
  }

  const handleBookNow = (centerId: string) => {
    router.push(`/book?center=${centerId}`)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <Wrench className="h-8 w-8 text-accent" />
              <span className="text-2xl font-bold text-foreground">AutoConnect</span>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/services" className="text-foreground font-medium">
                Services
              </Link>
              <Link href="/subscription" className="text-muted-foreground hover:text-foreground transition-colors">
                Plans
              </Link>
              <Link href="/auth/login">
                <Button variant="outline" size="sm">
                  Sign In
                </Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Find Service Centers</h1>
          <p className="text-muted-foreground">Discover certified automotive service centers near you</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="distance">Distance</SelectItem>
                  <SelectItem value="rating">Rating</SelectItem>
                  <SelectItem value="price">Price</SelectItem>
                  <SelectItem value="availability">Availability</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2"
              >
                <Filter className="h-4 w-4" />
                Filters
              </Button>
            </div>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <Card className="p-6">
              <div className="space-y-4">
                <h3 className="font-semibold">Filter by Services</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  {serviceTypes.map((service) => (
                    <div key={service} className="flex items-center space-x-2">
                      <Checkbox
                        id={service}
                        checked={selectedServices.includes(service)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedServices([...selectedServices, service])
                          } else {
                            setSelectedServices(selectedServices.filter((s) => s !== service))
                          }
                        }}
                      />
                      <Label htmlFor={service} className="text-sm">
                        {service}
                      </Label>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => setSelectedServices([])}>
                    Clear All
                  </Button>
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* Results */}
        <div className="grid lg:grid-cols-2 gap-6">
          {filteredCenters.map((center) => (
            <Card key={center.id} className="hover:shadow-lg transition-shadow">
              <div className="aspect-video relative overflow-hidden rounded-t-lg">
                <img
                  src={center.image || "/placeholder.svg"}
                  alt={center.name}
                  className="w-full h-full object-cover"
                />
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
                    <Button variant="outline" size="sm" onClick={() => handleViewDetails(center.id)}>
                      View Details
                    </Button>
                    <Button size="sm" className="bg-accent hover:bg-accent/90" onClick={() => handleBookNow(center.id)}>
                      Book Now
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredCenters.length === 0 && (
          <div className="text-center py-12">
            <div className="mx-auto w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-4">
              <MapPin className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No service centers found</h3>
            <p className="text-muted-foreground mb-4">Try adjusting your search criteria or filters</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("")
                setSelectedServices([])
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* Results Summary */}
        {filteredCenters.length > 0 && (
          <div className="mt-8 text-center text-muted-foreground">
            Showing {filteredCenters.length} of {mockServiceCenters.length} service centers
          </div>
        )}
      </div>
    </div>
  )
}
