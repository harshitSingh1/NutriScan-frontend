import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Navigation } from '@/components/Navigation'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { ProductCard } from '@/components/ProductCard'
import { ScoreBadge } from '@/components/ScoreBadge'
import { useApi } from '@/hooks/useApi'
import { useAuth } from '@/contexts/AuthContext'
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
  Calendar,
  Zap,
  Leaf
} from 'lucide-react'

export default function Dashboard() {
  const [scanHistory, setScanHistory] = useState([])
  const [userProfile, setUserProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const { getScanHistory, getUserProfile } = useApi()
  const { user } = useAuth()

  useEffect(() => {
    if (user) {
      loadUserData()
    }
  }, [user])

  const loadUserData = async () => {
    try {
      setLoading(true)
      const [scans, profile] = await Promise.all([
        getScanHistory(),
        getUserProfile()
      ])
      setScanHistory(scans)
      setUserProfile(profile)
    } catch (error) {
      console.error('Error loading user data:', error)
    } finally {
      setLoading(false)
    }
  }

  // Helper function to get health grade from score
  const getHealthGrade = (score) => {
    if (!score) return 'N/A'
    if (score >= 85) return 'A'
    if (score >= 70) return 'B'
    if (score >= 50) return 'C'
    if (score >= 30) return 'D'
    return 'E'
  }

  // Calculate dashboard statistics
  const calculateStats = () => {
    const totalScans = scanHistory.length
    const averageScore = totalScans > 0 
      ? Math.round(scanHistory.reduce((acc, scan) => acc + (scan.product?.score || scan.product?.Score || 50), 0) / totalScans)
      : 0

    // Count scans by category
    const categoryCounts = {}
    scanHistory.forEach(scan => {
      const category = scan.product?.categories_tags?.[0]?.replace('en:', '') || 'Other'
      categoryCounts[category] = (categoryCounts[category] || 0) + 1
    })

    const topCategory = Object.keys(categoryCounts).length > 0 
      ? Object.entries(categoryCounts).sort((a, b) => b[1] - a[1])[0][0]
      : 'None'

    // Calculate weekly progress
    const oneWeekAgo = new Date()
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7)
    const weeklyScans = scanHistory.filter(scan => 
      new Date(scan.scannedAt) > oneWeekAgo
    ).length

    return {
      totalScans,
      averageScore,
      topCategory,
      weeklyScans,
      joinedDate: user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Recently'
    }
  }

  const stats = calculateStats()

  // Mock data for demonstration (will be replaced with real data)
  const dailySummary = {
    date: new Date().toLocaleDateString(),
    calories: {
      consumed: 1450,
      goal: 2000,
      remaining: 550
    },
    macros: {
      protein: { consumed: 65, goal: 100, unit: 'g' },
      carbs: { consumed: 180, goal: 250, unit: 'g' },
      fat: { consumed: 45, goal: 70, unit: 'g' }
    }
  }

  const suggestions = [
    {
      id: 1,
      title: "Increase Protein Intake",
      description: "Try adding more lean protein sources to your diet",
      action: "Learn More",
      icon: Zap
    },
    {
      id: 2,
      title: "Choose More Whole Foods",
      description: "Focus on less processed options for better nutrition",
      action: "Find Alternatives",
      icon: Leaf
    }
  ]

  const connectedDevices = [
    { name: "Apple Health", lastSync: new Date(), connected: true },
    { name: "Google Fit", lastSync: null, connected: false }
  ]

  const badges = [
    { 
      id: 1, 
      name: "First Scan", 
      description: "Complete your first product scan", 
      earned: stats.totalScans > 0,
      icon: Scan
    },
    { 
      id: 2, 
      name: "Health Explorer", 
      description: "Scan 10 different products", 
      earned: stats.totalScans >= 10,
      progress: Math.min(100, (stats.totalScans / 10) * 100),
      icon: Target
    },
    { 
      id: 3, 
      name: "Eco Warrior", 
      description: "Scan 20 sustainable products", 
      earned: false, 
      progress: 30,
      icon: Leaf
    }
  ]

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container px-4 py-20 text-center">
          <h1 className="mb-4 text-3xl font-bold font-heading">Please Sign In</h1>
          <p className="mb-6 text-muted-foreground">
            You need to be signed in to view your dashboard
          </p>
          <Button asChild size="lg">
            <Link to="/login">Sign In</Link>
          </Button>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container px-4 py-20 text-center">
          <div className="w-12 h-12 mx-auto border-b-2 rounded-full animate-spin border-primary"></div>
          <p className="mt-4 text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold md:text-4xl font-heading">
            Welcome back, {user.username}!
          </h1>
          <p className="text-muted-foreground">
            Track your nutrition, review scans, and achieve your wellness goals
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Content */}
          <div className="space-y-6 lg:col-span-2">
            {/* Stats Overview */}
            <div className="grid gap-4 md:grid-cols-3">
              <Card className="p-6 text-center hover-lift">
                <div className="flex justify-center mb-3">
                  <div className="p-3 rounded-full bg-primary/10">
                    <Scan className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div className="text-2xl font-bold text-primary">{stats.totalScans}</div>
                <p className="text-sm text-muted-foreground">Total Scans</p>
                <div className="mt-2 text-xs text-success">
                  +{stats.weeklyScans} this week
                </div>
              </Card>

              <Card className="p-6 text-center hover-lift">
                <div className="flex justify-center mb-3">
                  <div className="p-3 rounded-full bg-secondary/10">
                    <Activity className="w-6 h-6 text-secondary" />
                  </div>
                </div>
                <div className="text-2xl font-bold text-secondary">{stats.averageScore}</div>
                <p className="text-sm text-muted-foreground">Avg Health Score</p>
                <ScoreBadge 
                  grade={getHealthGrade(stats.averageScore)} 
                  score={stats.averageScore}
                  size="sm"
                  className="justify-center mt-2"
                />
              </Card>

              <Card className="p-6 text-center hover-lift">
                <div className="flex justify-center mb-3">
                  <div className="p-3 rounded-full bg-warning/10">
                    <Award className="w-6 h-6 text-warning" />
                  </div>
                </div>
                <div className="text-lg font-bold capitalize text-warning">{stats.topCategory}</div>
                <p className="text-sm text-muted-foreground">Top Category</p>
                <div className="mt-2 text-xs text-muted-foreground">
                  Most scanned
                </div>
              </Card>
            </div>

            {/* Daily Summary */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="flex items-center gap-2 text-2xl font-bold font-heading">
                  <Activity className="w-6 h-6 text-primary" />
                  Today's Summary
                </h2>
                <Badge variant="secondary">{dailySummary.date}</Badge>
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
                  <Link to="/scanner">Scan New</Link>
                </Button>
              </div>

              {scanHistory.length > 0 ? (
                <div className="space-y-4">
                  {scanHistory.slice(0, 5).map((scan) => (
                    <div 
                      key={scan._id}
                      className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover-lift"
                    >
                      <div className="flex items-center flex-1 gap-4">
                        <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                          {scan.product?.image_url ? (
                            <img 
                              src={scan.product.image_url} 
                              alt={scan.product.product_name}
                              className="object-cover w-full h-full rounded-lg"
                            />
                          ) : (
                            <Scan className="w-6 h-6 text-primary" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">
                            {scan.product?.product_name || 'Unknown Product'}
                          </p>
                          <p className="text-sm truncate text-muted-foreground">
                            {scan.product?.brands || 'Unknown Brand'}
                          </p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {new Date(scan.scannedAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <ScoreBadge 
                          grade={getHealthGrade(scan.product?.score || scan.product?.Score)} 
                          score={scan.product?.score || scan.product?.Score}
                          size="sm"
                        />
                        <Button asChild size="sm" variant="ghost">
                          <Link to={`/product/${scan.product?.code || scan.product?.barcode || scan._id}`}>
                            View
                          </Link>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center">
                  <Scan className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="mb-4 text-muted-foreground">No scans yet</p>
                  <Button asChild>
                    <Link to="/scanner">Start Scanning</Link>
                  </Button>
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
                {suggestions.map((suggestion) => {
                  const Icon = suggestion.icon
                  return (
                    <div 
                      key={suggestion.id}
                      className="flex items-start gap-4 p-4 border rounded-lg border-border bg-card hover-lift"
                    >
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="mb-1 font-semibold">{suggestion.title}</h3>
                        <p className="text-sm text-muted-foreground">{suggestion.description}</p>
                      </div>
                      <Button size="sm" variant="outline">
                        {suggestion.action}
                      </Button>
                    </div>
                  )
                })}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Card */}
            <Card className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center justify-center w-16 h-16 text-2xl font-bold rounded-full bg-primary/10 text-primary">
                  {user.username?.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold font-heading">{user.username}</h3>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>
              </div>

              <div className="pt-4 space-y-3 border-t">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Member since {stats.joinedDate}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Scan className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{stats.totalScans} total scans</span>
                </div>
              </div>

              <Button asChild className="w-full mt-4" variant="outline" size="sm">
                <Link to="/profile">
                  <User className="w-4 h-4 mr-2" />
                  View Profile
                </Link>
              </Button>
            </Card>

            {/* Health Goals */}
            <Card className="p-6">
              <h3 className="flex items-center gap-2 mb-4 font-semibold font-heading">
                <Target className="w-5 h-5 text-primary" />
                Health Goals
              </h3>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2 text-sm">
                    <span>Weekly Scans</span>
                    <span>{stats.weeklyScans} / 5</span>
                  </div>
                  <Progress 
                    value={Math.min(100, (stats.weeklyScans / 5) * 100)} 
                    className="h-2"
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-2 text-sm">
                    <span>Avg Health Score</span>
                    <span>{stats.averageScore} / 80</span>
                  </div>
                  <Progress 
                    value={Math.min(100, (stats.averageScore / 80) * 100)} 
                    className="h-2"
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-2 text-sm">
                    <span>Variety Score</span>
                    <span>65%</span>
                  </div>
                  <Progress value={65} className="h-2" />
                </div>
              </div>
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
                          Last sync: {device.lastSync.toLocaleTimeString()}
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
                {badges.map((badge) => {
                  const Icon = badge.icon
                  return (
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
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">{badge.name}</p>
                          <p className="text-xs text-muted-foreground">{badge.description}</p>
                          {!badge.earned && badge.progress && (
                            <div className="mt-2">
                              <Progress value={badge.progress} className="h-1" />
                              <p className="mt-1 text-xs text-muted-foreground">
                                {Math.round(badge.progress)}% complete
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}