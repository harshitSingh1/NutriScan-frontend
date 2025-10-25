import React, { useState } from 'react'
import { Navigation } from '@/components/Navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { useAuth } from '@/contexts/AuthContext'
import { 
  Settings as SettingsIcon, // Rename the import
  Bell, 
  Shield, 
  Eye,
  Download,
  Trash2,
  Save
} from 'lucide-react'
import { toast } from 'sonner'

export default function Settings() {
  const { user, logout } = useAuth()
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    weeklyReport: false,
    productUpdates: true
  })

  const [privacy, setPrivacy] = useState({
    profilePublic: true,
    showScanHistory: true,
    dataSharing: false
  })

  const [dietaryPreferences, setDietaryPreferences] = useState({
    vegetarian: false,
    vegan: false,
    glutenFree: false,
    dairyFree: false,
    nutFree: false
  })

  const handleSaveSettings = () => {
    toast.success('Settings saved successfully!')
  }

  const handleExportData = () => {
    toast.success('Data export started. You will receive an email shortly.')
  }

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      toast.error('Account deletion would be processed here')
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container px-4 py-20 text-center">
          <h1 className="mb-4 text-3xl font-bold font-heading">Please Sign In</h1>
          <p className="text-muted-foreground">You need to be signed in to access settings</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container max-w-4xl px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold md:text-4xl font-heading">Settings</h1>
          <p className="text-muted-foreground">Manage your account preferences and privacy settings</p>
        </div>

        <div className="space-y-6">
          {/* Notifications */}
          <Card className="p-6">
            <h2 className="flex items-center gap-2 mb-6 text-2xl font-bold font-heading">
              <Bell className="w-6 h-6 text-primary" />
              Notifications
            </h2>

            <div className="space-y-4">
              {Object.entries(notifications).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium capitalize">{key.replace(/([A-Z])/g, ' $1')}</p>
                    <p className="text-sm text-muted-foreground">
                      {key === 'email' && 'Receive email notifications'}
                      {key === 'push' && 'Push notifications on your device'}
                      {key === 'weeklyReport' && 'Weekly health report summary'}
                      {key === 'productUpdates' && 'Updates about scanned products'}
                    </p>
                  </div>
                  <Switch
                    checked={value}
                    onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, [key]: checked }))}
                  />
                </div>
              ))}
            </div>
          </Card>

          {/* Privacy */}
          <Card className="p-6">
            <h2 className="flex items-center gap-2 mb-6 text-2xl font-bold font-heading">
              <Shield className="w-6 h-6 text-primary" />
              Privacy
            </h2>

            <div className="space-y-4">
              {Object.entries(privacy).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium capitalize">{key.replace(/([A-Z])/g, ' $1')}</p>
                    <p className="text-sm text-muted-foreground">
                      {key === 'profilePublic' && 'Make your profile visible to other users'}
                      {key === 'showScanHistory' && 'Show your scan history on your profile'}
                      {key === 'dataSharing' && 'Share anonymous data for research purposes'}
                    </p>
                  </div>
                  <Switch
                    checked={value}
                    onCheckedChange={(checked) => setPrivacy(prev => ({ ...prev, [key]: checked }))}
                  />
                </div>
              ))}
            </div>
          </Card>

          {/* Dietary Preferences */}
          <Card className="p-6">
            <h2 className="flex items-center gap-2 mb-6 text-2xl font-bold font-heading">
              <Eye className="w-6 h-6 text-primary" />
              Dietary Preferences & Allergies
            </h2>

            <div className="grid gap-4 md:grid-cols-2">
              {Object.entries(dietaryPreferences).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between p-3 border rounded-lg">
                  <span className="font-medium capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                  <Switch
                    checked={value}
                    onCheckedChange={(checked) => setDietaryPreferences(prev => ({ ...prev, [key]: checked }))}
                  />
                </div>
              ))}
            </div>
          </Card>

          {/* Data Management */}
          <Card className="p-6">
            <h2 className="mb-6 text-2xl font-bold font-heading">Data Management</h2>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                <div>
                  <p className="font-medium">Export Your Data</p>
                  <p className="text-sm text-muted-foreground">
                    Download all your scan history and personal data
                  </p>
                </div>
                <Button onClick={handleExportData} variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>

              <div className="flex items-center justify-between p-4 rounded-lg bg-destructive/10">
                <div>
                  <p className="font-medium text-destructive">Delete Account</p>
                  <p className="text-sm text-muted-foreground">
                    Permanently delete your account and all data
                  </p>
                </div>
                <Button onClick={handleDeleteAccount} variant="destructive">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </Button>
              </div>
            </div>
          </Card>

          {/* Preferences Section */}
          <Card className="p-6">
            <h2 className="flex items-center gap-2 mb-6 text-2xl font-bold font-heading">
              <SettingsIcon className="w-6 h-6 text-primary" /> {/* Use the renamed import */}
              Preferences
            </h2>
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

          {/* Actions */}
          <div className="flex gap-4">
            <Button onClick={handleSaveSettings} size="lg" className="flex-1">
              <Save className="w-4 h-4 mr-2" />
              Save Settings
            </Button>
            <Button onClick={logout} variant="outline" size="lg">
              Sign Out
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}