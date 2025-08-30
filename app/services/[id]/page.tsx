import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { MapPin, Star, Phone, Wrench, Calendar, CheckCircle, Users } from "lucide-react"
import Link from "next/link"

// Mock data for individual service center
const mockServiceCenter = {
  id: "1",
  name: "ABC Auto Service",
  rating: 4.8,
  reviewCount: 127,
  distance: "0.8 miles",
  address: "123 Main St, Downtown, City 12345",
  phone: "(555) 123-4567",
  email: "info@abcauto.com",
  website: "www.abcauto.com",
  services: [
    { name: "Oil Change", price: "$35-45", duration: "30 min" },
    { name: "Brake Repair", price: "$150-300", duration: "2-3 hours" },
    { name: "Tire Service", price: "$80-200", duration: "1 hour" },
    { name: "Engine Diagnostics", price: "$100-150", duration: "1-2 hours" },
    { name: "Transmission Service", price: "$200-400", duration: "3-4 hours" },
    { name: "AC Repair", price: "$120-250", duration: "2 hours" },
  ],
  openHours: {
    Monday: "8:00 AM - 6:00 PM",
    Tuesday: "8:00 AM - 6:00 PM",
    Wednesday: "8:00 AM - 6:00 PM",
    Thursday: "8:00 AM - 6:00 PM",
    Friday: "8:00 AM - 6:00 PM",
    Saturday: "9:00 AM - 4:00 PM",
    Sunday: "Closed",
  },
  certifications: ["ASE Certified", "AAA Approved", "Better Business Bureau A+"],
  amenities: ["Free WiFi", "Waiting Area", "Coffee & Snacks", "Shuttle Service"],
  images: ["/placeholder-jvj26.png", "/auto-service-bay-with-car-lift.png", "/placeholder-ptfpq.png"],
}

const mockReviews = [
  {
    id: "1",
    author: "John D.",
    rating: 5,
    date: "2 days ago",
    service: "Oil Change",
    comment: "Excellent service! Quick oil change and very professional staff. Will definitely come back.",
  },
  {
    id: "2",
    author: "Sarah M.",
    rating: 4,
    date: "1 week ago",
    service: "Brake Repair",
    comment: "Good service, but had to wait a bit longer than expected. Quality work though.",
  },
  {
    id: "3",
    author: "Mike R.",
    rating: 5,
    date: "2 weeks ago",
    service: "Engine Diagnostics",
    comment: "Found the issue quickly and explained everything clearly. Fair pricing too.",
  },
]

export default function ServiceCenterPage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm">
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
        {/* Breadcrumb */}
        <div className="mb-6">
          <Link href="/services" className="text-accent hover:underline">
            ← Back to Service Centers
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Service Center Header */}
            <div className="space-y-6">
              <div className="aspect-video relative overflow-hidden rounded-lg">
                <img
                  src={mockServiceCenter.images[0] || "/placeholder.svg"}
                  alt={mockServiceCenter.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h1 className="text-3xl font-bold">{mockServiceCenter.name}</h1>
                    <div className="flex items-center gap-4 mt-2">
                      <div className="flex items-center gap-1">
                        <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium text-lg">{mockServiceCenter.rating}</span>
                        <span className="text-muted-foreground">({mockServiceCenter.reviewCount} reviews)</span>
                      </div>
                      <Badge variant="outline">{mockServiceCenter.distance}</Badge>
                    </div>
                  </div>
                  <Link href={`/book?center=${params.id}`}>
                    <Button size="lg" className="bg-accent hover:bg-accent/90">
                      <Calendar className="h-4 w-4 mr-2" />
                      Book Appointment
                    </Button>
                  </Link>
                </div>

                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>{mockServiceCenter.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{mockServiceCenter.phone}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Services Offered */}
            <Card>
              <CardHeader>
                <CardTitle>Services & Pricing</CardTitle>
                <CardDescription>Available services with estimated pricing and duration</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {mockServiceCenter.services.map((service, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-accent/10 rounded-lg">
                          <Wrench className="h-4 w-4 text-accent" />
                        </div>
                        <div>
                          <p className="font-medium">{service.name}</p>
                          <p className="text-sm text-muted-foreground">Duration: {service.duration}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{service.price}</p>
                        <Link
                          href={`/book?center=${params.id}&service=${service.name.toLowerCase().replace(/\s+/g, "-")}`}
                        >
                          <Button size="sm" variant="outline" className="mt-1 bg-transparent">
                            Book Now
                          </Button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Reviews */}
            <Card>
              <CardHeader>
                <CardTitle>Customer Reviews</CardTitle>
                <CardDescription>What customers are saying about this service center</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {mockReviews.map((review) => (
                  <div key={review.id} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                          <Users className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="font-medium">{review.author}</p>
                          <div className="flex items-center gap-2">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-3 w-3 ${
                                    i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-xs text-muted-foreground">{review.date}</span>
                          </div>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {review.service}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground pl-13">{review.comment}</p>
                    {review.id !== mockReviews[mockReviews.length - 1].id && <Separator className="mt-4" />}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Info */}
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{mockServiceCenter.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{mockServiceCenter.address}</span>
                  </div>
                </div>
                <Separator />
                <div className="space-y-2">
                  <h4 className="font-medium">Hours of Operation</h4>
                  {Object.entries(mockServiceCenter.openHours).map(([day, hours]) => (
                    <div key={day} className="flex justify-between text-sm">
                      <span>{day}</span>
                      <span className="text-muted-foreground">{hours}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Certifications */}
            <Card>
              <CardHeader>
                <CardTitle>Certifications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {mockServiceCenter.certifications.map((cert, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-accent" />
                      <span className="text-sm">{cert}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Amenities */}
            <Card>
              <CardHeader>
                <CardTitle>Amenities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {mockServiceCenter.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-accent" />
                      <span className="text-sm">{amenity}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Book */}
            <Card className="border-accent/50">
              <CardHeader>
                <CardTitle className="text-accent">Quick Booking</CardTitle>
                <CardDescription>Schedule your appointment now</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <p className="text-sm font-medium">Next Available</p>
                  <p className="text-lg font-bold text-accent">Today 2:30 PM</p>
                </div>
                <Link href={`/book?center=${params.id}`}>
                  <Button className="w-full bg-accent hover:bg-accent/90" size="lg">
                    <Calendar className="h-4 w-4 mr-2" />
                    Book Appointment
                  </Button>
                </Link>
                <Button variant="outline" className="w-full bg-transparent">
                  Call Now
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
