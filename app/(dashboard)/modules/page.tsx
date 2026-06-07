"use client"

import { useState } from "react"
import { mockModules } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  Package,
  ShoppingCart,
  Check,
  ShieldAlert,
  AlertTriangle,
  Grid3x3,
  Box,
  Brain,
  Activity,
  Cpu,
  Shield,
  Star,
  Zap,
  Trash2,
} from "lucide-react"
import toast from "react-hot-toast"

const iconMap: Record<string, React.ElementType> = {
  ShieldAlert,
  AlertTriangle,
  Grid3x3,
  Box,
  Brain,
  Activity,
  Cpu,
  Shield,
}

const categories = ["All", "Risk Management", "AI & Simulation", "Integration", "Safety"]

export default function ModulesPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [cart, setCart] = useState<string[]>([])
  const [showCart, setShowCart] = useState(false)
  const [purchasedModules, setPurchasedModules] = useState<string[]>(["fmea", "risk_matrix", "plc", "scada"])

  const filteredModules =
    activeCategory === "All"
      ? mockModules
      : mockModules.filter((m) => m.category === activeCategory)

  const cartModules = mockModules.filter((m) => cart.includes(m.id))
  const cartTotal = cartModules.reduce((sum, m) => sum + m.priceMonthly, 0)

  const toggleCart = (moduleId: string) => {
    setCart((prev) =>
      prev.includes(moduleId) ? prev.filter((id) => id !== moduleId) : [...prev, moduleId]
    )
  }

  const isInCart = (moduleId: string) => cart.includes(moduleId)
  const isPurchased = (moduleCode: string) => purchasedModules.includes(moduleCode)

  const checkout = () => {
    const newPurchased = cartModules.map((m) => m.code)
    setPurchasedModules((prev) => [...prev, ...newPurchased])
    setCart([])
    setShowCart(false)
    toast.success(`Successfully purchased ${cartModules.length} module(s)!`)
  }

  return (
    <>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Module Store</h1>
            <p className="text-navy-400 mt-1">Purchase and manage individual modules</p>
          </div>
          <Button
            variant="outline"
            className="border-navy-700 text-white hover:bg-navy-800"
            onClick={() => setShowCart(true)}
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            Cart ({cart.length})
            {cart.length > 0 && (
              <span className="ml-2 text-aqua-400">${cartTotal}/mo</span>
            )}
          </Button>
        </div>

        {/* Categories */}
        <Tabs value={activeCategory} onValueChange={setActiveCategory}>
          <TabsList className="bg-navy-900 border border-navy-800">
            {categories.map((cat) => (
              <TabsTrigger
                key={cat}
                value={cat}
                className="data-[state=active]:bg-aqua-600 data-[state=active]:text-white"
              >
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredModules.map((module) => {
            const Icon = iconMap[module.icon] || Package
            const inCart = isInCart(module.id)
            const purchased = isPurchased(module.code)

            return (
              <Card
                key={module.id}
                className={`bg-navy-900/50 border-navy-800 transition-all hover:border-aqua-600/50 ${
                  purchased ? "border-emerald-600/30" : ""
                }`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-12 rounded-xl bg-aqua-600/10 flex items-center justify-center">
                      <Icon className="h-6 w-6 text-aqua-400" />
                    </div>
                    {purchased && (
                      <Badge variant="success" className="text-[10px]">
                        <Check className="h-3 w-3 mr-1" />
                        Active
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-white text-lg mt-3">{module.name}</CardTitle>
                  <CardDescription className="text-navy-400 text-xs">
                    {module.category}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pb-3">
                  <p className="text-sm text-navy-300 mb-4">{module.description}</p>
                  <div className="space-y-2">
                    {module.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <Zap className="h-3 w-3 text-aqua-400" />
                        <span className="text-xs text-navy-400">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="pt-0 flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-white">${module.priceMonthly}</span>
                    <span className="text-sm text-navy-500">/mo</span>
                  </div>
                  {purchased ? (
                    <Button variant="outline" size="sm" className="border-emerald-600 text-emerald-400" disabled>
                      <Check className="h-4 w-4 mr-1" />
                      Owned
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      variant={inCart ? "outline" : "default"}
                      className={inCart ? "border-aqua-600 text-aqua-400" : ""}
                      onClick={() => toggleCart(module.id)}
                    >
                      {inCart ? (
                        <>
                          <Check className="h-4 w-4 mr-1" />
                          In Cart
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="h-4 w-4 mr-1" />
                          Add
                        </>
                      )}
                    </Button>
                  )}
                </CardFooter>
              </Card>
            )
          })}
        </div>

        {/* Cart Dialog */}
        <Dialog open={showCart} onOpenChange={setShowCart}>
          <DialogContent className="bg-navy-900 border-navy-800 text-white max-w-lg">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5 text-aqua-400" />
                Shopping Cart
              </DialogTitle>
              <DialogDescription className="text-navy-400">
                Review your selected modules before checkout
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-3 py-4">
              {cartModules.length === 0 ? (
                <p className="text-center text-navy-400 py-8">Your cart is empty</p>
              ) : (
                cartModules.map((module) => {
                  const Icon = iconMap[module.icon] || Package
                  return (
                    <div
                      key={module.id}
                      className="flex items-center gap-3 p-3 rounded-lg bg-navy-950 border border-navy-800"
                    >
                      <div className="w-10 h-10 rounded-lg bg-aqua-600/10 flex items-center justify-center">
                        <Icon className="h-5 w-5 text-aqua-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-white">{module.name}</p>
                        <p className="text-xs text-navy-400">{module.category}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-white">${module.priceMonthly}</p>
                        <p className="text-xs text-navy-500">/month</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-navy-400 hover:text-red-400"
                        onClick={() => toggleCart(module.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  )
                })
              )}
            </div>
            {cartModules.length > 0 && (
              <>
                <div className="border-t border-navy-800 pt-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-navy-400">Monthly Total</span>
                    <span className="text-xl font-bold text-white">${cartTotal}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-navy-400">Yearly (Save 20%)</span>
                    <span className="text-lg font-bold text-aqua-400">
                      ${Math.round(cartTotal * 12 * 0.8)}
                    </span>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setShowCart(false)}>
                    Continue Shopping
                  </Button>
                  <Button onClick={checkout}>
                    <Star className="h-4 w-4 mr-2" />
                    Checkout
                  </Button>
                </DialogFooter>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </>
  )
}