"use client"

import { ProtectedRoute } from "@/components/auth/protected-route"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Building2,
  Calendar,
  Users,
  TrendingUp,
  Settings,
  LogOut,
  Bell,
  DollarSign,
  Star,
  Clock,
  AlertCircle,
  Phone,
  Mail,
  MapPin,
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

export default function CenterDashboard() {
  const router = useRouter()
  const [notifications, setNotifications] = useState(2)

  const [modals, setModals] = useState({
    addAppointment: false,
    addCustomer: false,
    editProfile: false,
    replyReview: false,
    confirmAction: false,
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

  const handleEditProfile = () => {
    openModal("editProfile")
  }

  const handleMarkComplete = (appointmentId: string) => {
    handleConfirmAction("Mark Complete", "Are you sure you want to mark this appointment as complete?", () => {
      console.log("[v0] Marking appointment complete:", appointmentId)
    })
  }

  const handleStartService = (appointmentId: string) => {
    handleConfirmAction("Start Service", "Are you ready to start this service appointment?", () => {
      console.log("[v0] Starting service for:", appointmentId)
    })
  }

  const handleReplyToReview = (reviewId: string) => {
    openModal("replyReview", { reviewId })
  }

  const handleThankCustomer = (reviewId: string) => {
    console.log("[v0] Thanking customer for review:", reviewId)
  }

  const handleContactCustomer = (phoneNumber: string) => {
    console.log("[v0] Contacting customer:", phoneNumber)
  }

  const handleReschedule = (appointmentId: string) => {
    console.log("[v0] Rescheduling appointment:", appointmentId)
  }

  return (
    <ProtectedRoute requiredUserType="center">
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b bg-card/50 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold">ABC Auto Service</h1>
                <p className="text-sm text-muted-foreground">Manage your service center operations</p>
              </div>
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" className="relative">
                  <Bell className="h-4 w-4" />
                  <span className="absolute -top-1 -right-1 h-2 w-2 bg-red-500 rounded-full">{notifications}</span>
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
            {/* Stats Cards */}
            <div className="lg:col-span-4 grid md:grid-cols-4 gap-4 mb-8">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Today's Appointments</p>
                      <p className="text-2xl font-bold">12</p>
                      <p className="text-xs text-green-600">+2 from yesterday</p>
                    </div>
                    <Calendar className="h-8 w-8 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">This Week</p>
                      <p className="text-2xl font-bold">48</p>
                      <p className="text-xs text-green-600">+12% from last week</p>
                    </div>
                    <Users className="h-8 w-8 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Revenue</p>
                      <p className="text-2xl font-bold">$3,240</p>
                      <p className="text-xs text-green-600">This week</p>
                    </div>
                    <DollarSign className="h-8 w-8 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Rating</p>
                      <p className="text-2xl font-bold">4.8★</p>
                      <p className="text-xs text-muted-foreground">127 reviews</p>
                    </div>
                    <Star className="h-8 w-8 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              <Tabs defaultValue="schedule" className="space-y-6">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="schedule">Schedule</TabsTrigger>
                  <TabsTrigger value="customers">Customers</TabsTrigger>
                  <TabsTrigger value="analytics">Analytics</TabsTrigger>
                  <TabsTrigger value="reviews">Reviews</TabsTrigger>
                </TabsList>

                <TabsContent value="schedule" className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold">Today's Schedule</h2>
                    <Button onClick={() => openModal("addAppointment")}>Add Appointment</Button>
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
                              <p className="font-medium">John Doe - Oil Change</p>
                              <p className="text-sm text-muted-foreground">9:00 AM - 10:00 AM</p>
                            </div>
                          </div>
                          <Badge className="bg-accent">In Progress</Badge>
                        </div>
                        <div className="grid md:grid-cols-3 gap-4 text-sm mb-4">
                          <div>
                            <p className="text-muted-foreground">Vehicle</p>
                            <p className="font-medium">2020 Honda Civic</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Service Cost</p>
                            <p className="font-medium">RS.4500.00</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Contact</p>
                            <p className="font-medium">(555) 123-4567</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" onClick={() => handleMarkComplete("apt-001")}>
                            Mark Complete
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handleContactCustomer("(555) 123-4567")}>
                            Contact Customer
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handleReschedule("apt-001")}>
                            Reschedule
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-orange-100 rounded-lg">
                              <Calendar className="h-4 w-4 text-orange-600" />
                            </div>
                            <div>
                              <p className="font-medium">Sarah Smith - Brake Inspection</p>
                              <p className="text-sm text-muted-foreground">11:30 AM - 12:30 PM</p>
                            </div>
                          </div>
                          <Badge variant="secondary">Scheduled</Badge>
                        </div>
                        <div className="grid md:grid-cols-3 gap-4 text-sm mb-4">
                          <div>
                            <p className="text-muted-foreground">Vehicle</p>
                            <p className="font-medium">2019 Toyota Camry</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Service Cost</p>
                            <p className="font-medium">RS.12000.00</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Contact</p>
                            <p className="font-medium">(555) 987-6543</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => handleStartService("apt-002")}>
                            Start Service
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handleContactCustomer("(555) 987-6543")}>
                            Contact Customer
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handleReschedule("apt-002")}>
                            Reschedule
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-green-100 rounded-lg">
                              <Calendar className="h-4 w-4 text-green-600" />
                            </div>
                            <div>
                              <p className="font-medium">Mike Johnson - Tire Rotation</p>
                              <p className="text-sm text-muted-foreground">2:00 PM - 3:00 PM</p>
                            </div>
                          </div>
                          <Badge variant="secondary">Scheduled</Badge>
                        </div>
                        <div className="grid md:grid-cols-3 gap-4 text-sm mb-4">
                          <div>
                            <p className="text-muted-foreground">Vehicle</p>
                            <p className="font-medium">2021 Ford F-150</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Service Cost</p>
                            <p className="font-medium">RS.8000.00</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Contact</p>
                            <p className="font-medium">(555) 456-7890</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => handleStartService("apt-003")}>
                            Start Service
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handleContactCustomer("(555) 456-7890")}>
                            Contact Customer
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handleReschedule("apt-003")}>
                            Reschedule
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="customers" className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold">Customer Management</h2>
                    <Button onClick={() => openModal("addCustomer")}>Add Customer</Button>
                  </div>

                  <div className="space-y-4">
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              <Users className="h-4 w-4 text-blue-600" />
                            </div>
                            <div>
                              <p className="font-medium">John Doe</p>
                              <p className="text-sm text-muted-foreground">Customer since Jan 2024</p>
                            </div>
                          </div>
                          <Badge className="bg-green-100 text-green-800">VIP</Badge>
                        </div>
                        <div className="grid md:grid-cols-3 gap-4 text-sm mb-4">
                          <div>
                            <p className="text-muted-foreground">Total Services</p>
                            <p className="font-medium">8 services</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Total Spent</p>
                            <p className="font-medium">RS.64000.00</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Last Visit</p>
                            <p className="font-medium">Today</p>
                          </div>
                        </div>
                        <div className="space-y-2 mb-4">
                          <p className="text-sm font-medium">Vehicles:</p>
                          <div className="flex gap-2">
                            <Badge variant="outline">2020 Honda Civic</Badge>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Phone className="h-3 w-3 mr-1" />
                            Call
                          </Button>
                          <Button size="sm" variant="outline">
                            <Mail className="h-3 w-3 mr-1" />
                            Email
                          </Button>
                          <Button size="sm" variant="outline">
                            View History
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-purple-100 rounded-lg">
                              <Users className="h-4 w-4 text-purple-600" />
                            </div>
                            <div>
                              <p className="font-medium">Sarah Smith</p>
                              <p className="text-sm text-muted-foreground">Customer since Mar 2024</p>
                            </div>
                          </div>
                          <Badge variant="secondary">Regular</Badge>
                        </div>
                        <div className="grid md:grid-cols-3 gap-4 text-sm mb-4">
                          <div>
                            <p className="text-muted-foreground">Total Services</p>
                            <p className="font-medium">3 services</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Total Spent</p>
                            <p className="font-medium">RS.28500.00</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Last Visit</p>
                            <p className="font-medium">2 weeks ago</p>
                          </div>
                        </div>
                        <div className="space-y-2 mb-4">
                          <p className="text-sm font-medium">Vehicles:</p>
                          <div className="flex gap-2">
                            <Badge variant="outline">2019 Toyota Camry</Badge>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Phone className="h-3 w-3 mr-1" />
                            Call
                          </Button>
                          <Button size="sm" variant="outline">
                            <Mail className="h-3 w-3 mr-1" />
                            Email
                          </Button>
                          <Button size="sm" variant="outline">
                            View History
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="analytics" className="space-y-6">
                  <h2 className="text-xl font-semibold">Business Analytics</h2>

                  <div className="grid md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Revenue Trends</CardTitle>
                        <CardDescription>Monthly revenue over the past 6 months</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-sm">March 2024</span>
                            <span className="font-medium">RS.12,450</span>
                          </div>
                          <Progress value={85} className="h-2" />
                          <div className="flex justify-between items-center">
                            <span className="text-sm">February 2024</span>
                            <span className="font-medium">RS.11,200</span>
                          </div>
                          <Progress value={76} className="h-2" />
                          <div className="flex justify-between items-center">
                            <span className="text-sm">January 2024</span>
                            <span className="font-medium">RS.10,800</span>
                          </div>
                          <Progress value={73} className="h-2" />
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Service Performance</CardTitle>
                        <CardDescription>Most popular services this month</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Oil Changes</span>
                            <span className="font-medium">24 services</span>
                          </div>
                          <Progress value={80} className="h-2" />
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Brake Services</span>
                            <span className="font-medium">18 services</span>
                          </div>
                          <Progress value={60} className="h-2" />
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Tire Services</span>
                            <span className="font-medium">12 services</span>
                          </div>
                          <Progress value={40} className="h-2" />
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Customer Satisfaction</CardTitle>
                        <CardDescription>Rating distribution</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-sm">5 Stars</span>
                            <span className="font-medium">89 reviews</span>
                          </div>
                          <Progress value={70} className="h-2" />
                          <div className="flex justify-between items-center">
                            <span className="text-sm">4 Stars</span>
                            <span className="font-medium">28 reviews</span>
                          </div>
                          <Progress value={22} className="h-2" />
                          <div className="flex justify-between items-center">
                            <span className="text-sm">3 Stars</span>
                            <span className="font-medium">8 reviews</span>
                          </div>
                          <Progress value={6} className="h-2" />
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Operational Metrics</CardTitle>
                        <CardDescription>Key performance indicators</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Average Service Time</span>
                            <span className="font-medium">45 minutes</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Customer Retention</span>
                            <span className="font-medium">78%</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Booking Conversion</span>
                            <span className="font-medium">65%</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">No-Show Rate</span>
                            <span className="font-medium">5%</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="reviews" className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold">Customer Reviews</h2>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold">4.8</span>
                      <div className="flex">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      </div>
                      <span className="text-sm text-muted-foreground">(127 reviews)</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">John Doe</span>
                            <div className="flex">
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            </div>
                          </div>
                          <span className="text-sm text-muted-foreground">2 days ago</span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">
                          "Excellent service! Quick oil change and very professional staff. The waiting area was clean
                          and comfortable. Will definitely come back for future services."
                        </p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Badge variant="outline" className="text-xs">
                            Oil Change
                          </Badge>
                          <span>•</span>
                          <span>2020 Honda Civic</span>
                        </div>
                        <div className="flex gap-2 mt-3">
                          <Button size="sm" variant="outline" onClick={() => handleReplyToReview("rev-001")}>
                            Reply
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handleThankCustomer("rev-001")}>
                            Thank Customer
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">Sarah Smith</span>
                            <div className="flex">
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <Star className="h-3 w-3 text-gray-300" />
                            </div>
                          </div>
                          <span className="text-sm text-muted-foreground">1 week ago</span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">
                          "Good service overall, but had to wait a bit longer than expected. The technician was
                          knowledgeable and explained everything clearly. Fair pricing."
                        </p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Badge variant="outline" className="text-xs">
                            Brake Inspection
                          </Badge>
                          <span>•</span>
                          <span>2019 Toyota Camry</span>
                        </div>
                        <div className="flex gap-2 mt-3">
                          <Button size="sm" variant="outline" onClick={() => handleReplyToReview("rev-002")}>
                            Reply
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handleThankCustomer("rev-002")}>
                            Thank Customer
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">Mike Johnson</span>
                            <div className="flex">
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            </div>
                          </div>
                          <span className="text-sm text-muted-foreground">2 weeks ago</span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">
                          "Outstanding service! They went above and beyond to diagnose an issue with my truck. Honest
                          pricing and great communication throughout the process."
                        </p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Badge variant="outline" className="text-xs">
                            Engine Diagnostic
                          </Badge>
                          <span>•</span>
                          <span>2021 Ford F-150</span>
                        </div>
                        <div className="flex gap-2 mt-3">
                          <Button size="sm" variant="outline" onClick={() => handleReplyToReview("rev-003")}>
                            Reply
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handleThankCustomer("rev-003")}>
                            Thank Customer
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Business Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building2 className="h-5 w-5" />
                    Business Info
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="font-medium">ABC Auto Service</p>
                    <p className="text-sm text-muted-foreground">License: LIC123456</p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-3 w-3" />
                      <span>123 Main St, City, State 12345</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="h-3 w-3" />
                      <span>(555) 123-4567</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Mail className="h-3 w-3" />
                      <span>info@abcauto.com</span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full bg-transparent" onClick={handleEditProfile}>
                    Edit Profile
                  </Button>
                </CardContent>
              </Card>

              {/* Alerts */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="h-5 w-5" />
                    Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-sm font-medium">Low Inventory</p>
                    <p className="text-xs text-muted-foreground">Oil filters running low</p>
                  </div>
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm font-medium">New Booking</p>
                    <p className="text-xs text-muted-foreground">Appointment for tomorrow</p>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                    <Calendar className="h-4 w-4 mr-2" />
                    Manage Schedule
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    View Analytics
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                    <Users className="h-4 w-4 mr-2" />
                    Customer List
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                    <Settings className="h-4 w-4 mr-2" />
                    Business Settings
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Add Appointment Modal */}
        <Dialog open={modals.addAppointment} onOpenChange={() => closeModal("addAppointment")}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add New Appointment</DialogTitle>
              <DialogDescription>Schedule a new service appointment for a customer.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="customer" className="text-right">
                  Customer
                </Label>
                <Input id="customer" placeholder="Customer name" className="col-span-3" />
              </div>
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
                <Input id="time" type="time" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="vehicle" className="text-right">
                  Vehicle
                </Label>
                <Input id="vehicle" placeholder="2020 Honda Civic" className="col-span-3" />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" onClick={() => closeModal("addAppointment")}>
                Add Appointment
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Add Customer Modal */}
        <Dialog open={modals.addCustomer} onOpenChange={() => closeModal("addCustomer")}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add New Customer</DialogTitle>
              <DialogDescription>Add a new customer to your database.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  Name
                </Label>
                <Input id="name" placeholder="John Doe" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="email" className="text-right">
                  Email
                </Label>
                <Input id="email" type="email" placeholder="john@example.com" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="phone" className="text-right">
                  Phone
                </Label>
                <Input id="phone" placeholder="(555) 123-4567" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="address" className="text-right">
                  Address
                </Label>
                <Textarea id="address" placeholder="123 Main St, City, State" className="col-span-3" />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" onClick={() => closeModal("addCustomer")}>
                Add Customer
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Edit Profile Modal */}
        <Dialog open={modals.editProfile} onOpenChange={() => closeModal("editProfile")}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Edit Business Profile</DialogTitle>
              <DialogDescription>Update your business information and settings.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="businessName" className="text-right">
                  Business Name
                </Label>
                <Input id="businessName" defaultValue="ABC Auto Service" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="license" className="text-right">
                  License
                </Label>
                <Input id="license" defaultValue="LIC123456" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="address" className="text-right">
                  Address
                </Label>
                <Textarea id="address" defaultValue="123 Main St, City, State 12345" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="phone" className="text-right">
                  Phone
                </Label>
                <Input id="phone" defaultValue="(555) 123-4567" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="email" className="text-right">
                  Email
                </Label>
                <Input id="email" defaultValue="info@abcauto.com" className="col-span-3" />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" onClick={() => closeModal("editProfile")}>
                Save Changes
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Reply to Review Modal */}
        <Dialog open={modals.replyReview} onOpenChange={() => closeModal("replyReview")}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Reply to Review</DialogTitle>
              <DialogDescription>Respond to the customer's review professionally.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="reply">Your Reply</Label>
                <Textarea
                  id="reply"
                  placeholder="Thank you for your feedback. We appreciate your business and are glad you had a positive experience..."
                  className="min-h-[100px]"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => closeModal("replyReview")}>
                Cancel
              </Button>
              <Button type="submit" onClick={() => closeModal("replyReview")}>
                Send Reply
              </Button>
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
