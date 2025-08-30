"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle } from "lucide-react"

interface Plan {
  id: string
  name: string
  price: number
  description: string
  popular?: boolean
  savings?: number
  benefits: string[]
}

interface PlanCardProps {
  plan: Plan
  billingCycle: "monthly" | "yearly"
  isSelected?: boolean
  onSelect?: (planId: string) => void
}

export function PlanCard({ plan, billingCycle, isSelected, onSelect }: PlanCardProps) {
  return (
    <Card
      className={`relative transition-all duration-200 ${
        plan.popular ? "border-accent shadow-lg scale-105" : isSelected ? "border-accent shadow-md" : "hover:shadow-md"
      }`}
    >
      {plan.popular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <Badge className="bg-accent px-4 py-1">Most Popular</Badge>
        </div>
      )}

      <CardHeader className="text-center pb-4">
        <CardTitle className="text-2xl">{plan.name}</CardTitle>
        <CardDescription className="text-base">{plan.description}</CardDescription>

        <div className="mt-4">
          <div className="flex items-baseline justify-center gap-1">
            <span className="text-4xl font-bold text-accent">${plan.price}</span>
            <span className="text-muted-foreground">/{billingCycle === "monthly" ? "month" : "year"}</span>
          </div>
          {billingCycle === "yearly" && plan.savings && (
            <p className="text-sm text-green-600 mt-1">Save ${plan.savings} per year</p>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Key Benefits */}
        <div className="space-y-3">
          <h4 className="font-medium text-sm uppercase tracking-wide text-muted-foreground">Key Benefits</h4>
          <ul className="space-y-2">
            {plan.benefits.map((benefit, index) => (
              <li key={index} className="flex items-start gap-2 text-sm">
                <CheckCircle className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA Button */}
        <Button
          className={`w-full ${plan.popular || isSelected ? "bg-accent hover:bg-accent/90" : "bg-transparent"}`}
          variant={plan.popular || isSelected ? "default" : "outline"}
          onClick={() => onSelect?.(plan.id)}
        >
          {plan.id === "enterprise" ? "Contact Sales" : "Choose Plan"}
        </Button>

        {plan.id !== "enterprise" && (
          <p className="text-xs text-center text-muted-foreground">Start free trial • No credit card required</p>
        )}
      </CardContent>
    </Card>
  )
}
