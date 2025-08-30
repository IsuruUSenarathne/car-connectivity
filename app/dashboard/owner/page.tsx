"use client"

import { ProtectedRoute } from "@/components/auth/protected-route"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Car,
  Calendar,
  MapPin,
  Bell,
  Settings,
  LogOut,
  Plus,
  AlertTriangle,
  Clock,
  CheckCircle,
  Star,
  CreditCard,
  Shield,
} from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function OwnerDashboard() {
  const router = useRouter()
  const [modals, setModals] = useState({
    addVehicle: false,
    viewHistory: false,
    scheduleService: false,
    confirmAction: false,
    viewReceipt: false,
  })
  const [selectedItem, setSelectedItem] = useState<any>(null)
  const [confirmAction, setConfirmAction] = useState<{ title: string; message: string; action: () => void } | null>(
    null,
  )

  const openModal = (modalName: string, item?: any) => {
    setSelectedItem(item)
    setModals((prev) => ({ ...prev, [modalName]: true }))
  }

  const closeModal = (modalName: string) => {
    setModals((prev) => ({ ...prev, [modalName]: false }))
    setSelectedItem(null)
  }

  const handleConfirmAction = (title: string, message: string, action: () => void) => {
    setConfirmAction({ title, message, action })
    setModals((prev) => ({ ...prev, confirmAction: true }))
  }

  const executeConfirmAction = () => {
    if (confirmAction) {
      confirmAction.action()
      setConfirmAction(null)
      closeModal("confirmAction")
    }
  }

  const handleAddVehicle = (formData: any) => {
    console.log("[v0] Adding vehicle:", formData)
    closeModal("addVehicle")
  }

  const handleScheduleService = (appointmentId: string) => {
    console.log("[v0] Scheduling service for:", appointmentId)
    openModal("scheduleService", { appointmentId })
  }

  const handleCancelAppointment = (appointmentId: string) => {
    handleConfirmAction(
      "Cancel Appointment",
      "Are you sure you want to cancel this appointment? This action cannot be undone.",
      () => {
        console.log("[v0] Cancelling appointment:", appointmentId)
      },
    )
  }

  const handleRescheduleAppointment = (appointmentId: string) => {
    openModal("scheduleService", { appointmentId, isReschedule: true })
  }

  return (
    <ProtectedRoute requiredUserType="owner">
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b bg-card/50 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold">Welcome back, John!</h1>
                <p className="text-sm text-muted-foreground">Manage your vehicles and service appointments</p>
              </div>
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" className="relative">
                  <Bell className="h-4 w-4" />
                  <span className="absolute -top-1 -right-1 h-2 w-2 bg-red-500 rounded-full"></span>
                </Button>
                <Button variant="ghost" size="sm">
                  <Settings className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3">
              <Tabs defaultValue="overview" className="space-y-6">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="vehicles">Vehicles</TabsTrigger>
                  <TabsTrigger value="bookings">Bookings</TabsTrigger>
                  <TabsTrigger value="subscription">Subscription</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6">
                  {/* Quick Stats */}
                  <div className="grid md:grid-cols-3 gap-4">
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">Active Vehicles</p>
                            <p className="text-2xl font-bold">2</p>
                          </div>
                          <Car className="h-8 w-8 text-muted-foreground" />
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">Upcoming Services</p>
                            <p className="text-2xl font-bold">1</p>
                          </div>
                          <Calendar className="h-8 w-8 text-muted-foreground" />
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">This Month Spent</p>
                            <p className="text-2xl font-bold">$240</p>
                          </div>
                          <CreditCard className="h-8 w-8 text-muted-foreground" />
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Quick Actions */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <Card
                      className="hover:shadow-lg transition-shadow cursor-pointer"
                      onClick={() => router.push("/book")}
                    >
                      <CardHeader className="pb-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-accent/10 rounded-lg">
                            <Calendar className="h-5 w-5 text-accent" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">Book Service</CardTitle>
                            <CardDescription>Schedule maintenance for your vehicles</CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                    </Card>

                    <Card
                      className="hover:shadow-lg transition-shadow cursor-pointer"
                      onClick={() => router.push("/services")}
                    >
                      <CardHeader className="pb-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-accent/10 rounded-lg">
                            <MapPin className="h-5 w-5 text-accent" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">Find Centers</CardTitle>
                            <CardDescription>Locate nearby service centers</CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                    </Card>
                  </div>

                  {/* Recent Activity */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Activity</CardTitle>
                      <CardDescription>Your latest service appointments and updates</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-green-100 rounded-lg">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div>
                            <p className="font-medium">Oil Change Completed</p>
                            <p className="text-sm text-muted-foreground">
                              ABC Auto Service • 2020 Honda Civic • 2 days ago
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge variant="secondary">Completed</Badge>
                          <p className="text-sm text-muted-foreground mt-1">$45.00</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <Clock className="h-4 w-4 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium">Brake Inspection Scheduled</p>
                            <p className="text-sm text-muted-foreground">
                              Quick Fix Garage • 2018 Toyota Prius • Tomorrow 2:00 PM
                            </p>
                          </div>
                        </div>
                        <Badge className="bg-accent">Upcoming</Badge>
                      </div>

                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-yellow-100 rounded-lg">
                            <AlertTriangle className="h-4 w-4 text-yellow-600" />
                          </div>
                          <div>
                            <p className="font-medium">Maintenance Reminder</p>
                            <p className="text-sm text-muted-foreground">
                              2020 Honda Civic • Oil change due in 500 miles
                            </p>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleScheduleService("maintenance-reminder")}
                        >
                          Schedule
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="vehicles" className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold">My Vehicles</h2>
                    <Button onClick={() => openModal("addVehicle")}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Vehicle
                    </Button>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="flex items-center gap-2">
                            <Car className="h-5 w-5" />
                            2020 Honda Civic
                          </CardTitle>
                          <Badge variant="outline">Primary</Badge>
                        </div>
                        <CardDescription>License: ABC-1234 • VIN: 1HGBH41JXMN109186</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Mileage</p>
                            <p className="font-medium">45,230 miles</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Last Service</p>
                            <p className="font-medium">2 days ago</p>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Next Oil Change</span>
                            <span>500 miles</span>
                          </div>
                          <Progress value={85} className="h-2" />
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1 bg-transparent"
                            onClick={() => openModal("viewHistory", { vehicle: "2020 Honda Civic" })}
                          >
                            View History
                          </Button>
                          <Button size="sm" className="flex-1" onClick={() => router.push("/book")}>
                            Book Service
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Car className="h-5 w-5" />
                          2018 Toyota Prius
                        </CardTitle>
                        <CardDescription>License: XYZ-5678 • VIN: JTDKN3DU8J1234567</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Mileage</p>
                            <p className="font-medium">78,450 miles</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Last Service</p>
                            <p className="font-medium">3 weeks ago</p>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Next Brake Check</span>
                            <span>Tomorrow</span>
                          </div>
                          <Progress value={95} className="h-2" />
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1 bg-transparent"
                            onClick={() => openModal("viewHistory", { vehicle: "2018 Toyota Prius" })}
                          >
                            View History
                          </Button>
                          <Button size="sm" className="flex-1" onClick={() => router.push("/book")}>
                            Book Service
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="bookings" className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold">Service History</h2>
                    <Button onClick={() => router.push("/book")}>Book New Service</Button>
                  </div>

                  <div className="space-y-4">
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              <Clock className="h-4 w-4 text-blue-600" />
                            </div>
                            <div>
                              <p className="font-medium">Brake Inspection</p>
                              <p className="text-sm text-muted-foreground">Quick Fix Garage • Tomorrow 2:00 PM</p>
                            </div>
                          </div>
                          <Badge className="bg-accent">Upcoming</Badge>
                        </div>
                        <div className="grid md:grid-cols-3 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Vehicle</p>
                            <p className="font-medium">2018 Toyota Prius</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Estimated Cost</p>
                            <p className="font-medium">$120.00</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Duration</p>
                            <p className="font-medium">1 hour</p>
                          </div>
                        </div>
                        <div className="flex gap-2 mt-4">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleRescheduleAppointment("brake-inspection")}
                          >
                            Reschedule
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleCancelAppointment("brake-inspection")}
                          >
                            Cancel
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-green-100 rounded-lg">
                              <CheckCircle className="h-4 w-4 text-green-600" />
                            </div>
                            <div>
                              <p className="font-medium">Oil Change</p>
                              <p className="text-sm text-muted-foreground">ABC Auto Service • 2 days ago</p>
                            </div>
                          </div>
                          <Badge variant="secondary">Completed</Badge>
                        </div>
                        <div className="grid md:grid-cols-3 gap-4 text-sm mb-4">
                          <div>
                            <p className="text-muted-foreground">Vehicle</p>
                            <p className="font-medium">2020 Honda Civic</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Total Cost</p>
                            <p className="font-medium">$45.00</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Rating</p>
                            <div className="flex items-center gap-1">
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => openModal("viewReceipt", { service: "Oil Change", amount: "$45.00" })}
                          >
                            View Receipt
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => router.push("/book")}>
                            Book Again
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="subscription" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Shield className="h-5 w-5" />
                        Premium Plan
                      </CardTitle>
                      <CardDescription>Your current subscription with insurance benefits</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Status</p>
                          <p className="text-sm text-muted-foreground">Active until March 15, 2025</p>
                        </div>
                        <Badge className="bg-accent">Active</Badge>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <h4 className="font-medium">Plan Benefits</h4>
                          <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Up to $500 emergency roadside assistance
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              20% discount on all services
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Priority booking
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Free annual inspection
                            </li>
                          </ul>
                        </div>

                        <div className="space-y-4">
                          <h4 className="font-medium">Usage This Month</h4>
                          <div className="space-y-3">
                            <div>
                              <div className="flex justify-between text-sm mb-1">
                                <span>Services Used</span>
                                <span>2 of 5</span>
                              </div>
                              <Progress value={40} className="h-2" />
                            </div>
                            <div>
                              <div className="flex justify-between text-sm mb-1">
                                <span>Savings</span>
                                <span>$48.00</span>
                              </div>
                              <p className="text-xs text-muted-foreground">20% discount applied</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button variant="outline">Change Plan</Button>
                        <Button variant="outline">View Benefits</Button>
                        <Button variant="outline">Billing History</Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Notifications */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="h-5 w-5" />
                    Notifications
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-yellow-600 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">Maintenance Due</p>
                        <p className="text-xs text-muted-foreground">Honda Civic oil change in 500 miles</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-start gap-2">
                      <Clock className="h-4 w-4 text-blue-600 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">Appointment Tomorrow</p>
                        <p className="text-xs text-muted-foreground">Brake inspection at 2:00 PM</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Total Services</span>
                    <span className="font-medium">12</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Money Saved</span>
                    <span className="font-medium text-green-600">$156</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Avg Rating Given</span>
                    <span className="font-medium">4.8★</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Modal Dialogs */}
        {/* Add Vehicle Modal */}
        <Dialog open={modals.addVehicle} onOpenChange={() => closeModal("addVehicle")}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add New Vehicle</DialogTitle>
              <DialogDescription>Add a new vehicle to your account for service tracking.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="make" className="text-right">
                  Make
                </Label>
                <Input id="make" placeholder="Honda" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="model" className="text-right">
                  Model
                </Label>
                <Input id="model" placeholder="Civic" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="year" className="text-right">
                  Year
                </Label>
                <Input id="year" placeholder="2020" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="license" className="text-right">
                  License
                </Label>
                <Input id="license" placeholder="ABC-1234" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="vin" className="text-right">
                  VIN
                </Label>
                <Input id="vin" placeholder="1HGBH41JXMN109186" className="col-span-3" />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" onClick={() => handleAddVehicle({})}>
                Add Vehicle
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* View History Modal */}
        <Dialog open={modals.viewHistory} onOpenChange={() => closeModal("viewHistory")}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Service History - {selectedItem?.vehicle}</DialogTitle>
              <DialogDescription>Complete service history for this vehicle.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="border rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">Oil Change</span>
                  <Badge variant="secondary">Completed</Badge>
                </div>
                <p className="text-sm text-muted-foreground">ABC Auto Service • 2 days ago • $45.00</p>
              </div>
              <div className="border rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">Brake Inspection</span>
                  <Badge variant="secondary">Completed</Badge>
                </div>
                <p className="text-sm text-muted-foreground">Quick Fix Garage • 1 month ago • $120.00</p>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => closeModal("viewHistory")}>
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Schedule Service Modal */}
        <Dialog open={modals.scheduleService} onOpenChange={() => closeModal("scheduleService")}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{selectedItem?.isReschedule ? "Reschedule" : "Schedule"} Service</DialogTitle>
              <DialogDescription>
                {selectedItem?.isReschedule ? "Choose a new date and time" : "Select your preferred date and time"} for
                the service.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="service" className="text-right">
                  Service
                </Label>
                <Select>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="oil-change">Oil Change</SelectItem>
                    <SelectItem value="brake-inspection">Brake Inspection</SelectItem>
                    <SelectItem value="tire-rotation">Tire Rotation</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="date" className="text-right">
                  Date
                </Label>
                <Input id="date" type="date" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="time" className="text-right">
                  Time
                </Label>
                <Select>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select time" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="09:00">9:00 AM</SelectItem>
                    <SelectItem value="11:00">11:00 AM</SelectItem>
                    <SelectItem value="14:00">2:00 PM</SelectItem>
                    <SelectItem value="16:00">4:00 PM</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="notes" className="text-right">
                  Notes
                </Label>
                <Textarea id="notes" placeholder="Any special instructions..." className="col-span-3" />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" onClick={() => closeModal("scheduleService")}>
                {selectedItem?.isReschedule ? "Reschedule" : "Schedule"} Service
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* View Receipt Modal */}
        <Dialog open={modals.viewReceipt} onOpenChange={() => closeModal("viewReceipt")}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Service Receipt</DialogTitle>
              <DialogDescription>Receipt details for {selectedItem?.service}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="border rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">Service:</span>
                  <span>{selectedItem?.service}</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">Date:</span>
                  <span>March 15, 2024</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">Service Center:</span>
                  <span>ABC Auto Service</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">Vehicle:</span>
                  <span>2020 Honda Civic</span>
                </div>
                <hr className="my-2" />
                <div className="flex justify-between items-center font-medium">
                  <span>Total:</span>
                  <span>{selectedItem?.amount}</span>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => closeModal("viewReceipt")}>
                Download PDF
              </Button>
              <Button onClick={() => closeModal("viewReceipt")}>Close</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Confirmation Modal */}
        <Dialog open={modals.confirmAction} onOpenChange={() => closeModal("confirmAction")}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{confirmAction?.title}</DialogTitle>
              <DialogDescription>{confirmAction?.message}</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => closeModal("confirmAction")}>
                Cancel
              </Button>
              <Button onClick={executeConfirmAction}>Confirm</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </ProtectedRoute>
  )
}
