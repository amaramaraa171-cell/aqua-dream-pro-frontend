"use client"

import { useState } from "react"
import { mockHAZOPs } from "@/lib/mock-data"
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
import { AlertTriangle, Plus, Search } from "lucide-react"
import toast from "react-hot-toast"

const guideWords = ["NO", "MORE", "LESS", "AS WELL AS", "PART OF", "REVERSE", "OTHER THAN"]

export default function HAZOPPage() {
  const [hazops, setHAZOPs] = useState(mockHAZOPs)
  const [search, setSearch] = useState("")
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [newHAZOP, setNewHAZOP] = useState({
    node: "",
    designIntent: "",
    guideWord: "NO",
    deviation: "",
    causes: "",
    consequences: "",
    safeguards: "",
    recommendations: "",
  })

  const filteredHAZOPs = hazops.filter(
    (h) =>
      h.node.toLowerCase().includes(search.toLowerCase()) ||
      h.deviation.toLowerCase().includes(search.toLowerCase())
  )

  const createHAZOP = () => {
    const riskRanking = Math.random() > 0.5 ? "High" : "Medium"
    const hazop = {
      id: String(hazops.length + 1),
      projectId: "1",
      ...newHAZOP,
      riskRanking,
    }
    setHAZOPs([...hazops, hazop])
    setShowCreateDialog(false)
    toast.success("HAZOP study added!")
  }

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">HAZOP Study</h1>
            <p className="text-navy-400 mt-1">Hazard and Operability Analysis</p>
          </div>
          <Button onClick={() => setShowCreateDialog(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add HAZOP
          </Button>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-500" />
          <Input
            placeholder="Search HAZOP studies..."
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
                  <TableHead className="text-navy-400">Node</TableHead>
                  <TableHead className="text-navy-400">Guide Word</TableHead>
                  <TableHead className="text-navy-400">Deviation</TableHead>
                  <TableHead className="text-navy-400">Causes</TableHead>
                  <TableHead className="text-navy-400">Consequences</TableHead>
                  <TableHead className="text-navy-400">Risk</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredHAZOPs.map((hazop) => (
                  <TableRow key={hazop.id} className="border-navy-800/50">
                    <TableCell className="text-navy-300 font-medium">{hazop.node}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="text-[10px] bg-navy-800 text-aqua-400">
                        {hazop.guideWord}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-navy-300">{hazop.deviation}</TableCell>
                    <TableCell className="text-navy-300 max-w-xs truncate">{hazop.causes}</TableCell>
                    <TableCell className="text-navy-300 max-w-xs truncate">{hazop.consequences}</TableCell>
                    <TableCell>
                      <Badge
                        variant={hazop.riskRanking === "High" ? "high" : hazop.riskRanking === "Medium" ? "medium" : "low"}
                        className="text-[10px]"
                      >
                        {hazop.riskRanking}
                      </Badge>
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
              <DialogTitle>Add HAZOP Study</DialogTitle>
              <DialogDescription className="text-navy-400">
                Document hazard and operability analysis
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm text-navy-300">Node</label>
                  <Input value={newHAZOP.node} onChange={(e) => setNewHAZOP({ ...newHAZOP, node: e.target.value })} className="bg-navy-950 border-navy-700 text-white" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-navy-300">Guide Word</label>
                  <select value={newHAZOP.guideWord} onChange={(e) => setNewHAZOP({ ...newHAZOP, guideWord: e.target.value })} className="w-full h-10 rounded-lg border border-navy-700 bg-navy-950 text-white px-3 text-sm">
                    {guideWords.map((gw) => (
                      <option key={gw} value={gw}>{gw}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-navy-300">Design Intent</label>
                <Input value={newHAZOP.designIntent} onChange={(e) => setNewHAZOP({ ...newHAZOP, designIntent: e.target.value })} className="bg-navy-950 border-navy-700 text-white" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-navy-300">Deviation</label>
                <Input value={newHAZOP.deviation} onChange={(e) => setNewHAZOP({ ...newHAZOP, deviation: e.target.value })} className="bg-navy-950 border-navy-700 text-white" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-navy-300">Causes</label>
                <Input value={newHAZOP.causes} onChange={(e) => setNewHAZOP({ ...newHAZOP, causes: e.target.value })} className="bg-navy-950 border-navy-700 text-white" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-navy-300">Consequences</label>
                <Input value={newHAZOP.consequences} onChange={(e) => setNewHAZOP({ ...newHAZOP, consequences: e.target.value })} className="bg-navy-950 border-navy-700 text-white" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-navy-300">Safeguards</label>
                <Input value={newHAZOP.safeguards} onChange={(e) => setNewHAZOP({ ...newHAZOP, safeguards: e.target.value })} className="bg-navy-950 border-navy-700 text-white" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-navy-300">Recommendations</label>
                <Input value={newHAZOP.recommendations} onChange={(e) => setNewHAZOP({ ...newHAZOP, recommendations: e.target.value })} className="bg-navy-950 border-navy-700 text-white" />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowCreateDialog(false)}>Cancel</Button>
              <Button onClick={createHAZOP}>Add HAZOP</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </>
  )
}