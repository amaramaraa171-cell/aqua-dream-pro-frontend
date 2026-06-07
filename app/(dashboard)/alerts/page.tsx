"use client"

import { useState } from "react"
import { mockAlerts } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bell, Check, AlertTriangle, Mail, MessageSquare, Smartphone } from "lucide-react"
import toast from "react-hot-toast"

export default function AlertsPage() {
  const [alerts, setAlerts] = useState(mockAlerts)

  const acknowledge = (id: string) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, acknowledged: true } : a)))
    toast.success("Alert acknowledged")
  }

  const acknowledgeAll = () => {
    setAlerts((prev) => prev.map((a) => ({ ...a, acknowledged: true })))
    toast.success("All alerts acknowledged")
  }

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Alerts Center</h1>
            <p className="text-navy-400 mt-1">Monitor and manage system alerts</p>
          </div>
          <Button onClick={acknowledgeAll}>
            <Check className="h-4 w-4 mr-2" />
            Acknowledge All
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Critical", value: alerts.filter((a) => a.severity === "critical").length, color: "text-red-400", bg: "bg-red-500/10" },
            { label: "High", value: alerts.filter((a) => a.severity === "high").length, color: "text-orange-400", bg: "bg-orange-500/10" },
            { label: "Medium", value: alerts.filter((a) => a.severity === "medium").length, color: "text-yellow-400", bg: "bg-yellow-500/10" },
            { label: "Low", value: alerts.filter((a) => a.severity === "low").length, color: "text-blue-400", bg: "bg-blue-500/10" },
          ].map((stat, i) => (
            <Card key={i} className="bg-navy-900/50 border-navy-800">
              <CardContent className="p-4">
                <p className="text-sm text-navy-400">{stat.label}</p>
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="bg-navy-900/50 border-navy-800">
          <CardHeader>
            <CardTitle className="text-white">Active Alerts</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`flex items-start gap-4 p-4 rounded-lg border transition-all ${
                  alert.acknowledged
                    ? "bg-navy-950/50 border-navy-800/30 opacity-60"
                    : "bg-navy-950 border-navy-800"
                }`}
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                  alert.severity === "critical" ? "bg-red-500/10" :
                  alert.severity === "high" ? "bg-orange-500/10" :
                  alert.severity === "medium" ? "bg-yellow-500/10" : "bg-blue-500/10"
                }`}>
                  <AlertTriangle className={`h-5 w-5 ${
                    alert.severity === "critical" ? "text-red-400" :
                    alert.severity === "high" ? "text-orange-400" :
                    alert.severity === "medium" ? "text-yellow-400" : "text-blue-400"
                  }`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-white font-medium">{alert.title}</h3>
                    <Badge
                      variant={alert.severity as any}
                      className="text-[10px]"
                    >
                      {alert.severity}
                    </Badge>
                    {alert.acknowledged && (
                      <Badge variant="outline" className="text-[10px] border-navy-700 text-navy-500">
                        Acknowledged
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-navy-400">{alert.message}</p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-navy-500">
                    <span>Source: {alert.source}</span>
                    <span>{new Date(alert.createdAt).toLocaleString()}</span>
                  </div>
                </div>
                {!alert.acknowledged && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-navy-400 hover:text-emerald-400"
                    onClick={() => acknowledge(alert.id)}
                  >
                    <Check className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </>
  )
}