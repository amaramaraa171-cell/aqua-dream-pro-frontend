"use client"

import { useState } from "react"
import { mockProjects } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { FolderOpen, Plus, Search, MapPin, Calendar, Activity } from "lucide-react"

export default function ProjectsPage() {
  const [search, setSearch] = useState("")
  const filtered = mockProjects.filter(
    (p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.location.toLowerCase().includes(search.toLowerCase())
  )

  const statusColors: Record<string, string> = {
    design: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    construction: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    operation: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    maintenance: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  }

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Projects</h1>
            <p className="text-navy-400 mt-1">Manage your water treatment projects</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Project
          </Button>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-500" />
          <Input
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 bg-navy-900 border-navy-700 text-white"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((project) => (
            <Card key={project.id} className="bg-navy-900/50 border-navy-800 hover:border-aqua-600/30 transition-all cursor-pointer">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-xl bg-aqua-600/10 flex items-center justify-center">
                    <FolderOpen className="h-6 w-6 text-aqua-400" />
                  </div>
                  <Badge variant="outline" className={statusColors[project.status] || "text-navy-400"}>
                    {project.status}
                  </Badge>
                </div>
                <CardTitle className="text-white text-lg mt-3">{project.name}</CardTitle>
                <CardDescription className="text-navy-400">{project.type}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-navy-300">
                    <MapPin className="h-4 w-4 text-navy-500" />
                    {project.location}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-navy-300">
                    <Calendar className="h-4 w-4 text-navy-500" />
                    Created {project.createdAt}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  )
}