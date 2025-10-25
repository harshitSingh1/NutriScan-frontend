// src/pages/Profile.jsx
import React, { useState, useEffect } from 'react'
import { Navigation } from '@/components/Navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Input } from '@/components/ui/input'
import { useAuth } from '@/contexts/AuthContext'
import { useApi } from '@/hooks/useApi'
import { 
  User, 
  Settings, 
  Target, 
  Award, 
  Scan,
  Edit3,
  Save,
  X,
  Calendar,
  TrendingUp
} from 'lucide-react'
import { toast } from 'sonner'

export default function Profile() {
  const { user } = useAuth()
  const { getScanHistory } = useApi()
  const [scanHistory, setScanHistory] = useState([])
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({
    username: '',
    email: ''
  })

  useEffect(() => {
    if (user) {
      loadUserData()
      setEditForm({
        username: user.username || '',
        email: user.email || ''
      })
    }
  }, [user])

  const loadUserData = async () => {
    const scans = await getScanHistory()
    setScanHistory(scans)
  }

  const handleSaveProfile = () => {
    // In a real app, you'd make an API call to update the profile
    toast.success('Profile updated successfully!')
    setIsEditing(false)
  }

  const handleCancelEdit = () => {
    setEditForm({
      username: user.username || '',
      email: user.email || ''
    })
    setIsEditing(false)
  }

  const stats = {
    totalScans: scanHistory.length,
    averageScore: scanHistory.length > 0 
      ? Math.round(scanHistory.reduce((acc, scan) => acc + (scan.product?.score || 50), 0) / scanHistory.length)
      : 0,
    topCategory: scanHistory.length > 0 ? 'Snacks' : 'None',
    joinedDate: user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Recently'
  }

  const goals = [
    { name: 'Health Score', current: stats.averageScore, target: 80, progress: Math.min(100, (stats.averageScore / 80) * 100) },
    { name: 'Monthly Scans', current: stats.totalScans, target: 30, progress: Math.min(100, (stats.totalScans / 30) * 100) },
    { name: 'Sustainable Choices', current: 45, target: 100, progress: 45 }
  ]

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container px-4 py-20 text-center">
          <h1 className="mb-4 text-3xl font-bold font-heading">Please Sign In</h1>
          <p className="text-muted-foreground">You need to be signed in to view your profile</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container max-w-6xl px-4 py-8">
        {/* Header */}
        <div className="flex flex-col items-start justify-between mb-8 md:flex-row md:items-center">
          <div>
            <h1 className="mb-2 text-3xl font-bold md:text-4xl font-heading">Your Profile</h1>
            <p className="text-muted-foreground">Manage your account and track your progress</p>
          </div>
          <Button
            variant={isEditing ? "outline" : "default"}
            onClick={() => setIsEditing(!isEditing)}
            className="mt-4 md:mt-0"
          >
            {isEditing ? (
              <X className="w-4 h-4 mr-2" />
            ) : (
              <Edit3 className="w-4 h-4 mr-2" />
            )}
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Content */}
          <div className="space-y-6 lg:col-span-2">
            {/* Profile Information */}
            <Card className="p-6">
              <h2 className="flex items-center gap-2 mb-6 text-2xl font-bold font-heading">
                <User className="w-6 h-6 text-primary" />
                Personal Information
              </h2>

              {isEditing ? (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="username" className="text-sm font-medium">
                      Username
                    </label>
                    <Input
                      id="username"
                      value={editForm.username}
                      onChange={(e) => setEditForm(prev => ({ ...prev, username: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">
                      Email
                    </label>
                    <Input
                      id="email"
                      type="email"
                      value={editForm.email}
                      onChange={(e) => setEditForm(prev => ({ ...prev, email: e.target.value }))}
                    />
                  </div>
                  <div className="flex gap-2 pt-2">
                    <Button onClick={handleSaveProfile} className="flex-1">
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </Button>
                    <Button onClick={handleCancelEdit} variant="outline" className="flex-1">
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-20 h-20 text-3xl font-bold rounded-full bg-primary/10 text-primary">
                      {user.username?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="text-2xl font-semibold font-heading">{user.username}</h3>
                      <p className="text-muted-foreground">{user.email}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          Joined {stats.joinedDate}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </Card>

            {/* Progress Goals */}
            <Card className="p-6">
              <h2 className="flex items-center gap-2 mb-6 text-2xl font-bold font-heading">
                <Target className="w-6 h-6 text-primary" />
                Your Goals
              </h2>

              <div className="space-y-6">
                {goals.map((goal, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">{goal.name}</span>
                      <span className="text-sm text-muted-foreground">
                        {goal.current} / {goal.target}
                      </span>
                    </div>
                    <Progress value={goal.progress} className="h-3" />
                    <div className="flex justify-between mt-1 text-xs text-muted-foreground">
                      <span>Progress</span>
                      <span>{Math.round(goal.progress)}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Recent Activity */}
            <Card className="p-6">
              <h2 className="flex items-center gap-2 mb-6 text-2xl font-bold font-heading">
                <TrendingUp className="w-6 h-6 text-primary" />
                Recent Activity
              </h2>

              {scanHistory.length > 0 ? (
                <div className="space-y-4">
                  {scanHistory.slice(0, 5).map((scan) => (
                    <div key={scan._id} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <Scan className="w-4 h-4 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{scan.product?.name || 'Unknown Product'}</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(scan.scannedAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <Badge variant="secondary">
                        Score: {scan.product?.score || 'N/A'}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center">
                  <Scan className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">No scan history yet</p>
                  <Button asChild className="mt-4">
                    <a href="/scanner">Start Scanning</a>
                  </Button>
                </div>
              )}
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Stats Overview */}
            <Card className="p-6">
              <h3 className="flex items-center gap-2 mb-4 text-lg font-semibold font-heading">
                <Award className="w-5 h-5 text-primary" />
                Your Stats
              </h3>

              <div className="space-y-4">
                <div className="p-4 text-center rounded-lg bg-primary/5">
                  <div className="text-3xl font-bold text-primary">{stats.totalScans}</div>
                  <div className="text-sm text-muted-foreground">Total Scans</div>
                </div>

                <div className="p-4 text-center rounded-lg bg-secondary/5">
                  <div className="text-3xl font-bold text-secondary">{stats.averageScore}</div>
                  <div className="text-sm text-muted-foreground">Average Score</div>
                </div>

                <div className="p-4 text-center rounded-lg bg-warning/5">
                  <div className="text-3xl font-bold text-warning">{stats.topCategory}</div>
                  <div className="text-sm text-muted-foreground">Top Category</div>
                </div>
              </div>
            </Card>

            {/* Achievements */}
            <Card className="p-6">
              <h3 className="mb-4 text-lg font-semibold font-heading">Achievements</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <div className="p-2 rounded-lg bg-primary text-primary-foreground">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">First Scan</p>
                    <p className="text-xs text-muted-foreground">Complete your first product scan</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 opacity-60">
                  <div className="p-2 rounded-lg bg-muted">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Health Explorer</p>
                    <p className="text-xs text-muted-foreground">Scan 10 different products</p>
                    <Progress value={60} className="h-1 mt-2" />
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 opacity-60">
                  <div className="p-2 rounded-lg bg-muted">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Eco Warrior</p>
                    <p className="text-xs text-muted-foreground">Scan 20 sustainable products</p>
                    <Progress value={30} className="h-1 mt-2" />
                  </div>
                </div>
              </div>
            </Card>

            {/* Settings */}
            <Card className="p-6">
              <h3 className="flex items-center gap-2 mb-4 text-lg font-semibold font-heading">
                <Settings className="w-5 h-5 text-primary" />
                Preferences
              </h3>
              <div className="space-y-2">
                <Button variant="outline" className="justify-start w-full">
                  Dietary Preferences
                </Button>
                <Button variant="outline" className="justify-start w-full">
                  Notifications
                </Button>
                <Button variant="outline" className="justify-start w-full">
                  Privacy Settings
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}