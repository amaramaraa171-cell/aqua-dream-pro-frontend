"use client"

import { useState } from "react"
import { mockRisks, mockProjects } from "@/lib/mock-data"
import { calculateRiskScore, getRiskLevel } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table"
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog"
import {
  ShieldAlert, Plus, Search, Filter, AlertTriangle, CheckCircle2, Clock,
} from "lucide-react"
import toast from "react-hot-toast"

export default function RiskRegisterPage() {
  const [risks, setRisks] = useState(mockRisks)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [newRisk, setNewRisk] = useState({
    riskId: "",
    description: "",
    owner: "",
    probability: 1,
    impact: 1,
    mitigationPlan: "",
    projectId: "1",
  })

  const filteredRisks = risks.filter((risk) => {
    const matchesSearch =
      risk.riskId.toLowerCase().includes(search.toLowerCase()) ||
      risk.description.toLowerCase().includes(search.toLowerCase()) ||
      risk.owner.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = statusFilter === "all" || risk.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const createRisk = () => {
    const riskScore = calculateRiskScore(newRisk.probability, newRisk.impact)
    const risk = {
      id: String(risks.length + 1),
      projectId: newRisk.projectId,
      riskId: newRisk.riskId || `R-00${risks.length + 1}`,
      description: newRisk.description,
      owner: newRisk.owner,
      status: "open" as const,
      probability: newRisk.probability,
      impact: newRisk.impact,
      riskScore,
      mitigationPlan: newRisk.mitigationPlan,
      createdAt: new Date().toISOString().split("T")[0],
    }
    setRisks([...risks, risk])
    setShowCreateDialog(false)
    toast.success("Risk added to register!")
  }

  const updateStatus = (id: string, status: string) => {
    setRisks((prev) => prev.map((r) => (r.id === id ? { ...r, status: status as any } : r)))
    toast.success(`Risk status updated to ${status}`)
  }

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Risk Register</h1>
            <p className="text-navy-400 mt-1">Track and manage project risks</p>
          </div>
          <Button onClick={() => setShowCreateDialog(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Risk
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Total Risks", value: risks.length, color: "text-white" },
            { label: "Open", value: risks.filter((r) => r.status === "open").length, color: "text-orange-400" },
            { label: "Mitigated", value: risks.filter((r) => r.status === "mitigated").length, color: "text-emerald-400" },
            { label: "Critical", value: risks.filter((r) => r.riskScore >= 15).length, color: "text-red-400" },
          ].map((stat, i) => (
            <Card key={i} className="bg-navy-900/50 border-navy-800">
              <CardContent className="p-4">
                <p className="text-sm text-navy-400">{stat.label}</p>
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-500" />
            <Input
              placeholder="Search risks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-navy-900 border-navy-700 text-white"
            />
          </div>
          <div className="flex gap-2">
            {["all", "open", "mitigated", "closed", "accepted"].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  statusFilter === status
                    ? "bg-aqua-600 text-white"
                    : "bg-navy-900 text-navy-400 hover:text-white border border-navy-800"
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Risks Table */}
        <Card className="bg-navy-900/50 border-navy-800">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="border-navy-800 hover:bg-transparent">
                  <TableHead className="text-navy-400">Risk ID</TableHead>
                  <TableHead className="text-navy-400">Description</TableHead>
                  <TableHead className="text-navy-400">Owner</TableHead>
                  <TableHead className="text-navy-400">P × I</TableHead>
                  <TableHead className="text-navy-400">Score</TableHead>
                  <TableHead className="text-navy-400">Status</TableHead>
                  <TableHead className="text-navy-400 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRisks.map((risk) => {
                  const riskLevel = getRiskLevel(risk.riskScore)
                  return (
                    <TableRow key={risk.id} className="border-navy-800/50">
                      <TableCell className="font-mono text-aqua-400">{risk.riskId}</TableCell>
                      <TableCell className="text-navy-300 max-w-xs truncate">{risk.description}</TableCell>
                      <TableCell className="text-navy-300">{risk.owner}</TableCell>
                      <TableCell className="text-navy-300">
                        {risk.probability} × {risk.impact}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className={`w-3 h-3 rounded-full ${riskLevel.color}`} />
                          <span className="font-bold text-white">{risk.riskScore}</span>
                          <Badge variant={riskLevel.level.toLowerCase() as any} className="text-[10px]">
                            {riskLevel.level}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            risk.status === "open"
                              ? "warning"
                              : risk.status === "mitigated"
                              ? "success"
                              : risk.status === "closed"
                              ? "secondary"
                              : "info"
                          }
                          className="text-[10px] capitalize"
                        >
                          {risk.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          {risk.status === "open" && (
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-navy-400 hover:text-emerald-400"
                              onClick={() => updateStatus(risk.id, "mitigated")}
                              title="Mark Mitigated"
                            >
                              <CheckCircle2 className="h-4 w-4" />
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-navy-400 hover:text-aqua-400"
                            title="View Details"
                          >
                            <AlertTriangle className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Create Dialog */}
        <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
          <DialogContent className="bg-navy-900 border-navy-800 text-white">
            <DialogHeader>
              <DialogTitle>Add New Risk</DialogTitle>
              <DialogDescription className="text-navy-400">
                Document a new risk for your project
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <label className="text-sm text-navy-300">Risk ID</label>
                <Input
                  placeholder="R-XXX"
                  value={newRisk.riskId}
                  onChange={(e) => setNewRisk({ ...newRisk, riskId: e.target.value })}
                  className="bg-navy-950 border-navy-700 text-white"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-navy-300">Description</label>
                <Input
                  placeholder="Describe the risk..."
                  value={newRisk.description}
                  onChange={(e) => setNewRisk({ ...newRisk, description: e.target.value })}
                  className="bg-navy-950 border-navy-700 text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm text-navy-300">Probability (1-5)</label>
                  <Input
                    type="number"
                    min={1}
                    max={5}
                    value={newRisk.probability}
                    onChange={(e) => setNewRisk({ ...newRisk, probability: parseInt(e.target.value) || 1 })}
                    className="bg-navy-950 border-navy-700 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-navy-300">Impact (1-5)</label>
                  <Input
                    type="number"
                    min={1}
                    max={5}
                    value={newRisk.impact}
                    onChange={(e) => setNewRisk({ ...newRisk, impact: parseInt(e.target.value) || 1 })}
                    className="bg-navy-950 border-navy-700 text-white"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-navy-300">Owner</label>
                <Input
                  placeholder="Risk owner name"
                  value={newRisk.owner}
                  onChange={(e) => setNewRisk({ ...newRisk, owner: e.target.value })}
                  className="bg-navy-950 border-navy-700 text-white"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-navy-300">Mitigation Plan</label>
                <Input
                  placeholder="How will this risk be mitigated?"
                  value={newRisk.mitigationPlan}
                  onChange={(e) => setNewRisk({ ...newRisk, mitigationPlan: e.target.value })}
                  className="bg-navy-950 border-navy-700 text-white"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowCreateDialog(false)}>Cancel</Button>
              <Button onClick={createRisk}>Add Risk</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </>
  )
}