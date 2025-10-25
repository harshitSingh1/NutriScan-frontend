// src/pages/About.jsx
import React from 'react'
import { Link } from 'react-router-dom'
import { Navigation } from '@/components/Navigation'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Target, 
  Users, 
  Award, 
  Heart, 
  Leaf, 
  Zap,
  ArrowRight
} from 'lucide-react'

export default function About() {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To empower everyone to make informed, healthy, and sustainable choices through transparent product information."
    },
    {
      icon: Heart,
      title: "Health First",
      description: "We believe that understanding what you consume is the first step toward better health and wellness."
    },
    {
      icon: Leaf,
      title: "Sustainability",
      description: "We're committed to helping reduce environmental impact through conscious consumer choices."
    }
  ]

  const team = [
    {
      name: "Alex Johnson",
      role: "Founder & CEO",
      description: "Passionate about health tech and sustainable living"
    },
    {
      name: "Sarah Kim",
      role: "Head of Product",
      description: "Nutrition expert with 10+ years in food science"
    },
    {
      name: "Mike Chen",
      role: "Lead Developer",
      description: "Full-stack developer focused on AI and machine learning"
    },
    {
      name: "Emily Davis",
      role: "UX Designer",
      description: "Creating intuitive experiences for health-conscious users"
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto space-y-6 text-center">
            <Badge variant="secondary" className="px-4 py-1 text-sm">
              About Us
            </Badge>
            <h1 className="text-4xl font-bold md:text-6xl font-heading">
              Building a Healthier Future
            </h1>
            <p className="max-w-2xl mx-auto text-xl leading-relaxed text-muted-foreground">
              We're on a mission to transform how people think about their food choices 
              and their impact on personal health and the planet.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid items-center gap-12 md:grid-cols-2">
              <div className="space-y-6">
                <Badge variant="outline">Our Story</Badge>
                <h2 className="text-3xl font-bold md:text-4xl font-heading">
                  From Passion to Purpose
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  NutriScan was born from a simple observation: while technology has transformed 
                  many aspects of our lives, understanding what's in our food remains surprisingly difficult.
                </p>
                <p className="leading-relaxed text-muted-foreground">
                  Our team of health enthusiasts, developers, and environmental advocates came together 
                  to create a solution that makes healthy, sustainable choices accessible to everyone.
                </p>
                <Button asChild>
                  <Link to="/scanner">
                    Try Our Scanner
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>
              <Card className="p-8 bg-gradient-to-br from-primary/5 to-secondary/5">
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { number: "2023", label: "Founded" },
                    { number: "50K+", label: "Products" },
                    { number: "10+", label: "Countries" },
                    { number: "4.8★", label: "Rating" }
                  ].map((stat, index) => (
                    <div key={index} className="text-center">
                      <div className="mb-2 text-2xl font-bold font-heading text-primary">
                        {stat.number}
                      </div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted/30">
        <div className="container px-4">
          <div className="mb-16 text-center">
            <Badge variant="outline" className="mb-4">
              Our Values
            </Badge>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl font-heading">
              What Drives Us
            </h2>
          </div>

          <div className="grid max-w-6xl gap-8 mx-auto md:grid-cols-3">
            {values.map((value, index) => (
              <Card key={index} className="p-8 text-center hover-lift">
                <div className="flex justify-center mb-4">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary">
                    <value.icon className="w-6 h-6" />
                  </div>
                </div>
                <h3 className="mb-3 text-xl font-semibold font-heading">{value.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container px-4">
          <div className="mb-16 text-center">
            <Badge variant="outline" className="mb-4">
              Our Team
            </Badge>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl font-heading">
              Meet the Minds Behind NutriScan
            </h2>
          </div>

          <div className="grid max-w-6xl gap-8 mx-auto md:grid-cols-2 lg:grid-cols-4">
            {team.map((member, index) => (
              <Card key={index} className="p-6 text-center hover-lift">
                <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 text-lg font-semibold rounded-full bg-primary/10 text-primary">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="mb-1 font-semibold font-heading">{member.name}</h3>
                <p className="mb-2 text-sm text-primary">{member.role}</p>
                <p className="text-xs text-muted-foreground">{member.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto space-y-6 text-center">
            <h2 className="text-3xl font-bold md:text-4xl font-heading">
              Ready to Make Healthier Choices?
            </h2>
            <p className="max-w-2xl mx-auto text-xl text-muted-foreground">
              Join thousands of users who are already transforming their health journey with NutriScan.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Button asChild size="lg">
                <Link to="/scanner">
                  Start Scanning Now
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}