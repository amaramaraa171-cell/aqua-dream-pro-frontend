import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(date))
}

export function formatCurrency(amount: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(amount)
}

export function generateLicenseKey(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
  let key = "ADP-"
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      key += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    if (i < 3) key += "-"
  }
  return key
}

export function calculateRPN(severity: number, occurrence: number, detection: number): number {
  return severity * occurrence * detection
}

export function getRiskLevel(score: number): { level: string; color: string } {
  if (score <= 4) return { level: "Low", color: "bg-emerald-500" }
  if (score <= 9) return { level: "Medium", color: "bg-yellow-500" }
  if (score <= 16) return { level: "High", color: "bg-orange-500" }
  return { level: "Critical", color: "bg-red-500" }
}

export function calculateRiskScore(probability: number, impact: number): number {
  return probability * impact
}