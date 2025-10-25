// src/pages/Index.jsx
import React from 'react'
import { Link } from 'react-router-dom'
import { Navigation } from '@/components/Navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useAuth } from '@/contexts/AuthContext'
import { 
  Scan, 
  Leaf, 
  Heart, 
  Shield, 
  Zap, 
  Users, 
  ArrowRight, 
  Check, 
  Star,
  TrendingUp,
  Award,
  Smartphone
} from 'lucide-react'

export default function Index() {
  const { user } = useAuth()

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

  const stats = [
    { number: "50K+", label: "Products Scanned" },
    { number: "10K+", label: "Happy Users" },
    { number: "95%", label: "Accuracy Rate" },
    { number: "4.8", label: "App Rating", icon: Star }
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-background -z-10" />
        <div className="container px-4 py-20 md:py-32">
          <div className="max-w-4xl mx-auto space-y-8 text-center animate-fade-in-up">
            <Badge variant="secondary" className="px-4 py-1 text-sm">
              🎉 Trusted by thousands of health-conscious users
            </Badge>
            
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl font-heading">
              Scan Smarter.
              <br />
              <span className="gradient-text">Choose Healthier & Greener.</span>
            </h1>
            
            <p className="max-w-2xl mx-auto text-xl leading-relaxed md:text-2xl text-muted-foreground">
              Understand what's in your food, cosmetics, and supplements. 
              Make choices that are good for you and the planet.
            </p>

            <div className="flex flex-col justify-center gap-4 pt-4 sm:flex-row">
              <Button asChild size="lg" className="px-8 text-lg h-14">
                <Link to="/scanner" className="flex items-center gap-2">
                  <Scan className="w-5 h-5" />
                  {user ? 'Scan Now' : 'Try Scanner Free'}
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              {!user && (
                <Button asChild size="lg" variant="outline" className="px-8 text-lg h-14">
                  <Link to="/register">Get Started Free</Link>
                </Button>
              )}
              {user && (
                <Button asChild size="lg" variant="outline" className="px-8 text-lg h-14">
                  <Link to="/dashboard">View Dashboard</Link>
                </Button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-8 pt-8 text-sm text-muted-foreground">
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
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex items-center justify-center gap-1 mb-2">
                  <span className="text-3xl font-bold md:text-4xl font-heading text-primary">
                    {stat.number}
                  </span>
                  {stat.icon && <stat.icon className="w-5 h-5 fill-current text-warning" />}
                </div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 md:py-32">
        <div className="container px-4">
          <div className="mb-16 space-y-4 text-center">
            <Badge variant="outline" className="px-4 py-1">
              Features
            </Badge>
            <h2 className="text-3xl font-bold md:text-5xl font-heading">
              Everything You Need to Thrive
            </h2>
            <p className="max-w-2xl mx-auto text-xl text-muted-foreground">
              Powerful features designed to help you make informed, healthier choices
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Card key={index} className="p-8 hover-lift group" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="flex flex-col items-start gap-4">
                  <div className="p-3 transition-transform duration-300 rounded-xl bg-primary/10 text-primary group-hover:scale-110">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold font-heading">{feature.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{feature.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 md:py-32 bg-muted/30">
        <div className="container px-4">
          <div className="mb-16 space-y-4 text-center">
            <Badge variant="outline" className="px-4 py-1">
              How It Works
            </Badge>
            <h2 className="text-3xl font-bold md:text-5xl font-heading">
              Get Started in Minutes
            </h2>
            <p className="max-w-2xl mx-auto text-xl text-muted-foreground">
              Three simple steps to healthier choices
            </p>
          </div>

          <div className="grid max-w-5xl gap-8 mx-auto md:grid-cols-3">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="space-y-4 text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 text-2xl font-bold rounded-full shadow-lg bg-gradient-to-br from-primary to-secondary text-primary-foreground font-heading">
                    {step.number}
                  </div>
                  <h3 className="text-2xl font-semibold font-heading">{step.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary/20 to-secondary/20" />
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
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-32">
        <div className="container px-4">
          <div className="mb-16 space-y-4 text-center">
            <Badge variant="outline" className="px-4 py-1">
              Testimonials
            </Badge>
            <h2 className="text-3xl font-bold md:text-5xl font-heading">
              Loved by Health Enthusiasts
            </h2>
          </div>

          <div className="grid max-w-6xl gap-8 mx-auto md:grid-cols-3">
            {[
              {
                name: "Sarah Chen",
                role: "Nutritionist",
                content: "NutriScan has transformed how I recommend products to my clients. The detailed insights are incredible!",
                avatar: "SC"
              },
              {
                name: "Mike Rodriguez",
                role: "Fitness Coach",
                content: "My clients love the instant feedback on their food choices. It's like having a nutritionist in your pocket!",
                avatar: "MR"
              },
              {
                name: "Emily Watson",
                role: "Busy Mom",
                content: "As a mom with kids who have allergies, this app gives me peace of mind. The allergen detection is spot on!",
                avatar: "EW"
              }
            ].map((testimonial, index) => (
              <Card key={index} className="p-6 hover-lift">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center justify-center w-12 h-12 font-semibold rounded-full bg-primary/10 text-primary">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
                <p className="leading-relaxed text-muted-foreground">"{testimonial.content}"</p>
                <div className="flex gap-1 mt-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-4 h-4 fill-current text-warning" />
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits CTA */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container px-4">
          <div className="max-w-5xl mx-auto">
            <Card className="p-8 md:p-12 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="grid items-center gap-8 md:grid-cols-2">
                <div className="space-y-6">
                  <div>
                    <Badge variant="secondary" className="mb-4">
                      Start Today
                    </Badge>
                    <h2 className="text-3xl font-bold md:text-4xl font-heading">
                      Join Thousands Making Healthier Choices
                    </h2>
                  </div>
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    Start your journey to better health and sustainability today. 
                    Scan your first product and see the difference.
                  </p>
                  <div className="flex flex-col gap-4 sm:flex-row">
                    <Button asChild size="lg" className="w-full md:w-auto">
                      <Link to="/scanner">
                        <Scan className="w-5 h-5 mr-2" />
                        Try Scanner Free
                      </Link>
                    </Button>
                    {!user && (
                      <Button asChild size="lg" variant="outline" className="w-full md:w-auto">
                        <Link to="/register">Create Account</Link>
                      </Button>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 border rounded-lg bg-card">
                      <Check className="flex-shrink-0 w-5 h-5 text-success" />
                      <span className="font-medium">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t bg-card">
        <div className="container px-4">
          <div className="grid gap-8 mb-8 md:grid-cols-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Scan className="w-6 h-6 text-primary" />
                <span className="text-lg font-bold font-heading">NutriScan</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Making healthier choices easier for everyone. Scan, learn, and choose better.
              </p>
            </div>
            
            <div>
              <h3 className="mb-4 font-semibold font-heading">Product</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <Link to="/scanner" className="block transition-colors hover:text-primary">Scanner</Link>
                <Link to="/dashboard" className="block transition-colors hover:text-primary">Dashboard</Link>
                <Link to="/features" className="block transition-colors hover:text-primary">Features</Link>
              </div>
            </div>
            
            <div>
              <h3 className="mb-4 font-semibold font-heading">Company</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <Link to="/about" className="block transition-colors hover:text-primary">About</Link>
                <Link to="/contact" className="block transition-colors hover:text-primary">Contact</Link>
                <Link to="/careers" className="block transition-colors hover:text-primary">Careers</Link>
              </div>
            </div>
            
            <div>
              <h3 className="mb-4 font-semibold font-heading">Legal</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <Link to="/privacy" className="block transition-colors hover:text-primary">Privacy</Link>
                <Link to="/terms" className="block transition-colors hover:text-primary">Terms</Link>
                <Link to="/cookies" className="block transition-colors hover:text-primary">Cookies</Link>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-6 pt-8 border-t md:flex-row">
            <p className="text-sm text-muted-foreground">
              © 2025 NutriScan. All rights reserved.
              </p>
            
            <div className="flex gap-6 text-sm text-muted-foreground">
              <Link to="#" className="transition-colors hover:text-primary">Privacy</Link>
              <Link to="#" className="transition-colors hover:text-primary">Terms</Link>
              <Link to="#" className="transition-colors hover:text-primary">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}