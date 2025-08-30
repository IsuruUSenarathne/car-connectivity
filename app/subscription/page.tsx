"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { CheckCircle, X, Shield, Wrench, Star, Crown } from "lucide-react"
import Link from "next/link"

const plans = {
  monthly: [
    {
      id: "basic",
      name: "Basic",
      price: 29,
      description: "Essential coverage for everyday drivers",
      icon: Shield,
      popular: false,
      features: [
        { name: "Basic maintenance coverage", included: true },
        { name: "Service center network access", included: true },
        { name: "Real-time tracking", included: true },
        { name: "Email support", included: true },
        { name: "Mobile app access", included: true },
        { name: "Priority booking", included: false },
        { name: "24/7 roadside assistance", included: false },
        { name: "Insurance discounts", included: false },
        { name: "Concierge service", included: false },
        { name: "Fleet management", included: false },
        { name: "Custom insurance packages", included: false },
        { name: "Dedicated support", included: false },
      ],
      benefits: [
        "Up to 2 oil changes per year",
        "Basic diagnostic scans",
        "Standard appointment scheduling",
        "Email notifications",
      ],
    },
    {
      id: "premium",
      name: "Premium",
      price: 59,
      description: "Comprehensive protection for active drivers",
      icon: Star,
      popular: true,
      features: [
        { name: "Basic maintenance coverage", included: true },
        { name: "Service center network access", included: true },
        { name: "Real-time tracking", included: true },
        { name: "Email support", included: true },
        { name: "Mobile app access", included: true },
        { name: "Priority booking", included: true },
        { name: "24/7 roadside assistance", included: true },
        { name: "Insurance discounts", included: true },
        { name: "Concierge service", included: false },
        { name: "Fleet management", included: false },
        { name: "Custom insurance packages", included: false },
        { name: "Dedicated support", included: false },
      ],
      benefits: [
        "Unlimited oil changes",
        "Comprehensive maintenance coverage",
        "Priority appointment scheduling",
        "24/7 emergency roadside assistance",
        "15% discount on additional services",
        "SMS and push notifications",
      ],
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: 99,
      description: "Complete solution for businesses and fleets",
      icon: Crown,
      popular: false,
      features: [
        { name: "Basic maintenance coverage", included: true },
        { name: "Service center network access", included: true },
        { name: "Real-time tracking", included: true },
        { name: "Email support", included: true },
        { name: "Mobile app access", included: true },
        { name: "Priority booking", included: true },
        { name: "24/7 roadside assistance", included: true },
        { name: "Insurance discounts", included: true },
        { name: "Concierge service", included: true },
        { name: "Fleet management", included: true },
        { name: "Custom insurance packages", included: true },
        { name: "Dedicated support", included: true },
      ],
      benefits: [
        "Everything in Premium",
        "Fleet management dashboard",
        "Custom insurance packages",
        "Dedicated account manager",
        "25% discount on all services",
        "White-label options available",
        "Advanced analytics and reporting",
      ],
    },
  ],
  yearly: [
    {
      id: "basic",
      name: "Basic",
      price: 290, // 2 months free
      description: "Essential coverage for everyday drivers",
      icon: Shield,
      popular: false,
      savings: 58,
      features: [
        { name: "Basic maintenance coverage", included: true },
        { name: "Service center network access", included: true },
        { name: "Real-time tracking", included: true },
        { name: "Email support", included: true },
        { name: "Mobile app access", included: true },
        { name: "Priority booking", included: false },
        { name: "24/7 roadside assistance", included: false },
        { name: "Insurance discounts", included: false },
        { name: "Concierge service", included: false },
        { name: "Fleet management", included: false },
        { name: "Custom insurance packages", included: false },
        { name: "Dedicated support", included: false },
      ],
      benefits: [
        "Up to 2 oil changes per year",
        "Basic diagnostic scans",
        "Standard appointment scheduling",
        "Email notifications",
      ],
    },
    {
      id: "premium",
      name: "Premium",
      price: 590, // 2 months free
      description: "Comprehensive protection for active drivers",
      icon: Star,
      popular: true,
      savings: 118,
      features: [
        { name: "Basic maintenance coverage", included: true },
        { name: "Service center network access", included: true },
        { name: "Real-time tracking", included: true },
        { name: "Email support", included: true },
        { name: "Mobile app access", included: true },
        { name: "Priority booking", included: true },
        { name: "24/7 roadside assistance", included: true },
        { name: "Insurance discounts", included: true },
        { name: "Concierge service", included: false },
        { name: "Fleet management", included: false },
        { name: "Custom insurance packages", included: false },
        { name: "Dedicated support", included: false },
      ],
      benefits: [
        "Unlimited oil changes",
        "Comprehensive maintenance coverage",
        "Priority appointment scheduling",
        "24/7 emergency roadside assistance",
        "15% discount on additional services",
        "SMS and push notifications",
      ],
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: 990, // 2 months free
      description: "Complete solution for businesses and fleets",
      icon: Crown,
      popular: false,
      savings: 198,
      features: [
        { name: "Basic maintenance coverage", included: true },
        { name: "Service center network access", included: true },
        { name: "Real-time tracking", included: true },
        { name: "Email support", included: true },
        { name: "Mobile app access", included: true },
        { name: "Priority booking", included: true },
        { name: "24/7 roadside assistance", included: true },
        { name: "Insurance discounts", included: true },
        { name: "Concierge service", included: true },
        { name: "Fleet management", included: true },
        { name: "Custom insurance packages", included: true },
        { name: "Dedicated support", included: true },
      ],
      benefits: [
        "Everything in Premium",
        "Fleet management dashboard",
        "Custom insurance packages",
        "Dedicated account manager",
        "25% discount on all services",
        "White-label options available",
        "Advanced analytics and reporting",
      ],
    },
  ],
}

