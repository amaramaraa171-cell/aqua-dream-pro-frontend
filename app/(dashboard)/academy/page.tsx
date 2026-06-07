"use client"

import { useState } from "react"
import { academyCourses } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { GraduationCap, Star, Clock, BookOpen, Users, Play } from "lucide-react"

const categories = ["All", "RO Design", "Water Treatment", "PLC", "SCADA", "Risk Management", "HAZOP", "FMEA", "SIL"]

export default function AcademyPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [search, setSearch] = useState("")

  const filtered = academyCourses.filter(
    (c) =>
      (activeCategory === "All" || c.category === activeCategory) &&
      (c.title.toLowerCase().includes(search.toLowerCase()) || c.instructor.toLowerCase().includes(search.toLowerCase()))
  )

  const levelColors: Record<string, string> = {
    Beginner: "bg-emerald-500/20 text-emerald-400",
    Intermediate: "bg-blue-500/20 text-blue-400",
    Advanced: "bg-orange-500/20 text-orange-400",
    Expert: "bg-red-500/20 text-red-400",
  }

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">AQUA Academy</h1>
            <p className="text-navy-400 mt-1">Professional training and certification</p>
          </div>
          <Button variant="outline" className="border-navy-700 text-white">
            <GraduationCap className="h-4 w-4 mr-2" />
            My Certificates
          </Button>
        </div>

        <div className="relative">
          <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-500" />
          <Input
            placeholder="Search courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 bg-navy-900 border-navy-700 text-white"
          />
        </div>

        <Tabs value={activeCategory} onValueChange={setActiveCategory}>
          <TabsList className="bg-navy-900 border border-navy-800 flex-wrap h-auto">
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((course) => (
            <Card key={course.id} className="bg-navy-900/50 border-navy-800 hover:border-aqua-600/30 transition-all cursor-pointer group">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-aqua-500/20 to-aqua-700/20 flex items-center justify-center">
                    <GraduationCap className="h-6 w-6 text-aqua-400" />
                  </div>
                  <Badge variant="outline" className={`text-[10px] ${levelColors[course.level] || "text-navy-400"}`}>
                    {course.level}
                  </Badge>
                </div>
                <CardTitle className="text-white text-base mt-3 group-hover:text-aqua-400 transition-colors">
                  {course.title}
                </CardTitle>
                <CardDescription className="text-navy-400 text-xs">{course.instructor}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-xs text-navy-400 mb-3">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {course.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <BookOpen className="h-3 w-3" />
                    {course.lessons} lessons
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {course.students}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-sm text-white font-medium">{course.rating}</span>
                  </div>
                  <Button size="sm" className="text-xs">
                    <Play className="h-3 w-3 mr-1" />
                    Start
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