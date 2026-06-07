"use client"

import { useState } from "react"
import { mockTickets } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table"
import { Ticket, Plus, Search, MessageSquare } from "lucide-react"

export default function TicketsPage() {
  const [search, setSearch] = useState("")
  const filtered = mockTickets.filter(
    (t) => t.title.toLowerCase().includes(search.toLowerCase()) || t.description.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Support Tickets</h1>
            <p className="text-navy-400 mt-1">Manage support requests and issues</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Ticket
          </Button>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-500" />
          <Input
            placeholder="Search tickets..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 bg-navy-900 border-navy-700 text-white"
          />
        </div>

        <Card className="bg-navy-900/50 border-navy-800">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="border-navy-800 hover:bg-transparent">
                  <TableHead className="text-navy-400">Ticket</TableHead>
                  <TableHead className="text-navy-400">Category</TableHead>
                  <TableHead className="text-navy-400">Priority</TableHead>
                  <TableHead className="text-navy-400">Status</TableHead>
                  <TableHead className="text-navy-400">Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((ticket) => (
                  <TableRow key={ticket.id} className="border-navy-800/50 cursor-pointer hover:bg-navy-800/30">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <MessageSquare className="h-4 w-4 text-aqua-400" />
                        <div>
                          <p className="text-white font-medium">{ticket.title}</p>
                          <p className="text-xs text-navy-400">{ticket.description}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-navy-300">{ticket.category}</TableCell>
                    <TableCell>
                      <Badge variant={ticket.priority as any} className="text-[10px] capitalize">
                        {ticket.priority}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={ticket.status === "open" ? "warning" : ticket.status === "in_progress" ? "info" : ticket.status === "resolved" ? "success" : "secondary"}
                        className="text-[10px] capitalize"
                      >
                        {ticket.status.replace("_", " ")}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-navy-400">{ticket.createdAt}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </>
  )
}