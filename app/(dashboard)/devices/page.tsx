"use client"

import { mockDevices } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Cpu, Wifi, WifiOff, AlertTriangle, RefreshCw } from "lucide-react"

export default function DevicesPage() {
  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Device Management</h1>
            <p className="text-navy-400 mt-1">Monitor connected PLC, SCADA, and IoT devices</p>
          </div>
          <Button>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh All
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: "Online", value: mockDevices.filter((d) => d.connectionStatus === "online").length, color: "text-emerald-400", bg: "bg-emerald-500/10" },
            { label: "Warning", value: mockDevices.filter((d) => d.connectionStatus === "warning").length, color: "text-yellow-400", bg: "bg-yellow-500/10" },
            { label: "Offline", value: mockDevices.filter((d) => d.connectionStatus === "offline").length, color: "text-red-400", bg: "bg-red-500/10" },
          ].map((stat, i) => (
            <Card key={i} className="bg-navy-900/50 border-navy-800">
              <CardContent className="p-4">
                <p className="text-sm text-navy-400">{stat.label}</p>
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {mockDevices.map((device) => (
            <Card key={device.id} className="bg-navy-900/50 border-navy-800">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      device.connectionStatus === "online" ? "bg-emerald-500/10" :
                      device.connectionStatus === "warning" ? "bg-yellow-500/10" : "bg-red-500/10"
                    }`}>
                      <Cpu className={`h-6 w-6 ${
                        device.connectionStatus === "online" ? "text-emerald-400" :
                        device.connectionStatus === "warning" ? "text-yellow-400" : "text-red-400"
                      }`} />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">{device.name}</h3>
                      <p className="text-xs text-navy-400">{device.deviceUuid}</p>
                    </div>
                  </div>
                  <Badge
                    variant={device.connectionStatus === "online" ? "success" : device.connectionStatus === "warning" ? "warning" : "destructive"}
                    className="text-[10px]"
                  >
                    {device.connectionStatus === "online" ? (
                      <Wifi className="h-3 w-3 mr-1" />
                    ) : device.connectionStatus === "warning" ? (
                      <AlertTriangle className="h-3 w-3 mr-1" />
                    ) : (
                      <WifiOff className="h-3 w-3 mr-1" />
                    )}
                    {device.connectionStatus}
                  </Badge>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  {Object.entries(device.lastReading).map(([key, value]) => (
                    <div key={key} className="bg-navy-950 rounded-lg p-3 text-center">
                      <p className="text-xs text-navy-500 uppercase">{key}</p>
                      <p className="text-lg font-bold text-white">{String(value)}</p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs text-navy-400">
                  <span>Firmware: {device.firmwareVersion}</span>
                  <span>Last seen: {new Date(device.lastSeen).toLocaleTimeString()}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  )
}