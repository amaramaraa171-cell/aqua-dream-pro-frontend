"use client"

import { mockRisks } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Grid3x3, Info } from "lucide-react"

const probabilityLabels = ["Very Low", "Low", "Medium", "High", "Very High"]
const impactLabels = ["Very Low", "Low", "Medium", "High", "Very High"]

export default function RiskMatrixPage() {
  // Build matrix
  const matrix: Record<string, typeof mockRisks> = {}
  for (let p = 1; p <= 5; p++) {
    for (let i = 1; i <= 5; i++) {
      matrix[`${p}-${i}`] = mockRisks.filter((r) => r.probability === p && r.impact === i)
    }
  }

  const getCellColor = (p: number, i: number) => {
    const score = p * i
    if (score <= 4) return "bg-emerald-500/20 border-emerald-500/40 hover:bg-emerald-500/30"
    if (score <= 9) return "bg-yellow-500/20 border-yellow-500/40 hover:bg-yellow-500/30"
    if (score <= 16) return "bg-orange-500/20 border-orange-500/40 hover:bg-orange-500/30"
    return "bg-red-500/20 border-red-500/40 hover:bg-red-500/30"
  }

  const getTextColor = (p: number, i: number) => {
    const score = p * i
    if (score <= 4) return "text-emerald-400"
    if (score <= 9) return "text-yellow-400"
    if (score <= 16) return "text-orange-400"
    return "text-red-400"
  }

  return (
    <>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Risk Matrix</h1>
          <p className="text-navy-400 mt-1">5×5 Probability × Impact Heat Map</p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-4">
          {[
            { color: "bg-emerald-500", label: "Low (1-4)" },
            { color: "bg-yellow-500", label: "Medium (5-9)" },
            { color: "bg-orange-500", label: "High (10-16)" },
            { color: "bg-red-500", label: "Critical (17-25)" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <div className={`w-4 h-4 rounded ${item.color}`} />
              <span className="text-sm text-navy-300">{item.label}</span>
            </div>
          ))}
        </div>

        {/* Matrix */}
        <Card className="bg-navy-900/50 border-navy-800">
          <CardContent className="p-6">
            <div className="overflow-x-auto">
              <div className="min-w-[600px]">
                {/* Header */}
                <div className="grid grid-cols-6 gap-2 mb-2">
                  <div className="text-center text-xs text-navy-500 font-medium">P \ I</div>
                  {impactLabels.map((label, i) => (
                    <div key={i} className="text-center text-xs text-navy-400 font-medium py-2">
                      {i + 1} - {label}
                    </div>
                  ))}
                </div>

                {/* Rows */}
                {[5, 4, 3, 2, 1].map((p) => (
                  <div key={p} className="grid grid-cols-6 gap-2 mb-2">
                    <div className="flex items-center justify-center text-xs text-navy-400 font-medium">
                      {p} - {probabilityLabels[p - 1]}
                    </div>
                    {[1, 2, 3, 4, 5].map((i) => {
                      const cellRisks = matrix[`${p}-${i}`]
                      const score = p * i
                      return (
                        <div
                          key={`${p}-${i}`}
                          className={`relative min-h-[80px] rounded-lg border p-2 cursor-pointer transition-all ${getCellColor(p, i)}`}
                        >
                          <div className={`text-lg font-bold ${getTextColor(p, i)}`}>{score}</div>
                          {cellRisks.length > 0 && (
                            <div className="mt-1 space-y-1">
                              {cellRisks.map((risk) => (
                                <div
                                  key={risk.id}
                                  className="text-[10px] text-white bg-black/30 rounded px-1.5 py-0.5 truncate"
                                  title={risk.description}
                                >
                                  {risk.riskId}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Risk Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {mockRisks.map((risk) => {
            const riskLevel = risk.riskScore >= 15 ? "critical" : risk.riskScore >= 10 ? "high" : risk.riskScore >= 5 ? "medium" : "low"
            return (
              <Card key={risk.id} className="bg-navy-900/50 border-navy-800">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-aqua-400 text-sm">{risk.riskId}</span>
                        <Badge variant={riskLevel as any} className="text-[10px]">
                          Score: {risk.riskScore}
                        </Badge>
                      </div>
                      <p className="text-sm text-white mt-1">{risk.description}</p>
                      <p className="text-xs text-navy-400 mt-1">Owner: {risk.owner}</p>
                    </div>
                    <Badge
                      variant={risk.status === "open" ? "warning" : risk.status === "mitigated" ? "success" : "secondary"}
                      className="text-[10px]"
                    >
                      {risk.status}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </>
  )
}