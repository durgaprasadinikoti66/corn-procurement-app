"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, XCircle, Clock, FileText } from "lucide-react"

export function AdminRecentActivity() {
  const activities = [
    {
      id: 1,
      type: "bid_approved",
      message: "Bid approved for Rajesh Kumar - 50 MT",
      timestamp: "5 minutes ago",
      icon: CheckCircle2,
      iconColor: "text-success",
    },
    {
      id: 2,
      type: "vendor_approved",
      message: "New vendor approved: Amit Patel, Gujarat Zone A",
      timestamp: "12 minutes ago",
      icon: CheckCircle2,
      iconColor: "text-success",
    },
    {
      id: 3,
      type: "rate_posted",
      message: "Daily rate posted: ₹2,450/quintal for 500 MT",
      timestamp: "1 hour ago",
      icon: FileText,
      iconColor: "text-primary",
    },
    {
      id: 4,
      type: "bid_rejected",
      message: "Bid rejected for insufficient quality certificate",
      timestamp: "2 hours ago",
      icon: XCircle,
      iconColor: "text-destructive",
    },
    {
      id: 5,
      type: "pending",
      message: "16 new bids awaiting review",
      timestamp: "3 hours ago",
      icon: Clock,
      iconColor: "text-warning",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Latest actions and system events</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-3 pb-4 border-b last:border-0 last:pb-0">
              <div className={`w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0`}>
                <activity.icon className={`w-4 h-4 ${activity.iconColor}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{activity.message}</p>
                <p className="text-xs text-muted-foreground mt-1">{activity.timestamp}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
