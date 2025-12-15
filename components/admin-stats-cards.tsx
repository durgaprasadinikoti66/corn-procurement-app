"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Users, FileText, DollarSign, Clock, CheckCircle2 } from "lucide-react"

export function AdminStatsCards() {
  const stats = [
    {
      title: "Total Suppliers",
      value: "342",
      change: "+12 this week",
      icon: Users,
      trend: "up",
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Active Bids Today",
      value: "87",
      change: "320 MT total",
      icon: TrendingUp,
      trend: "up",
      color: "text-accent-foreground",
      bgColor: "bg-accent/20",
    },
    {
      title: "Pending Approvals",
      value: "24",
      change: "8 vendors, 16 bids",
      icon: Clock,
      trend: "neutral",
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
    {
      title: "POs Generated",
      value: "156",
      change: "This month",
      icon: FileText,
      trend: "up",
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      title: "Today's Procurement",
      value: "500 MT",
      change: "₹1.22 Cr value",
      icon: DollarSign,
      trend: "up",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Completion Rate",
      value: "94.2%",
      change: "+2.1% vs last month",
      icon: CheckCircle2,
      trend: "up",
      color: "text-success",
      bgColor: "bg-success/10",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            <div className={`w-10 h-10 rounded-full ${stat.bgColor} flex items-center justify-center`}>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
