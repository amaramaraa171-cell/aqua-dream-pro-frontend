"use client"

import { useAppStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Bell,
  Search,
  LogOut,
  Moon,
  Sun,
  Settings,
  User,
} from "lucide-react"
import { useState } from "react"

export function Header() {
  const { user, logout, notifications, unreadCount, markAllRead } = useAppStore()
  const [showNotifications, setShowNotifications] = useState(false)
  const [darkMode, setDarkMode] = useState(true)

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    document.documentElement.classList.toggle("dark")
  }

  return (
    <header className="sticky top-0 z-30 h-16 bg-navy-950/80 backdrop-blur-xl border-b border-navy-800 flex items-center justify-between px-6">
      {/* Search */}
      <div className="flex items-center gap-4 flex-1">
        <div className="relative max-w-md w-full hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-400" />
          <input
            type="text"
            placeholder="Search projects, risks, devices..."
            className="w-full h-10 pl-10 pr-4 rounded-lg bg-navy-900 border border-navy-700 text-sm text-white placeholder:text-navy-500 focus:outline-none focus:ring-2 focus:ring-aqua-500/50"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        {/* Dark Mode Toggle */}
        <Button variant="ghost" size="icon" className="text-navy-400 hover:text-white" onClick={toggleDarkMode}>
          {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </Button>

        {/* Notifications */}
        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            className="text-navy-400 hover:text-white relative"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            )}
          </Button>

          {showNotifications && (
            <div className="absolute right-0 top-full mt-2 w-80 bg-navy-900 border border-navy-700 rounded-xl shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b border-navy-800">
                <h3 className="text-sm font-semibold text-white">Notifications</h3>
                <Button variant="ghost" size="sm" className="text-xs text-aqua-400 hover:text-aqua-300" onClick={markAllRead}>
                  Mark all read
                </Button>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {notifications.length === 0 ? (
                  <p className="p-4 text-sm text-navy-400 text-center">No notifications</p>
                ) : (
                  notifications.map((alert) => (
                    <div
                      key={alert.id}
                      className={`p-3 border-b border-navy-800/50 hover:bg-navy-800/50 transition-colors ${
                        !alert.acknowledged ? "bg-navy-800/20" : ""
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        <span
                          className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                            alert.severity === "critical"
                              ? "bg-red-500"
                              : alert.severity === "high"
                              ? "bg-orange-500"
                              : alert.severity === "medium"
                              ? "bg-yellow-500"
                              : "bg-blue-500"
                          }`}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-white truncate">{alert.title}</p>
                          <p className="text-xs text-navy-400 mt-0.5">{alert.message}</p>
                          <p className="text-[10px] text-navy-500 mt-1">{alert.source}</p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Menu */}
        <div className="flex items-center gap-3 pl-3 border-l border-navy-800">
          <div className="hidden md:block text-right">
            <p className="text-sm font-medium text-white">{user?.name}</p>
            <p className="text-xs text-navy-400 capitalize">{user?.role?.replace("_", " ")}</p>
          </div>
          <Avatar className="h-9 w-9 border-2 border-aqua-500/30 cursor-pointer">
            <AvatarFallback className="bg-aqua-600 text-white text-sm font-bold">
              {user?.avatar || "U"}
            </AvatarFallback>
          </Avatar>
          <Button variant="ghost" size="icon" className="text-navy-400 hover:text-red-400" onClick={logout}>
            <LogOut className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  )
}