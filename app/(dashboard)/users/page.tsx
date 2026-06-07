"use client"

import { useState } from "react"
import { mockUsers } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Users, Plus, Search, Shield, Mail } from "lucide-react"

const roleColors: Record<string, string> = {
  super_admin: "bg-red-500/20 text-red-400",
  company_admin: "bg-purple-500/20 text-purple-400",
  plant_manager: "bg-blue-500/20 text-blue-400",
  engineer: "bg-aqua-500/20 text-aqua-400",
  operator: "bg-yellow-500/20 text-yellow-400",
  viewer: "bg-navy-500/20 text-navy-400",
}

export default function UsersPage() {
  const [search, setSearch] = useState("")
  const filtered = mockUsers.filter(
    (u) => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">User Management</h1>
            <p className="text-navy-400 mt-1">Manage team members and permissions</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add User
          </Button>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-500" />
          <Input
            placeholder="Search users..."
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
                  <TableHead className="text-navy-400">User</TableHead>
                  <TableHead className="text-navy-400">Role</TableHead>
                  <TableHead className="text-navy-400">MFA</TableHead>
                  <TableHead className="text-navy-400 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((user) => (
                  <TableRow key={user.id} className="border-navy-800/50">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9 border-2 border-aqua-500/30">
                          <AvatarFallback className="bg-aqua-600 text-white text-sm font-bold">
                            {user.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-white font-medium">{user.name}</p>
                          <p className="text-xs text-navy-400">{user.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`text-[10px] capitalize ${roleColors[user.role] || ""}`}>
                        {user.role.replace("_", " ")}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {user.mfaEnabled ? (
                        <Badge variant="success" className="text-[10px]">
                          <Shield className="h-3 w-3 mr-1" />
                          Enabled
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-[10px] border-navy-700 text-navy-500">
                          Disabled
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-navy-400 hover:text-aqua-400">
                        <Mail className="h-4 w-4" />
                      </Button>
                    </TableCell>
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