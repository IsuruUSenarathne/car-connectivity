import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, Calendar, MapPin, Car, Download, Mail, Phone } from "lucide-react"
import Link from "next/link"

export default function PaymentSuccessPage() {
  // Mock booking data - would come from payment confirmation
  const bookingData = {
    confirmationNumber: "ABC-2024-001234",
    serviceName: "Oil Change & Filter Replacement",
    serviceCenter: "ABC Auto Service",
    vehicle: "2020 Honda Civic",
    date: "Tomorrow, March 16",
    time: "2:00 PM - 3:00 PM",
    address: "123 Main St, City, State 12345",
    phone: "(555) 123-4567",
    total: 48.6,
    paymentMethod: "•••• 1234",
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Success Header */}
          <Card className="border-green-200 bg-green-50">
            <CardContent className="p-8 text-center">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-green-100 rounded-full">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
              </div>
              <h1 className="text-2xl font-bold text-green-800 mb-2">Payment Successful!</h1>
              <p className="text-green-700">Your service has been booked and payment confirmed</p>
              <div className="mt-4">
                <Badge className="bg-green-600 text-white">Confirmation #{bookingData.confirmationNumber}</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Booking Details */}
          <Card>
            <CardHeader>
              <CardTitle>Booking Confirmation</CardTitle>
              <CardDescription>Your service appointment details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div>
                  <p className="font-medium text-lg">{bookingData.serviceName}</p>
                  <p className="text-muted-foreground">{bookingData.serviceCenter}</p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <Car className="h-4 w-4 text-muted-foreground" />
                    <span>{bookingData.vehicle}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>
                      {bookingData.date} at {bookingData.time}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground mt-1" />
                  <div>
                    <p>{bookingData.address}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Phone className="h-3 w-3 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{bookingData.phone}</span>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Total Paid</span>
                  <span className="font-medium">${bookingData.total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Payment Method</span>
                  <span>Card ending in {bookingData.paymentMethod}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <Card>
            <CardHeader>
              <CardTitle>What's Next?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="p-1 bg-blue-100 rounded-full mt-1">
                    <Mail className="h-3 w-3 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium">Confirmation Email Sent</p>
                    <p className="text-sm text-muted-foreground">Check your email for booking details and receipt</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-1 bg-yellow-100 rounded-full mt-1">
                    <Phone className="h-3 w-3 text-yellow-600" />
                  </div>
                  <div>
                    <p className="font-medium">Service Center Will Contact You</p>
                    <p className="text-sm text-muted-foreground">
                      You'll receive a call 24 hours before your appointment
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-1 bg-green-100 rounded-full mt-1">
                    <Calendar className="h-3 w-3 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium">Arrive 15 Minutes Early</p>
                    <p className="text-sm text-muted-foreground">Please bring your vehicle registration and keys</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="flex-1">
              <Download className="h-4 w-4 mr-2" />
              Download Receipt
            </Button>
            <Button variant="outline" className="flex-1 bg-transparent" asChild>
              <Link href="/dashboard/owner">View in Dashboard</Link>
            </Button>
          </div>

          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-2">Need to make changes to your appointment?</p>
            <Button variant="link" asChild>
              <Link href="/contact">Contact Support</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
