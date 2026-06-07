"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Droplets,
  Shield,
  Cpu,
  Activity,
  Brain,
  Box,
  Check,
  ArrowRight,
  Star,
  Zap,
  Globe,
  Lock,
  BarChart3,
  Users,
  Play,
} from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Risk Management",
    description: "Complete FMEA, HAZOP, Risk Matrix, and SIL/SIS analysis tools",
  },
  {
    icon: Cpu,
    title: "PLC/SCADA Integration",
    description: "Real-time control system integration with data logging",
  },
  {
    icon: Brain,
    title: "AI Predictor",
    description: "Machine learning models for predictive maintenance",
  },
  {
    icon: Box,
    title: "Digital Twin",
    description: "3D simulation and virtual plant modeling",
  },
  {
    icon: Activity,
    title: "Real-time Monitoring",
    description: "Live dashboards with IoT sensor integration",
  },
  {
    icon: Lock,
    title: "Blockchain Audit",
    description: "Immutable audit trails for compliance",
  },
]

const plans = [
  {
    name: "Basic",
    price: 499,
    description: "Essential tools for small facilities",
    features: ["12 Modules", "Manual Data Entry", "Engineering Calculations", "Basic Academy", "Standard Reports", "5 Users", "2 Projects"],
    popular: false,
  },
  {
    name: "Pro",
    price: 1499,
    description: "Advanced platform for mid-size operations",
    features: ["32 Modules", "PLC/SCADA Integration", "Real-time Alarms", "FMEA Analysis", "Risk Matrix", "Priority Support", "25 Users", "10 Projects"],
    popular: true,
  },
  {
    name: "Enterprise",
    price: 4999,
    description: "Full platform for large enterprises",
    features: ["65 Modules", "AI Predictor", "Digital Twin 3D", "IoT Integration", "Blockchain Audit", "HAZOP/SIL", "API Access", "Unlimited Users", "Unlimited Projects"],
    popular: false,
  },
]

