"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Download, Share2, Eye } from "lucide-react"

const reports = [
  { name: "Design Report", type: "Design", format: "PDF", size: "2.4 MB", date: "2024-06-01" },
  { name: "Cost Analysis (CAPEX/OPEX)", type: "Cost", format: "Excel", size: "1.8 MB", date: "2024-06-02" },
  { name: "Energy Consumption Report", type: "Energy", format: "PDF", size: "3.1 MB", date: "2024-06-03" },
  { name: "Water Quality Analysis", type: "Quality", format: "PDF", size: "4.5 MB", date: "2024-06-04" },
  { name: "Maintenance Schedule", type: "Maintenance", format: "Excel", size: "0.9 MB", date: "2024-06-05" },
  { name: "Risk Assessment Report", type: "Risk", format: "PDF", size: "2.2 MB", date: "2024-06-01" },
  { name: "HAZOP Study Report", type: "HAZOP", format: "PDF", size: "5.6 MB", date: "2024-05-28" },
  { name: "FMEA Analysis Report", type: "FMEA", format: "Excel", size: "1.5 MB", date: "2024-05-30" },
]

export default function ReportsPage() {
  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Reports Center</h1>
            <p className="text-navy-400 mt-1">Generate and manage project reports</p>
          </div>
          <Button>
            <FileText className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {reports.map((report, i) => (
            <Card key={i} className="bg-navy-900/50 border-navy-800 hover:border-aqua-600/30 transition-all">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="w-10 h-10 rounded-lg bg-aqua-600/10 flex items-center justify-center">
                    <FileText className="h-5 w-5 text-aqua-400" />
                  </div>
                  <Badge variant="outline" className="text-[10px] border-navy-700 text-navy-400">
                    {report.format}
                  </Badge>
                </div>
                <CardTitle className="text-white text-sm mt-3">{report.name}</CardTitle>
                <CardDescription className="text-navy-400 text-xs">{report.type} Report</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-xs text-navy-500 mb-3">
                  <span>{report.size}</span>
                  <span>{report.date}</span>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1 border-navy-700 text-navy-300 hover:text-white text-xs">
                    <Eye className="h-3 w-3 mr-1" />
                    View
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 border-navy-700 text-navy-300 hover:text-white text-xs">
                    <Download className="h-3 w-3 mr-1" />
                    PDF
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 border-navy-700 text-navy-300 hover:text-white text-xs">
                    <Share2 className="h-3 w-3 mr-1" />
                    Share
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  )
}