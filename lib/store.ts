"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export type UserRole = "super_admin" | "company_admin" | "plant_manager" | "engineer" | "operator" | "viewer"

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  companyId: string
  avatar?: string
  mfaEnabled: boolean
}

export interface Company {
  id: string
  name: string
  plan: "basic" | "pro" | "enterprise"
  modules: string[]
  maxUsers: number
  subscriptionStatus: "active" | "suspended" | "cancelled"
  expiresAt: string
}

export interface License {
  id: string
  key: string
  companyId: string
  deviceId: string
  type: "basic" | "pro" | "enterprise"
  modules: string[]
  status: "active" | "suspended" | "expired" | "revoked"
  issuedAt: string
  expiresAt: string
  maxDevices: number
}

export interface Risk {
  id: string
  projectId: string
  riskId: string
  description: string
  owner: string
  status: "open" | "mitigated" | "closed" | "accepted"
  probability: number
  impact: number
  riskScore: number
  mitigationPlan: string
  createdAt: string
}

export interface FMEAItem {
  id: string
  projectId: string
  function: string
  failureMode: string
  failureEffect: string
  severity: number
  occurrence: number
  detection: number
  rpn: number
  action: string
  actionTaken: string
}

export interface HAZOPItem {
  id: string
  projectId: string
  node: string
  designIntent: string
  guideWord: string
  deviation: string
  causes: string
  consequences: string
  safeguards: string
  recommendations: string
  riskRanking: string
}

export interface Module {
  id: string
  name: string
  code: string
  description: string
  priceMonthly: number
  priceYearly: number
  category: string
  icon: string
  features: string[]
  isActive: boolean
}

export interface Project {
  id: string
  companyId: string
  name: string
  type: string
  location: string
  status: string
  createdAt: string
}

export interface Ticket {
  id: string
  companyId: string
  userId: string
  title: string
  description: string
  priority: "critical" | "high" | "medium" | "low"
  status: "open" | "in_progress" | "resolved" | "closed"
  category: string
  createdAt: string
}

export interface Device {
  id: string
  companyId: string
  projectId: string
  name: string
  type: "plc" | "scada" | "iot_sensor" | "edge_device"
  deviceUuid: string
  connectionStatus: "online" | "offline" | "warning"
  lastReading: any
  lastSeen: string
  firmwareVersion: string
}

export interface Alert {
  id: string
  companyId: string
  title: string
  message: string
  severity: "critical" | "high" | "medium" | "low"
  source: string
  acknowledged: boolean
  createdAt: string
}

interface AppState {
  user: User | null
  company: Company | null
  isAuthenticated: boolean
  sidebarCollapsed: boolean
  notifications: Alert[]
  unreadCount: number
  currentPage: string

  setUser: (user: User | null) => void
  setCompany: (company: Company | null) => void
  login: (user: User, company: Company) => void
  logout: () => void
  toggleSidebar: () => void
  addNotification: (alert: Alert) => void
  markNotificationRead: (id: string) => void
  markAllRead: () => void
  setCurrentPage: (page: string) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      user: null,
      company: null,
      isAuthenticated: false,
      sidebarCollapsed: false,
      notifications: [],
      unreadCount: 0,
      currentPage: "dashboard",

      setUser: (user) => set({ user }),
      setCompany: (company) => set({ company }),

      login: (user, company) => set({
        user,
        company,
        isAuthenticated: true,
      }),

      logout: () => set({
        user: null,
        company: null,
        isAuthenticated: false,
        notifications: [],
        unreadCount: 0,
        currentPage: "dashboard",
      }),

      toggleSidebar: () => set((state) => ({
        sidebarCollapsed: !state.sidebarCollapsed,
      })),

      addNotification: (alert) => set((state) => ({
        notifications: [alert, ...state.notifications],
        unreadCount: state.unreadCount + 1,
      })),

      markNotificationRead: (id) => set((state) => {
        const updated = state.notifications.map((n) =>
          n.id === id ? { ...n, acknowledged: true } : n
        )
        return {
          notifications: updated,
          unreadCount: updated.filter((n) => !n.acknowledged).length,
        }
      }),

      markAllRead: () => set((state) => ({
        notifications: state.notifications.map((n) => ({ ...n, acknowledged: true })),
        unreadCount: 0,
      })),

      setCurrentPage: (page) => set({ currentPage: page }),
    }),
    {
      name: "aqua-dream-pro-storage",
    }
  )
)