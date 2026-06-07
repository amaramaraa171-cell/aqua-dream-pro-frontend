"use client"

import { useState } from "react"
import { mockFMEAs } from "@/lib/mock-data"
import { calculateRPN } from "@/lib/utils"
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
import { ShieldAlert, Plus, Search } from "lucide-react"
import toast from "react-hot-toast"

export default function FMEAPage() {
  const [fmeas, setFMEAs] = useState(mockFMEAs)
  const [search, setSearch] = useState("")
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [newFMEA, setNewFMEA] = useState({
    function: "",
    failureMode: "",
    failureEffect: "",
    severity: 1,
    occurrence: 1,
    detection: 1,
    action: "",
  })

  const filteredFMEAs = fmeas.filter(
    (f) =>
      f.function.toLowerCase().includes(search.toLowerCase()) ||
      f.failureMode.toLowerCase().includes(search.toLowerCase())
  )

  const createFMEA = () => {
    const rpn = calculateRPN(newFMEA.severity, newFMEA.occurrence, newFMEA.detection)
    const fmea = {
      id: String(fmeas.length + 1),
      projectId: "1",
      function: newFMEA.function,
      failureMode: newFMEA.failureMode,
      failureEffect: newFMEA.failureEffect,
      severity: newFMEA.severity,
      occurrence: newFMEA.occurrence,
      detection: newFMEA.detection,
      rpn,
      action: newFMEA.action,
      actionTaken: "",
    }
    setFMEAs([...fmeas, fmea])
    setShowCreateDialog(false)
    toast.success("FMEA analysis added!")
  }

  const getRPNColor = (rpn: number) => {
    if (rpn <= 50) return "text-emerald-400"
    if (rpn <= 100) return "text-yellow-400"
    if (rpn <= 150) return "text-orange-400"
    return "text-red-400"
  }

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">FMEA Analysis</h1>
            <p className="text-navy-400 mt-1">Failure Mode and Effects Analysis</p>
          </div>
          <Button onClick={() => setShowCreateDialog(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add FMEA
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Total Analyses", value: fmeas.length, color: "text-white" },
            { label: "High RPN (>100)", value: fmeas.filter((f) => f.rpn > 100).length, color: "text-red-400" },
            { label: "Avg RPN", value: Math.round(fmeas.reduce((sum, f) => sum + f.rpn, 0) / fmeas.length) || 0, color: "text-aqua-400" },
            { label: "Actions Pending", value: fmeas.filter((f) => !f.actionTaken).length, color: "text-orange-400" },
          ].map((stat, i) => (
            <Card key={i} className="bg-navy-900/50 border-navy-800">
              <CardContent className="p-4">
                <p className="text-sm text-navy-400">{stat.label}</p>
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-500" />
          <Input
            placeholder="Search FMEA analyses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 bg-navy-900 border-navy-700 text-white"
          />
        </div>

        <Card className="bg-navy-900/50 border-navy-800">
          <CardContent className="p-0 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-navy-800 hover:bg-transparent">
                  <TableHead className="text-navy-400">Function</TableHead>
                  <TableHead className="text-navy-400">Failure Mode</TableHead>
                  <TableHead className="text-navy-400">Effect</TableHead>
                  <TableHead className="text-navy-400 text-center">S</TableHead>
                  <TableHead className="text-navy-400 text-center">O</TableHead>
                  <TableHead className="text-navy-400 text-center">D</TableHead>
                  <TableHead className="text-navy-400 text-center">RPN</TableHead>
                  <TableHead className="text-navy-400">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredFMEAs.map((fmea) => (
                  <TableRow key={fmea.id} className="border-navy-800/50">
                    <TableCell className="text-navy-300 font-medium">{fmea.function}</TableCell>
                    <TableCell className="text-navy-300">{fmea.failureMode}</TableCell>
                    <TableCell className="text-navy-300 max-w-xs truncate">{fmea.failureEffect}</TableCell>
                    <TableCell className="text-center text-navy-300">{fmea.severity}</TableCell>
                    <TableCell className="text-center text-navy-300">{fmea.occurrence}</TableCell>
                    <TableCell className="text-center text-navy-300">{fmea.detection}</TableCell>
                    <TableCell className="text-center">
                      <span className={`text-lg font-bold ${getRPNColor(fmea.rpn)}`}>{fmea.rpn}</span>
                    </TableCell>
                    <TableCell className="text-navy-300 max-w-xs">
                      <div className="text-sm">{fmea.action}</div>
                      {fmea.actionTaken && (
                        <div className="text-xs text-emerald-400 mt-1">{fmea.actionTaken}</div>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
          <DialogContent className="bg-navy-900 border-navy-800 text-white max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add FMEA Analysis</DialogTitle>
              <DialogDescription className="text-navy-400">
                Document failure mode analysis
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <label className="text-sm text-navy-300">Function</label>
                <Input value={newFMEA.function} onChange={(e) => setNewFMEA({ ...newFMEA, function: e.target.value })} className="bg-navy-950 border-navy-700 text-white" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-navy-300">Failure Mode</label>
                <Input value={newFMEA.failureMode} onChange={(e) => setNewFMEA({ ...newFMEA, failureMode: e.target.value })} className="bg-navy-950 border-navy-700 text-white" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-navy-300">Failure Effect</label>
                <Input value={newFMEA.failureEffect} onChange={(e) => setNewFMEA({ ...newFMEA, failureEffect: e.target.value })} className="bg-navy-950 border-navy-700 text-white" />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-sm text-navy-300">Severity (1-10)</label>
                  <Input type="number" min={1} max={10} value={newFMEA.severity} onChange={(e) => setNewFMEA({ ...newFMEA, severity: parseInt(e.target.value) || 1 })} className="bg-navy-950 border-navy-700 text-white" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-navy-300">Occurrence (1-10)</label>
                  <Input type="number" min={1} max={10} value={newFMEA.occurrence} onChange={(e) => setNewFMEA({ ...newFMEA, occurrence: parseInt(e.target.value) || 1 })} className="bg-navy-950 border-navy-700 text-white" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-navy-300">Detection (1-10)</label>
                  <Input type="number" min={1} max={10} value={newFMEA.detection} onChange={(e) => setNewFMEA({ ...newFMEA, detection: parseInt(e.target.value) || 1 })} className="bg-navy-950 border-navy-700 text-white" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-navy-300">Recommended Action</label>
                <Input value={newFMEA.action} onChange={(e) => setNewFMEA({ ...newFMEA, action: e.target.value })} className="bg-navy-950 border-navy-700 text-white" />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowCreateDialog(false)}>Cancel</Button>
              <Button onClick={createFMEA}>Add FMEA</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </>
  )
}