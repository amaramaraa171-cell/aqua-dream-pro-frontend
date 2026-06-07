"use client"

import { useState } from "react"
import { mockLicenses } from "@/lib/mock-data"
import { generateLicenseKey } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  Key,
  Plus,
  Search,
  Copy,
  Pause,
  Play,
  RotateCcw,
  Trash2,
  Check,
} from "lucide-react"
import toast from "react-hot-toast"

export default function LicensesPage() {
  const [licenses, setLicenses] = useState(mockLicenses)
  const [search, setSearch] = useState("")
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [newLicense, setNewLicense] = useState({
    deviceId: "",
    type: "pro" as const,
    maxDevices: 5,
  })

  const filteredLicenses = licenses.filter(
    (l) =>
      l.key.toLowerCase().includes(search.toLowerCase()) ||
      l.deviceId.toLowerCase().includes(search.toLowerCase())
  )

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    toast.success("License key copied!")
    setTimeout(() => setCopiedId(null), 2000)
  }

  const toggleStatus = (id: string) => {
    setLicenses((prev) =>
      prev.map((l) =>
        l.id === id
          ? { ...l, status: l.status === "active" ? "suspended" : "active" as any }
          : l
      )
    )
    toast.success("License status updated")
  }

  const createLicense = () => {
    const license = {
      id: String(licenses.length + 1),
      key: generateLicenseKey(),
      companyId: "2",
      deviceId: newLicense.deviceId || `DEV-00${licenses.length + 1}-NEW`,
      type: newLicense.type,
      modules: ["basic", "plc", "scada", "fmea"],
      status: "active" as const,
      issuedAt: new Date().toISOString().split("T")[0],
      expiresAt: "2026-12-31",
      maxDevices: newLicense.maxDevices,
    }
    setLicenses([...licenses, license])
    setShowCreateDialog(false)
    toast.success("New license created successfully!")
  }

  const renewLicense = (id: string) => {
    setLicenses((prev) =>
      prev.map((l) =>
        l.id === id
          ? { ...l, expiresAt: "2027-12-31", status: "active" as const }
          : l
      )
    )
    toast.success("License renewed until 2027-12-31")
  }

  return (
    <>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">License Management</h1>
            <p className="text-navy-400 mt-1">Manage and monitor all software licenses</p>
          </div>
          <Button onClick={() => setShowCreateDialog(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Create License
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { label: "Total Licenses", value: licenses.length, color: "text-white" },
            { label: "Active", value: licenses.filter((l) => l.status === "active").length, color: "text-emerald-400" },
            { label: "Suspended", value: licenses.filter((l) => l.status === "suspended").length, color: "text-yellow-400" },
            { label: "Expired", value: licenses.filter((l) => l.status === "expired").length, color: "text-red-400" },
          ].map((stat, i) => (
            <Card key={i} className="bg-navy-900/50 border-navy-800">
              <CardContent className="p-4">
                <p className="text-sm text-navy-400">{stat.label}</p>
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-500" />
          <Input
            placeholder="Search by license key or device ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 bg-navy-900 border-navy-700 text-white placeholder:text-navy-600"
          />
        </div>

        {/* Licenses Table */}
        <Card className="bg-navy-900/50 border-navy-800">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="border-navy-800 hover:bg-transparent">
                  <TableHead className="text-navy-400">License Key</TableHead>
                  <TableHead className="text-navy-400">Device ID</TableHead>
                  <TableHead className="text-navy-400">Type</TableHead>
                  <TableHead className="text-navy-400">Status</TableHead>
                  <TableHead className="text-navy-400">Modules</TableHead>
                  <TableHead className="text-navy-400">Expires</TableHead>
                  <TableHead className="text-navy-400 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLicenses.map((license) => (
                  <TableRow key={license.id} className="border-navy-800/50">
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Key className="h-4 w-4 text-aqua-400" />
                        <code className="text-sm text-white font-mono">{license.key}</code>
                        <button
                          onClick={() => copyToClipboard(license.key, license.id)}
                          className="text-navy-500 hover:text-aqua-400 transition-colors"
                        >
                          {copiedId === license.id ? (
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    </TableCell>
                    <TableCell className="text-navy-300">{license.deviceId}</TableCell>
                    <TableCell>
                      <Badge
                        variant={license.type === "enterprise" ? "default" : "secondary"}
                        className="text-[10px] capitalize"
                      >
                        {license.type}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          license.status === "active"
                            ? "success"
                            : license.status === "suspended"
                            ? "warning"
                            : "destructive"
                        }
                        className="text-[10px] capitalize"
                      >
                        {license.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {license.modules.slice(0, 3).map((mod) => (
                          <Badge
                            key={mod}
                            variant="outline"
                            className="text-[10px] border-navy-700 text-navy-300"
                          >
                            {mod}
                          </Badge>
                        ))}
                        {license.modules.length > 3 && (
                          <Badge variant="outline" className="text-[10px] border-navy-700 text-navy-500">
                            +{license.modules.length - 3}
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-navy-300">{license.expiresAt}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-navy-400 hover:text-aqua-400"
                          onClick={() => toggleStatus(license.id)}
                          title={license.status === "active" ? "Suspend" : "Activate"}
                        >
                          {license.status === "active" ? (
                            <Pause className="h-4 w-4" />
                          ) : (
                            <Play className="h-4 w-4" />
                          )}
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-navy-400 hover:text-emerald-400"
                          onClick={() => renewLicense(license.id)}
                          title="Renew"
                        >
                          <RotateCcw className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-navy-400 hover:text-red-400"
                          title="Revoke"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Create License Dialog */}
        <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
          <DialogContent className="bg-navy-900 border-navy-800 text-white">
            <DialogHeader>
              <DialogTitle>Create New License</DialogTitle>
              <DialogDescription className="text-navy-400">
                Generate a new license key for a device
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <label className="text-sm text-navy-300">Device ID</label>
                <Input
                  placeholder="DEV-XXX-XXX"
                  value={newLicense.deviceId}
                  onChange={(e) => setNewLicense({ ...newLicense, deviceId: e.target.value })}
                  className="bg-navy-950 border-navy-700 text-white"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-navy-300">License Type</label>
                <select
                  value={newLicense.type}
                  onChange={(e) => setNewLicense({ ...newLicense, type: e.target.value as any })}
                  className="w-full h-10 rounded-lg border border-navy-700 bg-navy-950 text-white px-3 text-sm"
                >
                  <option value="basic">Basic</option>
                  <option value="pro">Pro</option>
                  <option value="enterprise">Enterprise</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-navy-300">Max Devices</label>
                <Input
                  type="number"
                  value={newLicense.maxDevices}
                  onChange={(e) => setNewLicense({ ...newLicense, maxDevices: parseInt(e.target.value) })}
                  className="bg-navy-950 border-navy-700 text-white"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                Cancel
              </Button>
              <Button onClick={createLicense}>Create License</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </>
  )
}