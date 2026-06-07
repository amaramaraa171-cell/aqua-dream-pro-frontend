"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAppStore } from "@/lib/store"
import { mockUsers, mockCompanies } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Droplets, Eye, EyeOff, Shield, Zap, Globe } from "lucide-react"
import toast from "react-hot-toast"

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAppStore()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const user = mockUsers.find((u) => u.email === email)
    if (user) {
      const company = mockCompanies.find((c) => c.id === user.companyId)
      if (company) {
        login(user, company)
        toast.success(`Welcome back, ${user.name}!`)
        router.push("/dashboard")
      }
    } else {
      toast.error("Invalid credentials")
    }

    setLoading(false)
  }

  // Quick login buttons for demo
  const quickLogin = (email: string) => {
    setEmail(email)
    setPassword("password")
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex flex-col justify-center px-8 sm:px-12 lg:px-16 xl:px-24 bg-navy-950">
        <div className="max-w-md w-full mx-auto">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-aqua-400 to-aqua-600 flex items-center justify-center">
              <Droplets className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">AQUA DREAM</h1>
              <p className="text-xs text-aqua-400 font-semibold tracking-widest">PRO v10.0</p>
            </div>
          </Link>

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">Welcome back</h2>
            <p className="text-navy-400">Sign in to your enterprise account</p>
          </div>

          {/* Quick Login */}
          <div className="mb-6 p-4 rounded-lg bg-navy-900/50 border border-navy-800">
            <p className="text-xs text-navy-400 mb-3">Demo Quick Login:</p>
            <div className="flex flex-wrap gap-2">
              {mockUsers.map((u) => (
                <button
                  key={u.id}
                  onClick={() => quickLogin(u.email)}
                  className="px-3 py-1.5 text-xs rounded-md bg-navy-800 text-navy-300 hover:bg-aqua-600/20 hover:text-aqua-400 transition-colors"
                >
                  {u.role.replace("_", " ")}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-navy-300">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@aquapro.com"
                className="bg-navy-900 border-navy-700 text-white placeholder:text-navy-600 focus:ring-aqua-500"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-navy-300">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="bg-navy-900 border-navy-700 text-white placeholder:text-navy-600 focus:ring-aqua-500 pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-navy-500 hover:text-navy-300"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded border-navy-700 bg-navy-900 text-aqua-600" />
                <span className="text-sm text-navy-400">Remember me</span>
              </label>
              <Link href="#" className="text-sm text-aqua-400 hover:text-aqua-300">
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              className="w-full h-11 text-base"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-navy-400">
              Don&apos;t have an account?{" "}
              <Link href="/register" className="text-aqua-400 hover:text-aqua-300 font-medium">
                Register your company
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Features */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-navy-900 to-navy-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMxNDE0MTQiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0aDR2NGgtNHpNMjAgMjBoNHY0aC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-20" />

        <div className="relative z-10 flex flex-col justify-center px-16 max-w-xl">
          <Badge className="w-fit mb-6 bg-aqua-600/20 text-aqua-400 border-aqua-600/30">
            Enterprise SaaS Platform
          </Badge>
          <h2 className="text-4xl font-bold text-white mb-6 leading-tight">
            Industrial Water Treatment{" "}
            <span className="text-gradient">Management</span>
          </h2>
          <p className="text-lg text-navy-300 mb-8">
            Complete platform for desalination plants with AI, Digital Twin, Risk Management, and SCADA integration.
          </p>

          <div className="space-y-4">
            {[
              { icon: Shield, text: "Advanced Risk Management (FMEA, HAZOP, SIL)" },
              { icon: Zap, text: "Real-time SCADA & PLC Integration" },
              { icon: Globe, text: "Multi-Tenant Enterprise Architecture" },
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-aqua-600/20 flex items-center justify-center">
                  <feature.icon className="h-5 w-5 text-aqua-400" />
                </div>
                <span className="text-navy-300">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-aqua-600/10 rounded-full blur-3xl" />
        <div className="absolute top-20 right-20 w-64 h-64 bg-aqua-400/5 rounded-full blur-2xl" />
      </div>
    </div>
  )
}