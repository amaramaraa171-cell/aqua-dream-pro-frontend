"use client"

import { useState } from "react"
import { useAppStore } from "@/lib/store"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import {
  Settings, User, Bell, Shield, Globe, Palette, Save,
} from "lucide-react"
import toast from "react-hot-toast"

export default function SettingsPage() {
  const { user } = useAppStore()
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    push: true,
    whatsapp: false,
  })

  const saveSettings = () => {
    toast.success("Settings saved successfully!")
  }

  return (
    <>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Settings</h1>
          <p className="text-navy-400 mt-1">Manage your account and platform preferences</p>
        </div>

        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="bg-navy-900 border border-navy-800">
            <TabsTrigger value="profile" className="data-[state=active]:bg-aqua-600 data-[state=active]:text-white">
              <User className="h-4 w-4 mr-2" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="notifications" className="data-[state=active]:bg-aqua-600 data-[state=active]:text-white">
              <Bell className="h-4 w-4 mr-2" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="security" className="data-[state=active]:bg-aqua-600 data-[state=active]:text-white">
              <Shield className="h-4 w-4 mr-2" />
              Security
            </TabsTrigger>
            <TabsTrigger value="appearance" className="data-[state=active]:bg-aqua-600 data-[state=active]:text-white">
              <Palette className="h-4 w-4 mr-2" />
              Appearance
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="mt-6">
            <Card className="bg-navy-900/50 border-navy-800">
              <CardHeader>
                <CardTitle className="text-white">Profile Information</CardTitle>
                <CardDescription className="text-navy-400">Update your personal details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-navy-300">Full Name</Label>
                    <Input defaultValue={user?.name} className="bg-navy-950 border-navy-700 text-white" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-navy-300">Email</Label>
                    <Input defaultValue={user?.email} className="bg-navy-950 border-navy-700 text-white" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-navy-300">Company</Label>
                  <Input defaultValue="DesalTech Solutions" disabled className="bg-navy-950 border-navy-700 text-navy-400" />
                </div>
                <Button onClick={saveSettings}>
                  <Save className="h-4 w-4 mr-2" />
                  Save Changes
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="mt-6">
            <Card className="bg-navy-900/50 border-navy-800">
              <CardHeader>
                <CardTitle className="text-white">Notification Preferences</CardTitle>
                <CardDescription className="text-navy-400">Choose how you want to be notified</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {Object.entries(notifications).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between py-3">
                    <div>
                      <p className="text-white font-medium capitalize">{key} Notifications</p>
                      <p className="text-sm text-navy-400">Receive alerts via {key}</p>
                    </div>
                    <Switch
                      checked={value}
                      onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, [key]: checked }))}
                    />
                  </div>
                ))}
                <Separator className="bg-navy-800" />
                <Button onClick={saveSettings}>
                  <Save className="h-4 w-4 mr-2" />
                  Save Preferences
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="mt-6">
            <Card className="bg-navy-900/50 border-navy-800">
              <CardHeader>
                <CardTitle className="text-white">Security Settings</CardTitle>
                <CardDescription className="text-navy-400">Manage your account security</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-white font-medium">Two-Factor Authentication</p>
                    <p className="text-sm text-navy-400">Add an extra layer of security</p>
                  </div>
                  <Switch defaultChecked={user?.mfaEnabled} />
                </div>
                <Separator className="bg-navy-800" />
                <div className="space-y-2">
                  <Label className="text-navy-300">Current Password</Label>
                  <Input type="password" className="bg-navy-950 border-navy-700 text-white" />
                </div>
                <div className="space-y-2">
                  <Label className="text-navy-300">New Password</Label>
                  <Input type="password" className="bg-navy-950 border-navy-700 text-white" />
                </div>
                <Button onClick={saveSettings}>
                  <Save className="h-4 w-4 mr-2" />
                  Update Security
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="appearance" className="mt-6">
            <Card className="bg-navy-900/50 border-navy-800">
              <CardHeader>
                <CardTitle className="text-white">Appearance</CardTitle>
                <CardDescription className="text-navy-400">Customize the platform look and feel</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-white font-medium">Dark Mode</p>
                    <p className="text-sm text-navy-400">Use dark theme across the platform</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-white font-medium">Compact Sidebar</p>
                    <p className="text-sm text-navy-400">Reduce sidebar width</p>
                  </div>
                  <Switch />
                </div>
                <Button onClick={saveSettings}>
                  <Save className="h-4 w-4 mr-2" />
                  Save Appearance
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </>
  )
}