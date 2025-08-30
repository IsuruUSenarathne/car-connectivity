import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Calendar, Car, MapPin } from "lucide-react"
import { format } from "date-fns"

interface Service {
  id: string
  name: string
  price: number
  duration: number
}

interface BookingSummaryProps {
  services: Service[]
  date: Date | undefined
  time: string
  vehicle: {
    year: string
    make: string
    model: string
  }
  serviceCenter: {
    name: string
    address: string
  }
}

export function BookingSummary({ services, date, time, vehicle, serviceCenter }: BookingSummaryProps) {
  const totalPrice = services.reduce((sum, service) => sum + service.price, 0)
  const totalDuration = services.reduce((sum, service) => sum + service.duration, 0)

  return (
    <Card className="sticky top-4">
      <CardHeader>
        <CardTitle className="text-lg">Booking Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Service Center */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-medium">
            <MapPin className="h-4 w-4" />
            Service Center
          </div>
          <div className="ml-6 text-sm">
            <p className="font-medium">{serviceCenter.name}</p>
            <p className="text-muted-foreground">{serviceCenter.address}</p>
          </div>
        </div>

        <Separator />

        {/* Services */}
        {services.length > 0 && (
          <div className="space-y-2">
            <p className="text-sm font-medium">Selected Services</p>
            <div className="space-y-2">
              {services.map((service) => (
                <div key={service.id} className="flex justify-between text-sm">
                  <span>{service.name}</span>
                  <span>${service.price}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Date & Time */}
        {date && time && (
          <>
            <Separator />
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Calendar className="h-4 w-4" />
                Appointment
              </div>
              <div className="ml-6 text-sm">
                <p>{format(date, "EEEE, MMMM d, yyyy")}</p>
                <p className="text-muted-foreground">{time}</p>
              </div>
            </div>
          </>
        )}

        {/* Vehicle */}
        {vehicle.year && vehicle.make && vehicle.model && (
          <>
            <Separator />
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Car className="h-4 w-4" />
                Vehicle
              </div>
              <div className="ml-6 text-sm">
                <p>
                  {vehicle.year} {vehicle.make} {vehicle.model}
                </p>
              </div>
            </div>
          </>
        )}

        {/* Totals */}
        {services.length > 0 && (
          <>
            <Separator />
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Estimated Duration</span>
                <span>
                  {Math.ceil(totalDuration / 60)}h {totalDuration % 60}m
                </span>
              </div>
              <div className="flex justify-between font-medium">
                <span>Total Cost</span>
                <span>${totalPrice}</span>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
