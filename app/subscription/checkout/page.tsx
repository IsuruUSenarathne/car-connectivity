"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { CreditCard, Shield, ArrowLeft, Lock, CheckCircle, Star } from "lucide-react"
import Link from "next/link"

export default function SubscriptionCheckoutPage() {
  const [billingCycle, setBillingCycle] = useState("yearly")
  const [paymentMethod, setPaymentMethod] = useState("card")
  const [saveCard, setSaveCard] = useState(false)

  // Mock plan data - would come from URL params
  const planData = {
    name: "Premium Plan",
    monthlyPrice: 29.99,
    yearlyPrice: 299.99,
    yearlyDiscount: 20,
    features: [
      "Up to $500 emergency roadside assistance",
      "20% discount on all services",
      "Priority booking",
      "Free annual inspection",
      "24/7 customer support",
      "Mobile app access",
    ],
  }

  const currentPrice = billingCycle === "yearly" ? planData.yearlyPrice : planData.monthlyPrice
  const tax = currentPrice * 0.08
  const total = currentPrice + tax

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/subscription">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Plans
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold">Subscribe to Premium</h1>
              <p className="text-sm text-muted-foreground">Complete your subscription</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Payment Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Billing Cycle */}
            <Card>
              <CardHeader>
                <CardTitle>Billing Cycle</CardTitle>
                <CardDescription>Choose your preferred billing frequency</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <RadioGroup value={billingCycle} onValueChange={setBillingCycle}>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="monthly" id="monthly" />
                      <Label htmlFor="monthly" className="cursor-pointer">
                        Monthly
                      </Label>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">${planData.monthlyPrice}/month</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 border rounded-lg border-accent bg-accent/5">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="yearly" id="yearly" />
                      <Label htmlFor="yearly" className="cursor-pointer flex items-center gap-2">
                        Yearly
                        <Badge className="bg-green-100 text-green-800">Save {planData.yearlyDiscount}%</Badge>
                      </Label>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">${planData.yearlyPrice}/year</p>
                      <p className="text-sm text-muted-foreground">${(planData.yearlyPrice / 12).toFixed(2)}/month</p>
                    </div>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Payment Method Selection */}
            <Card>
              <CardHeader>
                <CardTitle>Payment Method</CardTitle>
                <CardDescription>Choose how you'd like to pay</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                  <div className="flex items-center space-x-2 p-4 border rounded-lg">
                    <RadioGroupItem value="card" id="card" />
                    <Label htmlFor="card" className="flex items-center gap-2 cursor-pointer flex-1">
                      <CreditCard className="h-4 w-4" />
                      Credit or Debit Card
                    </Label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Card Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lock className="h-5 w-5" />
                  Card Information
                </CardTitle>
                <CardDescription>Enter your payment details securely</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="cardNumber">Card Number</Label>
                  <Input id="cardNumber" placeholder="1234 5678 9012 3456" className="font-mono" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="expiry">Expiry Date</Label>
                    <Input id="expiry" placeholder="MM/YY" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cvc">CVC</Label>
                    <Input id="cvc" placeholder="123" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cardName">Cardholder Name</Label>
                  <Input id="cardName" placeholder="John Doe" />
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox id="saveCard" checked={saveCard} onCheckedChange={setSaveCard} />
                  <Label htmlFor="saveCard" className="text-sm">
                    Save this card for future payments
                  </Label>
                </div>
              </CardContent>
            </Card>

            {/* Billing Address */}
            <Card>
              <CardHeader>
                <CardTitle>Billing Address</CardTitle>
                <CardDescription>Enter your billing information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Doe" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" placeholder="123 Main Street" />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">City</Label>
                    <Input id="city" placeholder="City" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">State</Label>
                    <Input id="state" placeholder="State" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="zip">ZIP Code</Label>
                    <Input id="zip" placeholder="12345" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-500" />
                  {planData.name}
                </CardTitle>
                <CardDescription>{billingCycle === "yearly" ? "Annual" : "Monthly"} subscription</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <h4 className="font-medium">Plan Features:</h4>
                  <ul className="space-y-2">
                    {planData.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>{billingCycle === "yearly" ? "Annual" : "Monthly"} Plan</span>
                    <span>${currentPrice.toFixed(2)}</span>
                  </div>
                  {billingCycle === "yearly" && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Annual Discount ({planData.yearlyDiscount}%)</span>
                      <span>-${(planData.monthlyPrice * 12 - planData.yearlyPrice).toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-medium text-lg">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  {billingCycle === "yearly" && (
                    <p className="text-xs text-muted-foreground text-center">Billed annually • Cancel anytime</p>
                  )}
                </div>

                <Button className="w-full" size="lg">
                  <Lock className="h-4 w-4 mr-2" />
                  Start Subscription
                </Button>

                <div className="text-center">
                  <p className="text-xs text-muted-foreground">
                    By subscribing, you agree to our{" "}
                    <Link href="/terms" className="underline">
                      Terms of Service
                    </Link>
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Security Features */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  Secure Payment
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>256-bit SSL encryption</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Cancel anytime</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>30-day money-back guarantee</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
