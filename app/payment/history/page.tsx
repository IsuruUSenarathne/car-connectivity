"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Download, Search, Calendar, CreditCard, Receipt, RefreshCw, Filter } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function PaymentHistoryPage() {
  const router = useRouter()
  const [selectedPayment, setSelectedPayment] = useState<any>(null)

  // Mock payment data
  const servicePayments = [
    {
      id: "PAY-001",
      date: "2024-03-14",
      service: "Oil Change & Filter",
      serviceCenter: "ABC Auto Service",
      amount: 48.6,
      status: "completed",
      method: "•••• 1234",
      receipt: "REC-001234",
    },
    {
      id: "PAY-002",
      date: "2024-02-28",
      service: "Brake Inspection",
      serviceCenter: "Quick Fix Garage",
      amount: 125.0,
      status: "completed",
      method: "•••• 1234",
      receipt: "REC-001235",
    },
    {
      id: "PAY-003",
      date: "2024-02-15",
      service: "Tire Rotation",
      serviceCenter: "Elite Auto Care",
      amount: 75.0,
      status: "completed",
      method: "•••• 5678",
      receipt: "REC-001236",
    },
  ]

  const subscriptionPayments = [
    {
      id: "SUB-001",
      date: "2024-03-01",
      plan: "Premium Plan",
      period: "March 2024 - February 2025",
      amount: 299.99,
      status: "completed",
      method: "•••• 1234",
      receipt: "SUB-001234",
    },
    {
      id: "SUB-002",
      date: "2024-02-01",
      plan: "Basic Plan",
      period: "February 2024",
      amount: 19.99,
      status: "completed",
      method: "•••• 1234",
      receipt: "SUB-001235",
    },
  ]

  const handleDownloadReceipt = (receiptId: string) => {
    // Simulate PDF download
    const link = document.createElement("a")
    link.href = `/api/receipts/${receiptId}/download`
    link.download = `receipt-${receiptId}.pdf`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleViewDetails = (payment: any) => {
    setSelectedPayment(payment)
    // Could open a modal or navigate to details page
    console.log("[v0] Viewing payment details:", payment)
  }

  const handleBookAgain = (serviceCenter: string, service: string) => {
    router.push(`/book?center=${serviceCenter}&service=${service}`)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Payment History</h1>
              <p className="text-sm text-muted-foreground">View and manage your payment transactions</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Search and Filters */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search payments..." className="pl-10" />
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Calendar className="h-4 w-4 mr-2" />
                    Date Range
                  </Button>
                  <Button variant="outline" size="sm">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Payment Method
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Tabs */}
          <Tabs defaultValue="services" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="services">Service Payments</TabsTrigger>
              <TabsTrigger value="subscriptions">Subscription Payments</TabsTrigger>
            </TabsList>

            <TabsContent value="services" className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Service Payments</h2>
                <p className="text-sm text-muted-foreground">{servicePayments.length} transactions</p>
              </div>

              <div className="space-y-4">
                {servicePayments.map((payment) => (
                  <Card key={payment.id}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <Receipt className="h-4 w-4 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium">{payment.service}</p>
                            <p className="text-sm text-muted-foreground">
                              {payment.serviceCenter} • {payment.date}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">${payment.amount.toFixed(2)}</p>
                          <Badge variant={payment.status === "completed" ? "secondary" : "destructive"}>
                            {payment.status}
                          </Badge>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-3 gap-4 text-sm mb-4">
                        <div>
                          <p className="text-muted-foreground">Payment ID</p>
                          <p className="font-medium">{payment.id}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Payment Method</p>
                          <p className="font-medium">Card ending in {payment.method}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Receipt</p>
                          <p className="font-medium">{payment.receipt}</p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => handleDownloadReceipt(payment.receipt)}>
                          <Download className="h-3 w-3 mr-1" />
                          Download Receipt
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => handleViewDetails(payment)}>
                          View Details
                        </Button>
                        {payment.status === "completed" && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleBookAgain(payment.serviceCenter, payment.service)}
                          >
                            Book Again
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="subscriptions" className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Subscription Payments</h2>
                <p className="text-sm text-muted-foreground">{subscriptionPayments.length} transactions</p>
              </div>

              <div className="space-y-4">
                {subscriptionPayments.map((payment) => (
                  <Card key={payment.id}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-purple-100 rounded-lg">
                            <RefreshCw className="h-4 w-4 text-purple-600" />
                          </div>
                          <div>
                            <p className="font-medium">{payment.plan}</p>
                            <p className="text-sm text-muted-foreground">
                              {payment.period} • {payment.date}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">${payment.amount.toFixed(2)}</p>
                          <Badge variant={payment.status === "completed" ? "secondary" : "destructive"}>
                            {payment.status}
                          </Badge>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-3 gap-4 text-sm mb-4">
                        <div>
                          <p className="text-muted-foreground">Payment ID</p>
                          <p className="font-medium">{payment.id}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Payment Method</p>
                          <p className="font-medium">Card ending in {payment.method}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Receipt</p>
                          <p className="font-medium">{payment.receipt}</p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => handleDownloadReceipt(payment.receipt)}>
                          <Download className="h-3 w-3 mr-1" />
                          Download Receipt
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => handleViewDetails(payment)}>
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Summary Stats */}
          <div className="grid md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Spent This Year</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$568.59</div>
                <p className="text-xs text-muted-foreground">+23% from last year</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Services Paid</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">8</div>
                <p className="text-xs text-muted-foreground">This year</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Subscription Savings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">$156</div>
                <p className="text-xs text-muted-foreground">With Premium plan</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
