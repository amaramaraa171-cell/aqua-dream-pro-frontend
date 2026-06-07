"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAppStore } from "@/lib/store"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Key,
  Package,
  ShieldAlert,
  FolderOpen,
  FileText,
  Cpu,
  Bell,
  Ticket,
  GraduationCap,
  Settings,
  Users,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Droplets,
  ChevronDown,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

const menuItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Licenses", href: "/licenses", icon: Key },
  { name: "Modules", href: "/modules", icon: Package },
  {
    name: "Risk Management",
    icon: ShieldAlert,
    submenu: [
      { name: "Risk Register", href: "/risk/register" },
      { name: "Risk Matrix", href: "/risk/matrix" },
      { name: "FMEA", href: "/risk/fmea" },
      { name: "HAZOP", href: "/risk/hazop" },
    ],
  },
  { name: "Projects", href: "/projects", icon: FolderOpen },
  { name: "Reports", href: "/reports", icon: FileText },
  { name: "Devices", href: "/devices", icon: Cpu },
  { name: "Alerts", href: "/alerts", icon: Bell, badge: "4" },
  { name: "Tickets", href: "/tickets", icon: Ticket },
  { name: "Academy", href: "/academy", icon: GraduationCap },
  { name: "Users", href: "/users", icon: Users },
  { name: "Settings", href: "/settings", icon: Settings },
]

export function Sidebar() {
  const { sidebarCollapsed, toggleSidebar, user, unreadCount } = useAppStore()
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [expandedMenus, setExpandedMenus] = useState<string[]>(["Risk Management"])

  const toggleSubmenu = (name: string) => {
    setExpandedMenus((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    )
  }

  const isActive = (href: string) => pathname === href || pathname?.startsWith(href + "/")

  return (
    <>
      {/* Mobile Toggle */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-50 lg:hidden"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-50 h-screen bg-navy-950 border-r border-navy-800 transition-all duration-300 flex flex-col",
          sidebarCollapsed ? "w-20" : "w-72",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-navy-800">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-aqua-400 to-aqua-600 flex items-center justify-center shrink-0">
              <Droplets className="h-5 w-5 text-white" />
            </div>
            {!sidebarCollapsed && (
              <div className="flex flex-col">
                <span className="text-lg font-bold text-white leading-tight">AQUA DREAM</span>
                <span className="text-[10px] font-semibold text-aqua-400 tracking-widest">PRO v10.0</span>
              </div>
            )}
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="hidden lg:flex text-navy-400 hover:text-white"
            onClick={toggleSidebar}
          >
            {sidebarCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        </div>

        {/* Navigation */}
        <ScrollArea className="flex-1 py-4">
          <nav className="px-3 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon
              const hasSubmenu = item.submenu && item.submenu.length > 0
              const isExpanded = expandedMenus.includes(item.name)

              if (hasSubmenu) {
                return (
                  <div key={item.name}>
                    <button
                      onClick={() => toggleSubmenu(item.name)}
                      className={cn(
                        "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                        "text-navy-300 hover:text-white hover:bg-navy-800",
                        isExpanded && "bg-navy-800/50 text-white"
                      )}
                    >
                      <Icon className="h-5 w-5 shrink-0" />
                      {!sidebarCollapsed && (
                        <>
                          <span className="flex-1 text-left">{item.name}</span>
                          <ChevronDown
                            className={cn(
                              "h-4 w-4 transition-transform",
                              isExpanded && "rotate-180"
                            )}
                          />
                        </>
                      )}
                    </button>
                    {isExpanded && !sidebarCollapsed && (
                      <div className="ml-9 mt-1 space-y-1">
                        {item.submenu?.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className={cn(
                              "block px-3 py-2 rounded-lg text-sm transition-colors",
                              isActive(sub.href)
                                ? "bg-aqua-600/20 text-aqua-400 font-medium"
                                : "text-navy-400 hover:text-white hover:bg-navy-800/50"
                            )}
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )
              }

              return (
                <Link
                  key={item.href}
                  href={item.href || "#"}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors relative",
                    isActive(item.href || "")
                      ? "bg-aqua-600/20 text-aqua-400"
                      : "text-navy-300 hover:text-white hover:bg-navy-800"
                  )}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  {!sidebarCollapsed && (
                    <>
                      <span className="flex-1">{item.name}</span>
                      {item.badge && (
                        <Badge variant="destructive" className="h-5 min-w-[20px] px-1.5 text-[10px]">
                          {item.name === "Alerts" ? unreadCount || item.badge : item.badge}
                        </Badge>
                      )}
                    </>
                  )}
                  {sidebarCollapsed && item.badge && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
                  )}
                </Link>
              )
            })}
          </nav>
        </ScrollArea>

        {/* User Profile */}
        <div className="p-4 border-t border-navy-800">
          <div className={cn("flex items-center gap-3", sidebarCollapsed && "justify-center")}>
            <Avatar className="h-9 w-9 border-2 border-aqua-500/30">
              <AvatarFallback className="bg-aqua-600 text-white text-sm font-bold">
                {user?.avatar || "U"}
              </AvatarFallback>
            </Avatar>
            {!sidebarCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{user?.name || "User"}</p>
                <p className="text-xs text-navy-400 capitalize">{user?.role?.replace("_", " ")}</p>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  )
}