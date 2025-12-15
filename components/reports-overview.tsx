"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, DollarSign, Users, Package, CheckCircle2 } from "lucide-react"

export function ReportsOverview() {
  const metrics = [
    {
      title: "Total Procurement (MTD)",
      value: "12,450 MT",
      change: "+8.2%",
      trend: "up",
      icon: Package,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Total Value (MTD)",
      value: "₹30.5 Cr",
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      title: "Active Suppliers",
      value: "298",
      change: "+24",
      trend: "up",
      icon: Users,
      color: "text-accent-foreground",
      bgColor: "bg-accent/20",
    },
    {
      title: "Avg Fulfillment Rate",
      value: "94.2%",
      change: "+2.1%",
      trend: "up",
      icon: CheckCircle2,
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      title: "Avg Rate per Quintal",
      value: "₹2,445",
      change: "+1.8%",
      trend: "up",
      icon: TrendingUp,
      color: "text-accent-foreground",
      bgColor: "bg-accent/20",
    },
    {
      title: "Rejection Rate",
      value: "5.8%",
      change: "-1.2%",
      trend: "down",
      icon: TrendingDown,
      color: "text-success",
      bgColor: "bg-success/10",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {metrics.map((metric) => (
        <Card key={metric.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{metric.title}</CardTitle>
            <div className={`w-10 h-10 rounded-full ${metric.bgColor} flex items-center justify-center`}>
              <metric.icon className={`w-5 h-5 ${metric.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metric.value}</div>
            <p
              className={`text-xs mt-1 flex items-center gap-1 ${
                metric.trend === "up" ? "text-success" : "text-destructive"
              }`}
            >
              {metric.trend === "up" ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {metric.change} from last month
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