const testimonials = [
  {
    name: "Dr. Ahmed Al-Farsi",
    role: "Plant Manager",
    company: "Saudi Water Authority",
    text: "AQUA DREAM PRO transformed our risk management process. The FMEA and HAZOP modules are exceptional.",
  },
  {
    name: "Sarah Johnson",
    role: "Senior Engineer",
    company: "DesalTech Solutions",
    text: "The Digital Twin feature allows us to simulate scenarios before implementation, saving millions in potential downtime.",
  },
  {
    name: "Eng. Michael Chen",
    role: "SCADA Specialist",
    company: "Global Water Systems",
    text: "Real-time integration with our existing PLC infrastructure was seamless. Best platform in the industry.",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-navy-950">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-navy-950/80 backdrop-blur-xl border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-aqua-400 to-aqua-600 flex items-center justify-center">
              <Droplets className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="text-lg font-bold text-white">AQUA DREAM</span>
              <span className="text-[10px] font-semibold text-aqua-400 tracking-widest ml-2">PRO</span>
            </div>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-navy-300 hover:text-white transition-colors">Features</a>
            <a href="#modules" className="text-sm text-navy-300 hover:text-white transition-colors">Modules</a>
            <a href="#pricing" className="text-sm text-navy-300 hover:text-white transition-colors">Pricing</a>
            <a href="#academy" className="text-sm text-navy-300 hover:text-white transition-colors">Academy</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" className="text-navy-300 hover:text-white">Sign In</Button>
            </Link>
            <Link href="/register">
              <Button className="bg-gradient-to-r from-aqua-500 to-aqua-700">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-6 bg-aqua-600/20 text-aqua-400 border-aqua-600/30 px-4 py-1.5">
                <Zap className="h-3.5 w-3.5 mr-1.5" />
                Enterprise SaaS v10.0
              </Badge>
              <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Industrial Water Treatment{" "}
                <span className="text-gradient">Management Platform</span>
              </h1>
              <p className="text-lg text-navy-300 mb-8 max-w-lg">
                Complete enterprise platform for desalination plants with AI, Digital Twin, Risk Management, and SCADA integration.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/register">
                  <Button size="lg" className="bg-gradient-to-r from-aqua-500 to-aqua-700 text-lg px-8">
                    Start Free Trial
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="border-navy-700 text-white hover:bg-navy-800 text-lg px-8">
                  <Play className="h-5 w-5 mr-2" />
                  Watch Demo
                </Button>
              </div>
              <div className="flex items-center gap-6 mt-8">
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span className="text-sm text-navy-300">14-day free trial</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span className="text-sm text-navy-300">No credit card required</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-aqua-600/20 to-aqua-400/10 rounded-3xl blur-3xl" />
              <div className="relative bg-navy-900/50 border border-navy-800 rounded-2xl p-6 backdrop-blur-sm">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Active Plants", value: "150+", icon: Globe },
                    { label: "Countries", value: "42", icon: Globe },
                    { label: "Risk Analyses", value: "12K+", icon: Shield },
                    { label: "Uptime", value: "99.9%", icon: Activity },
                  ].map((stat, i) => (
                    <div key={i} className="bg-navy-950 rounded-xl p-4">
                      <stat.icon className="h-5 w-5 text-aqua-400 mb-2" />
                      <p className="text-2xl font-bold text-white">{stat.value}</p>
                      <p className="text-xs text-navy-400">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6 bg-navy-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-aqua-600/20 text-aqua-400 border-aqua-600/30">Platform Features</Badge>
            <h2 className="text-4xl font-bold text-white mb-4">Everything You Need</h2>
            <p className="text-navy-400 max-w-2xl mx-auto">
              Comprehensive suite of tools designed specifically for industrial water treatment operations
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <Card key={i} className="bg-navy-900/50 border-navy-800 hover:border-aqua-600/30 transition-all group">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-aqua-600/10 flex items-center justify-center mb-4 group-hover:bg-aqua-600/20 transition-colors">
                    <feature.icon className="h-6 w-6 text-aqua-400" />
                  </div>
                  <CardTitle className="text-white">{feature.title}</CardTitle>
                  <CardDescription className="text-navy-400">{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-aqua-600/20 text-aqua-400 border-aqua-600/30">Pricing</Badge>
            <h2 className="text-4xl font-bold text-white mb-4">Choose Your Plan</h2>
            <p className="text-navy-400 max-w-2xl mx-auto">
              Flexible pricing for facilities of all sizes. Start with a 14-day free trial.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={`bg-navy-900/50 border-navy-800 relative ${
                  plan.popular ? "border-aqua-600/50 scale-105" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-aqua-600 text-white">Most Popular</Badge>
                  </div>
                )}
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-white text-xl">{plan.name}</CardTitle>
                  <CardDescription className="text-navy-400">{plan.description}</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-white">${plan.price}</span>
                    <span className="text-navy-400">/month</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-navy-300">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href="/register">
                    <Button
                      className={`w-full ${
                        plan.popular
                          ? "bg-gradient-to-r from-aqua-500 to-aqua-700"
                          : "bg-navy-800 hover:bg-navy-700"
                      }`}
                    >
                      Get Started
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 bg-navy-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-aqua-600/20 text-aqua-400 border-aqua-600/30">Testimonials</Badge>
            <h2 className="text-4xl font-bold text-white mb-4">Trusted by Industry Leaders</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <Card key={i} className="bg-navy-900/50 border-navy-800">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <p className="text-navy-300 mb-4">&ldquo;{t.text}&rdquo;</p>
                  <div>
                    <p className="text-white font-medium">{t.name}</p>
                    <p className="text-sm text-navy-400">{t.role}, {t.company}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-aqua-600/20 to-aqua-400/10 rounded-3xl p-12 border border-aqua-600/20">
            <h2 className="text-4xl font-bold text-white mb-4">Ready to Transform Your Operations?</h2>
            <p className="text-navy-300 mb-8 max-w-xl mx-auto">
              Join hundreds of water treatment facilities already using AQUA DREAM PRO
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/register">
                <Button size="lg" className="bg-gradient-to-r from-aqua-500 to-aqua-700 text-lg px-8">
                  Start Free Trial
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="border-navy-700 text-white hover:bg-navy-800 text-lg px-8">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-navy-800 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-aqua-400 to-aqua-600 flex items-center justify-center">
                  <Droplets className="h-4 w-4 text-white" />
                </div>
                <span className="text-lg font-bold text-white">AQUA DREAM PRO</span>
              </div>
              <p className="text-sm text-navy-400">
                Enterprise SaaS platform for industrial water treatment management.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-navy-400">
                <li><a href="#features" className="hover:text-aqua-400">Features</a></li>
                <li><a href="#pricing" className="hover:text-aqua-400">Pricing</a></li>
                <li><a href="#" className="hover:text-aqua-400">Modules</a></li>
                <li><a href="#" className="hover:text-aqua-400">API</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-navy-400">
                <li><a href="#" className="hover:text-aqua-400">Documentation</a></li>
                <li><a href="#" className="hover:text-aqua-400">Academy</a></li>
                <li><a href="#" className="hover:text-aqua-400">Support</a></li>
                <li><a href="#" className="hover:text-aqua-400">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-navy-400">
                <li><a href="#" className="hover:text-aqua-400">About</a></li>
                <li><a href="#" className="hover:text-aqua-400">Careers</a></li>
                <li><a href="#" className="hover:text-aqua-400">Contact</a></li>
                <li><a href="#" className="hover:text-aqua-400">Privacy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-navy-800 pt-8 text-center">
            <p className="text-sm text-navy-500">
              &copy; 2026 AQUA DREAM PRO. All rights reserved. Built by Mohamed Ammar.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}