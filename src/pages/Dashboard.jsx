// src/pages/Dashboard.jsx
import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Navigation } from '@/components/Navigation'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { 
  User, 
  Target, 
  Activity, 
  Award, 
  Smartphone,
  Clock,
  TrendingUp,
  Heart,
  Scan,
  Plus
} from 'lucide-react'
import { toast } from 'sonner'
import { useApi } from '@/hooks/useApi'

export default function Dashboard() {
  const [userData, setUserData] = useState(null)
  const [scanHistory, setScanHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const { getScanHistory } = useApi()

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      setLoading(true)
      
      // In a real app, you would fetch this from your backend
      const mockUserData = {
        user: {
          name: "Alex Johnson",
          email: "alex.johnson@example.com",
          avatar: "AJ",
          preferences: {
            goals: ["Weight Management", "Heart Health", "Sustainable Choices"]
          }
        },
        dailySummary: {
          date: new Date().toLocaleDateString(),
          calories: {
            consumed: 1450,
            goal: 2000,
            remaining: 550
          },
          macros: {
            protein: { consumed: 65, goal: 100, unit: "g" },
            carbs: { consumed: 180, goal: 250, unit: "g" },
            fat: { consumed: 45, goal: 65, unit: "g" }
          }
        },
        connectedDevices: [
          { name: "Apple Health", connected: true, lastSync: new Date() },
          { name: "Fitbit Charge 5", connected: true, lastSync: new Date(Date.now() - 3600000) }
        ],
        badges: [
          { id: 1, name: "First Scan", description: "Scan your first product", earned: true },
          { id: 2, name: "Health Explorer", description: "Scan 10 healthy products", earned: true, progress: 100 },
          { id: 3, name: "Eco Warrior", description: "Choose 20 sustainable products", earned: false, progress: 65 }
        ],
        suggestions: [
          {
            id: 1,
            title: "Try Plant-Based Alternatives",
            description: "Based on your scans, consider trying plant-based protein sources",
            action: "Explore"
          },
          {
            id: 2,
            title: "Reduce Sugar Intake",
            description: "Your recent scans show higher sugar consumption",
            action: "Learn More"
          },
          {
            id: 3,
            title: "Local Produce Challenge",
            description: "Join this week's challenge to support local farmers",
            action: "Join"
          }
        ]
      }

      const history = await getScanHistory()
      
      setUserData(mockUserData)
      setScanHistory(history.length > 0 ? history : [
        {
          id: "1",
          productName: "Organic Greek Yogurt",
          brand: "Pure Dairy",
          healthGrade: "A",
          scannedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
          productId: "1"
        },
        {
          id: "2", 
          productName: "Whole Grain Bread",
          brand: "Nature's Best",
          healthGrade: "B",
          scannedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
          productId: "2"
        },
        {
          id: "3",
          productName: "Dark Chocolate",
          brand: "Cocoa Delight", 
          healthGrade: "C",
          scannedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
          productId: "3"
        }
      ])
    } catch (error) {
      toast.error("Failed to load dashboard data")
    } finally {
      setLoading(false)
    }
  }

  const handleAddMeal = () => {
    toast.success("Meal added to your diary!")
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="w-full px-4 py-8 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-4 border-b-2 rounded-full animate-spin border-primary"></div>
                <p className="text-muted-foreground">Loading your dashboard...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!userData) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="w-full px-4 py-8 sm:px-6 lg:px-8">
          <div className="mx-auto text-center max-w-7xl">
            <h1 className="mb-4 text-2xl font-bold font-heading">No Data Available</h1>
            <Button asChild>
              <Link to="/scanner">Start Scanning Products</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const { user, dailySummary, connectedDevices, badges, suggestions } = userData

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="w-full px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="mb-8">
            <h1 className="mb-2 text-3xl font-bold md:text-4xl font-heading">
              Welcome back, {user.name}!
            </h1>
            <p className="text-muted-foreground">
              Track your nutrition, review scans, and achieve your wellness goals
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Main Content */}
            <div className="space-y-6 lg:col-span-2">
              {/* Daily Summary */}
              <Card className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="flex items-center gap-2 text-2xl font-bold font-heading">
                    <Activity className="w-6 h-6 text-primary" />
                    Today's Summary
                  </h2>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{dailySummary.date}</Badge>
                    <Button size="sm" onClick={handleAddMeal}>
                      <Plus className="w-4 h-4 mr-1" />
                      Add Meal
                    </Button>
                  </div>
                </div>

                {/* Calories */}
                <div className="p-4 mb-6 rounded-lg bg-muted/50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Calories</span>
                    <span className="text-2xl font-bold">
                      {dailySummary.calories.consumed} / {dailySummary.calories.goal}
                    </span>
                  </div>
                  <Progress 
                    value={(dailySummary.calories.consumed / dailySummary.calories.goal) * 100} 
                    className="h-3"
                  />
                  <p className="mt-2 text-sm text-muted-foreground">
                    {dailySummary.calories.remaining} calories remaining
                  </p>
                </div>

                {/* Macros */}
                <div className="grid gap-4 md:grid-cols-3">
                  {Object.entries(dailySummary.macros).map(([key, data]) => (
                    <div key={key} className="p-4 rounded-lg bg-muted/50">
                      <p className="mb-2 text-sm capitalize text-muted-foreground">{key}</p>
                      <div className="flex items-baseline gap-1 mb-2">
                        <span className="text-2xl font-bold">{data.consumed}</span>
                        <span className="text-sm text-muted-foreground">/ {data.goal}{data.unit}</span>
                      </div>
                      <Progress 
                        value={(data.consumed / data.goal) * 100} 
                        className="h-2"
                      />
                    </div>
                  ))}
                </div>
              </Card>

              {/* Recent Scans */}
              <Card className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="flex items-center gap-2 text-2xl font-bold font-heading">
                    <Clock className="w-6 h-6 text-primary" />
                    Recent Scans
                  </h2>
                  <Button asChild variant="outline" size="sm">
                    <Link to="/scanner">
                      <Scan className="w-4 h-4 mr-2" />
                      Scan New
                    </Link>
                  </Button>
                </div>

                {scanHistory.length === 0 ? (
                  <div className="py-8 text-center">
                    <Scan className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="mb-2 text-lg font-semibold">No scans yet</h3>
                    <p className="mb-4 text-muted-foreground">Start scanning products to see your history here</p>
                    <Button asChild>
                      <Link to="/scanner">Scan Your First Product</Link>
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {scanHistory.map((scan) => (
                      <div 
                        key={scan.id}
                        className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover-lift"
                      >
                        <div className="flex-1">
                          <p className="font-medium">{scan.productName}</p>
                          <p className="text-sm text-muted-foreground">{scan.brand}</p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {new Date(scan.scannedAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge 
                            variant={
                              scan.healthGrade === 'A' ? 'default' : 
                              scan.healthGrade === 'B' ? 'secondary' : 
                              'outline'
                            }
                          >
                            Grade {scan.healthGrade}
                          </Badge>
                          <Button asChild size="sm" variant="ghost">
                            <Link to={`/product/${scan.productId}`}>View</Link>
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Card>

              {/* AI Suggestions */}
              <Card className="p-6">
                <h2 className="flex items-center gap-2 mb-6 text-2xl font-bold font-heading">
                  <TrendingUp className="w-6 h-6 text-primary" />
                  Personalized Suggestions
                </h2>

                <div className="space-y-4">
                  {suggestions.map((suggestion) => (
                    <div 
                      key={suggestion.id}
                      className="p-4 border rounded-lg border-border bg-card hover-lift"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="mb-1 font-semibold">{suggestion.title}</h3>
                          <p className="text-sm text-muted-foreground">{suggestion.description}</p>
                        </div>
                        <Button size="sm" variant="outline">
                          {suggestion.action}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Profile Card */}
              <Card className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center justify-center w-16 h-16 text-2xl font-bold rounded-full bg-primary/10 text-primary">
                    {user.avatar}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold font-heading">{user.name}</h3>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                  </div>
                </div>

                <div className="pt-4 space-y-2 border-t">
                  <p className="flex items-center gap-2 text-sm font-medium">
                    <Target className="w-4 h-4 text-primary" />
                    Goals
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {user.preferences.goals.map((goal, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {goal}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button className="w-full mt-4" variant="outline" size="sm">
                  <User className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              </Card>

              {/* Connected Devices */}
              <Card className="p-6">
                <h3 className="flex items-center gap-2 mb-4 font-semibold font-heading">
                  <Smartphone className="w-5 h-5 text-primary" />
                  Connected Devices
                </h3>

                <div className="space-y-3">
                  {connectedDevices.map((device, index) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div>
                        <p className="text-sm font-medium">{device.name}</p>
                        {device.lastSync && (
                          <p className="text-xs text-muted-foreground">
                            Last sync: {new Date(device.lastSync).toLocaleTimeString()}
                          </p>
                        )}
                      </div>
                      <Badge variant={device.connected ? "default" : "outline"}>
                        {device.connected ? "Connected" : "Connect"}
                      </Badge>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Badges */}
              <Card className="p-6">
                <h3 className="flex items-center gap-2 mb-4 font-semibold font-heading">
                  <Award className="w-5 h-5 text-primary" />
                  Your Badges
                </h3>

                <div className="space-y-3">
                  {badges.map((badge) => (
                    <div 
                      key={badge.id}
                      className={`p-3 rounded-lg ${
                        badge.earned 
                          ? 'bg-primary/10 border border-primary/20' 
                          : 'bg-muted/50 opacity-60'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg ${
                          badge.earned ? 'bg-primary text-primary-foreground' : 'bg-muted'
                        }`}>
                          <Heart className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">{badge.name}</p>
                          <p className="text-xs text-muted-foreground">{badge.description}</p>
                          {!badge.earned && badge.progress && (
                            <Progress value={badge.progress} className="h-1 mt-2" />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}