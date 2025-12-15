"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

export function RateHistory() {
  const history = [
    {
      date: "Today",
      rate: 2450,
      quantity: 500,
      location: "Gujarat Zone A",
      change: 2.5,
      status: "active",
    },
    {
      date: "Yesterday",
      rate: 2390,
      quantity: 500,
      location: "Gujarat Zone A",
      change: -1.2,
      status: "closed",
    },
    {
      date: "Jan 14",
      rate: 2420,
      quantity: 480,
      location: "Gujarat Zone A",
      change: 0,
      status: "closed",
    },
    {
      date: "Jan 13",
      rate: 2420,
      quantity: 500,
      location: "Gujarat Zone A",
      change: 3.1,
      status: "closed",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Rates</CardTitle>
        <CardDescription>Historical pricing data</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {history.map((item, index) => (
            <div key={index} className="border-b last:border-0 pb-4 last:pb-0">
              <div className="flex items-center justify-between mb-2">
                <div className="font-medium">{item.date}</div>
                {item.status === "active" && <Badge className="bg-success text-success-foreground">Active</Badge>}
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Rate</span>
                  <span className="font-semibold">₹{item.rate}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Quantity</span>
                  <span className="font-semibold">{item.quantity} MT</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Change</span>
                  <span
                    className={`flex items-center gap-1 text-sm font-medium ${
                      item.change > 0 ? "text-success" : item.change < 0 ? "text-destructive" : "text-muted-foreground"
                    }`}
                  >
                    {item.change > 0 ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : item.change < 0 ? (
                      <TrendingDown className="w-3 h-3" />
                    ) : (
                      <Minus className="w-3 h-3" />
                    )}
                    {Math.abs(item.change)}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
