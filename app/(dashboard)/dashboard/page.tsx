"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

type License = {
  id: string
  key: string
  status: string
}

export default function DashboardPage() {
  const [licenses, setLicenses] = useState<License[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchData() {
      const { data, error: fetchError } = await supabase
        .from("licenses")
        .select("*")

      if (fetchError) {
        setError(fetchError.message)
      } else if (data) {
        setLicenses(data)
      }

      setLoading(false)
    }

    fetchData()
  }, [])

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">AQUA DREAM PRO Dashboard</h1>

      {loading ? (
        <p className="text-white">Loading data from server...</p>
      ) : error ? (
        <p className="text-red-400">Failed to load licenses: {error}</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="border-navy-800 bg-navy-900/50">
            <CardContent className="p-6">
              <p className="text-sm text-navy-400">Total Licenses</p>
              <span className="text-3xl font-bold text-white">{licenses.length}</span>
            </CardContent>
          </Card>
        </div>
      )}

      <Card className="border-navy-800 bg-navy-900/50">
        <CardHeader>
          <CardTitle className="text-white">License Status (Live from Supabase)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {licenses.length === 0 && !loading && !error ? (
              <p className="text-navy-400">No licenses found.</p>
            ) : (
              licenses.map((license) => (
                <div
                  key={license.id}
                  className="rounded-lg border border-navy-800 p-4"
                >
                  <p className="font-bold text-white">{license.key}</p>
                  <p className="text-sm text-navy-400">Status: {license.status}</p>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
