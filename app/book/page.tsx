"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { CalendarIcon, Car, User, CheckCircle, ArrowLeft, ArrowRight, Wrench, MapPin, Star } from "lucide-react"
import { format } from "date-fns"
import Link from "next/link"

// Mock data
const mockServiceCenter = {
  id: "1",
  name: "ABC Auto Service",
  rating: 4.8,
  reviewCount: 127,
  address: "123 Main St, Downtown",
  phone: "(555) 123-4567",
}

const availableServices = [
  {
    id: "oil-change",
    name: "Oil Change",
    price: 45,
    duration: 30,
    description: "Full synthetic oil change with filter",
  },
  {
    id: "brake-repair",
    name: "Brake Repair",
    price: 250,
    duration: 120,
    description: "Brake pad replacement and inspection",
  },
  { id: "tire-service", name: "Tire Service", price: 120, duration: 60, description: "Tire rotation and balancing" },
  {
    id: "engine-diagnostics",
    name: "Engine Diagnostics",
    price: 125,
    duration: 90,
    description: "Computer diagnostic scan",
  },
  { id: "ac-repair", name: "AC Repair", price: 180, duration: 90, description: "AC system inspection and repair" },
  {
    id: "transmission",
    name: "Transmission Service",
    price: 350,
    duration: 180,
    description: "Transmission fluid change and inspection",
  },
]

const timeSlots = [
  "8:00 AM",
  "8:30 AM",
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
  "5:00 PM",
  "5:30 PM",
]

interface BookingData {
  services: string[]
  date: Date | undefined
  time: string
  vehicle: {
    year: string
    make: string
    model: string
    license: string
    mileage: string
  }
  customer: {
    firstName: string
    lastName: string
    email: string
    phone: string
    notes: string
  }
}

