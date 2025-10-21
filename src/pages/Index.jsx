// src/pages/Index.jsx
import React from 'react'
import { Link } from 'react-router-dom'
import { Navigation } from '@/components/Navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Scan, Leaf, Heart, Shield, Zap, Users, ArrowRight, Check } from 'lucide-react'

export default function Index() {
  const features = [
    {
      icon: Scan,
      title: "Smart Scanning",
      description: "Instant health & sustainability insights from any barcode or product label"
    },
    {
      icon: Heart,
      title: "Personalized Health",
      description: "Tailored recommendations based on your dietary needs, allergies, and goals"
    },
    {
      icon: Leaf,
      title: "Eco-Conscious",
      description: "Track carbon footprint, packaging waste, and make greener choices"
    },
    {
      icon: Shield,
      title: "Allergen Detection",
      description: "Instant alerts for your specific allergens and dietary restrictions"
    },
    {
      icon: Zap,
      title: "Quick Alternatives",
      description: "AI-powered suggestions for healthier, more sustainable swaps"
    },
    {
      icon: Users,
      title: "Community Driven",
      description: "Share recipes, join challenges, and earn rewards for healthy choices"
    }
  ]

  const steps = [
    {
      number: "01",
      title: "Scan or Upload",
      description: "Use your camera to scan any barcode or upload a product label photo"
    },
    {
      number: "02",
      title: "Get Instant Insights",
      description: "See health scores, allergen warnings, and eco-metrics in seconds"
    },
    {
      number: "03",
      title: "Make Better Choices",
      description: "Discover healthier alternatives and track your wellness journey"
    }
  ]

  const benefits = [
    "Personalized dietary tracking",
    "Allergen & restriction alerts",
    "Carbon footprint insights",
    "Smart product alternatives",
    "Recipe recommendations",
    "Community challenges"
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-background -z-10" />
        <div className="w-full px-4 py-20 sm:px-6 lg:px-8 md:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-4xl mx-auto space-y-8 text-center animate-fade-in-up">
              <h1 className="text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl font-heading">
                Scan Smarter.
                <br />
                <span className="gradient-text">Choose Healthier & Greener.</span>
              </h1>
              
              <p className="max-w-2xl mx-auto text-xl md:text-2xl text-muted-foreground">
                Understand what's in your food, cosmetics, and supplements. 
                Make choices that are good for you and the planet.
              </p>

              <div className="flex flex-col justify-center gap-4 pt-4 sm:flex-row">
                <Button asChild size="lg" className="px-8 text-lg h-14">
                  <Link to="/scanner" className="flex items-center gap-2">
                    <Scan className="w-5 h-5" />
                    Try the Scanner
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="px-8 text-lg h-14">
                  <Link to="/dashboard">View Dashboard</Link>
                </Button>
              </div>

              <div className="flex items-center justify-center gap-8 pt-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-success" />
                  <span>Free to start</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-success" />
                  <span>No credit card</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-success" />
                  <span>Privacy first</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="w-full py-20 md:py-32 bg-muted/30">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-16 space-y-4 text-center">
              <h2 className="text-3xl font-bold md:text-5xl font-heading">
                Everything You Need to Thrive
              </h2>
              <p className="max-w-2xl mx-auto text-xl text-muted-foreground">
                Powerful features designed to help you make informed, healthier choices
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => (
                <Card key={index} className="p-8 hover-lift" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="flex flex-col items-start gap-4">
                    <div className="p-3 rounded-xl bg-primary/10 text-primary">
                      <feature.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-semibold font-heading">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="w-full py-20 md:py-32">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-16 space-y-4 text-center">
              <h2 className="text-3xl font-bold md:text-5xl font-heading">
                How It Works
              </h2>
              <p className="max-w-2xl mx-auto text-xl text-muted-foreground">
                Get started in three simple steps
              </p>
            </div>

            <div className="grid max-w-5xl gap-8 mx-auto md:grid-cols-3">
              {steps.map((step, index) => (
                <div key={index} className="relative">
                  <div className="space-y-4 text-center">
                    <div className="inline-flex items-center justify-center w-20 h-20 text-2xl font-bold rounded-full bg-gradient-to-br from-primary to-secondary text-primary-foreground font-heading">
                      {step.number}
                    </div>
                    <h3 className="text-2xl font-semibold font-heading">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary to-secondary" />
                  )}
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Button asChild size="lg">
                <Link to="/scanner">Start Scanning Now</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits CTA */}
      <section className="w-full py-20 md:py-32 bg-muted/30">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-5xl mx-auto">
              <Card className="p-8 md:p-12 bg-gradient-to-br from-primary/5 via-secondary/5 to-background">
                <div className="grid items-center gap-8 md:grid-cols-2">
                  <div className="space-y-6">
                    <h2 className="text-3xl font-bold md:text-4xl font-heading">
                      Join Thousands Making Healthier Choices
                    </h2>
                    <p className="text-lg text-muted-foreground">
                      Start your journey to better health and sustainability today.
                    </p>
                    <Button asChild size="lg" className="w-full md:w-auto">
                      <Link to="/scanner">Try Scanner Free</Link>
                    </Button>
                  </div>

                  <div className="space-y-3">
                    {benefits.map((benefit, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-card">
                        <Check className="flex-shrink-0 w-5 h-5 text-success" />
                        <span className="text-sm font-medium">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-12 border-t bg-card">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
              <div className="flex items-center gap-2">
                <Scan className="w-6 h-6 text-primary" />
                <span className="text-lg font-bold font-heading">NutriScan</span>
              </div>
              
              <div className="flex gap-6 text-sm text-muted-foreground">
                <Link to="#" className="transition-colors hover:text-primary">Privacy</Link>
                <Link to="#" className="transition-colors hover:text-primary">Terms</Link>
                <Link to="#" className="transition-colors hover:text-primary">Contact</Link>
              </div>

              <p className="text-sm text-muted-foreground">
                © 2025 NutriScan. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}