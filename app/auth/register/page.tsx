"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Wrench, User, Building2 } from "lucide-react"
import Link from "next/link"

export default function RegisterPage() {
  const [isLoading, setIsLoading] = useState(false)

  const handleRegister = async (event: React.FormEvent<HTMLFormElement>, userType: "owner" | "center") => {
    event.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Redirect to login after successful registration
    window.location.href = "/auth/login"

    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4">
            <Wrench className="h-8 w-8 text-accent" />
            <span className="text-2xl font-bold">AutoConnect</span>
          </Link>
          <h1 className="text-2xl font-bold">Create Your Account</h1>
          <p className="text-muted-foreground">Join the AutoConnect community</p>
        </div>

        <Tabs defaultValue="owner" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="owner" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              Car Owner
            </TabsTrigger>
            <TabsTrigger value="center" className="flex items-center gap-2">
              <Building2 className="h-4 w-4" />
              Service Center
            </TabsTrigger>
          </TabsList>

          <TabsContent value="owner">
            <Card>
              <CardHeader>
                <CardTitle>Car Owner Registration</CardTitle>
                <CardDescription>Create your personal account to manage your vehicles</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={(e) => handleRegister(e, "owner")} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="owner-first-name">First Name</Label>
                      <Input id="owner-first-name" placeholder="John" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="owner-last-name">Last Name</Label>
                      <Input id="owner-last-name" placeholder="Doe" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="owner-email">Email</Label>
                    <Input id="owner-email" type="email" placeholder="john@example.com" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="owner-phone">Phone Number</Label>
                    <Input id="owner-phone" type="tel" placeholder="+1 (555) 123-4567" required />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="owner-password">Password</Label>
                      <Input id="owner-password" type="password" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="owner-confirm-password">Confirm Password</Label>
                      <Input id="owner-confirm-password" type="password" required />
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="owner-terms" required />
                    <Label htmlFor="owner-terms" className="text-sm">
                      I agree to the{" "}
                      <Link href="/terms" className="text-accent hover:underline">
                        Terms of Service
                      </Link>{" "}
                      and{" "}
                      <Link href="/privacy" className="text-accent hover:underline">
                        Privacy Policy
                      </Link>
                    </Label>
                  </div>
                  <Button type="submit" className="w-full bg-accent hover:bg-accent/90" disabled={isLoading}>
                    {isLoading ? "Creating Account..." : "Create Account"}
                  </Button>
                </form>
                <div className="mt-4 text-center text-sm">
                  Already have an account?{" "}
                  <Link href="/auth/login" className="text-accent hover:underline">
                    Sign in
                  </Link>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="center">
            <Card>
              <CardHeader>
                <CardTitle>Service Center Registration</CardTitle>
                <CardDescription>Register your business to start accepting bookings</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={(e) => handleRegister(e, "center")} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="center-business-name">Business Name</Label>
                    <Input id="center-business-name" placeholder="ABC Auto Service" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="center-email">Business Email</Label>
                    <Input id="center-email" type="email" placeholder="info@abcauto.com" required />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="center-phone">Business Phone</Label>
                      <Input id="center-phone" type="tel" placeholder="+1 (555) 987-6543" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="center-license">License Number</Label>
                      <Input id="center-license" placeholder="LIC123456" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="center-address">Business Address</Label>
                    <Textarea id="center-address" placeholder="123 Main St, City, State 12345" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="center-services">Services Offered</Label>
                    <Textarea
                      id="center-services"
                      placeholder="Oil changes, brake repair, tire service, engine diagnostics..."
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="center-password">Password</Label>
                      <Input id="center-password" type="password" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="center-confirm-password">Confirm Password</Label>
                      <Input id="center-confirm-password" type="password" required />
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="center-terms" required />
                    <Label htmlFor="center-terms" className="text-sm">
                      I agree to the{" "}
                      <Link href="/terms" className="text-accent hover:underline">
                        Terms of Service
                      </Link>{" "}
                      and{" "}
                      <Link href="/privacy" className="text-accent hover:underline">
                        Privacy Policy
                      </Link>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="center-verification" required />
                    <Label htmlFor="center-verification" className="text-sm">
                      I certify that all business information provided is accurate and up-to-date
                    </Label>
                  </div>
                  <Button type="submit" className="w-full bg-accent hover:bg-accent/90" disabled={isLoading}>
                    {isLoading ? "Registering Business..." : "Register Business"}
                  </Button>
                </form>
                <div className="mt-4 text-center text-sm">
                  Already have a business account?{" "}
                  <Link href="/auth/login" className="text-accent hover:underline">
                    Sign in
                  </Link>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