export default function BookingPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [bookingData, setBookingData] = useState<BookingData>({
    services: [],
    date: undefined,
    time: "",
    vehicle: {
      year: "",
      make: "",
      model: "",
      license: "",
      mileage: "",
    },
    customer: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      notes: "",
    },
  })

  const totalSteps = 4
  const progress = (currentStep / totalSteps) * 100

  const selectedServicesData = availableServices.filter((service) => bookingData.services.includes(service.id))

  const totalPrice = selectedServicesData.reduce((sum, service) => sum + service.price, 0)
  const totalDuration = selectedServicesData.reduce((sum, service) => sum + service.duration, 0)

  const handleServiceToggle = (serviceId: string) => {
    setBookingData((prev) => ({
      ...prev,
      services: prev.services.includes(serviceId)
        ? prev.services.filter((id) => id !== serviceId)
        : [...prev.services, serviceId],
    }))
  }

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = () => {
    // Handle booking submission
    console.log("Booking submitted:", bookingData)
    setCurrentStep(5) // Confirmation step
  }

  const canProceedFromStep1 = bookingData.services.length > 0
  const canProceedFromStep2 = bookingData.date && bookingData.time
  const canProceedFromStep3 = bookingData.vehicle.year && bookingData.vehicle.make && bookingData.vehicle.model
  const canProceedFromStep4 =
    bookingData.customer.firstName &&
    bookingData.customer.lastName &&
    bookingData.customer.email &&
    bookingData.customer.phone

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
            <Link href="/services" className="text-accent hover:underline">
              ← Back to Services
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {currentStep <= 4 && (
          <>
            {/* Progress Header */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h1 className="text-3xl font-bold">Book Appointment</h1>
                <div className="text-sm text-muted-foreground">
                  Step {currentStep} of {totalSteps}
                </div>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            {/* Service Center Info */}
            <Card className="mb-8">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-accent/10 rounded-lg">
                      <Wrench className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{mockServiceCenter.name}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        <span>{mockServiceCenter.address}</span>
                        <div className="flex items-center gap-1 ml-2">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span>{mockServiceCenter.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <Badge variant="outline">{mockServiceCenter.phone}</Badge>
                </div>
              </CardContent>
            </Card>
          </>
        )}

        {/* Step 1: Service Selection */}
        {currentStep === 1 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wrench className="h-5 w-5" />
                Select Services
              </CardTitle>
              <CardDescription>Choose the services you need for your vehicle</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4">
                {availableServices.map((service) => (
                  <div
                    key={service.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      bookingData.services.includes(service.id)
                        ? "border-accent bg-accent/5"
                        : "border-border hover:border-accent/50"
                    }`}
                    onClick={() => handleServiceToggle(service.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Checkbox
                          checked={bookingData.services.includes(service.id)}
                          onChange={() => handleServiceToggle(service.id)}
                        />
                        <div>
                          <h4 className="font-medium">{service.name}</h4>
                          <p className="text-sm text-muted-foreground">{service.description}</p>
                          <p className="text-xs text-muted-foreground mt-1">Duration: {service.duration} minutes</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">${service.price}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {bookingData.services.length > 0 && (
                <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                  <h4 className="font-medium mb-2">Selected Services Summary</h4>
                  <div className="space-y-1 text-sm">
                    {selectedServicesData.map((service) => (
                      <div key={service.id} className="flex justify-between">
                        <span>{service.name}</span>
                        <span>${service.price}</span>
                      </div>
                    ))}
                    <Separator className="my-2" />
                    <div className="flex justify-between font-medium">
                      <span>Total</span>
                      <span>${totalPrice}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Estimated Duration</span>
                      <span>
                        {Math.ceil(totalDuration / 60)} hours {totalDuration % 60} minutes
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-end pt-4">
                <Button onClick={handleNext} disabled={!canProceedFromStep1} className="bg-accent hover:bg-accent/90">
                  Next: Select Date & Time
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Date & Time Selection */}
        {currentStep === 2 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarIcon className="h-5 w-5" />
                Select Date & Time
              </CardTitle>
              <CardDescription>Choose your preferred appointment date and time</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label className="text-base font-medium">Select Date</Label>
                  <div className="mt-2">
                    <Calendar
                      mode="single"
                      selected={bookingData.date}
                      onSelect={(date) => setBookingData((prev) => ({ ...prev, date }))}
                      disabled={(date) => date < new Date() || date.getDay() === 0} // Disable past dates and Sundays
                      className="rounded-md border"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-base font-medium">Select Time</Label>
                  <div className="mt-2 grid grid-cols-2 gap-2 max-h-80 overflow-y-auto">
                    {timeSlots.map((time) => (
                      <Button
                        key={time}
                        variant={bookingData.time === time ? "default" : "outline"}
                        size="sm"
                        onClick={() => setBookingData((prev) => ({ ...prev, time }))}
                        className={bookingData.time === time ? "bg-accent hover:bg-accent/90" : "bg-transparent"}
                      >
                        {time}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>

              {bookingData.date && bookingData.time && (
                <div className="p-4 bg-muted/50 rounded-lg">
                  <h4 className="font-medium mb-2">Appointment Summary</h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span>Date</span>
                      <span>{format(bookingData.date, "EEEE, MMMM d, yyyy")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Time</span>
                      <span>{bookingData.time}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Estimated Duration</span>
                      <span>
                        {Math.ceil(totalDuration / 60)} hours {totalDuration % 60} minutes
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-between pt-4">
                <Button variant="outline" onClick={handlePrevious}>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Previous
                </Button>
                <Button onClick={handleNext} disabled={!canProceedFromStep2} className="bg-accent hover:bg-accent/90">
                  Next: Vehicle Info
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Vehicle Information */}
        {currentStep === 3 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Car className="h-5 w-5" />
                Vehicle Information
              </CardTitle>
              <CardDescription>Tell us about your vehicle</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="year">Year *</Label>
                  <Select
                    value={bookingData.vehicle.year}
                    onValueChange={(value) =>
                      setBookingData((prev) => ({
                        ...prev,
                        vehicle: { ...prev.vehicle, year: value },
                      }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select year" />
                    </SelectTrigger>
                    <SelectContent>
                      {Array.from({ length: 30 }, (_, i) => new Date().getFullYear() - i).map((year) => (
                        <SelectItem key={year} value={year.toString()}>
                          {year}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="make">Make *</Label>
                  <Select
                    value={bookingData.vehicle.make}
                    onValueChange={(value) =>
                      setBookingData((prev) => ({
                        ...prev,
                        vehicle: { ...prev.vehicle, make: value },
                      }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select make" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        "Toyota",
                        "Honda",
                        "Ford",
                        "Chevrolet",
                        "Nissan",
                        "BMW",
                        "Mercedes-Benz",
                        "Audi",
                        "Volkswagen",
                        "Hyundai",
                      ].map((make) => (
                        <SelectItem key={make} value={make}>
                          {make}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="model">Model *</Label>
                  <Input
                    id="model"
                    placeholder="e.g., Camry, Civic, F-150"
                    value={bookingData.vehicle.model}
                    onChange={(e) =>
                      setBookingData((prev) => ({
                        ...prev,
                        vehicle: { ...prev.vehicle, model: e.target.value },
                      }))
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="license">License Plate</Label>
                  <Input
                    id="license"
                    placeholder="ABC-1234"
                    value={bookingData.vehicle.license}
                    onChange={(e) =>
                      setBookingData((prev) => ({
                        ...prev,
                        vehicle: { ...prev.vehicle, license: e.target.value },
                      }))
                    }
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="mileage">Current Mileage</Label>
                  <Input
                    id="mileage"
                    placeholder="e.g., 45,230"
                    value={bookingData.vehicle.mileage}
                    onChange={(e) =>
                      setBookingData((prev) => ({
                        ...prev,
                        vehicle: { ...prev.vehicle, mileage: e.target.value },
                      }))
                    }
                  />
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <Button variant="outline" onClick={handlePrevious}>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Previous
                </Button>
                <Button onClick={handleNext} disabled={!canProceedFromStep3} className="bg-accent hover:bg-accent/90">
                  Next: Contact Info
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Customer Information */}
        {currentStep === 4 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Contact Information
              </CardTitle>
              <CardDescription>We'll use this information to confirm your appointment</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    placeholder="John"
                    value={bookingData.customer.firstName}
                    onChange={(e) =>
                      setBookingData((prev) => ({
                        ...prev,
                        customer: { ...prev.customer, firstName: e.target.value },
                      }))
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    placeholder="Doe"
                    value={bookingData.customer.lastName}
                    onChange={(e) =>
                      setBookingData((prev) => ({
                        ...prev,
                        customer: { ...prev.customer, lastName: e.target.value },
                      }))
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    value={bookingData.customer.email}
                    onChange={(e) =>
                      setBookingData((prev) => ({
                        ...prev,
                        customer: { ...prev.customer, email: e.target.value },
                      }))
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="(555) 123-4567"
                    value={bookingData.customer.phone}
                    onChange={(e) =>
                      setBookingData((prev) => ({
                        ...prev,
                        customer: { ...prev.customer, phone: e.target.value },
                      }))
                    }
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="notes">Additional Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    placeholder="Any specific concerns or requests..."
                    value={bookingData.customer.notes}
                    onChange={(e) =>
                      setBookingData((prev) => ({
                        ...prev,
                        customer: { ...prev.customer, notes: e.target.value },
                      }))
                    }
                  />
                </div>
              </div>

              {/* Booking Summary */}
              <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                <h4 className="font-medium mb-4">Booking Summary</h4>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="font-medium">Services:</p>
                    {selectedServicesData.map((service) => (
                      <div key={service.id} className="flex justify-between ml-2">
                        <span>{service.name}</span>
                        <span>${service.price}</span>
                      </div>
                    ))}
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span>Date & Time:</span>
                    <span>
                      {bookingData.date && format(bookingData.date, "MMM d, yyyy")} at {bookingData.time}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Vehicle:</span>
                    <span>
                      {bookingData.vehicle.year} {bookingData.vehicle.make} {bookingData.vehicle.model}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-medium">
                    <span>Total Cost:</span>
                    <span>${totalPrice}</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <Button variant="outline" onClick={handlePrevious}>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Previous
                </Button>
                <Button onClick={handleSubmit} disabled={!canProceedFromStep4} className="bg-accent hover:bg-accent/90">
                  Confirm Booking
                  <CheckCircle className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 5: Confirmation */}
        {currentStep === 5 && (
          <Card>
            <CardContent className="text-center py-12">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Booking Confirmed!</h2>
              <p className="text-muted-foreground mb-6">
                Your appointment has been successfully scheduled. You'll receive a confirmation email shortly.
              </p>

              <div className="max-w-md mx-auto bg-muted/50 rounded-lg p-6 mb-6">
                <h3 className="font-semibold mb-4">Appointment Details</h3>
                <div className="space-y-2 text-sm text-left">
                  <div className="flex justify-between">
                    <span>Booking ID:</span>
                    <span className="font-mono">#BK{Date.now().toString().slice(-6)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Service Center:</span>
                    <span>{mockServiceCenter.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Date & Time:</span>
                    <span>
                      {bookingData.date && format(bookingData.date, "MMM d, yyyy")} at {bookingData.time}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Cost:</span>
                    <span className="font-semibold">${totalPrice}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/dashboard/owner">
                  <Button className="bg-accent hover:bg-accent/90">View My Appointments</Button>
                </Link>
                <Link href="/services">
                  <Button variant="outline" className="bg-transparent">
                    Book Another Service
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
