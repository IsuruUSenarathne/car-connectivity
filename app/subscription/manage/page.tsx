"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import { Calendar, CreditCard, Download, Settings, Wrench, CheckCircle, AlertCircle } from "lucide-react"
import Link from "next/link"

// Mock user subscription data
const mockSubscription = {
  plan: "Premium",
  status: "active",
  price: 59,
  billingCycle: "monthly",
  nextBilling: "March 15, 2025",
  startDate: "February 15, 2024",
  benefits: {
    oilChanges: { used: 3, total: "unlimited" },
    roadside: { used: 1, total: "unlimited" },
    discounts: "15%",
    priority: true,
  },
  usage: [
    { date: "2025-01-15", service: "Oil Change", center: "ABC Auto Service", amount: 0 },
    { date: "2025-01-08", service: "Brake Inspection", center: "Quick Fix Garage", amount: 42.5 },
    { date: "2024-12-20", service: "Oil Change", center: "ABC Auto Service", amount: 0 },
  ],
}

export default function ManageSubscriptionPage() {
  const [showCancelDialog, setShowCancelDialog] = useState(false)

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
            <Link href="/dashboard/owner" className="text-accent hover:underline">
              ← Back to Dashboard
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Manage Subscription</h1>
          <p className="text-muted-foreground">View and manage your AutoConnect subscription plan</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Current Plan */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      Current Plan
                      <Badge className="bg-accent">{mockSubscription.plan}</Badge>
                    </CardTitle>
                    <CardDescription>Active since {mockSubscription.startDate}</CardDescription>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">${mockSubscription.price}</div>
                    <div className="text-sm text-muted-foreground">per month</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span>Status</span>
                  <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Active
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span>Next billing date</span>
                  <span className="font-medium">{mockSubscription.nextBilling}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Billing cycle</span>
                  <span className="font-medium capitalize">{mockSubscription.billingCycle}</span>
                </div>

                <Separator />

                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1 bg-transparent">
                    <Settings className="h-4 w-4 mr-2" />
                    Change Plan
                  </Button>
                  <Button variant="outline" className="flex-1 bg-transparent">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Update Payment
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Usage Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Usage Overview</CardTitle>
                <CardDescription>Your subscription benefits usage this month</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Oil Changes</span>
                    <span className="text-sm text-muted-foreground">
                      {mockSubscription.benefits.oilChanges.used} used • {mockSubscription.benefits.oilChanges.total}{" "}
                      available
                    </span>
                  </div>
                  {mockSubscription.benefits.oilChanges.total !== "unlimited" && (
                    <Progress value={75} className="h-2" />
                  )}
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Roadside Assistance</span>
                    <span className="text-sm text-muted-foreground">
                      {mockSubscription.benefits.roadside.used} used • {mockSubscription.benefits.roadside.total}{" "}
                      available
                    </span>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <div className="text-2xl font-bold text-accent">{mockSubscription.benefits.discounts}</div>
                    <div className="text-sm text-muted-foreground">Service Discount</div>
                  </div>
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <div className="text-2xl font-bold text-accent">
                      {mockSubscription.benefits.priority ? "Yes" : "No"}
                    </div>
                    <div className="text-sm text-muted-foreground">Priority Booking</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Your recent service appointments and usage</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockSubscription.usage.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-accent/10 rounded-lg">
                          <Wrench className="h-4 w-4 text-accent" />
                        </div>
                        <div>
                          <p className="font-medium">{item.service}</p>
                          <p className="text-sm text-muted-foreground">
                            {item.center} • {item.date}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{item.amount === 0 ? "Covered" : `$${item.amount}`}</p>
                        {item.amount === 0 && (
                          <Badge variant="secondary" className="text-xs">
                            Plan Benefit
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Calendar className="h-4 w-4 mr-2" />
                  Book Service
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Download className="h-4 w-4 mr-2" />
                  Download Invoice
                </Button>
                <Link href="/subscription">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Settings className="h-4 w-4 mr-2" />
                    View All Plans
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Billing Info */}
            <Card>
              <CardHeader>
                <CardTitle>Billing Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Plan</span>
                    <span className="font-medium">${mockSubscription.price}/month</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Tax</span>
                    <span className="font-medium">$4.72</span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between font-medium">
                    <span>Total</span>
                    <span>${mockSubscription.price + 4.72}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <p className="text-xs text-muted-foreground">Payment method: •••• 4242</p>
                  <p className="text-xs text-muted-foreground">Next charge: {mockSubscription.nextBilling}</p>
                </div>
              </CardContent>
            </Card>

            {/* Support */}
            <Card>
              <CardHeader>
                <CardTitle>Need Help?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Have questions about your subscription or need assistance?
                </p>
                <Button variant="outline" className="w-full bg-transparent">
                  Contact Support
                </Button>
              </CardContent>
            </Card>

            {/* Cancel Subscription */}
            <Card className="border-destructive/20">
              <CardHeader>
                <CardTitle className="text-destructive flex items-center gap-2">
                  <AlertCircle className="h-4 w-4" />
                  Cancel Subscription
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Cancel your subscription at any time. You'll continue to have access until your next billing date.
                </p>
                <Button
                  variant="outline"
                  className="w-full border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground bg-transparent"
                  onClick={() => setShowCancelDialog(true)}
                >
                  Cancel Subscription
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