const faqs = [
  {
    question: "What's included in the basic maintenance coverage?",
    answer:
      "Basic maintenance coverage includes oil changes, filter replacements, fluid top-offs, and basic diagnostic scans. The number of services varies by plan tier.",
  },
  {
    question: "Can I change my plan at any time?",
    answer:
      "Yes, you can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle.",
  },
  {
    question: "What is roadside assistance?",
    answer:
      "Our 24/7 roadside assistance includes towing, jump starts, flat tire changes, lockout service, and emergency fuel delivery within our service area.",
  },
  {
    question: "How do insurance discounts work?",
    answer:
      "Premium and Enterprise subscribers receive exclusive discounts on auto insurance through our partner network. Discounts vary by provider and location.",
  },
  {
    question: "Is there a contract or can I cancel anytime?",
    answer: "All plans are month-to-month with no long-term contracts. You can cancel at any time with 30 days notice.",
  },
]

export default function SubscriptionPage() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly")
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)

  const currentPlans = plans[billingCycle]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <Wrench className="h-8 w-8 text-accent" />
              <span className="text-2xl font-bold text-foreground">AutoConnect</span>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/services" className="text-muted-foreground hover:text-foreground transition-colors">
                Services
              </Link>
              <Link href="/subscription" className="text-foreground font-medium">
                Plans
              </Link>
              <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">
                About
              </Link>
              <Link href="/auth/login">
                <Button variant="outline" size="sm">
                  Sign In
                </Button>
              </Link>
              <Link href="/auth/register">
                <Button size="sm" className="bg-accent hover:bg-accent/90">
                  Get Started
                </Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">
            Choose Your <span className="text-accent">Protection Plan</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Comprehensive automotive insurance benefits and maintenance coverage tailored to your driving needs. Save
            money while keeping your vehicle in perfect condition.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <Label
              htmlFor="billing-toggle"
              className={billingCycle === "monthly" ? "font-medium" : "text-muted-foreground"}
            >
              Monthly
            </Label>
            <Switch
              id="billing-toggle"
              checked={billingCycle === "yearly"}
              onCheckedChange={(checked) => setBillingCycle(checked ? "yearly" : "monthly")}
            />
            <Label
              htmlFor="billing-toggle"
              className={billingCycle === "yearly" ? "font-medium" : "text-muted-foreground"}
            >
              Yearly
            </Label>
            {billingCycle === "yearly" && (
              <Badge className="bg-green-100 text-green-800 border-green-200">Save up to 17%</Badge>
            )}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {currentPlans.map((plan) => {
            const Icon = plan.icon
            const isSelected = selectedPlan === plan.id

            return (
              <Card
                key={plan.id}
                className={`relative transition-all duration-200 ${
                  plan.popular
                    ? "border-accent shadow-lg scale-105"
                    : isSelected
                      ? "border-accent shadow-md"
                      : "hover:shadow-md"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-accent px-4 py-1">Most Popular</Badge>
                  </div>
                )}

                <CardHeader className="text-center pb-4">
                  <div className="mx-auto w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-accent" />
                  </div>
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
                    className={`w-full ${
                      plan.popular || isSelected ? "bg-accent hover:bg-accent/90" : "bg-transparent"
                    }`}
                    variant={plan.popular || isSelected ? "default" : "outline"}
                    onClick={() => setSelectedPlan(plan.id)}
                  >
                    {plan.id === "enterprise" ? "Contact Sales" : "Choose Plan"}
                  </Button>

                  {plan.id !== "enterprise" && (
                    <p className="text-xs text-center text-muted-foreground">
                      Start free trial • No credit card required
                    </p>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Feature Comparison Table */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Compare All Features</h2>
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-4 font-medium">Features</th>
                      {currentPlans.map((plan) => (
                        <th key={plan.id} className="text-center p-4 font-medium min-w-32">
                          {plan.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {currentPlans[0].features.map((feature, index) => (
                      <tr key={index} className="border-b last:border-b-0">
                        <td className="p-4 font-medium">{feature.name}</td>
                        {currentPlans.map((plan) => (
                          <td key={plan.id} className="text-center p-4">
                            {plan.features[index].included ? (
                              <CheckCircle className="h-5 w-5 text-accent mx-auto" />
                            ) : (
                              <X className="h-5 w-5 text-muted-foreground mx-auto" />
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stats Section */}
        <div className="bg-primary text-primary-foreground rounded-lg p-8 mb-16">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">10,000+</div>
              <div className="text-primary-foreground/80">Active Subscribers</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">$2.5M+</div>
              <div className="text-primary-foreground/80">Saved on Repairs</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">500+</div>
              <div className="text-primary-foreground/80">Partner Centers</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">4.9★</div>
              <div className="text-primary-foreground/80">Customer Rating</div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <Card key={index}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-muted/30 rounded-lg p-12">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Protected?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of drivers who trust AutoConnect for their vehicle maintenance and insurance needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-lg px-8">
              Start Free Trial
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
              Contact Sales
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
