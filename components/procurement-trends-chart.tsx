"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

export function ProcurementTrendsChart() {
  const data = [
    { date: "Jan 1", quantity: 450, value: 110 },
    { date: "Jan 3", quantity: 480, value: 115 },
    { date: "Jan 5", quantity: 520, value: 128 },
    { date: "Jan 7", quantity: 500, value: 122 },
    { date: "Jan 9", quantity: 490, value: 119 },
    { date: "Jan 11", quantity: 530, value: 131 },
    { date: "Jan 13", quantity: 510, value: 124 },
    { date: "Jan 15", quantity: 500, value: 122 },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Procurement Trends</CardTitle>
        <CardDescription>Daily quantity and value over time</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="date" className="text-xs" />
            <YAxis yAxisId="left" className="text-xs" />
            <YAxis yAxisId="right" orientation="right" className="text-xs" />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
              }}
            />
            <Legend />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="quantity"
              stroke="hsl(var(--primary))"
              strokeWidth={2}
              name="Quantity (MT)"
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="value"
              stroke="hsl(var(--accent-foreground))"
              strokeWidth={2}
              name="Value (₹ Lakhs)"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
