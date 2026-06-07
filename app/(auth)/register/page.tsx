"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Droplets, Building2, User, Mail, Lock, Check } from "lucide-react"
import toast from "react-hot-toast"

export default function RegisterPage() {
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    toast.success("Registration submitted! Check your email for verification.")
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-navy-950 px-4">
      <div className="max-w-lg w-full">
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-aqua-400 to-aqua-600 flex items-center justify-center">
            <Droplets className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">AQUA DREAM</h1>
            <p className="text-xs text-aqua-400 font-semibold tracking-widest">PRO v10.0</p>
          </div>
        </Link>

        <div className="bg-navy-900/50 border border-navy-800 rounded-2xl p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">Register Your Company</h2>
            <p className="text-navy-400">Start your 14-day free trial</p>
          </div>

          {/* Steps */}
          <div className="flex items-center justify-center gap-4 mb-8">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-4">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    step >= s
                      ? "bg-aqua-600 text-white"
                      : "bg-navy-800 text-navy-500"
                  }`}
                >
                  {step > s ? <Check className="h-4 w-4" /> : s}
                </div>
                {s < 3 && (
                  <div
                    className={`w-12 h-0.5 ${
                      step > s ? "bg-aqua-600" : "bg-navy-800"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {step === 1 && (
              <>
                <div className="space-y-2">
                  <Label className="text-navy-300 flex items-center gap-2">
                    <Building2 className="h-4 w-4" /> Company Name
                  </Label>
                  <Input
                    placeholder="DesalTech Solutions"
                    className="bg-navy-950 border-navy-700 text-white placeholder:text-navy-600"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-navy-300">Industry</Label>
                  <select className="w-full h-10 rounded-lg border border-navy-700 bg-navy-950 text-white px-3 text-sm">
                    <option>Desalination</option>
                    <option>Water Treatment</option>
                    <option>Industrial</option>
                    <option>Municipal</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label className="text-navy-300">Company Size</Label>
                  <select className="w-full h-10 rounded-lg border border-navy-700 bg-navy-950 text-white px-3 text-sm">
                    <option>1-10 employees</option>
                    <option>11-50 employees</option>
                    <option>51-200 employees</option>
                    <option>200+ employees</option>
                  </select>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="space-y-2">
                  <Label className="text-navy-300 flex items-center gap-2">
                    <User className="h-4 w-4" /> Full Name
                  </Label>
                  <Input
                    placeholder="John Smith"
                    className="bg-navy-950 border-navy-700 text-white placeholder:text-navy-600"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-navy-300 flex items-center gap-2">
                    <Mail className="h-4 w-4" /> Email
                  </Label>
                  <Input
                    type="email"
                    placeholder="john@company.com"
                    className="bg-navy-950 border-navy-700 text-white placeholder:text-navy-600"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-navy-300 flex items-center gap-2">
                    <Lock className="h-4 w-4" /> Password
                  </Label>
                  <Input
                    type="password"
                    placeholder="Min 8 characters"
                    className="bg-navy-950 border-navy-700 text-white placeholder:text-navy-600"
                  />
                </div>
              </>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">Select Your Plan</h3>
                {[
                  { name: "Basic", price: "$499/mo", desc: "12 modules, 5 users" },
                  { name: "Pro", price: "$1,499/mo", desc: "32 modules, 25 users", popular: true },
                  { name: "Enterprise", price: "$4,999/mo", desc: "65 modules, unlimited" },
                ].map((plan) => (
                  <div
                    key={plan.name}
                    className={`p-4 rounded-lg border cursor-pointer transition-all ${
                      plan.popular
                        ? "border-aqua-600 bg-aqua-600/10"
                        : "border-navy-700 bg-navy-950 hover:border-navy-600"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-white">{plan.name}</span>
                          {plan.popular && (
                            <Badge className="bg-aqua-600 text-white text-[10px]">Popular</Badge>
                          )}
                        </div>
                        <p className="text-sm text-navy-400 mt-1">{plan.desc}</p>
                      </div>
                      <span className="text-lg font-bold text-aqua-400">{plan.price}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="flex gap-3">
              {step > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={() => setStep(step - 1)}
                >
                  Back
                </Button>
              )}
              {step < 3 ? (
                <Button
                  type="button"
                  className="flex-1"
                  onClick={() => setStep(step + 1)}
                >
                  Continue
                </Button>
              ) : (
                <Button type="submit" className="flex-1" disabled={loading}>
                  {loading ? "Creating Account..." : "Start Free Trial"}
                </Button>
              )}
            </div>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-navy-400">
              Already have an account?{" "}
              <Link href="/login" className="text-aqua-400 hover:text-aqua-300 font-medium">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}