"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

export function LocationAnalytics() {
  const data = [
    { location: "Gujarat A", suppliers: 120, quantity: 1850 },
    { location: "Gujarat B", suppliers: 95, quantity: 1420 },
    { location: "Maharashtra C", suppliers: 68, quantity: 980 },
    { location: "MP D", suppliers: 45, quantity: 650 },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Location Performance</CardTitle>
        <CardDescription>Suppliers and quantity by location</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="location" className="text-xs" />
            <YAxis className="text-xs" />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
              }}
            />
            <Bar dataKey="suppliers" fill="hsl(var(--primary))" name="Suppliers" radius={[8, 8, 0, 0]} />
            <Bar dataKey="quantity" fill="hsl(var(--accent-foreground))" name="Quantity (MT)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
